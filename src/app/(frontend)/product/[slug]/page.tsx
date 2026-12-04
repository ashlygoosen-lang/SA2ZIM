import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import config from '@payload-config'
import { getPayload } from 'payload'
import { appAuth } from '@/lib/app-auth'
import { getProduct, listProducts, toCard, PLACEHOLDER } from '@/lib/catalog'
import { money, siteURL } from '@/lib/site'
import { AddToBasket } from '@/components/site/AddToBasket'
import { ProductGrid } from '@/components/site/ProductGrid'
import { ReviewForm } from '@/components/site/ReviewForm'
import { SiteShell } from '@/components/site/SiteShell'
import { WishlistButton } from '@/components/site/WishlistButton'
import type { Category } from '@/payload-types'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await connection()
  const product = await getProduct((await params).slug)
  if (!product) return { title: 'Product not found' }
  const description = product.seoDescription || product.description.slice(0, 160)
  const image = typeof product.images?.[0] === 'object' ? product.images[0]?.url : undefined
  return {
    title: product.seoTitle || `${product.name} | SA2ZIM`,
    description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: { title: product.name, description, images: image ? [image] : undefined, type: 'website' },
  }
}

export default async function ProductPage({ params }: Props) {
  await connection()
  const product = await getProduct((await params).slug)
  if (!product) notFound()
  const card = toCard(product)
  const category = typeof product.category === 'object' ? (product.category as Category) : null
  const user = await appAuth.currentUser().catch(() => null)
  const payload = await getPayload({ config })
  const [reviews, related] = await Promise.all([
    payload.find({ collection: 'reviews', depth: 0, limit: 20, sort: '-createdAt', where: { and: [{ product: { equals: product.id } }, { status: { equals: 'approved' } }] } }),
    category ? listProducts({ categoryId: category.id, excludeId: product.id, limit: 4, sort: 'popular' }) : Promise.resolve({ docs: [] }),
  ])
  const images = (product.images ?? []).map((m) => (typeof m === 'object' && m?.url ? m.url : null)).filter(Boolean) as string[]
  if (!images.length) images.push(PLACEHOLDER)
  const saved = (user?.wishlist ?? []).some((w) => String(typeof w === 'object' ? w.id : w) === String(product.id))
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.sku,
    brand: product.brand ? { '@type': 'Brand', name: product.brand } : undefined,
    description: product.description,
    image: images.map((i) => (i.startsWith('http') ? i : `${siteURL()}${i}`)),
    aggregateRating: product.ratingCount ? { '@type': 'AggregateRating', ratingValue: product.ratingAverage, reviewCount: product.ratingCount } : undefined,
    offers: { '@type': 'Offer', url: `${siteURL()}/product/${product.slug}`, priceCurrency: 'ZAR', price: product.sellingPrice, availability: card.available ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock' },
  }

  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="mx-auto max-w-6xl px-5 py-8">
        <nav className="mb-5 text-sm text-zinc-500" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / {category && <><Link href={`/category/${category.slug}`}>{category.name}</Link> / </>}<span className="text-zinc-800">{product.name}</span>
        </nav>
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-[#dfe6df] bg-[#eef5ef]">
              <Image src={images[0]} alt={product.name} fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
            {images.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-3">
                {images.slice(1, 5).map((src) => <div key={src} className="relative aspect-square overflow-hidden rounded-lg border border-[#dfe6df]"><Image src={src} alt="" fill sizes="120px" className="object-cover" /></div>)}
              </div>
            )}
          </div>
          <div>
            {product.brand && <p className="text-sm font-bold uppercase tracking-wider text-[#16834A]">{product.brand}</p>}
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#0a3f29]">{product.name}</h1>
            {card.ratingCount > 0 && <p className="mt-2 text-amber-600">★ {card.rating.toFixed(1)} <a href="#reviews" className="text-sm text-zinc-500 underline">({card.ratingCount} reviews)</a></p>}
            <p className="mt-4 text-3xl font-extrabold text-[#0a3f29]">{money(product.sellingPrice)} {product.compareAtPrice ? <del className="ml-2 text-base font-medium text-zinc-400">{money(product.compareAtPrice)}</del> : null}</p>
            <p className={`mt-2 text-sm font-semibold ${card.available ? 'text-green-700' : 'text-amber-700'}`}>{card.label}</p>
            <p className="mt-5 whitespace-pre-line leading-relaxed text-zinc-600">{product.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <AddToBasket id={card.id} disabled={!card.available} withQty />
              <WishlistButton productId={card.id} initial={saved} signedIn={Boolean(user)} />
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-3 rounded-xl border border-[#dfe6df] bg-white p-4 text-sm">
              <div><dt className="text-zinc-400">SKU</dt><dd className="font-semibold">{product.sku}</dd></div>
              {product.weightKg ? <div><dt className="text-zinc-400">Weight</dt><dd className="font-semibold">{product.weightKg} kg</dd></div> : null}
              <div><dt className="text-zinc-400">Delivery</dt><dd className="font-semibold">Across Zimbabwe</dd></div>
              <div><dt className="text-zinc-400">Payment</dt><dd className="font-semibold">Card &amp; mobile money</dd></div>
            </dl>
          </div>
        </div>

        <section id="reviews" className="mt-14 grid gap-8 md:grid-cols-[1fr_380px]">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0a3f29]">Customer reviews</h2>
            {reviews.docs.length === 0 ? <p className="mt-4 text-zinc-500">No reviews yet — be the first.</p> : (
              <ul className="mt-4 space-y-4">
                {reviews.docs.map((r) => (
                  <li key={r.id} className="rounded-xl border border-[#dfe6df] bg-white p-5">
                    <p className="text-amber-500">{'★'.repeat(r.rating)}<span className="text-zinc-300">{'★'.repeat(5 - r.rating)}</span></p>
                    <h3 className="mt-1 font-bold">{r.title}</h3>
                    <p className="mt-1 text-sm text-zinc-600">{r.body}</p>
                    <p className="mt-2 text-xs text-zinc-400">{r.authorName}{r.verifiedPurchase ? ' · Verified purchase' : ''}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div>{user ? <ReviewForm productId={card.id} /> : <p className="rounded-xl border border-dashed border-zinc-300 p-5 text-sm text-zinc-600"><Link href="/account/login" className="font-bold text-[#16834A]">Sign in</Link> to write a review.</p>}</div>
        </section>

        {related.docs.length > 0 && (
          <section className="mt-14">
            <h2 className="mb-4 text-2xl font-extrabold text-[#0a3f29]">You may also like</h2>
            <ProductGrid items={related.docs.map(toCard)} />
          </section>
        )}
      </main>
    </SiteShell>
  )
}
