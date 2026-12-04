import type { CollectionConfig } from 'payload'
import { isAdmin, publicRead } from '@/access/commerce'

export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: { group: 'Catalogue', useAsTitle: 'name', defaultColumns: ['name', 'active', 'updatedAt'] },
  access: { read: publicRead, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'slug', useAsSlug: 'name' },
    { name: 'description', type: 'textarea' },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'active', type: 'checkbox', defaultValue: true, index: true, admin: { position: 'sidebar' } },
  ],
}

export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    group: 'Catalogue',
    useAsTitle: 'name',
    defaultColumns: ['name', 'sku', 'category', 'sellingPrice', 'availableQuantity', 'stockStatus'],
  },
  access: {
    read: ({ req }) => req.user?.collection === 'admins' ? true : { active: { equals: true } },
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  fields: [
    { name: 'name', type: 'text', required: true, index: true },
    { name: 'slug', type: 'slug', useAsSlug: 'name' },
    { name: 'sku', type: 'text', required: true, unique: true, index: true },
    { name: 'barcode', type: 'text', index: true },
    { name: 'brand', type: 'text', index: true },
    { name: 'category', type: 'relationship', relationTo: 'categories', required: true, index: true },
    { name: 'description', type: 'textarea', required: true },
    { name: 'images', type: 'upload', relationTo: 'media', hasMany: true },
    {
      type: 'row',
      fields: [
        { name: 'purchasePrice', type: 'number', min: 0, admin: { description: 'Internal South African cost in ZAR.' } },
        { name: 'sellingPrice', type: 'number', required: true, min: 0 },
        { name: 'compareAtPrice', type: 'number', min: 0 },
        { name: 'discountPercent', type: 'number', min: 0, max: 100 },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'weightKg', type: 'number', min: 0 },
        { name: 'lengthCm', type: 'number', min: 0 },
        { name: 'widthCm', type: 'number', min: 0 },
        { name: 'heightCm', type: 'number', min: 0 },
      ],
    },
    { name: 'availableQuantity', type: 'number', defaultValue: 0, min: 0, index: true },
    { name: 'reservedQuantity', type: 'number', defaultValue: 0, min: 0 },
    {
      name: 'stockStatus',
      type: 'select',
      required: true,
      defaultValue: 'available',
      index: true,
      options: ['available', 'low-stock', 'out-of-stock', 'supplier-purchase', 'discontinued'],
    },
    { name: 'fulfilmentModel', type: 'select', required: true, defaultValue: 'held-stock', options: ['held-stock', 'supplier-purchase'] },
    { name: 'taxClassification', type: 'select', defaultValue: 'standard', options: ['standard', 'zero-rated', 'exempt'] },
    {
      name: 'importEligibility',
      type: 'select',
      defaultValue: 'requires-review',
      options: ['eligible', 'restricted', 'prohibited', 'requires-review'],
      admin: { description: 'Products are never assumed importable without review.' },
    },
    { name: 'importNotes', type: 'textarea' },
    { name: 'popularity', type: 'number', defaultValue: 0, min: 0 },
    { name: 'ratingAverage', type: 'number', defaultValue: 0, min: 0, max: 5, admin: { readOnly: true, position: 'sidebar' } },
    { name: 'ratingCount', type: 'number', defaultValue: 0, min: 0, admin: { readOnly: true, position: 'sidebar' } },
    { name: 'seoTitle', type: 'text', maxLength: 70, admin: { description: 'Optional search-result title.' } },
    { name: 'seoDescription', type: 'textarea', maxLength: 170, admin: { description: 'Optional search-result description.' } },
    { name: 'featured', type: 'checkbox', defaultValue: false, index: true },
    { name: 'active', type: 'checkbox', defaultValue: true, index: true, admin: { position: 'sidebar' } },
  ],
}
