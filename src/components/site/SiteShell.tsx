import Link from 'next/link'
import { appAuth } from '@/lib/app-auth'
import { CartLink } from './CartLink'

export async function SiteShell({ children, q = '' }: { children: React.ReactNode; q?: string }) {
  const user = await appAuth.currentUser().catch(() => null)
  return (
    <div className="min-h-screen bg-[#f6f8f5] text-zinc-800">
      <div className="bg-[#16834A] px-4 py-1.5 text-center text-xs font-semibold text-white">South African products delivered across Zimbabwe</div>
      <header className="bg-[#0a3f29]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-5 py-4">
          <Link href="/" className="text-2xl font-extrabold tracking-tight text-white">SA<span className="text-[#f2b705]">2</span>ZIM</Link>
          <form action="/search" className="order-3 flex min-w-[240px] flex-1 sm:order-none">
            <input name="q" defaultValue={q} placeholder="Search South African products…" aria-label="Search products" className="w-full rounded-l-lg border-0 px-4 py-2.5 text-sm outline-none" />
            <button className="rounded-r-lg bg-[#f2b705] px-4 text-sm font-bold text-[#0a3f29]">Search</button>
          </form>
          <nav className="ml-auto flex items-center gap-3 text-sm font-semibold text-white">
            <Link href="/?view=shop" className="hidden sm:inline">Shop</Link>
            <Link href="/?view=track" className="hidden sm:inline">Track order</Link>
            <Link href={user ? '/account' : '/account/login'}>{user ? 'My account' : 'Sign in'}</Link>
            <CartLink />
          </nav>
        </div>
      </header>
      {children}
      <footer className="mt-16 bg-[#0a3f29] px-5 py-10 text-sm text-white/75">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-6">
          <div><strong className="text-lg text-white">SA2ZIM</strong><p className="mt-1">Shop SA. Deliver ZIM.</p></div>
          <div className="flex gap-6"><Link href="/?view=track">Track order</Link><Link href="/account">My account</Link><Link href="/contact">Contact &amp; support</Link></div>
        </div>
      </footer>
    </div>
  )
}
