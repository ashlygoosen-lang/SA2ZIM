import type { Access, CollectionConfig } from 'payload'

const isPayloadAdmin: Access = ({ req }) => req.user?.collection === 'admins'

export const Admins: CollectionConfig = {
  slug: 'admins',
  access: {
    create: () => false,
    delete: isPayloadAdmin,
    read: isPayloadAdmin,
    update: isPayloadAdmin,
  },
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  fields: [
    {
      name: 'role',
      type: 'select',
      defaultValue: 'master-administrator',
      saveToJWT: true,
      options: [
        'master-administrator',
        'order-manager',
        'inventory-manager',
        'finance-manager',
        'logistics-manager',
        'customer-support',
      ],
    },
    { name: 'twoFactorRequired', type: 'checkbox', defaultValue: true },
  ],
  versions: false,
}
