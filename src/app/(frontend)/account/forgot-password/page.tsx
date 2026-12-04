import Link from 'next/link'
import { forgotPasswordAction } from '../actions'

export const metadata = { title: 'Forgot password | SA2ZIM', robots: { index: false } }

export default async function ForgotPassword({ searchParams }: { searchParams: Promise<{ sent?: string }> }) {
  const q = await searchParams
  return (
    <main className="min-h-screen bg-[#f6f8f5] px-5 py-16">
      <div className="mx-auto max-w-md rounded-2xl border border-[#dfe6df] bg-white p-8 shadow-xl shadow-green-950/5">
        <Link href="/account/login" className="text-sm font-bold text-[#16834A]">← Back to sign in</Link>
        <h1 className="mt-6 text-3xl font-extrabold text-[#0a3f29]">Forgot your password?</h1>
        {q.sent ? <p className="mt-5 rounded-lg bg-green-50 p-4 text-sm text-green-800">If an account exists for that email, a reset link is on its way. It expires in one hour.</p> : (
          <form action={forgotPasswordAction} className="mt-6 space-y-4">
            <label className="block text-sm font-bold">Email<input required name="email" type="email" className="mt-2 w-full rounded-lg border border-zinc-200 px-4 py-3" /></label>
            <button className="w-full rounded-lg bg-[#16834A] px-5 py-3 font-extrabold text-white">Send reset link</button>
          </form>
        )}
      </div>
    </main>
  )
}
