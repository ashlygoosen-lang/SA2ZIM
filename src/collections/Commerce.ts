import type { CollectionConfig } from 'payload'
import { isAdmin, ownDocuments, publicRead, serverOwnedField } from '@/access/commerce'
import { orderConfirmation, paymentReceipt, statusUpdate } from '@/lib/email/templates'

const currencyOptions = ['ZAR', 'USD', 'ZWG']

export const Addresses: CollectionConfig = {
  slug: 'addresses',
  admin: { group: 'Customers', useAsTitle: 'label' },
  access: { create: ownDocuments(), read: ownDocuments(), update: ownDocuments(), delete: ownDocuments() },
  hooks: {
    beforeChange: [({ data, req, operation }) => {
      if (operation === 'create' && req.user?.collection === 'users') data.customer = req.user.id
      return data
    }],
  },
  fields: [
    { name: 'customer', type: 'relationship', relationTo: 'users', required: true, index: true, access: { create: serverOwnedField, update: serverOwnedField } },
    { name: 'label', type: 'text', required: true },
    { name: 'recipientName', type: 'text', required: true },
    { name: 'recipientPhone', type: 'text', required: true },
    { name: 'province', type: 'text', required: true },
    { name: 'city', type: 'text', required: true, index: true },
    { name: 'addressLine', type: 'textarea', required: true },
    { name: 'collectionPoint', type: 'text' },
    { name: 'isDefault', type: 'checkbox', defaultValue: false },
  ],
}

export const Baskets: CollectionConfig = {
  slug: 'baskets',
  admin: { group: 'Sales', useAsTitle: 'id' },
  access: { create: ownDocuments(), read: ownDocuments(), update: ownDocuments(), delete: ownDocuments() },
  hooks: {
    beforeChange: [({ data, req, operation }) => {
      if (operation === 'create' && req.user?.collection === 'users') data.customer = req.user.id
      return data
    }],
  },
  fields: [
    { name: 'customer', type: 'relationship', relationTo: 'users', required: true, index: true, access: { create: serverOwnedField, update: serverOwnedField } },
    { name: 'status', type: 'select', defaultValue: 'active', options: ['active', 'converted', 'abandoned'], index: true },
    {
      name: 'items',
      type: 'array',
      fields: [
        { name: 'product', type: 'relationship', relationTo: 'products', required: true },
        { name: 'quantity', type: 'number', required: true, min: 1 },
      ],
    },
    { name: 'discountCode', type: 'text' },
  ],
}

