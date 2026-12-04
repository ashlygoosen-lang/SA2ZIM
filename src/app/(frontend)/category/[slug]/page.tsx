import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { getCategories, getCategory, listProducts, toCard } from '@/lib/catalog'
import { ProductGrid } from '@/components/site/ProductGrid'
import { SiteShell } from '@/components/site/SiteShell'

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ sort?: string; page?: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await connection()
  const category = await getCategory((await params).slug)
  if (!category) return { title: 'Category not found' }
  return { title: `${category.name} | SA2ZIM`, description: category.description || `Shop ${category.name} from South Africa, delivered across Zimbabwe.`, alternates: { canonical: `/category/${category.slug}` } }
}

export default async function CategoryPage({ params, searchParams }: Props) {
  await connection()
  const { slug } = await params
  const { sort = 'popular', page = '1' } = await searchParams
  const category = await getCategory(slug)
  if (!category) notFound()
  const [result, categories] = await Promise.all([listProducts({ categoryId: category.id, sort, page: Number(page) || 1 }), getCategories()])
  return (
    <SiteShell>
      <main className="mx-auto max-w-6xl px-5 py-8">
        <h1 className="text-3xl font-extrabold text-[#0a3f29]">{category.name}</h1>
        {category.description && <p className="mt-2 max-w-2xl text-zinc-600">{category.description}</p>}
        <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
          {categories.map((c) => <Link key={c.id} href={`/category/${c.slug}`} className={`rounded-full border px-4 py-1.5 font-semibold ${c.id === category.id ? 'border-[#16834A] bg-[#16834A] text-white' : 'border-zinc-200 bg-white'}`}>{c.name}</Link>)}
        </div>
        <div className="mt-5 flex items-center justify-between text-sm">
          <span className="text-zinc-500">{result.totalDocs} products</span>
          <div className="flex gap-2">{[['popular', 'Popular'], ['price-asc', 'Price ↑'], ['price-desc', 'Price ↓'], ['newest', 'Newest']].map(([k, l]) => <Link key={k} href={`/category/${slug}?sort=${k}`} className={sort === k ? 'font-bold text-[#16834A]' : 'text-zinc-500'}>{l}</Link>)}</div>
        </div>
        <div className="mt-4"><ProductGrid items={result.docs.map(toCard)} /></div>
        {result.totalPages > 1 && <div className="mt-8 flex justify-center gap-3 text-sm font-bold">{result.hasPrevPage && <Link href={`/category/${slug}?sort=${sort}&page=${result.page! - 1}`}>← Previous</Link>}{result.hasNextPage && <Link href={`/category/${slug}?sort=${sort}&page=${result.page! + 1}`}>Next →</Link>}</div>}
      </main>
    </SiteShell>
  )
}
