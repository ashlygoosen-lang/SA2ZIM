import 'server-only'

import config from '@payload-config'
import { getPayload, type Where } from 'payload'
import type { Category, Product } from '@/payload-types'

export type Card = {
  id: string
  slug: string
  name: string
  brand?: string
  category: string
  categorySlug?: string
  price: number
  old?: number
  image: string
  rating: number
  ratingCount: number
  available: boolean
  label: string
}

export const PLACEHOLDER = '/assets/placeholder.svg'
const artFor = (name?: string) => {
  const map: Array<[RegExp, string]> = [[/groc|pantry|food/i, 'groceries'], [/bever|drink|juice|coffee|tea/i, 'beverages'], [/snack|sweet|chocolate|biltong/i, 'snacks'], [/health|beauty|care/i, 'health'], [/house|clean|home/i, 'household'], [/baby|kid|child/i, 'baby'], [/electr|phone|tech|power/i, 'electronics'], [/hardware|tool|build|paint/i, 'hardware']]
  const hit = name ? map.find(([re]) => re.test(name)) : undefined
  return hit ? `/assets/prod-${hit[1]}.svg` : PLACEHOLDER
}
const url = (m: unknown, fallback = PLACEHOLDER) => (typeof m === 'object' && m && 'url' in m && (m as { url?: string | null }).url ? ((m as { url: string }).url) : fallback)

export function toCard(p: Product): Card {
  const cat = typeof p.category === 'object' ? (p.category as Category) : null
  const available = p.importEligibility === 'eligible' && p.stockStatus !== 'out-of-stock' && p.stockStatus !== 'discontinued'
  return {
    id: String(p.id),
    slug: p.slug ?? String(p.id),
    name: p.name,
    brand: p.brand ?? undefined,
    category: cat?.name ?? 'Other',
    categorySlug: cat?.slug ?? undefined,
    price: p.sellingPrice,
    old: p.compareAtPrice ?? undefined,
    image: url(p.images?.[0], artFor(cat?.name)),
    rating: p.ratingAverage ?? 0,
    ratingCount: p.ratingCount ?? 0,
    available,
    label: p.importEligibility !== 'eligible' ? 'Currently unavailable' : p.stockStatus === 'supplier-purchase' ? 'Bought for you in SA' : p.stockStatus === 'low-stock' ? 'Low stock' : p.stockStatus === 'out-of-stock' ? 'Out of stock' : 'In stock',
  }
}

export async function getCategories() {
  const payload = await getPayload({ config })
  return (await payload.find({ collection: 'categories', depth: 0, limit: 100, sort: 'name', where: { active: { equals: true } } })).docs
}

export async function getCategory(slug: string) {
  const payload = await getPayload({ config })
  return (await payload.find({ collection: 'categories', depth: 1, limit: 1, where: { slug: { equals: slug } } })).docs[0] ?? null
}

export async function getProduct(slug: string) {
  const payload = await getPayload({ config })
  return (await payload.find({ collection: 'products', depth: 2, limit: 1, where: { slug: { equals: slug } } })).docs[0] ?? null
}

export async function listProducts(opts: { categoryId?: string | number; q?: string; sort?: string; limit?: number; page?: number; excludeId?: string | number; ids?: Array<string | number> } = {}) {
  const payload = await getPayload({ config })
  const and: Array<Record<string, unknown>> = []
  if (opts.categoryId) and.push({ category: { equals: opts.categoryId } })
  if (opts.ids) and.push({ id: { in: opts.ids } })
  if (opts.excludeId) and.push({ id: { not_equals: opts.excludeId } })
  if (opts.q) and.push({ or: [{ name: { like: opts.q } }, { brand: { like: opts.q } }, { description: { like: opts.q } }, { sku: { like: opts.q } }] })
  const sorts: Record<string, string> = { popular: '-popularity', 'price-asc': 'sellingPrice', 'price-desc': '-sellingPrice', newest: '-createdAt', rating: '-ratingAverage' }
  return payload.find({
    collection: 'products',
    depth: 1,
    limit: opts.limit ?? 24,
    page: opts.page ?? 1,
    sort: sorts[opts.sort ?? ''] ?? '-featured',
    where: and.length ? ({ and } as Where) : undefined,
  })
}
