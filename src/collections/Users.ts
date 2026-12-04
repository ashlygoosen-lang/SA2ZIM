import type { CollectionConfig } from 'payload'
import { ownDocuments } from '@/access/commerce'
import { emailEnabled } from '@/lib/email/resend'
import { passwordReset, verifyEmail } from '@/lib/email/templates'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: {
    tokenExpiration: 60 * 60 * 24 * 7,
    verify: {
      generateEmailHTML: (args) => verifyEmail(String(args?.token ?? ''), (args?.user as { fullName?: string } | undefined)?.fullName).html,
      generateEmailSubject: () => 'Verify your SA2ZIM email',
    },
    forgotPassword: {
      generateEmailHTML: (args) => passwordReset(String(args?.token ?? '')).html,
      generateEmailSubject: () => 'Reset your SA2ZIM password',
    },
  },
  hooks: {
    // Without an email provider nobody could ever verify, so accounts are verified on creation.
    beforeChange: [({ data, operation }) => {
      if (operation === 'create' && !emailEnabled()) data._verified = true
      return data
    }],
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
    { name: 'wishlist', type: 'relationship', relationTo: 'products', hasMany: true },
    { name: 'twoFactorEnabled', type: 'checkbox', defaultValue: false },
  ],
}
