import Link from 'next/link'
import { loginAction } from '../actions'

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; registered?: string; reset?: string }>
}) {
  const query = await searchParams
  return (
    <main className="min-h-screen bg-[#f6f8f5] px-5 py-16">
      <div className="mx-auto max-w-md rounded-2xl border border-[#dfe6df] bg-white p-8 shadow-xl shadow-green-950/5">
        <Link href="/" className="text-sm font-bold text-[#16834A]">← Back to SA2ZIM</Link>
        <p className="mt-8 text-xs font-extrabold tracking-[.18em] text-[#16834A]">CUSTOMER ACCOUNT</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0a3f29]">Welcome back</h1>
        <p className="mt-2 text-sm text-zinc-500">Sign in to view orders, addresses and support requests.</p>
        {query.registered && <p className="mt-5 rounded-lg bg-green-50 p-3 text-sm text-green-800">Account created. Verify your email, then sign in.</p>}
        {query.reset && <p className="mt-5 rounded-lg bg-green-50 p-3 text-sm text-green-800">Password updated. Sign in with your new password.</p>}
        {query.error && <p className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">We could not sign you in with those details.</p>}
        <form action={loginAction} className="mt-7 space-y-4">
          <label className="block text-sm font-bold text-zinc-700">Email<input required name="email" type="email" className="mt-2 w-full rounded-lg border border-zinc-200 px-4 py-3 outline-none focus:border-[#16834A] focus:ring-4 focus:ring-green-700/10" /></label>
          <label className="block text-sm font-bold text-zinc-700">Password<input required name="password" type="password" className="mt-2 w-full rounded-lg border border-zinc-200 px-4 py-3 outline-none focus:border-[#16834A] focus:ring-4 focus:ring-green-700/10" /></label>
          <button className="w-full rounded-lg bg-[#16834A] px-5 py-3 font-extrabold text-white transition hover:bg-[#105C37]">Sign in securely</button>
          <p className="text-center text-sm"><Link href="/account/forgot-password" className="font-bold text-[#16834A]">Forgot your password?</Link></p>
        </form>
        <p className="mt-6 text-center text-sm text-zinc-500">New to SA2ZIM? <Link href="/account/register" className="font-bold text-[#16834A]">Create an account</Link></p>
      </div>
    </main>
  )
}
