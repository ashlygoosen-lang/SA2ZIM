import Link from 'next/link'
import { SiteShell } from '@/components/site/SiteShell'

export const metadata = { title: 'Contact & support | SA2ZIM', description: 'Get help with your SA2ZIM order, delivery or payment.' }

export default function ContactPage() {
  return (
    <SiteShell>
      <main className="mx-auto max-w-3xl px-5 py-12">
        <h1 className="text-3xl font-extrabold text-[#0a3f29]">Contact &amp; support</h1>
        <p className="mt-3 text-zinc-600">Questions about an order, delivery or payment? We’re here to help.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link href="/account/support" className="rounded-xl border border-[#dfe6df] bg-white p-6"><h2 className="font-extrabold text-[#0a3f29]">Open a support request</h2><p className="mt-1 text-sm text-zinc-500">Sign in to raise a ticket and follow its progress.</p></Link>
          <Link href="/?view=track" className="rounded-xl border border-[#dfe6df] bg-white p-6"><h2 className="font-extrabold text-[#0a3f29]">Track an order</h2><p className="mt-1 text-sm text-zinc-500">Use your order number and email.</p></Link>
        </div>
      </main>
    </SiteShell>
  )
}
