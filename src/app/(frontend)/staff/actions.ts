'use server'

import { revalidatePath } from 'next/cache'
import { requireStaff } from '@/lib/staff-auth'

const STATUSES = ['order-received', 'payment-verified', 'confirmed', 'shopping-in-progress', 'products-collected', 'products-checked', 'goods-packed', 'shipment-prepared', 'dispatched', 'customs-processing', 'arrived-zimbabwe', 'assigned-local-delivery', 'out-for-delivery', 'delivered', 'cancelled', 'returned', 'partially-fulfilled', 'awaiting-clarification'] as const
type Status = (typeof STATUSES)[number]

export async function setOrderStatus(fd: FormData) {
  const { payload, user } = await requireStaff()
  const id = String(fd.get('id') ?? '')
  const status = String(fd.get('status') ?? '') as Status
  if (!id || !STATUSES.includes(status)) return
  const order = await payload.findByID({ collection: 'orders', id, depth: 0, overrideAccess: true })
  if (order.status === status) return
  await payload.update({
    collection: 'orders',
    id,
    overrideAccess: true,
    data: { status, statusHistory: [...(order.statusHistory ?? []), { status, changedAt: new Date().toISOString(), changedBy: user.id, note: 'Updated from staff dashboard' }] },
  })
  revalidatePath('/staff')
}

export async function moderateReview(fd: FormData) {
  const { payload } = await requireStaff()
  const id = String(fd.get('id') ?? '')
  const status = String(fd.get('status') ?? '')
  if (!id || (status !== 'approved' && status !== 'rejected')) return
  await payload.update({ collection: 'reviews', id, overrideAccess: true, data: { status } })
  revalidatePath('/staff')
}

export async function restock(fd: FormData) {
  const { payload } = await requireStaff()
  const id = String(fd.get('id') ?? '')
  const qty = Math.max(0, Math.min(100000, Number(fd.get('quantity')) || 0))
  if (!id) return
  await payload.update({ collection: 'products', id, overrideAccess: true, data: { availableQuantity: qty, stockStatus: qty === 0 ? 'out-of-stock' : qty <= 5 ? 'low-stock' : 'available' } })
  revalidatePath('/staff')
}
