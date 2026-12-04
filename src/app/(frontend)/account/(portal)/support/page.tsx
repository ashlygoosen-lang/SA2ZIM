import config from '@payload-config'
import { getPayload } from 'payload'
import { appAuth } from '@/lib/app-auth'
import { createTicket } from '../actions'

export const metadata = { title: 'Support | SA2ZIM', robots: { index: false } }
const input = 'mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm'

export default async function SupportPage({ searchParams }: { searchParams: Promise<{ sent?: string; error?: string }> }) {
  const q = await searchParams
  const user = (await appAuth.currentUser())!
  const payload = await getPayload({ config })
  const tickets = await payload.find({ collection: 'support-tickets', overrideAccess: false, user, where: { customer: { equals: user.id } }, sort: '-createdAt', limit: 20, depth: 0 })
  return (
    <div className="space-y-5">
      <form action={createTicket} className="rounded-xl border border-[#dfe6df] bg-white p-6">
        <h2 className="text-2xl font-extrabold text-[#0a3f29]">Contact support</h2>
        {q.sent && <p className="mt-3 rounded-lg bg-green-50 p-3 text-sm text-green-800">Request sent — we will reply by email.</p>}
        {q.error && <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">Please describe the issue in a little more detail.</p>}
        <label className="mt-4 block text-sm font-bold">Topic<select name="category" className={input}><option value="order-enquiry">Order enquiry</option><option value="delivery-delay">Delivery delay</option><option value="missing-product">Missing product</option><option value="damaged-product">Damaged product</option><option value="payment">Payment</option><option value="return">Return</option><option value="other">Other</option></select></label>
        <label className="mt-3 block text-sm font-bold">Order number (optional)<input name="orderNumber" placeholder="SA2ZIM-2026-…" className={input} /></label>
        <label className="mt-3 block text-sm font-bold">How can we help?<textarea name="description" required minLength={10} rows={4} className={input} /></label>
        <button className="mt-4 rounded-lg bg-[#16834A] px-5 py-2.5 text-sm font-bold text-white">Send request</button>
      </form>
      {tickets.docs.length > 0 && (
        <div className="rounded-xl border border-[#dfe6df] bg-white p-6"><h3 className="font-extrabold text-[#0a3f29]">Your requests</h3>
          <ul className="mt-3 space-y-2 text-sm">{tickets.docs.map((t) => <li key={t.id} className="flex justify-between rounded-lg border border-zinc-100 p-3"><span><strong>{t.ticketNumber}</strong> · <span className="capitalize">{t.category.replaceAll('-', ' ')}</span></span><span className="capitalize text-zinc-500">{(t.status ?? 'open').replaceAll('-', ' ')}</span></li>)}</ul>
        </div>
      )}
    </div>
  )
}
