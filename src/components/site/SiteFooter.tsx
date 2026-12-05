import Link from 'next/link'
import config from '@payload-config'
import { getPayload } from 'payload'
import { contact, whatsappLink } from '@/lib/contact'
import { BackToTop } from './BackToTop'
import { BrandLogo } from './BrandLogo'
import { NewsletterForm } from './NewsletterForm'

async function load() {
  try {
    const payload = await getPayload({ config })
    const [categories, cities] = await Promise.all([
      payload.find({ collection: 'categories', depth: 0, limit: 6, sort: 'name', where: { active: { equals: true } } }),
      payload.find({ collection: 'delivery-locations', depth: 0, limit: 12, sort: 'name', where: { active: { equals: true } } }),
    ])
    return { categories: categories.docs, cities: cities.docs }
  } catch {
    return { categories: [], cities: [] }
  }
}

const Icon = ({ d }: { d: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)

export async function SiteFooter() {
  const { categories, cities } = await load()
  const wa = whatsappLink()
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="sf-wrap">
        <section className="sf-cta" aria-label="Get help">
          <div>
            <h2>Questions about an order or delivery?</h2>
            <p>Our team is happy to help — we reply as quickly as we can.</p>
          </div>
          <div className="sf-cta-actions">
            {wa && <a className="sf-btn sf-btn-wa" href={wa} target="_blank" rel="noreferrer"><Icon d="M21 12a9 9 0 1 1-3.4-7L21 3l-1 4.2A9 9 0 0 1 21 12Z" /> Chat on WhatsApp</a>}
            {contact.email && <a className="sf-btn sf-btn-ghost" href={`mailto:${contact.email}`}><Icon d="M4 6h16v12H4zM4 7l8 6 8-6" /> {contact.email}</a>}
            <Link className="sf-btn sf-btn-ghost" href="/contact">Contact support</Link>
          </div>
        </section>

        <div className="sf-main">
          <div className="sf-brand">
            <BrandLogo light />
            <p>South African groceries, home essentials and more — carefully shopped, packed and delivered to your family across Zimbabwe.</p>
            <ul className="sf-contact">
              {contact.phone && <li><Icon d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /><a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a></li>}
              {contact.hours && <li><Icon d="M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /><span>{contact.hours}</span></li>}
            </ul>
            {contact.social.length > 0 && (
              <ul className="sf-social" aria-label="Social media">
                {contact.social.map(([name, href]) => <li key={name}><a href={href} target="_blank" rel="noreferrer noopener">{name}</a></li>)}
              </ul>
            )}
          </div>

          <div role="navigation" aria-label="Shop">
            <h3>Shop</h3>
            <ul>
              <li><Link href="/?view=shop">All products</Link></li>
              {categories.map((c) => <li key={c.id}><Link href={`/category/${c.slug}`}>{c.name}</Link></li>)}
              <li><Link href="/#packages">Grocery packages</Link></li>
              <li><Link href="/?view=wholesale">Wholesale</Link></li>
            </ul>
          </div>

          <div role="navigation" aria-label="Help and support">
            <h3>Help &amp; support</h3>
            <ul>
              <li><Link href="/?view=track">Track your order</Link></li>
              <li><Link href="/delivery">Delivery information</Link></li>
              <li><Link href="/returns">Returns &amp; refunds</Link></li>
              <li><Link href="/faq">FAQs</Link></li>
              <li><Link href="/contact">Contact us</Link></li>
              <li><Link href="/account">My account</Link></li>
            </ul>
          </div>

          <div role="navigation" aria-label="Company">
            <h3>Company</h3>
            <ul>
              <li><Link href="/about">About SA2ZIM</Link></li>
              <li><Link href="/privacy">Privacy policy</Link></li>
              <li><Link href="/terms">Terms &amp; conditions</Link></li>
            </ul>
          </div>

          <div className="sf-sub">
            <h3>Stay in the loop</h3>
            <p>Offers, new arrivals and delivery updates — no spam, unsubscribe any time.</p>
            <NewsletterForm />
          </div>
        </div>

        <div className="sf-strip">
          {cities.length > 0 && (
            <div>
              <span className="sf-label">We deliver to</span>
              <ul className="sf-chips">{cities.map((c) => <li key={c.id}>{c.name}</li>)}</ul>
            </div>
          )}
          <div>
            <span className="sf-label">Secure payment</span>
            <ul className="sf-chips sf-pay"><li>Visa</li><li>Mastercard</li><li>Mobile money</li><li>Bank transfer</li></ul>
          </div>
        </div>

        <div className="sf-bottom">
          <span>© {year} SA2ZIM. All rights reserved.</span>
          <span className="sf-legal"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/returns">Returns</Link></span>
          <BackToTop />
        </div>
      </div>
    </footer>
  )
}
