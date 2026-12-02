import type { CollectionConfig } from 'payload'
import { isAdmin, ownDocuments, publicRead, serverOwnedField } from '@/access/commerce'

export const Suppliers: CollectionConfig = {
  slug: 'suppliers',
  admin: { group: 'Purchasing', useAsTitle: 'businessName' },
  access: { create: isAdmin, read: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: 'businessName', type: 'text', required: true },
    { name: 'contactPerson', type: 'text' },
    { name: 'phone', type: 'text' },
    { name: 'email', type: 'email' },
    { name: 'address', type: 'textarea' },
    { name: 'products', type: 'relationship', relationTo: 'products', hasMany: true },
    { name: 'outstandingBalance', type: 'number', defaultValue: 0 },
    { name: 'notes', type: 'textarea' },
  ],
}

export const InventoryMovements: CollectionConfig = {
  slug: 'inventory-movements',
  admin: { group: 'Inventory', useAsTitle: 'reference' },
  access: { create: isAdmin, read: isAdmin, update: () => false, delete: () => false },
  fields: [
    { name: 'reference', type: 'text', required: true, unique: true, index: true },
    { name: 'product', type: 'relationship', relationTo: 'products', required: true, index: true },
    { name: 'type', type: 'select', required: true, options: ['received', 'purchased', 'reserved', 'released', 'dispatched', 'damaged', 'returned', 'adjustment'] },
    { name: 'stockLocation', type: 'select', required: true, options: ['south-africa', 'reserved', 'being-purchased', 'in-transit', 'zimbabwe', 'damaged', 'returned'] },
    { name: 'quantity', type: 'number', required: true },
    { name: 'unitCost', type: 'number', min: 0 },
    { name: 'note', type: 'textarea' },
    { name: 'recordedBy', type: 'relationship', relationTo: 'admins', required: true },
  ],
}

export const PurchaseOrders: CollectionConfig = {
  slug: 'purchase-orders',
  admin: { group: 'Purchasing', useAsTitle: 'purchaseOrderNumber' },
  access: { create: isAdmin, read: isAdmin, update: isAdmin, delete: isAdmin },
  versions: { maxPerDoc: 30 },
  fields: [
    { name: 'purchaseOrderNumber', type: 'text', required: true, unique: true, index: true },
    { name: 'supplier', type: 'relationship', relationTo: 'suppliers', required: true },
    { name: 'status', type: 'select', required: true, defaultValue: 'draft', options: ['draft', 'confirmed', 'paid', 'partially-received', 'received', 'cancelled'] },
    { name: 'items', type: 'array', required: true, fields: [
      { name: 'product', type: 'relationship', relationTo: 'products', required: true },
      { name: 'quantity', type: 'number', required: true, min: 1 },
      { name: 'unitPrice', type: 'number', required: true, min: 0 },
      { name: 'receivedQuantity', type: 'number', defaultValue: 0, min: 0 },
    ] },
    { name: 'total', type: 'number', required: true, min: 0 },
    { name: 'notes', type: 'textarea' },
  ],
}

export const Shipments: CollectionConfig = {
  slug: 'shipments',
  admin: { group: 'Logistics', useAsTitle: 'shipmentNumber', defaultColumns: ['shipmentNumber', 'status', 'dispatchDate', 'estimatedArrival'] },
  access: { create: isAdmin, read: isAdmin, update: isAdmin, delete: isAdmin },
  versions: { maxPerDoc: 50 },
  fields: [
    { name: 'shipmentNumber', type: 'text', required: true, unique: true, index: true },
    { name: 'orders', type: 'relationship', relationTo: 'orders', hasMany: true, required: true },
    { name: 'transportCompany', type: 'text', required: true },
    { name: 'status', type: 'select', required: true, defaultValue: 'preparing', index: true, options: ['preparing', 'dispatched', 'border-processing', 'customs-processing', 'arrived-zimbabwe', 'local-delivery', 'completed'] },
    { name: 'dispatchDate', type: 'date' },
    { name: 'estimatedArrival', type: 'date' },
    { name: 'shipmentCost', type: 'number', min: 0 },
    { name: 'insuranceCost', type: 'number', min: 0 },
    { name: 'customsDocuments', type: 'upload', relationTo: 'media', hasMany: true },
    { name: 'notes', type: 'textarea' },
  ],
}

export const Promotions: CollectionConfig = {
  slug: 'promotions',
  admin: { group: 'Marketing', useAsTitle: 'name' },
  access: { read: publicRead, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'code', type: 'text', required: true, unique: true, index: true },
    { name: 'type', type: 'select', required: true, options: ['percentage', 'fixed', 'free-delivery', 'bundle'] },
    { name: 'value', type: 'number', min: 0 },
    { name: 'minimumOrderValue', type: 'number', min: 0 },
    { name: 'categories', type: 'relationship', relationTo: 'categories', hasMany: true },
    { name: 'startsAt', type: 'date', required: true },
    { name: 'endsAt', type: 'date', required: true },
    { name: 'active', type: 'checkbox', defaultValue: true, index: true },
  ],
}

