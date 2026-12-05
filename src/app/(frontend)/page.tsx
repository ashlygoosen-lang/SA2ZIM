import { connection } from 'next/server'
import config from '@payload-config'
import { getPayload } from 'payload'
import { appAuth } from '@/lib/app-auth'
import { siteURL } from '@/lib/site'
import Storefront, { type StoreCategory, type StoreCity, type StorePackage, type StoreProduct, type StoreReview } from '@/components/Storefront'
import { SiteFooter } from '@/components/site/SiteFooter'
import { whatsappLink } from '@/lib/contact'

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

const categoryArt: Array<[RegExp, string]> = [
  [/groc|pantry|food/i, 'groceries'], [/bever|drink|juice|coffee|tea/i, 'beverages'], [/snack|sweet|chocolate|biltong/i, 'snacks'],
  [/health|beauty|care/i, 'health'], [/house|clean|home/i, 'household'], [/baby|kid|child/i, 'baby'],
  [/electr|phone|tech|power/i, 'electronics'], [/hardware|tool|build|paint/i, 'hardware'],
]
function mediaURL(value: string | MediaDoc | null | undefined, categoryName?: string) {
  if (typeof value === 'object' && value?.url) return value.url
  const hit = categoryName ? categoryArt.find(([re]) => re.test(categoryName)) : undefined
  return hit ? `/assets/prod-${hit[1]}.svg` : '/assets/placeholder.svg'
}

function categoryImage(category: CategoryDoc) {
  if (typeof category.image === 'object' && category.image?.url) return category.image.url
  const hit = categoryArt.find(([re]) => re.test(category.name))
  return hit ? `/assets/cat-${hit[1]}.svg` : '/assets/placeholder.svg'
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
        payload.find({ collection: 'bundles', overrideAccess: false, depth: 1, limit: 6, sort: 'sortOrder' }),
        payload.find({ collection: 'delivery-locations', overrideAccess: false, depth: 0, limit: 20, sort: 'deliveryFeeZAR', where: { active: { equals: true } } }),
        payload.find({ collection: 'reviews', overrideAccess: false, depth: 1, limit: 6, sort: '-createdAt', where: { and: [{ status: { equals: 'approved' } }, { rating: { greater_than_equal: 4 } }] } }),
      ])
    })(),
    new Promise<null>((resolve) => setTimeout(() => resolve(null), 4500)),
  ])
  const productDocs = results?.[0].docs ?? []
  const categoryDocs = results?.[1].docs ?? []

  const packages: StorePackage[] = (results?.[2].docs ?? [])
    .map((b) => {
      const items = (b.items ?? [])
        .map((i) => ({ product: typeof i.product === 'object' ? i.product : null, quantity: i.quantity }))
        .filter((i): i is { product: NonNullable<typeof i.product>; quantity: number } => Boolean(i.product && i.product.importEligibility === 'eligible' && i.product.stockStatus !== 'out-of-stock'))
      const original = items.reduce((sum, i) => sum + i.product.sellingPrice * i.quantity, 0)
      const price = Math.round(original * (1 - (b.discountPercent ?? 0) / 100) * 100) / 100
      return { id: String(b.id), name: b.name, tagline: b.tagline ?? '', price, original, popular: Boolean(b.popular), items: items.map((i) => ({ productId: String(i.product.id), name: i.product.name, quantity: i.quantity })) }
    })
    .filter((p) => p.items.length > 0)

  const cities: StoreCity[] = (results?.[3].docs ?? []).map((l) => ({ name: l.name, fee: l.deliveryFeeZAR, days: l.estimatedDays ?? 0, doorstep: (l.methods ?? []).includes('home-delivery') }))

  const reviews: StoreReview[] = (results?.[4].docs ?? []).map((r) => ({
    id: String(r.id), rating: r.rating, title: r.title, body: r.body, author: r.authorName,
    product: typeof r.product === 'object' ? r.product.name : 'a product', slug: typeof r.product === 'object' ? r.product.slug ?? '' : '',
  }))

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
    image: mediaURL(product.images?.[0], typeof product.category === 'object' && product.category ? product.category.name : undefined),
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
    image: categoryImage(category),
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
        packages={packages}
        cities={cities}
        reviews={reviews}
        whatsappHref={whatsappLink()}
      />
      <SiteFooter />
    </>
  )
}
