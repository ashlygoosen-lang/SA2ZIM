import { appAuth } from '@/lib/app-auth'
import { changePassword, updateProfile } from '../actions'

export const metadata = { title: 'Profile | SA2ZIM', robots: { index: false } }
const input = 'mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm'

export default async function ProfilePage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string; password?: string }> }) {
  const q = await searchParams
  const user = (await appAuth.currentUser())!
  const errors: Record<string, string> = { missing: 'Name and phone are required.', short: 'Password must be at least 8 characters.', wrong: 'Your current password is incorrect.' }
  return (
    <div className="space-y-5">
      {q.saved && <p className="rounded-lg bg-green-50 p-3 text-sm text-green-800">Profile updated.</p>}
      {q.password && <p className="rounded-lg bg-green-50 p-3 text-sm text-green-800">Password changed.</p>}
      {q.error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{errors[q.error] ?? 'Something went wrong.'}</p>}
      <form action={updateProfile} className="rounded-xl border border-[#dfe6df] bg-white p-6">
        <h2 className="text-2xl font-extrabold text-[#0a3f29]">Profile</h2>
        <label className="mt-4 block text-sm font-bold">Full name<input name="fullName" required defaultValue={user.fullName} className={input} /></label>
        <label className="mt-3 block text-sm font-bold">Phone / WhatsApp<input name="phone" required defaultValue={user.phone} className={input} /></label>
        <label className="mt-3 block text-sm font-bold">Email<input disabled value={user.email} className={`${input} bg-zinc-50`} /></label>
        <button className="mt-4 rounded-lg bg-[#16834A] px-5 py-2.5 text-sm font-bold text-white">Save changes</button>
      </form>
      <form action={changePassword} className="rounded-xl border border-[#dfe6df] bg-white p-6">
        <h3 className="font-extrabold text-[#0a3f29]">Change password</h3>
        <label className="mt-3 block text-sm font-bold">Current password<input name="current" type="password" required className={input} /></label>
        <label className="mt-3 block text-sm font-bold">New password<input name="next" type="password" required minLength={8} className={input} /></label>
        <button className="mt-4 rounded-lg bg-[#0a3f29] px-5 py-2.5 text-sm font-bold text-white">Update password</button>
      </form>
    </div>
  )
}
