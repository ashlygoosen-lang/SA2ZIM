import path from 'path'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { en as adminLanguage } from '@payloadcms/translations/languages/en'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import { Admins } from './collections/Admins'
import { Media } from './collections/Media'
import { Folders } from './collections/Folders'
import { Tags } from './collections/Tags'
import { Users } from './collections/Users'
import { Reviews } from './collections/Reviews'
import { Bundles, Subscribers } from './collections/Marketing'
import { emailEnabled, resendAdapter } from './lib/email/resend'
import { Categories, Products } from './collections/Catalog'
import { Addresses, Baskets, DeliveryLocations, Orders, Payments } from './collections/Commerce'
import {
  AuditLogs,
  Expenses,
  InventoryMovements,
  Promotions,
  PurchaseOrders,
  Returns,
  Shipments,
  Suppliers,
  SupportTickets,
} from './collections/Operations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Origins allowed to use cookie auth (CSRF) and CORS: the public URL, Railway's domain,
// and any extra comma-separated origins in ALLOWED_ORIGINS (e.g. a custom domain).
const allowedOrigins = [
  process.env.NEXT_PUBLIC_SITE_URL,
  process.env.RAILWAY_PUBLIC_DOMAIN ? `https://${process.env.RAILWAY_PUBLIC_DOMAIN}` : undefined,
  ...(process.env.ALLOWED_ORIGINS?.split(',') ?? []),
]
  .map((o) => o?.trim().replace(/\/$/, ''))
  .filter((o): o is string => Boolean(o))

export default buildConfig({
  csrf: allowedOrigins,
  cors: allowedOrigins,
  secret: process.env.PAYLOAD_SECRET || '',
  serverURL: process.env.NEXT_PUBLIC_SITE_URL || undefined,
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
    // Schema is managed through committed migrations (src/migrations), run on deploy.
    push: false,
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  editor: lexicalEditor(),
  email: emailEnabled() ? resendAdapter : undefined,
  admin: {
    user: Admins.slug,
    constrainWidth: true,
    dashboard: {
      widgets: [],
      defaultLayout: [
        { widgetSlug: 'activity', width: 'full' },
        { widgetSlug: 'collections', width: 'full' },
      ],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  i18n: {
    fallbackLanguage: 'en',
    supportedLanguages: { en: adminLanguage },
  },
  collections: [
    Admins,
    Users,
    Media,
    Folders,
    Tags,
    Categories,
    Products,
    Reviews,
    Bundles,
    Subscribers,
    Addresses,
    Baskets,
    Orders,
    Payments,
    DeliveryLocations,
    Suppliers,
    PurchaseOrders,
    InventoryMovements,
    Shipments,
    Promotions,
    SupportTickets,
    Returns,
    Expenses,
    AuditLogs,
  ],
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  localization: {
    locales: [{ code: 'en', label: 'English' }],
    fallback: true,
    defaultLocale: 'en',
  },
})
