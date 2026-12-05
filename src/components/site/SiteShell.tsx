import Link from 'next/link'
import { appAuth } from '@/lib/app-auth'
import { BrandLogo } from './BrandLogo'
import { CartLink } from './CartLink'
import { SiteFooter } from './SiteFooter'

export async function SiteShell({ children, q = '' }: { children: React.ReactNode; q?: string }) {
  const user = await appAuth.currentUser().catch(() => null)
  return (
    <div className="min-h-screen bg-[#f6f8f5] text-zinc-800">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">Skip to content</a>
      <div className="bg-[#0a3f29] px-4 py-2 text-center text-xs font-semibold text-white">South African products delivered across Zimbabwe <Link href="/?view=shop" className="ml-2 font-extrabold text-[#f2b705]">SHOP NOW →</Link></div>
      <header className="sticky top-0 z-40 border-b border-[#dfe6df] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-5 py-3">
          <BrandLogo />
          <nav className="hidden items-center gap-5 text-sm font-bold text-zinc-700 lg:flex" aria-label="Main">
            <Link href="/?view=shop" className="hover:text-[#16834A]">Shop</Link>
            <Link href="/#packages" className="hover:text-[#16834A]">Packages</Link>
            <Link href="/?view=wholesale" className="hover:text-[#16834A]">Wholesale</Link>
            <Link href="/delivery" className="hover:text-[#16834A]">Delivery</Link>
          </nav>
          <form action="/search" role="search" className="order-3 flex min-w-[220px] flex-1 sm:order-none sm:max-w-md lg:ml-auto">
            <input name="q" defaultValue={q} placeholder="Search South African products…" aria-label="Search products" className="w-full rounded-l-full border border-r-0 border-zinc-200 bg-zinc-50 px-5 py-2.5 text-sm outline-none focus:border-[#16834A]" />
            <button className="rounded-r-full bg-[#16834A] px-5 text-sm font-bold text-white">Search</button>
          </form>
          <nav className="ml-auto flex items-center gap-4 text-sm font-bold text-[#0a3f29] lg:ml-0" aria-label="Account">
            <Link href="/?view=track" className="hidden sm:inline">Track order</Link>
            <Link href={user ? '/account' : '/account/login'}>{user ? 'My account' : 'Sign in'}</Link>
            <CartLink />
          </nav>
        </div>
      </header>
      <div id="main" className="pb-16">{children}</div>
      <SiteFooter />
    </div>
  )
}
