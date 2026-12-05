import Link from 'next/link'
import { SiteShell } from '@/components/site/SiteShell'
import { contact, whatsappLink } from '@/lib/contact'

export const metadata = { title: 'Contact & support | SA2ZIM', description: 'Get help with your SA2ZIM order, delivery or payment.' }

export default function ContactPage() {
  const wa = whatsappLink()
  const cards: Array<[string, string, string, boolean?]> = [
    ['Open a support request', 'Sign in to raise a ticket about an order, payment or delivery and follow its progress.', '/account/support'],
    ['Track an order', 'Use your order number and email to see where your order is.', '/?view=track'],
    ['Frequently asked questions', 'Quick answers on ordering, payment, delivery and returns.', '/faq'],
    ['Returns & refunds', 'Damaged, incorrect or missing item? Here is what to do.', '/returns'],
  ]
  return (
    <SiteShell>
      <main className="mx-auto max-w-4xl px-5 py-12">
        <h1 className="text-4xl font-extrabold tracking-tight text-[#0a3f29]">Contact &amp; support</h1>
        <p className="mt-3 max-w-2xl text-lg text-zinc-600">Questions about an order, delivery or payment? We’re here to help.</p>
        {(wa || contact.email || contact.phone) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {wa && <a href={wa} target="_blank" rel="noreferrer" className="rounded-full bg-[#16834A] px-6 py-3 text-sm font-bold text-white">Chat on WhatsApp</a>}
            {contact.email && <a href={`mailto:${contact.email}`} className="rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm font-bold">{contact.email}</a>}
            {contact.phone && <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm font-bold">{contact.phone}</a>}
          </div>
        )}
        {contact.hours && <p className="mt-3 text-sm text-zinc-500">Support hours: {contact.hours}</p>}
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {cards.map(([title, text, href]) => (
            <Link key={title} href={href} className="rounded-2xl border border-[#dfe6df] bg-white p-6 transition hover:border-[#16834A] hover:shadow-md">
              <h2 className="font-extrabold text-[#0a3f29]">{title} →</h2>
              <p className="mt-1 text-sm text-zinc-500">{text}</p>
            </Link>
          ))}
        </div>
      </main>
    </SiteShell>
  )
}
