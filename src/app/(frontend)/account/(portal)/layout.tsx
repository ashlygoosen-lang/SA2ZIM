import Link from 'next/link'
import { redirect } from 'next/navigation'
import { appAuth } from '@/lib/app-auth'
import { SiteShell } from '@/components/site/SiteShell'
import { logoutAction } from '../actions'

const links = [['/account', 'Orders'], ['/account/addresses', 'Addresses'], ['/account/wishlist', 'Wishlist'], ['/account/profile', 'Profile & password'], ['/account/support', 'Support']]

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const user = await appAuth.currentUser()
  if (!user) redirect('/account/login')
  return (
    <SiteShell>
      <div className="mx-auto max-w-6xl px-5 py-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div><h1 className="text-3xl font-extrabold text-[#0a3f29]">My account</h1><p className="text-zinc-500">Welcome, {user.fullName}.{user.loyaltyPoints ? ` ${user.loyaltyPoints} loyalty points.` : ''}</p></div>
          <form action={logoutAction}><button className="rounded-lg border border-zinc-200 bg-white px-5 py-2.5 text-sm font-bold">Sign out</button></form>
        </div>
        <div className="grid gap-6 lg:grid-cols-[230px_1fr]">
          <aside className="h-fit rounded-xl bg-[#0a3f29] p-3 text-sm text-white">
            {links.map(([href, label]) => <Link key={href} href={href} className="block rounded-lg px-4 py-3 font-semibold text-white/85 hover:bg-white/10">{label}</Link>)}
          </aside>
          <section>{children}</section>
        </div>
      </div>
    </SiteShell>
  )
}
