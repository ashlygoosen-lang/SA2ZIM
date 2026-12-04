import config from '@payload-config'
import { getPayload } from 'payload'
import { appAuth } from '@/lib/app-auth'
import { deleteAddress, saveAddress } from '../actions'

export const metadata = { title: 'Addresses | SA2ZIM', robots: { index: false } }
const input = 'w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm'

export default async function AddressesPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const q = await searchParams
  const user = (await appAuth.currentUser())!
  const payload = await getPayload({ config })
  const [addresses, locations] = await Promise.all([
    payload.find({ collection: 'addresses', overrideAccess: false, user, where: { customer: { equals: user.id } }, sort: '-isDefault', limit: 50 }),
    payload.find({ collection: 'delivery-locations', limit: 100, sort: 'name', where: { active: { equals: true } } }),
  ])
  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-[#dfe6df] bg-white p-6">
        <h2 className="text-2xl font-extrabold text-[#0a3f29]">Saved addresses</h2>
        {q.saved && <p className="mt-3 rounded-lg bg-green-50 p-3 text-sm text-green-800">Address saved.</p>}
        {q.error && <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">Please complete every required field.</p>}
        {addresses.docs.length === 0 ? <p className="mt-4 text-zinc-500">No saved addresses yet.</p> : (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {addresses.docs.map((a) => (
              <li key={a.id} className="rounded-lg border border-zinc-100 p-4 text-sm">
                <strong>{a.label}</strong>{a.isDefault && <span className="ml-2 rounded-full bg-green-50 px-2 py-0.5 text-xs font-bold text-green-800">Default</span>}
                <p className="mt-1 text-zinc-600">{a.recipientName} · {a.recipientPhone}</p><p className="text-zinc-600">{a.addressLine}, {a.city}, {a.province}</p>
                <form action={deleteAddress} className="mt-3"><input type="hidden" name="id" value={String(a.id)} /><button className="text-xs font-bold text-red-600">Remove</button></form>
              </li>
            ))}
          </ul>
        )}
      </div>
      <form action={saveAddress} className="rounded-xl border border-[#dfe6df] bg-white p-6">
        <h3 className="font-extrabold text-[#0a3f29]">Add an address</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <input name="label" required placeholder="Label (e.g. Home, Mum’s house)" className={input} />
          <input name="recipientName" required placeholder="Recipient name" className={input} />
          <input name="recipientPhone" required placeholder="Recipient phone" className={input} />
          <input name="province" required placeholder="Province" className={input} />
          <select name="city" required className={input}>{locations.docs.map((l) => <option key={l.id}>{l.name}</option>)}</select>
          <input name="collectionPoint" placeholder="Collection point (optional)" className={input} />
          <textarea name="addressLine" required rows={2} placeholder="Street, suburb and landmark" className={`${input} sm:col-span-2`} />
        </div>
        <label className="mt-3 flex items-center gap-2 text-sm"><input type="checkbox" name="isDefault" /> Make this my default address</label>
        <button className="mt-4 rounded-lg bg-[#16834A] px-5 py-2.5 text-sm font-bold text-white">Save address</button>
      </form>
    </div>
  )
}
