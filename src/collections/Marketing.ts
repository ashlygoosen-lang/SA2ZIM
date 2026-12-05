import type { CollectionConfig } from 'payload'
import { isAdmin } from '@/access/commerce'

/** Ready-made grocery packages. The price is always computed from live product prices. */
export const Bundles: CollectionConfig = {
  slug: 'bundles',
  labels: { singular: 'Grocery package', plural: 'Grocery packages' },
  admin: { group: 'Catalogue', useAsTitle: 'name', defaultColumns: ['name', 'discountPercent', 'popular', 'active'] },
  access: { read: ({ req }) => (req.user?.collection === 'admins' ? true : { active: { equals: true } }), create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'slug', useAsSlug: 'name' },
    { name: 'tagline', type: 'text', admin: { description: 'e.g. “Essentials for 2–3 people”' } },
    { name: 'items', type: 'array', required: true, minRows: 1, fields: [
      { name: 'product', type: 'relationship', relationTo: 'products', required: true },
      { name: 'quantity', type: 'number', required: true, defaultValue: 1, min: 1, max: 50 },
    ] },
    { name: 'discountPercent', type: 'number', defaultValue: 0, min: 0, max: 50, admin: { description: 'Package saving applied to the total of its items.' } },
    { name: 'popular', type: 'checkbox', defaultValue: false },
    { name: 'sortOrder', type: 'number', defaultValue: 0 },
    { name: 'active', type: 'checkbox', defaultValue: true, index: true, admin: { position: 'sidebar' } },
  ],
}

export const Subscribers: CollectionConfig = {
  slug: 'subscribers',
  labels: { singular: 'Newsletter subscriber', plural: 'Newsletter subscribers' },
  admin: { group: 'Marketing', useAsTitle: 'email', defaultColumns: ['email', 'source', 'createdAt'] },
  access: { read: isAdmin, create: () => false, update: isAdmin, delete: isAdmin },
  fields: [
    { name: 'email', type: 'email', required: true, unique: true, index: true },
    { name: 'source', type: 'text', defaultValue: 'footer' },
  ],
}
