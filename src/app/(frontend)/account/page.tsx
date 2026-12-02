import Link from 'next/link'
import { redirect } from 'next/navigation'
import config from '@payload-config'
import { getPayload } from 'payload'
import { appAuth } from '@/lib/app-auth'
import { logoutAction } from './actions'

export default async function AccountPage() {
  const user = await appAuth.currentUser()
  if (!user) redirect('/account/login')

  const payload = await getPayload({ config })
  const orders = await payload.find({
    collection: 'orders',
    overrideAccess: false,
    user,
    where: { customer: { equals: user.id } },
    sort: '-createdAt',
    limit: 20,
  })

  return (
    <main className="min-h-screen bg-[#f6f8f5] px-5 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div><Link href="/" className="text-sm font-bold text-[#16834A]">← SA2ZIM shop</Link><h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#0a3f29]">My account</h1><p className="mt-1 text-zinc-500">Welcome, {user.fullName}.</p></div>
          <form action={logoutAction}><button className="rounded-lg border border-zinc-200 bg-white px-5 py-3 text-sm font-bold text-zinc-700">Sign out</button></form>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-[240px_1fr]">
          <aside className="rounded-xl bg-[#0a3f29] p-5 text-white">
            {['My profile', 'My orders', 'Saved addresses', 'Payment history', 'Favourites', 'Support'].map((item, index) => <div key={item} className={`rounded-lg px-4 py-3 text-sm ${index === 1 ? 'bg-white/15 font-bold' : 'text-white/70'}`}>{item}</div>)}
          </aside>
          <section className="rounded-xl border border-[#dfe6df] bg-white p-6">
            <div className="flex items-center justify-between"><div><p className="text-xs font-extrabold tracking-[.14em] text-[#16834A]">ORDER HISTORY</p><h2 className="mt-1 text-2xl font-extrabold text-[#0a3f29]">Your orders</h2></div><span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-800">{orders.totalDocs} total</span></div>
            {orders.docs.length === 0 ? <div className="mt-8 rounded-xl border border-dashed border-zinc-200 p-10 text-center"><h3 className="font-bold text-zinc-800">No orders yet</h3><p className="mt-2 text-sm text-zinc-500">Your first South African shopping journey starts here.</p><Link href="/" className="mt-5 inline-block rounded-lg bg-[#16834A] px-5 py-3 text-sm font-bold text-white">Start shopping</Link></div> :
              <div className="mt-6 space-y-3">{orders.docs.map((order) => <article key={order.id} className="grid gap-3 rounded-lg border border-zinc-100 p-4 sm:grid-cols-4"><div><span className="text-xs text-zinc-400">Order</span><strong className="block text-sm">{order.orderNumber}</strong></div><div><span className="text-xs text-zinc-400">Destination</span><strong className="block text-sm">{order.destinationCity}</strong></div><div><span className="text-xs text-zinc-400">Status</span><strong className="block text-sm capitalize">{order.status.replaceAll('-', ' ')}</strong></div><div className="sm:text-right"><span className="text-xs text-zinc-400">Total</span><strong className="block text-sm text-[#16834A]">R {order.grandTotal.toFixed(2)}</strong></div></article>)}</div>}
          </section>
        </div>
      </div>
    </main>
  )
}
