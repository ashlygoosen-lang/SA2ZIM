'use server'

import config from '@payload-config'
import { revalidatePath } from 'next/cache'
import { getPayload } from 'payload'
import { appAuth } from '@/lib/app-auth'

const idOf = (v: unknown) => (typeof v === 'object' && v ? String((v as { id: string | number }).id) : String(v))

export async function toggleWishlist(productId: string): Promise<{ ok: boolean; saved?: boolean }> {
  const user = await appAuth.currentUser()
  if (!user) return { ok: false }
  const payload = await getPayload({ config })
  const current = (user.wishlist ?? []).map(idOf)
  const saved = !current.includes(productId)
  const next = saved ? [...current, productId] : current.filter((id) => id !== productId)
  await payload.update({ collection: 'users', id: user.id, overrideAccess: true, data: { wishlist: next.map(Number) } })
  revalidatePath('/account/wishlist')
  return { ok: true, saved }
}

export type ReviewResult = { ok: true } | { ok: false; error: string }

export async function submitReview(formData: FormData): Promise<ReviewResult> {
  const user = await appAuth.currentUser()
  if (!user) return { ok: false, error: 'Please sign in to leave a review.' }
  const productId = String(formData.get('productId') ?? '')
  const rating = Number(formData.get('rating'))
  const title = String(formData.get('title') ?? '').trim().slice(0, 120)
  const body = String(formData.get('body') ?? '').trim().slice(0, 2000)
  if (!productId || !Number.isInteger(rating) || rating < 1 || rating > 5 || !title || body.length < 10) {
    return { ok: false, error: 'Add a rating, a short title and at least a sentence of feedback.' }
  }
  const payload = await getPayload({ config })
  const existing = await payload.find({ collection: 'reviews', overrideAccess: true, limit: 1, where: { and: [{ product: { equals: productId } }, { customer: { equals: user.id } }] } })
  if (existing.docs.length) return { ok: false, error: 'You have already reviewed this product.' }
  const purchases = await payload.find({
    collection: 'orders',
    overrideAccess: true,
    limit: 1,
    depth: 0,
    where: { and: [{ customer: { equals: user.id } }, { 'items.product': { equals: productId } }, { paymentStatus: { equals: 'paid' } }] },
  })
  await payload.create({
    collection: 'reviews',
    overrideAccess: false,
    user,
    context: { validatedReview: true },
    data: { product: Number(productId), customer: user.id, authorName: user.fullName, rating, title, body, verifiedPurchase: purchases.docs.length > 0, status: 'pending' },
  })
  return { ok: true }
}

export type SubscribeResult = { ok: boolean; message: string }

export async function subscribe(formData: FormData): Promise<SubscribeResult> {
  // Honeypot: real visitors never fill this hidden field.
  if (String(formData.get('company') ?? '')) return { ok: true, message: 'Thanks for subscribing!' }
  const email = String(formData.get('email') ?? '').trim().toLowerCase().slice(0, 200)
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { ok: false, message: 'Please enter a valid email address.' }
  const payload = await getPayload({ config })
  try {
    const existing = await payload.find({ collection: 'subscribers', overrideAccess: true, limit: 1, depth: 0, where: { email: { equals: email } } })
    if (!existing.docs.length) await payload.create({ collection: 'subscribers', overrideAccess: true, data: { email, source: 'footer' } })
  } catch {
    return { ok: false, message: 'Something went wrong. Please try again.' }
  }
  return { ok: true, message: 'You’re on the list — thank you!' }
}
