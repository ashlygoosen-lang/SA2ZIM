import 'server-only'

import { randomUUID } from 'crypto'
import config from '@payload-config'
import { getPayload } from 'payload'
import { paymentGateways } from '.'
import { paystackConfigured } from './paystack'

export const paymentsAvailable = () => paystackConfigured()

type Begin = { ok: true; redirectURL: string } | { ok: false; reason: string }

/** Creates a pending payment for an order and asks Paystack for a hosted checkout URL. */
export async function beginPayment(orderNumber: string): Promise<Begin> {
  if (!paymentsAvailable()) return { ok: false, reason: 'Online payment is not enabled yet. SA2ZIM will contact you to arrange payment.' }
  const payload = await getPayload({ config })
  const { docs } = await payload.find({ collection: 'orders', overrideAccess: true, limit: 1, depth: 0, where: { orderNumber: { equals: orderNumber } } })
  const order = docs[0]
  if (!order) return { ok: false, reason: 'Order not found.' }
  if (order.paymentStatus === 'paid') return { ok: false, reason: 'This order is already paid.' }
  if (order.status === 'cancelled') return { ok: false, reason: 'This order was cancelled.' }

  const reference = `${orderNumber}-${randomUUID().slice(0, 8)}`
  const gateway = paymentGateways.paystack
  const initiation = await gateway.initiate({
    orderNumber,
    amount: order.grandTotal,
    currency: 'ZAR',
    returnPath: '/checkout/return',
    cancelPath: `/account/orders/${orderNumber}`,
    idempotencyKey: reference,
    customerEmail: order.customerEmail,
  })
  if (!initiation.available) return { ok: false, reason: initiation.reason }

  await payload.create({
    collection: 'payments',
    overrideAccess: true,
    data: {
      transactionId: reference,
      order: order.id,
      provider: 'paystack',
      currency: 'ZAR',
      amount: order.grandTotal,
      status: 'awaiting-payment',
      gatewayReference: initiation.providerReference,
      idempotencyKey: reference,
    },
  })
  await payload.update({ collection: 'orders', id: order.id, overrideAccess: true, data: { paymentStatus: 'processing' } })
  return { ok: true, redirectURL: initiation.redirectURL }
}

export type Settlement = { orderNumber?: string; state: 'paid' | 'failed' | 'pending' | 'unknown' }

/**
 * Independently verifies a payment with the provider and, only if the verified amount matches the order,
 * marks payment + order paid. Safe to call repeatedly (return page and webhook can both run).
 */
export async function settleByReference(reference: string, webhookId?: string): Promise<Settlement> {
  const payload = await getPayload({ config })
  const found = await payload.find({ collection: 'payments', overrideAccess: true, limit: 1, depth: 1, where: { gatewayReference: { equals: reference } } })
  const payment = found.docs[0]
  if (!payment) return { state: 'unknown' }
  const order = typeof payment.order === 'object' ? payment.order : null
  if (!order) return { state: 'unknown' }
  if (payment.status === 'paid') return { orderNumber: order.orderNumber, state: 'paid' }

  const result = await paymentGateways.paystack.verify(reference)
  const processed = [...(payment.processedWebhookIds ?? [])]
  if (webhookId) processed.push({ webhookId, processedAt: new Date().toISOString() })

  if (result.verified) {
    const amountMatches = result.amount !== undefined && Math.abs(result.amount - payment.amount) < 0.01
    if (!amountMatches) {
      await payload.update({ collection: 'payments', id: payment.id, overrideAccess: true, data: { status: 'under-review', verificationResult: result, processedWebhookIds: processed } })
      await payload.update({ collection: 'orders', id: order.id, overrideAccess: true, data: { paymentStatus: 'under-review' } })
      return { orderNumber: order.orderNumber, state: 'pending' }
    }
    await payload.update({ collection: 'payments', id: payment.id, overrideAccess: true, data: { status: 'paid', verificationResult: result, processedWebhookIds: processed } })
    const history = [...(order.statusHistory ?? []), { status: 'payment-verified', changedAt: new Date().toISOString(), note: 'Paystack payment verified' }]
    await payload.update({
      collection: 'orders',
      id: order.id,
      overrideAccess: true,
      data: { paymentStatus: 'paid', status: order.status === 'order-received' ? 'payment-verified' : order.status, statusHistory: history },
    })
    await reserveStock(order)
    return { orderNumber: order.orderNumber, state: 'paid' }
  }

  if (result.status === 'failed' || result.status === 'cancelled') {
    await payload.update({ collection: 'payments', id: payment.id, overrideAccess: true, data: { status: result.status === 'failed' ? 'failed' : 'cancelled', verificationResult: result, processedWebhookIds: processed } })
    await payload.update({ collection: 'orders', id: order.id, overrideAccess: true, data: { paymentStatus: 'awaiting-payment' } })
    return { orderNumber: order.orderNumber, state: 'failed' }
  }
  return { orderNumber: order.orderNumber, state: 'pending' }
}

async function reserveStock(order: { items?: Array<{ product?: unknown; quantity: number }> | null }) {
  const payload = await getPayload({ config })
  for (const item of order.items ?? []) {
    const id = typeof item.product === 'object' && item.product ? (item.product as { id: string | number }).id : (item.product as string | number | undefined)
    if (!id) continue
    const product = await payload.findByID({ collection: 'products', id, overrideAccess: true, depth: 0 }).catch(() => null)
    if (!product || product.fulfilmentModel !== 'held-stock') continue
    const left = Math.max(0, (product.availableQuantity ?? 0) - item.quantity)
    await payload.update({
      collection: 'products',
      id,
      overrideAccess: true,
      data: { availableQuantity: left, popularity: (product.popularity ?? 0) + item.quantity, stockStatus: left === 0 ? 'out-of-stock' : left <= 5 ? 'low-stock' : product.stockStatus },
    })
  }
}
