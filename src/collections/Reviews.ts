import type { CollectionConfig } from 'payload'
import type { FieldAccess } from 'payload'
import { isAdmin } from '@/access/commerce'

// Writable only by our own review server action (or staff).
const serverOwnedField: FieldAccess = ({ req }) => req.user?.collection === 'admins' || req.context?.validatedReview === true

async function recompute(productId: string | number, req: import('payload').PayloadRequest) {
  const payload = req.payload
  const { docs } = await payload.find({
    collection: 'reviews',
    overrideAccess: true,
    depth: 0,
    limit: 1000,
    pagination: false,
    req, // same transaction as the review being saved
    where: { and: [{ product: { equals: productId } }, { status: { equals: 'approved' } }] },
  })
  const count = docs.length
  const avg = count ? Math.round((docs.reduce((s, r) => s + r.rating, 0) / count) * 10) / 10 : 0
  await payload.update({ collection: 'products', id: productId, overrideAccess: true, data: { ratingAverage: avg, ratingCount: count }, req })
}

export const Reviews: CollectionConfig = {
  slug: 'reviews',
  admin: { group: 'Catalogue', useAsTitle: 'title', defaultColumns: ['title', 'product', 'rating', 'status', 'createdAt'] },
  access: {
    read: ({ req }) => (req.user?.collection === 'admins' ? true : { status: { equals: 'approved' } }),
    create: ({ req }) => req.context?.validatedReview === true || req.user?.collection === 'admins',
    update: isAdmin,
    delete: isAdmin,
  },
  hooks: {
    afterChange: [async ({ doc, req }) => { await recompute(typeof doc.product === 'object' ? doc.product.id : doc.product, req) }],
    afterDelete: [async ({ doc, req }) => { await recompute(typeof doc.product === 'object' ? doc.product.id : doc.product, req) }],
  },
  fields: [
    { name: 'product', type: 'relationship', relationTo: 'products', required: true, index: true },
    { name: 'customer', type: 'relationship', relationTo: 'users', required: true, index: true, access: { create: serverOwnedField, update: serverOwnedField } },
    { name: 'authorName', type: 'text', required: true },
    { name: 'rating', type: 'number', required: true, min: 1, max: 5 },
    { name: 'title', type: 'text', required: true, maxLength: 120 },
    { name: 'body', type: 'textarea', required: true, maxLength: 2000 },
    { name: 'verifiedPurchase', type: 'checkbox', defaultValue: false, access: { create: serverOwnedField, update: serverOwnedField } },
    { name: 'status', type: 'select', defaultValue: 'pending', index: true, options: ['pending', 'approved', 'rejected'], admin: { position: 'sidebar' }, access: { create: serverOwnedField, update: ({ req }) => req.user?.collection === 'admins' } },
  ],
}
