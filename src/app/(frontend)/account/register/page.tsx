import Link from 'next/link'
import { registerAction } from '../actions'

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const query = await searchParams
  return (
    <main className="min-h-screen bg-[#f6f8f5] px-5 py-16">
      <div className="mx-auto max-w-lg rounded-2xl border border-[#dfe6df] bg-white p-8 shadow-xl shadow-green-950/5">
        <Link href="/" className="text-sm font-bold text-[#16834A]">← Back to SA2ZIM</Link>
        <p className="mt-8 text-xs font-extrabold tracking-[.18em] text-[#16834A]">JOIN SA2ZIM</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0a3f29]">Create your account</h1>
        <p className="mt-2 text-sm text-zinc-500">Save addresses and follow every order from South Africa to Zimbabwe.</p>
        {query.error && <p className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">Please check your details. The email may already be registered.</p>}
        <form action={registerAction} className="mt-7 grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-bold text-zinc-700 sm:col-span-2">Full name<input required name="fullName" className="mt-2 w-full rounded-lg border border-zinc-200 px-4 py-3 outline-none focus:border-[#16834A]" /></label>
          <label className="block text-sm font-bold text-zinc-700">Mobile number<input required name="phone" className="mt-2 w-full rounded-lg border border-zinc-200 px-4 py-3 outline-none focus:border-[#16834A]" /></label>
          <label className="block text-sm font-bold text-zinc-700">Email<input required name="email" type="email" className="mt-2 w-full rounded-lg border border-zinc-200 px-4 py-3 outline-none focus:border-[#16834A]" /></label>
          <label className="block text-sm font-bold text-zinc-700 sm:col-span-2">Password<input required minLength={8} name="password" type="password" className="mt-2 w-full rounded-lg border border-zinc-200 px-4 py-3 outline-none focus:border-[#16834A]" /><span className="mt-1 block text-xs font-normal text-zinc-400">At least 8 characters.</span></label>
          <button className="rounded-lg bg-[#16834A] px-5 py-3 font-extrabold text-white transition hover:bg-[#105C37] sm:col-span-2">Create account</button>
        </form>
        <p className="mt-6 text-center text-sm text-zinc-500">Already registered? <Link href="/account/login" className="font-bold text-[#16834A]">Sign in</Link></p>
      </div>
    </main>
  )
}
