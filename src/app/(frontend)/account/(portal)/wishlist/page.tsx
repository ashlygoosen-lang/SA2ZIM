import { appAuth } from '@/lib/app-auth'
import { listProducts, toCard } from '@/lib/catalog'
import { ProductGrid } from '@/components/site/ProductGrid'

export const metadata = { title: 'Wishlist | SA2ZIM', robots: { index: false } }

export default async function WishlistPage() {
  const user = (await appAuth.currentUser())!
  const ids = (user.wishlist ?? []).map((w) => (typeof w === 'object' ? w.id : w))
  const products = ids.length ? await listProducts({ limit: 60, ids }) : null
  return (
    <div className="rounded-xl border border-[#dfe6df] bg-white p-6">
      <h2 className="text-2xl font-extrabold text-[#0a3f29]">Wishlist</h2>
      <div className="mt-5">{products ? <ProductGrid items={products.docs.map(toCard)} /> : <p className="text-zinc-500">Tap “Save for later” on any product to keep it here.</p>}</div>
    </div>
  )
}
