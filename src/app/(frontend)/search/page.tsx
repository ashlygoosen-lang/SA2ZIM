import type { Metadata } from 'next'
import { connection } from 'next/server'
import { listProducts, toCard } from '@/lib/catalog'
import { ProductGrid } from '@/components/site/ProductGrid'
import { SiteShell } from '@/components/site/SiteShell'

export const metadata: Metadata = { title: 'Search | SA2ZIM', robots: { index: false } }

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string; sort?: string }> }) {
  await connection()
  const { q = '', sort } = await searchParams
  const query = q.trim().slice(0, 80)
  const result = query ? await listProducts({ q: query, sort, limit: 48 }) : null
  return (
    <SiteShell q={query}>
      <main className="mx-auto max-w-6xl px-5 py-8">
        <h1 className="text-3xl font-extrabold text-[#0a3f29]">{query ? `Results for “${query}”` : 'Search products'}</h1>
        {result && <p className="mt-1 text-sm text-zinc-500">{result.totalDocs} products found</p>}
        <div className="mt-6">{result ? <ProductGrid items={result.docs.map(toCard)} /> : <p className="text-zinc-500">Type a product, brand or category above.</p>}</div>
      </main>
    </SiteShell>
  )
}
