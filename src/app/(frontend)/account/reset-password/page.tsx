import Link from 'next/link'
import { resetPasswordAction } from '../actions'

export const metadata = { title: 'Reset password | SA2ZIM', robots: { index: false } }

export default async function ResetPassword({ searchParams }: { searchParams: Promise<{ token?: string; error?: string }> }) {
  const q = await searchParams
  return (
    <main className="min-h-screen bg-[#f6f8f5] px-5 py-16">
      <div className="mx-auto max-w-md rounded-2xl border border-[#dfe6df] bg-white p-8 shadow-xl shadow-green-950/5">
        <h1 className="text-3xl font-extrabold text-[#0a3f29]">Choose a new password</h1>
        {q.error === 'invalid' && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">This link is invalid or has expired. <Link href="/account/forgot-password" className="font-bold underline">Request a new one</Link>.</p>}
        {q.error === 'short' && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">Password must be at least 8 characters.</p>}
        <form action={resetPasswordAction} className="mt-6 space-y-4">
          <input type="hidden" name="token" value={q.token ?? ''} />
          <label className="block text-sm font-bold">New password<input required minLength={8} name="password" type="password" className="mt-2 w-full rounded-lg border border-zinc-200 px-4 py-3" /></label>
          <button className="w-full rounded-lg bg-[#16834A] px-5 py-3 font-extrabold text-white">Update password</button>
        </form>
      </div>
    </main>
  )
}
