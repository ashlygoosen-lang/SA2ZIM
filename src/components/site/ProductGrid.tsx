import Image from 'next/image'
import Link from 'next/link'
import type { Card } from '@/lib/catalog'
import { money } from '@/lib/site'
import { AddToBasket } from './AddToBasket'

export function ProductGrid({ items }: { items: Card[] }) {
  if (!items.length) return <p className="rounded-xl border border-dashed border-zinc-300 bg-white p-10 text-center text-zinc-500">No products found.</p>
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {items.map((p) => (
        <article key={p.id} className="flex flex-col overflow-hidden rounded-xl border border-[#dfe6df] bg-white">
          <Link href={`/product/${p.slug}`} className="relative block aspect-square bg-[#eef5ef]">
            <Image src={p.image} alt={p.name} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
          </Link>
          <div className="flex flex-1 flex-col gap-1 p-4">
            <small className="text-xs font-semibold text-[#16834A]">{p.category}</small>
            <Link href={`/product/${p.slug}`} className="font-bold leading-snug text-zinc-900 hover:text-[#16834A]">{p.name}</Link>
            {p.ratingCount > 0 && <small className="text-amber-600">★ {p.rating.toFixed(1)} <span className="text-zinc-400">({p.ratingCount})</span></small>}
            <div className="mt-auto flex items-center justify-between pt-3">
              <div><strong className="text-lg text-[#0a3f29]">{money(p.price)}</strong>{p.old && <del className="ml-2 text-xs text-zinc-400">{money(p.old)}</del>}</div>
              <AddToBasket id={p.id} disabled={!p.available} label="Add" compact />
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
