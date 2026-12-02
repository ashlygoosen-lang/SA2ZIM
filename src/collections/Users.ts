import type { CollectionConfig } from 'payload'
import { ownDocuments } from '@/access/commerce'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: {
    tokenExpiration: 60 * 60 * 24 * 7,
    verify: true,
    forgotPassword: {
      generateEmailHTML: (args) =>
        `<p>Use this secure token in the SA2ZIM password reset screen:</p><p><strong>${args?.token ?? ''}</strong></p>`,
      generateEmailSubject: () => 'Reset your SA2ZIM password',
    },
  },
  admin: {
    group: 'Customers',
    useAsTitle: 'email',
  },
  access: {
    create: () => true,
    read: ownDocuments('id'),
    update: ownDocuments('id'),
    delete: ownDocuments('id'),
  },
  fields: [
    { name: 'fullName', type: 'text', required: true },
    { name: 'phone', type: 'text', required: true },
    {
      name: 'accountType',
      type: 'select',
      defaultValue: 'customer',
      options: ['customer', 'wholesale', 'driver'],
      access: { create: () => false, update: ({ req }) => req.user?.collection === 'admins' },
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'active',
      options: ['pending-verification', 'active', 'suspended'],
      access: { create: () => false, update: ({ req }) => req.user?.collection === 'admins' },
    },
    { name: 'loyaltyPoints', type: 'number', defaultValue: 0, access: { create: () => false, update: ({ req }) => req.user?.collection === 'admins' } },
    { name: 'twoFactorEnabled', type: 'checkbox', defaultValue: false },
  ],
}
