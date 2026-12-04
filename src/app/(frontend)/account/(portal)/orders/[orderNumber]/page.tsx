import Link from 'next/link'
import { notFound } from 'next/navigation'
import config from '@payload-config'
import { getPayload } from 'payload'
import { appAuth } from '@/lib/app-auth'
import { paymentsAvailable } from '@/lib/payments/service'
import { money } from '@/lib/site'
import { cancelOrder, payOrder, requestReturn } from '../../actions'

export const metadata = { title: 'Order | SA2ZIM', robots: { index: false } }
const stages = ['order-received', 'payment-verified', 'confirmed', 'shopping-in-progress', 'goods-packed', 'dispatched', 'arrived-zimbabwe', 'out-for-delivery', 'delivered']

export default async function OrderPage({ params, searchParams }: { params: Promise<{ orderNumber: string }>; searchParams: Promise<{ payError?: string; returned?: string }> }) {
  const { orderNumber } = await params
  const q = await searchParams
  const user = (await appAuth.currentUser())!
  const payload = await getPayload({ config })
  const order = (await payload.find({ collection: 'orders', overrideAccess: false, user, limit: 1, depth: 0, where: { and: [{ orderNumber: { equals: decodeURIComponent(orderNumber) } }, { customer: { equals: user.id } }] } })).docs[0]
  if (!order) notFound()
  const idx = Math.max(0, stages.indexOf(order.status))
  const cancelled = order.status === 'cancelled'
  const canPay = order.paymentStatus !== 'paid' && !cancelled && paymentsAvailable()
  const p = order.pricing
  return (
    <div className="space-y-5">
      <Link href="/account" className="text-sm font-bold text-[#16834A]">← All orders</Link>
      <div className="rounded-xl border border-[#dfe6df] bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div><p className="text-xs font-extrabold tracking-[.14em] text-[#16834A]">ORDER</p><h2 className="text-2xl font-extrabold text-[#0a3f29]">{order.orderNumber}</h2><p className="text-sm text-zinc-500">Placed {new Date(order.createdAt).toLocaleString('en-ZA')} · Delivering to {order.destinationCity}</p></div>
          <span className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${order.paymentStatus === 'paid' ? 'bg-green-50 text-green-800' : 'bg-amber-50 text-amber-800'}`}>{order.paymentStatus.replaceAll('-', ' ')}</span>
        </div>
        {q.payError && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">{q.payError}</p>}
        {q.returned && <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-800">Return request received — we will be in touch.</p>}
        {!cancelled ? (
          <ol className="mt-6 grid gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {stages.map((s, i) => <li key={s} className={`rounded-lg border p-3 text-xs capitalize ${i < idx ? 'border-green-200 bg-green-50 text-green-800' : i === idx ? 'border-[#16834A] bg-[#16834A] font-bold text-white' : 'border-zinc-100 text-zinc-400'}`}>{s.replaceAll('-', ' ')}</li>)}
          </ol>
        ) : <p className="mt-5 rounded-lg bg-zinc-100 p-3 text-sm font-semibold">This order was cancelled.</p>}
        <div className="mt-6 flex flex-wrap gap-3">
          {canPay && <form action={payOrder}><input type="hidden" name="orderNumber" value={order.orderNumber} /><button className="rounded-lg bg-[#16834A] px-6 py-3 text-sm font-bold text-white">Pay {money(order.grandTotal)} now</button></form>}
          {order.paymentStatus !== 'paid' && order.status === 'order-received' && <form action={cancelOrder}><input type="hidden" name="orderNumber" value={order.orderNumber} /><button className="rounded-lg border border-zinc-200 px-6 py-3 text-sm font-bold text-zinc-700">Cancel order</button></form>}
        </div>
      </div>
      <div className="rounded-xl border border-[#dfe6df] bg-white p-6">
        <h3 className="font-extrabold text-[#0a3f29]">Items</h3>
        <table className="mt-3 w-full text-sm"><tbody>
          {(order.items ?? []).map((i, n) => <tr key={n} className="border-b border-zinc-100"><td className="py-2">{i.productName} <span className="text-zinc-400">× {i.quantity}</span></td><td className="py-2 text-right">{money(i.unitPrice * i.quantity)}</td></tr>)}
          <tr><td className="pt-3 text-zinc-500">Subtotal</td><td className="pt-3 text-right">{money(p.subtotal)}</td></tr>
          <tr><td className="text-zinc-500">Service fee</td><td className="text-right">{money(p.serviceFee)}</td></tr>
          <tr><td className="text-zinc-500">Delivery</td><td className="text-right">{money(p.deliveryFee)}</td></tr>
          {!!p.discount && <tr><td className="text-zinc-500">Discount</td><td className="text-right text-green-700">−{money(p.discount)}</td></tr>}
          <tr><td className="pt-3 font-extrabold">Total</td><td className="pt-3 text-right text-lg font-extrabold text-[#0a3f29]">{money(order.grandTotal)}</td></tr>
        </tbody></table>
        <p className="mt-4 text-sm text-zinc-500">Delivery address: {order.deliveryAddress}</p>
      </div>
      {(order.statusHistory?.length ?? 0) > 0 && (
        <div className="rounded-xl border border-[#dfe6df] bg-white p-6"><h3 className="font-extrabold text-[#0a3f29]">History</h3>
          <ul className="mt-3 space-y-2 text-sm">{[...(order.statusHistory ?? [])].reverse().map((h, n) => <li key={n} className="flex justify-between border-b border-zinc-100 pb-2"><span className="font-semibold capitalize">{h.status.replaceAll('-', ' ')}</span><span className="text-zinc-400">{new Date(h.changedAt).toLocaleString('en-ZA')}</span></li>)}</ul>
        </div>
      )}
      {order.status === 'delivered' && (
        <form action={requestReturn} className="space-y-3 rounded-xl border border-[#dfe6df] bg-white p-6">
          <h3 className="font-extrabold text-[#0a3f29]">Problem with your order?</h3>
          <input type="hidden" name="orderNumber" value={order.orderNumber} />
          <select name="reason" className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm"><option value="damaged">Damaged</option><option value="incorrect">Incorrect item</option><option value="missing-parts">Missing parts</option><option value="quality">Quality issue</option><option value="other">Other</option></select>
          <textarea name="description" required minLength={10} rows={3} placeholder="Tell us what happened" className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
          <button className="rounded-lg bg-[#0a3f29] px-5 py-2.5 text-sm font-bold text-white">Request return / refund</button>
        </form>
      )}
    </div>
  )
}