export const Orders: CollectionConfig = {
  slug: 'orders',
  admin: {
    group: 'Sales',
    useAsTitle: 'orderNumber',
    defaultColumns: ['orderNumber', 'customerName', 'destinationCity', 'grandTotal', 'paymentStatus', 'status'],
  },
  access: {
    create: ({ req }) => req.context?.validatedCheckout === true,
    read: ({ req }) => {
      if (req.context?.validatedTracking === true || req.user?.collection === 'admins') return true
      if (req.user?.collection === 'users') return { customer: { equals: req.user.id } }
      return false
    },
    update: isAdmin,
    delete: isAdmin,
  },
  versions: { maxPerDoc: 50 },
  hooks: {
    afterChange: [({ doc, previousDoc, operation, req }) => {
      const send = async () => {
        let mail
        if (operation === 'create') mail = orderConfirmation(doc)
        else if (doc.paymentStatus === 'paid' && previousDoc?.paymentStatus !== 'paid') mail = paymentReceipt(doc)
        else if (doc.status !== previousDoc?.status) mail = statusUpdate(doc)
        if (mail) await req.payload.sendEmail({ to: doc.customerEmail, subject: mail.subject, html: mail.html })
      }
      send().catch((error) => req.payload.logger.error({ err: error, msg: 'Order email failed' }))
      return doc
    }],
  },
  fields: [
    { name: 'orderNumber', type: 'text', required: true, unique: true, index: true, access: { create: serverOwnedField, update: serverOwnedField } },
    { name: 'customer', type: 'relationship', relationTo: 'users', index: true, access: { create: serverOwnedField, update: serverOwnedField } },
    { name: 'customerName', type: 'text', required: true },
    { name: 'customerEmail', type: 'email', required: true },
    { name: 'customerPhone', type: 'text', required: true },
    { name: 'recipientName', type: 'text' },
    { name: 'recipientPhone', type: 'text' },
    { name: 'destinationCity', type: 'text', required: true, index: true },
    { name: 'deliveryAddress', type: 'textarea', required: true },
    { name: 'deliveryMethod', type: 'select', required: true, options: ['home-delivery', 'collection-point', 'partner-courier', 'bulk-business'] },
    {
      name: 'items',
      type: 'array',
      required: true,
      fields: [
        { name: 'product', type: 'relationship', relationTo: 'products' },
        { name: 'productName', type: 'text', required: true },
        { name: 'sku', type: 'text', required: true },
        { name: 'unitPrice', type: 'number', required: true, min: 0 },
        { name: 'purchaseCost', type: 'number', min: 0 },
        { name: 'quantity', type: 'number', required: true, min: 1 },
        { name: 'fulfilmentStatus', type: 'select', defaultValue: 'pending', options: ['pending', 'confirmed', 'unavailable', 'substituted', 'fulfilled'] },
      ],
    },
    {
      name: 'pricing',
      type: 'group',
      fields: [
        { name: 'currency', type: 'select', required: true, defaultValue: 'ZAR', options: currencyOptions },
        { name: 'exchangeRate', type: 'number', required: true, defaultValue: 1 },
        { name: 'subtotal', type: 'number', required: true, min: 0 },
        { name: 'serviceFee', type: 'number', required: true, min: 0 },
        { name: 'deliveryFee', type: 'number', required: true, min: 0 },
        { name: 'insurance', type: 'number', defaultValue: 0, min: 0 },
        { name: 'taxes', type: 'number', defaultValue: 0, min: 0 },
        { name: 'customsDuties', type: 'number', defaultValue: 0, min: 0 },
        { name: 'discount', type: 'number', defaultValue: 0, min: 0 },
        { name: 'grandTotal', type: 'number', required: true, min: 0 },
      ],
    },
    { name: 'grandTotal', type: 'number', required: true, min: 0, index: true, access: { create: serverOwnedField, update: serverOwnedField } },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'order-received',
      index: true,
      options: ['order-received', 'payment-verified', 'confirmed', 'shopping-in-progress', 'products-collected', 'products-checked', 'goods-packed', 'shipment-prepared', 'dispatched', 'customs-processing', 'arrived-zimbabwe', 'assigned-local-delivery', 'out-for-delivery', 'delivered', 'cancelled', 'returned', 'partially-fulfilled', 'awaiting-clarification'],
    },
    { name: 'paymentStatus', type: 'select', required: true, defaultValue: 'awaiting-payment', index: true, options: ['pending', 'awaiting-payment', 'processing', 'paid', 'failed', 'cancelled', 'partially-refunded', 'refunded', 'under-review'], access: { create: serverOwnedField, update: serverOwnedField } },
    { name: 'internalNotes', type: 'textarea', access: { read: serverOwnedField, create: serverOwnedField, update: serverOwnedField } },
    {
      name: 'statusHistory',
      type: 'array',
      fields: [
        { name: 'status', type: 'text', required: true },
        { name: 'changedAt', type: 'date', required: true },
        { name: 'changedBy', type: 'relationship', relationTo: 'admins' },
        { name: 'note', type: 'text' },
      ],
    },
  ],
}

export const Payments: CollectionConfig = {
  slug: 'payments',
  admin: { group: 'Finance', useAsTitle: 'transactionId', defaultColumns: ['transactionId', 'order', 'provider', 'amount', 'currency', 'status'] },
  access: { create: () => false, read: isAdmin, update: isAdmin, delete: () => false },
  fields: [
    { name: 'transactionId', type: 'text', required: true, unique: true, index: true },
    { name: 'order', type: 'relationship', relationTo: 'orders', required: true, index: true },
    { name: 'provider', type: 'select', required: true, options: ['paystack', 'payfast', 'peach-payments', 'paygate', 'ecocash', 'onemoney', 'innbucks', 'bank-transfer', 'unconfigured'] },
    { name: 'currency', type: 'select', required: true, options: currencyOptions },
    { name: 'amount', type: 'number', required: true, min: 0 },
    { name: 'status', type: 'select', required: true, defaultValue: 'pending', index: true, options: ['pending', 'awaiting-payment', 'processing', 'paid', 'failed', 'cancelled', 'partially-refunded', 'refunded', 'under-review'] },
    { name: 'gatewayReference', type: 'text', index: true },
    { name: 'verificationResult', type: 'json' },
    { name: 'idempotencyKey', type: 'text', required: true, unique: true, index: true },
    { name: 'processedWebhookIds', type: 'array', fields: [{ name: 'webhookId', type: 'text', required: true }, { name: 'processedAt', type: 'date', required: true }] },
  ],
}

export const DeliveryLocations: CollectionConfig = {
  slug: 'delivery-locations',
  admin: { group: 'Logistics', useAsTitle: 'name' },
  access: { read: publicRead, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: 'name', type: 'text', required: true, unique: true, index: true },
    { name: 'province', type: 'text', required: true },
    { name: 'deliveryFeeZAR', type: 'number', required: true, min: 0 },
    { name: 'collectionPoint', type: 'text' },
    { name: 'estimatedDays', type: 'number', required: true, min: 1 },
    { name: 'methods', type: 'select', hasMany: true, options: ['home-delivery', 'collection-point', 'partner-courier', 'bulk-business'] },
    { name: 'active', type: 'checkbox', defaultValue: true, index: true },
  ],
}
