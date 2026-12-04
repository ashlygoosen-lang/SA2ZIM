import { connection } from 'next/server'
import config from '@payload-config'
import { getPayload } from 'payload'
import { appAuth } from '@/lib/app-auth'
import { siteURL } from '@/lib/site'
import Storefront, { type StoreCategory, type StoreProduct } from '@/components/Storefront'

type MediaDoc = { url?: string | null }
type CategoryDoc = { id: string | number; name: string; image?: string | MediaDoc | null }
type ProductDoc = {
  id: string | number
  slug: string
  ratingAverage?: number | null
  ratingCount?: number | null
  name: string
  category?: string | CategoryDoc | null
  sellingPrice: number
  compareAtPrice?: number | null
  discountPercent?: number | null
  featured?: boolean | null
  stockStatus: string
  importEligibility?: string | null
  images?: Array<string | MediaDoc> | null
}

function mediaURL(value: string | MediaDoc | null | undefined) {
  if (typeof value === 'object' && value?.url) return value.url
  return '/assets/placeholder.svg'
}

export default async function HomePage({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  const { view } = await searchParams
  const initialView = view === 'track' || view === 'shop' || view === 'wholesale' ? view : 'home'
  // Product pricing and availability are operational data and intentionally render
  // at request time so a later visitor sees the latest verified catalogue state.
  await connection()
  const results = await Promise.race([
    (async () => {
      const payload = await getPayload({ config })
      return Promise.all([
        payload.find({
          collection: 'products',
          overrideAccess: false,
          depth: 1,
          limit: 100,
          sort: '-featured,-popularity,name',
        }),
        payload.find({
          collection: 'categories',
          overrideAccess: false,
          depth: 1,
          limit: 50,
          sort: 'name',
          where: { active: { equals: true } },
        }),
      ])
    })(),
    new Promise<null>((resolve) => setTimeout(() => resolve(null), 4500)),
  ])
  const productDocs = results?.[0].docs ?? []
  const categoryDocs = results?.[1].docs ?? []

  const products: StoreProduct[] = (productDocs as unknown as ProductDoc[]).map((product) => ({
    id: String(product.id),
    slug: product.slug,
    rating: product.ratingAverage ?? undefined,
    ratingCount: product.ratingCount ?? undefined,
    name: product.name,
    category: typeof product.category === 'object' && product.category ? product.category.name : 'Other',
    price: product.sellingPrice,
    old: product.compareAtPrice ?? undefined,
    tag: product.discountPercent ? `${product.discountPercent}% off` : product.featured ? 'Featured' : undefined,
    image: mediaURL(product.images?.[0]),
    available: product.importEligibility === 'eligible' && product.stockStatus !== 'out-of-stock',
    availabilityLabel: product.importEligibility !== 'eligible'
      ? 'Import eligibility review'
      : product.stockStatus === 'supplier-purchase'
        ? 'Supplier availability check'
        : product.stockStatus.replaceAll('-', ' '),
  }))

  const categories: StoreCategory[] = (categoryDocs as unknown as CategoryDoc[]).map((category) => ({
    id: String(category.id),
    name: category.name,
    image: mediaURL(category.image),
  }))

  const user = await appAuth.currentUser().catch(() => null)
  const jsonLd = { '@context': 'https://schema.org', '@type': 'Store', name: 'SA2ZIM', url: siteURL(), description: 'South African products delivered across Zimbabwe.', areaServed: 'ZW' }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Storefront
        initialProducts={products}
        initialCategories={categories}
        initialView={initialView}
        initialWishlist={user ? (user.wishlist ?? []).map((w) => String(typeof w === 'object' ? w.id : w)) : null}
        customer={user ? { fullName: user.fullName, email: user.email, phone: user.phone } : null}
      />
    </>
  )
}
