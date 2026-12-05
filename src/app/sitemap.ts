import type { MetadataRoute } from 'next'
import config from '@payload-config'
import { getPayload } from 'payload'
import { siteURL } from '@/lib/site'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteURL()
  const entries: MetadataRoute.Sitemap = [{ url: base, changeFrequency: 'daily', priority: 1 }, ...['contact', 'about', 'delivery', 'returns', 'faq', 'privacy', 'terms'].map((path) => ({ url: `${base}/${path}`, priority: 0.4 }))]
  try {
    const payload = await getPayload({ config })
    const [products, categories] = await Promise.all([
      payload.find({ collection: 'products', depth: 0, limit: 5000, pagination: false, select: { slug: true, updatedAt: true } }),
      payload.find({ collection: 'categories', depth: 0, limit: 500, pagination: false, select: { slug: true, updatedAt: true } }),
    ])
    for (const c of categories.docs) entries.push({ url: `${base}/category/${c.slug}`, lastModified: c.updatedAt, priority: 0.7 })
    for (const p of products.docs) entries.push({ url: `${base}/product/${p.slug}`, lastModified: p.updatedAt, priority: 0.8 })
  } catch { /* database unavailable: serve static entries */ }
  return entries
}
