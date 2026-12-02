'use server'

import config from '@payload-config'
import { getPayload } from 'payload'

export type TrackingResult =
  | {
      found: true
      orderNumber: string
      destination: string
      status: string
      paymentStatus: string
      history: Array<{ status: string; changedAt: string; note?: string | null }>
    }
  | { found: false; error: string }

export async function trackOrder(orderNumberInput: string, emailInput: string): Promise<TrackingResult> {
  const orderNumber = orderNumberInput.trim().toUpperCase().slice(0, 40)
  const email = emailInput.trim().toLowerCase().slice(0, 180)
  if (!orderNumber || !email) return { found: false, error: 'Enter both your order number and checkout email.' }

  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'orders',
    overrideAccess: false,
    context: { validatedTracking: true },
    depth: 0,
    limit: 1,
    where: {
      and: [
        { orderNumber: { equals: orderNumber } },
        { customerEmail: { equals: email } },
      ],
    },
  })
  const order = result.docs[0]
  if (!order) return { found: false, error: 'No matching order was found. Check the reference and email.' }

  return {
    found: true,
    orderNumber: order.orderNumber,
    destination: order.destinationCity,
    status: order.status,
    paymentStatus: order.paymentStatus,
    history: (order.statusHistory ?? []).map((entry) => ({
      status: entry.status,
      changedAt: entry.changedAt,
      note: entry.note,
    })),
  }
}
