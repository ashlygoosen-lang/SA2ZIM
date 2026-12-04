import Link from 'next/link'
import { connection } from 'next/server'
import config from '@payload-config'
import { getPayload } from 'payload'

export const metadata = { title: 'Verify email | SA2ZIM', robots: { index: false } }

export default async function VerifyPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  await connection()
  const { token } = await searchParams
  let ok = false
  if (token) {
    try {
      const payload = await getPayload({ config })
      ok = await payload.verifyEmail({ collection: 'users', token })
    } catch { ok = false }
  }
  return (
    <main className="grid min-h-screen place-items-center bg-[#f6f8f5] px-5">
      <div className="max-w-md rounded-2xl border border-[#dfe6df] bg-white p-8 text-center">
        <h1 className="text-2xl font-extrabold text-[#0a3f29]">{ok ? 'Email verified' : 'Verification link invalid'}</h1>
        <p className="mt-3 text-zinc-600">{ok ? 'Your account is ready — you can sign in now.' : 'The link may have expired or already been used. Try signing in, or register again.'}</p>
        <Link href="/account/login" className="mt-6 inline-block rounded-lg bg-[#16834A] px-6 py-3 text-sm font-bold text-white">Sign in</Link>
      </div>
    </main>
  )
}
