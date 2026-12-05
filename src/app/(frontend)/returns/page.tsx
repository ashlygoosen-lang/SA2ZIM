import Link from 'next/link'
import { InfoPage } from '@/components/site/InfoPage'

export const metadata = { title: 'Returns & refunds | SA2ZIM', description: 'What to do if an item arrives damaged, incorrect or missing, and how refunds work.' }

export default function ReturnsPage() {
  return (
    <InfoPage eyebrow="Returns" title="Returns & refunds" intro="If something is not right with your order, we want to put it right.">
      <h2>If there is a problem</h2>
      <p>Contact us as soon as possible after your order arrives — ideally within 48 hours — and tell us what happened. Sign in and use <strong>Request return / refund</strong> on the order page, or <Link href="/contact">contact support</Link>. Photos of damaged or incorrect items help us resolve it faster.</p>
      <h2>What we can help with</h2>
      <ul>
        <li>Items that arrive damaged or spoiled</li>
        <li>Incorrect items, or items missing from your order</li>
        <li>Quality problems with a product</li>
      </ul>
      <h2>Cancelling an order</h2>
      <p>You can cancel an order online while it is still unpaid and has just been received. Once payment has been made and we have started processing the order, please contact support instead.</p>
      <h2>Refunds</h2>
      <p>Approved refunds are returned to the original payment method through our payment provider. The time it takes to appear depends on your bank or mobile money provider.</p>
      <p className="info-note">Some products (for example perishable goods) may not be returnable for change-of-mind reasons. We will always tell you what options are available for your situation.</p>
    </InfoPage>
  )
}
