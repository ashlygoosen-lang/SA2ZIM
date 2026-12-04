import Link from 'next/link'
import config from '@payload-config'
import { getPayload } from 'payload'
import { appAuth } from '@/lib/app-auth'
import { money } from '@/lib/site'

export const metadata = { title: 'My orders | SA2ZIM', robots: { index: false } }

export default async function OrdersPage() {
  const user = (await appAuth.currentUser())!
  const payload = await getPayload({ config })
  const orders = await payload.find({ collection: 'orders', overrideAccess: false, user, where: { customer: { equals: user.id } }, sort: '-createdAt', limit: 30, depth: 0 })
  return (
    <div className="rounded-xl border border-[#dfe6df] bg-white p-6">
      <div className="flex items-center justify-between"><h2 className="text-2xl font-extrabold text-[#0a3f29]">Your orders</h2><span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-800">{orders.totalDocs} total</span></div>
      {orders.docs.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-zinc-200 p-10 text-center"><h3 className="font-bold">No orders yet</h3><Link href="/" className="mt-5 inline-block rounded-lg bg-[#16834A] px-5 py-3 text-sm font-bold text-white">Start shopping</Link></div>
      ) : (
        <div className="mt-6 space-y-3">
          {orders.docs.map((o) => (
            <Link key={o.id} href={`/account/orders/${o.orderNumber}`} className="grid gap-3 rounded-lg border border-zinc-100 p-4 transition hover:border-[#16834A] sm:grid-cols-4">
              <div><span className="text-xs text-zinc-400">Order</span><strong className="block text-sm">{o.orderNumber}</strong><small className="text-zinc-400">{new Date(o.createdAt).toLocaleDateString('en-ZA')}</small></div>
              <div><span className="text-xs text-zinc-400">Status</span><strong className="block text-sm capitalize">{o.status.replaceAll('-', ' ')}</strong></div>
              <div><span className="text-xs text-zinc-400">Payment</span><strong className={`block text-sm capitalize ${o.paymentStatus === 'paid' ? 'text-green-700' : 'text-amber-700'}`}>{o.paymentStatus.replaceAll('-', ' ')}</strong></div>
              <div className="sm:text-right"><span className="text-xs text-zinc-400">Total</span><strong className="block text-sm text-[#16834A]">{money(o.grandTotal)}</strong></div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
