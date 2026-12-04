import Link from 'next/link'
import { connection } from 'next/server'
import { requireStaff } from '@/lib/staff-auth'
import { money } from '@/lib/site'
import { moderateReview, restock, setOrderStatus } from './actions'

export const metadata = { title: 'Staff dashboard | SA2ZIM', robots: { index: false, follow: false } }
const STATUSES = ['order-received', 'payment-verified', 'confirmed', 'shopping-in-progress', 'goods-packed', 'dispatched', 'customs-processing', 'arrived-zimbabwe', 'out-for-delivery', 'delivered', 'cancelled', 'returned']

export default async function StaffDashboard() {
  await connection()
  const { payload, user } = await requireStaff()
  const since = new Date(Date.now() - 30 * 86400000).toISOString()
  const [orders, lowStock, reviews, tickets, openCount, customers] = await Promise.all([
    payload.find({ overrideAccess: true, collection: 'orders', depth: 0, limit: 1000, sort: '-createdAt', pagination: false, where: { createdAt: { greater_than: since } } }),
    payload.find({ overrideAccess: true, collection: 'products', depth: 0, limit: 15, sort: 'availableQuantity', where: { and: [{ fulfilmentModel: { equals: 'held-stock' } }, { availableQuantity: { less_than_equal: 5 } }, { active: { equals: true } }] } }),
    payload.find({ overrideAccess: true, collection: 'reviews', depth: 1, limit: 10, sort: '-createdAt', where: { status: { equals: 'pending' } } }),
    payload.find({ overrideAccess: true, collection: 'support-tickets', depth: 0, limit: 8, sort: '-createdAt', where: { status: { in: ['open', 'in-progress', 'waiting-customer'] } } }),
    payload.count({ overrideAccess: true, collection: 'orders', where: { status: { not_in: ['delivered', 'cancelled', 'returned'] } } }),
    payload.count({ overrideAccess: true, collection: 'users' }),
  ])
  const paid = orders.docs.filter((o) => o.paymentStatus === 'paid')
  const revenue = paid.reduce((s, o) => s + o.grandTotal, 0)
  const margin = paid.reduce((s, o) => s + (o.items ?? []).reduce((t, i) => t + (i.unitPrice - (i.purchaseCost ?? 0)) * i.quantity, 0), 0)
  const awaiting = orders.docs.filter((o) => o.paymentStatus !== 'paid' && o.status !== 'cancelled')
  const byStatus = orders.docs.reduce<Record<string, number>>((m, o) => ({ ...m, [o.status]: (m[o.status] ?? 0) + 1 }), {})
  const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(Date.now() - (13 - i) * 86400000); return d.toISOString().slice(0, 10) })
  const perDay = days.map((d) => paid.filter((o) => o.createdAt.slice(0, 10) === d).reduce((s, o) => s + o.grandTotal, 0))
  const max = Math.max(1, ...perDay)
  const kpis: Array<[string, string, string?]> = [
    ['Revenue (30 days)', money(revenue), `${paid.length} paid orders`],
    ['Est. gross margin', money(margin), revenue ? `${Math.round((margin / revenue) * 100)}% of revenue` : '—'],
    ['Avg order value', paid.length ? money(revenue / paid.length) : '—'],
    ['Open orders', String(openCount.totalDocs), `${awaiting.length} awaiting payment`],
    ['Customers', String(customers.totalDocs)],
  ]
  return (
    <main className="min-h-screen bg-[#f6f8f5] px-5 py-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div><h1 className="text-3xl font-extrabold text-[#0a3f29]">Staff dashboard</h1><p className="text-sm text-zinc-500">Signed in as {user.email}</p></div>
          <div className="flex gap-2 text-sm font-bold"><Link href="/admin" className="rounded-lg bg-[#16834A] px-4 py-2.5 text-white">Open full admin</Link><Link href="/admin/collections/products/create" className="rounded-lg border border-zinc-200 bg-white px-4 py-2.5">+ Product</Link><Link href="/" className="rounded-lg border border-zinc-200 bg-white px-4 py-2.5">View shop</Link></div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {kpis.map(([label, value, sub]) => <div key={label} className="rounded-xl border border-[#dfe6df] bg-white p-5"><p className="text-xs font-bold uppercase tracking-wider text-zinc-400">{label}</p><p className="mt-2 text-2xl font-extrabold text-[#0a3f29]">{value}</p>{sub && <p className="text-xs text-zinc-500">{sub}</p>}</div>)}
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <section className="rounded-xl border border-[#dfe6df] bg-white p-5 lg:col-span-2">
            <h2 className="font-extrabold text-[#0a3f29]">Paid revenue — last 14 days</h2>
            <div className="mt-4 flex h-40 items-end gap-1.5">{perDay.map((v, i) => <div key={days[i]} title={`${days[i]}: ${money(v)}`} className="flex-1 rounded-t bg-[#16834A]" style={{ height: `${Math.max(2, (v / max) * 100)}%`, opacity: v ? 1 : 0.2 }} />)}</div>
          </section>
          <section className="rounded-xl border border-[#dfe6df] bg-white p-5">
            <h2 className="font-extrabold text-[#0a3f29]">Orders by status</h2>
            <ul className="mt-3 space-y-1.5 text-sm">{Object.entries(byStatus).map(([k, v]) => <li key={k} className="flex justify-between"><span className="capitalize">{k.replaceAll('-', ' ')}</span><strong>{v}</strong></li>)}{!orders.docs.length && <li className="text-zinc-400">No orders yet.</li>}</ul>
          </section>
        </div>
        <section className="rounded-xl border border-[#dfe6df] bg-white p-5">
          <h2 className="font-extrabold text-[#0a3f29]">Recent orders</h2>
          <div className="mt-3 overflow-x-auto"><table className="w-full min-w-[720px] text-sm">
            <thead><tr className="text-left text-xs uppercase text-zinc-400"><th className="py-2">Order</th><th>Customer</th><th>City</th><th>Total</th><th>Payment</th><th>Status</th></tr></thead>
            <tbody>{orders.docs.slice(0, 15).map((o) => (
              <tr key={o.id} className="border-t border-zinc-100">
                <td className="py-2 font-semibold"><Link href={`/admin/collections/orders/${o.id}`} className="text-[#16834A]">{o.orderNumber}</Link></td><td>{o.customerName}</td><td>{o.destinationCity}</td><td>{money(o.grandTotal)}</td>
                <td className={o.paymentStatus === 'paid' ? 'font-semibold text-green-700' : 'text-amber-700'}>{o.paymentStatus.replaceAll('-', ' ')}</td>
                <td><form action={setOrderStatus} className="flex gap-1"><input type="hidden" name="id" value={String(o.id)} /><select name="status" defaultValue={o.status} className="rounded border border-zinc-200 px-2 py-1 text-xs">{STATUSES.map((s) => <option key={s} value={s}>{s.replaceAll('-', ' ')}</option>)}</select><button className="rounded bg-[#0a3f29] px-2 py-1 text-xs font-bold text-white">Save</button></form></td>
              </tr>))}</tbody>
          </table></div>
        </section>
        <div className="grid gap-6 lg:grid-cols-3">
          <section className="rounded-xl border border-[#dfe6df] bg-white p-5">
            <h2 className="font-extrabold text-[#0a3f29]">Low stock</h2>
            <ul className="mt-3 space-y-2 text-sm">{lowStock.docs.map((p) => <li key={p.id} className="flex items-center justify-between gap-2"><span>{p.name} <strong className="text-amber-700">({p.availableQuantity ?? 0})</strong></span><form action={restock} className="flex gap-1"><input type="hidden" name="id" value={String(p.id)} /><input name="quantity" type="number" min={0} placeholder="Qty" className="w-16 rounded border border-zinc-200 px-2 py-1 text-xs" /><button className="rounded bg-[#16834A] px-2 py-1 text-xs font-bold text-white">Set</button></form></li>)}{!lowStock.docs.length && <li className="text-zinc-400">All stocked up.</li>}</ul>
          </section>
          <section className="rounded-xl border border-[#dfe6df] bg-white p-5">
            <h2 className="font-extrabold text-[#0a3f29]">Reviews to moderate</h2>
            <ul className="mt-3 space-y-3 text-sm">{reviews.docs.map((r) => <li key={r.id}><p className="text-amber-500">{'★'.repeat(r.rating)} <span className="text-zinc-800">{r.title}</span></p><p className="text-zinc-500">{r.body.slice(0, 120)}</p><form action={moderateReview} className="mt-1 flex gap-2"><input type="hidden" name="id" value={String(r.id)} /><button name="status" value="approved" className="rounded bg-[#16834A] px-2 py-1 text-xs font-bold text-white">Approve</button><button name="status" value="rejected" className="rounded border border-zinc-200 px-2 py-1 text-xs font-bold">Reject</button></form></li>)}{!reviews.docs.length && <li className="text-zinc-400">Nothing waiting.</li>}</ul>
          </section>
          <section className="rounded-xl border border-[#dfe6df] bg-white p-5">
            <h2 className="font-extrabold text-[#0a3f29]">Open support tickets</h2>
            <ul className="mt-3 space-y-2 text-sm">{tickets.docs.map((t) => <li key={t.id} className="flex justify-between"><Link href={`/admin/collections/support-tickets/${t.id}`} className="font-semibold text-[#16834A]">{t.ticketNumber}</Link><span className="capitalize text-zinc-500">{t.category.replaceAll('-', ' ')}</span></li>)}{!tickets.docs.length && <li className="text-zinc-400">No open tickets.</li>}</ul>
          </section>
        </div>
      </div>
    </main>
  )
}
