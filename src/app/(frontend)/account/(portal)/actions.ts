'use server'

import config from '@payload-config'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import { appAuth } from '@/lib/app-auth'
import { beginPayment } from '@/lib/payments/service'

const text = (fd: FormData, k: string, max = 300) => {
  const v = fd.get(k)
  return typeof v === 'string' ? v.trim().slice(0, max) : ''
}

async function requireUser() {
  const user = await appAuth.currentUser()
  if (!user) redirect('/account/login')
  return user
}

export async function saveAddress(fd: FormData) {
  const user = await requireUser()
  const data = {
    label: text(fd, 'label', 60),
    recipientName: text(fd, 'recipientName', 120),
    recipientPhone: text(fd, 'recipientPhone', 40),
    province: text(fd, 'province', 80),
    city: text(fd, 'city', 80),
    addressLine: text(fd, 'addressLine', 500),
    collectionPoint: text(fd, 'collectionPoint', 120) || undefined,
    isDefault: fd.get('isDefault') === 'on',
  }
  if (!data.label || !data.recipientName || !data.recipientPhone || !data.province || !data.city || !data.addressLine) redirect('/account/addresses?error=missing')
  const payload = await getPayload({ config })
  if (data.isDefault) {
    await payload.update({ collection: 'addresses', overrideAccess: true, where: { customer: { equals: user.id } }, data: { isDefault: false } })
  }
  await payload.create({ collection: 'addresses', overrideAccess: true, data: { ...data, customer: user.id } })
  revalidatePath('/account/addresses')
  redirect('/account/addresses?saved=1')
}

export async function deleteAddress(fd: FormData) {
  const user = await requireUser()
  const payload = await getPayload({ config })
  await payload.delete({ collection: 'addresses', overrideAccess: true, where: { and: [{ id: { equals: text(fd, 'id') } }, { customer: { equals: user.id } }] } })
  revalidatePath('/account/addresses')
}

export async function updateProfile(fd: FormData) {
  const user = await requireUser()
  const fullName = text(fd, 'fullName', 120)
  const phone = text(fd, 'phone', 40)
  if (!fullName || !phone) redirect('/account/profile?error=missing')
  const payload = await getPayload({ config })
  await payload.update({ collection: 'users', id: user.id, overrideAccess: true, data: { fullName, phone } })
  redirect('/account/profile?saved=1')
}

export async function changePassword(fd: FormData) {
  const user = await requireUser()
  const current = text(fd, 'current', 200)
  const next = text(fd, 'next', 200)
  if (next.length < 8) redirect('/account/profile?error=short')
  const payload = await getPayload({ config })
  try {
    await payload.login({ collection: 'users', data: { email: user.email, password: current } })
  } catch {
    redirect('/account/profile?error=wrong')
  }
  await payload.update({ collection: 'users', id: user.id, overrideAccess: true, data: { password: next } })
  redirect('/account/profile?password=1')
}

async function ownOrder(orderNumber: string) {
  const user = await requireUser()
  const payload = await getPayload({ config })
  const { docs } = await payload.find({ collection: 'orders', overrideAccess: true, limit: 1, where: { and: [{ orderNumber: { equals: orderNumber } }, { customer: { equals: user.id } }] } })
  if (!docs[0]) redirect('/account')
  return { user, payload, order: docs[0] }
}

export async function payOrder(fd: FormData) {
  const orderNumber = text(fd, 'orderNumber')
  await ownOrder(orderNumber)
  const result = await beginPayment(orderNumber)
  if (result.ok) redirect(result.redirectURL)
  redirect(`/account/orders/${orderNumber}?payError=${encodeURIComponent(result.reason)}`)
}

export async function cancelOrder(fd: FormData) {
  const orderNumber = text(fd, 'orderNumber')
  const { payload, order } = await ownOrder(orderNumber)
  if (order.paymentStatus === 'paid' || order.status !== 'order-received') redirect(`/account/orders/${orderNumber}?payError=${encodeURIComponent('This order can no longer be cancelled online. Please contact support.')}`)
  await payload.update({
    collection: 'orders',
    id: order.id,
    overrideAccess: true,
    data: { status: 'cancelled', statusHistory: [...(order.statusHistory ?? []), { status: 'cancelled', changedAt: new Date().toISOString(), note: 'Cancelled by customer' }] },
  })
  redirect(`/account/orders/${orderNumber}`)
}

export async function requestReturn(fd: FormData) {
  const orderNumber = text(fd, 'orderNumber')
  const { user, payload, order } = await ownOrder(orderNumber)
  const reason = text(fd, 'reason', 30) as 'damaged' | 'incorrect' | 'missing-parts' | 'quality' | 'other'
  const description = text(fd, 'description', 2000)
  if (order.status !== 'delivered' || description.length < 10) redirect(`/account/orders/${orderNumber}?payError=${encodeURIComponent('Returns can be requested on delivered orders, with a short description.')}`)
  await payload.create({ collection: 'returns', overrideAccess: true, data: { returnNumber: `RET-${Date.now().toString().slice(-8)}`, customer: user.id, order: order.id, reason, description, status: 'requested' } })
  redirect(`/account/orders/${orderNumber}?returned=1`)
}

export async function createTicket(fd: FormData) {
  const user = await requireUser()
  const category = text(fd, 'category', 40) as 'order-enquiry' | 'missing-product' | 'damaged-product' | 'delivery-delay' | 'payment' | 'return' | 'other'
  const description = text(fd, 'description', 3000)
  if (description.length < 10) redirect('/account/support?error=short')
  const payload = await getPayload({ config })
  const orderNumber = text(fd, 'orderNumber', 60)
  let order: number | undefined
  if (orderNumber) order = (await payload.find({ collection: 'orders', overrideAccess: true, limit: 1, depth: 0, where: { and: [{ orderNumber: { equals: orderNumber } }, { customer: { equals: user.id } }] } })).docs[0]?.id
  await payload.create({ collection: 'support-tickets', overrideAccess: true, data: { ticketNumber: `TKT-${Date.now().toString().slice(-8)}`, customer: user.id, order, category, description, priority: category === 'payment' ? 'high' : 'normal', status: 'open' } })
  redirect('/account/support?sent=1')
}
