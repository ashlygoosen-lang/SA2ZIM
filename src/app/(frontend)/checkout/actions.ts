'use server'

import { randomUUID } from 'crypto'
import config from '@payload-config'
import { getPayload } from 'payload'
import { appAuth } from '@/lib/app-auth'
import { beginPayment, paymentsAvailable } from '@/lib/payments/service'

type CheckoutLine = { productId: string; quantity: number }

export type CheckoutResult =
  | { success: true; orderNumber: string; total: number; paymentStatus: 'awaiting-payment'; redirectURL?: string; paymentNote?: string }
  | { success: false; error: string }

function field(formData: FormData, key: string, maxLength = 240) {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : ''
}

export async function createOrderRequest(formData: FormData, submittedLines: CheckoutLine[]): Promise<CheckoutResult> {
  const fullName = field(formData, 'fullName', 120)
  const email = field(formData, 'email', 180).toLowerCase()
  const phone = field(formData, 'phone', 40)
  const province = field(formData, 'province', 80)
  const city = field(formData, 'city', 80)
  const address = field(formData, 'address', 500)
  const deliveryMethod = field(formData, 'deliveryMethod', 40)
  const allowedMethods = ['home-delivery', 'collection-point', 'partner-courier', 'bulk-business']

  if (!fullName || !email || !phone || !province || !city || !address || !allowedMethods.includes(deliveryMethod)) {
    return { success: false, error: 'Please complete all customer and delivery details.' }
  }

  const lines = submittedLines
    .filter((line) => typeof line.productId === 'string' && Number.isInteger(line.quantity) && line.quantity > 0 && line.quantity <= 50)
    .slice(0, 100)
  if (!lines.length) return { success: false, error: 'Your basket is empty.' }

  const payload = await getPayload({ config })
  const user = await appAuth.currentUser()
  const productResult = await payload.find({
    collection: 'products',
    overrideAccess: false,
    user: user ?? undefined,
    depth: 0,
    limit: lines.length,
    where: { id: { in: lines.map((line) => line.productId) } },
  })
  const productsById = new Map(productResult.docs.map((product) => [String(product.id), product]))

  let subtotal = 0
  const items: Array<{
    product: number
    productName: string
    sku: string
    unitPrice: number
    purchaseCost: number
    quantity: number
    fulfilmentStatus: 'pending' | 'confirmed'
  }> = []
  for (const line of lines) {
    const product = productsById.get(line.productId)
    if (!product || !product.active || product.stockStatus === 'out-of-stock') {
      return { success: false, error: 'One or more products are no longer available. Please refresh your basket.' }
    }
    if (product.importEligibility !== 'eligible') {
      return { success: false, error: `${product.name} cannot be ordered until SA2ZIM staff verify its current import eligibility.` }
    }
    if (product.fulfilmentModel === 'held-stock' && (product.availableQuantity ?? 0) < line.quantity) {
      return { success: false, error: `${product.name} does not have enough verified stock for this quantity.` }
    }
    subtotal += product.sellingPrice * line.quantity
    items.push({
      product: product.id,
      productName: product.name,
      sku: product.sku,
      unitPrice: product.sellingPrice,
      purchaseCost: product.purchasePrice ?? 0,
      quantity: line.quantity,
      fulfilmentStatus: product.fulfilmentModel === 'supplier-purchase' ? 'pending' : 'confirmed',
    })
  }

  const locations = await payload.find({
    collection: 'delivery-locations',
    overrideAccess: false,
    user: user ?? undefined,
    limit: 1,
    where: { and: [{ name: { equals: city } }, { active: { equals: true } }] },
  })
  const location = locations.docs[0]
  if (!location || !(location.methods ?? []).includes(deliveryMethod as never)) {
    return { success: false, error: 'Delivery is not currently configured for that city and method.' }
  }

  const serviceFee = Math.round(subtotal * 0.08 * 100) / 100
  const deliveryFee = location.deliveryFeeZAR

  let discount = 0
  const code = field(formData, 'discountCode', 40).toUpperCase()
  if (code) {
    const now = new Date().toISOString()
    const promos = await payload.find({
      collection: 'promotions',
      overrideAccess: true,
      limit: 1,
      where: { and: [{ code: { equals: code } }, { active: { equals: true } }, { startsAt: { less_than_equal: now } }, { endsAt: { greater_than_equal: now } }] },
    })
    const promo = promos.docs[0]
    if (!promo || (promo.minimumOrderValue && subtotal < promo.minimumOrderValue)) {
      return { success: false, error: promo ? `This code needs a minimum order of R ${promo.minimumOrderValue}.` : 'That discount code is not valid.' }
    }
    if (promo.type === 'percentage') discount = (subtotal * Math.min(promo.value ?? 0, 100)) / 100
    else if (promo.type === 'fixed') discount = Math.min(promo.value ?? 0, subtotal)
    else if (promo.type === 'free-delivery') discount = deliveryFee
    discount = Math.round(discount * 100) / 100
  }
  const grandTotal = Math.max(0, Math.round((subtotal + serviceFee + deliveryFee - discount) * 100) / 100)
  const sequence = `${Date.now()}`.slice(-8)
  const orderNumber = `SA2ZIM-${new Date().getFullYear()}-${sequence}`

  const created = await payload.create({
    collection: 'orders',
    overrideAccess: false,
    user: user ?? undefined,
    context: { validatedCheckout: true },
    data: {
      orderNumber,
      customer: user?.id,
      customerName: fullName,
      customerEmail: email,
      customerPhone: phone,
      destinationCity: city,
      deliveryAddress: `${address}, ${city}, ${province}`,
      deliveryMethod: deliveryMethod as 'home-delivery',
      items,
      pricing: {
        currency: 'ZAR',
        exchangeRate: 1,
        subtotal,
        serviceFee,
        deliveryFee,
        insurance: 0,
        taxes: 0,
        customsDuties: 0,
        discount,
        grandTotal,
      },
      grandTotal,
      status: 'order-received',
      paymentStatus: 'awaiting-payment',
      statusHistory: [{ status: 'order-received', changedAt: new Date().toISOString(), note: `Checkout ${randomUUID()}` }],
    },
  })

  void created
  if (paymentsAvailable()) {
    const payment = await beginPayment(orderNumber)
    if (payment.ok) return { success: true, orderNumber, total: grandTotal, paymentStatus: 'awaiting-payment', redirectURL: payment.redirectURL }
    return { success: true, orderNumber, total: grandTotal, paymentStatus: 'awaiting-payment', paymentNote: payment.reason }
  }
  return { success: true, orderNumber, total: grandTotal, paymentStatus: 'awaiting-payment' }
}