export const SupportTickets: CollectionConfig = {
  slug: 'support-tickets',
  admin: { group: 'Customer Support', useAsTitle: 'ticketNumber' },
  access: { create: ownDocuments(), read: ownDocuments(), update: isAdmin, delete: isAdmin },
  hooks: {
    beforeChange: [({ data, req, operation }) => {
      if (operation === 'create' && req.user?.collection === 'users') {
        data.customer = req.user.id
        data.ticketNumber ||= `SUP-${Date.now()}`
      }
      return data
    }],
  },
  fields: [
    { name: 'ticketNumber', type: 'text', required: true, unique: true, index: true, access: { create: serverOwnedField, update: serverOwnedField } },
    { name: 'customer', type: 'relationship', relationTo: 'users', required: true, index: true, access: { create: serverOwnedField, update: serverOwnedField } },
    { name: 'order', type: 'relationship', relationTo: 'orders' },
    { name: 'category', type: 'select', required: true, options: ['order-enquiry', 'missing-product', 'damaged-product', 'delivery-delay', 'payment', 'return', 'other'] },
    { name: 'description', type: 'textarea', required: true },
    { name: 'attachments', type: 'upload', relationTo: 'media', hasMany: true },
    { name: 'priority', type: 'select', defaultValue: 'normal', options: ['low', 'normal', 'high', 'urgent'] },
    { name: 'status', type: 'select', defaultValue: 'open', index: true, options: ['open', 'in-progress', 'waiting-customer', 'resolved', 'closed'] },
    { name: 'assignedTo', type: 'relationship', relationTo: 'admins' },
    { name: 'responses', type: 'array', fields: [{ name: 'message', type: 'textarea', required: true }, { name: 'respondedAt', type: 'date', required: true }, { name: 'staff', type: 'relationship', relationTo: 'admins' }] },
  ],
}

export const Returns: CollectionConfig = {
  slug: 'returns',
  admin: { group: 'Customer Support', useAsTitle: 'returnNumber' },
  access: { create: ownDocuments(), read: ownDocuments(), update: isAdmin, delete: isAdmin },
  hooks: {
    beforeChange: [({ data, req, operation }) => {
      if (operation === 'create' && req.user?.collection === 'users') {
        data.customer = req.user.id
        data.returnNumber ||= `RET-${Date.now()}`
      }
      return data
    }],
  },
  fields: [
    { name: 'returnNumber', type: 'text', required: true, unique: true, index: true, access: { create: serverOwnedField, update: serverOwnedField } },
    { name: 'customer', type: 'relationship', relationTo: 'users', required: true, index: true, access: { create: serverOwnedField, update: serverOwnedField } },
    { name: 'order', type: 'relationship', relationTo: 'orders', required: true },
    { name: 'reason', type: 'select', required: true, options: ['damaged', 'incorrect', 'missing-parts', 'quality', 'other'] },
    { name: 'description', type: 'textarea', required: true },
    { name: 'evidence', type: 'upload', relationTo: 'media', hasMany: true },
    { name: 'status', type: 'select', required: true, defaultValue: 'requested', index: true, options: ['requested', 'under-review', 'approved', 'rejected', 'goods-received', 'refund-pending', 'refunded', 'closed'] },
    { name: 'refundAmount', type: 'number', min: 0 },
  ],
}

export const Expenses: CollectionConfig = {
  slug: 'expenses',
  admin: { group: 'Finance', useAsTitle: 'reference' },
  access: { create: isAdmin, read: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: 'reference', type: 'text', required: true, unique: true },
    { name: 'category', type: 'select', required: true, options: ['fuel', 'transport', 'warehouse', 'customs-clearing', 'packaging', 'staff', 'marketing', 'other'] },
    { name: 'date', type: 'date', required: true, index: true },
    { name: 'currency', type: 'select', required: true, options: ['ZAR', 'USD', 'ZWG'] },
    { name: 'amount', type: 'number', required: true, min: 0 },
    { name: 'exchangeRate', type: 'number', required: true, defaultValue: 1 },
    { name: 'paymentMethod', type: 'text' },
    { name: 'supportingDocuments', type: 'upload', relationTo: 'media', hasMany: true },
    { name: 'notes', type: 'textarea' },
  ],
}

export const AuditLogs: CollectionConfig = {
  slug: 'audit-logs',
  admin: { group: 'System', useAsTitle: 'action' },
  access: { create: () => false, read: isAdmin, update: () => false, delete: () => false },
  fields: [
    { name: 'action', type: 'text', required: true, index: true },
    { name: 'actor', type: 'relationship', relationTo: ['admins', 'users'] },
    { name: 'collectionName', type: 'text', required: true, index: true },
    { name: 'documentId', type: 'text', required: true, index: true },
    { name: 'before', type: 'json' },
    { name: 'after', type: 'json' },
    { name: 'ipAddress', type: 'text' },
  ],
}
