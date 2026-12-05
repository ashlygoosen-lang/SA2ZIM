import Link from 'next/link'
import { InfoPage } from '@/components/site/InfoPage'

export const metadata = { title: 'About SA2ZIM', description: 'SA2ZIM helps you shop South African products and have them delivered to your family across Zimbabwe.' }

export default function AboutPage() {
  return (
    <InfoPage eyebrow="About us" title="Shop SA. Deliver ZIM." intro="SA2ZIM makes it simple to buy South African groceries, home essentials and more — and have them delivered to the people you care about in Zimbabwe.">
      <h2>What we do</h2>
      <p>You choose products (or a ready-made grocery package), tell us where in Zimbabwe they should go, and pay securely online. We then purchase, check, pack and send your order, and you can follow each step until it arrives.</p>
      <h2>How we work</h2>
      <ul>
        <li><strong>Transparent costs.</strong> Product prices, our service fee and the delivery fee are shown before you pay.</li>
        <li><strong>Verified payments.</strong> An order is only marked as paid once the payment provider has confirmed it.</li>
        <li><strong>Order tracking.</strong> Every order moves through clear stages, and you are emailed when something changes.</li>
        <li><strong>Real people to help.</strong> If something is not right, our <Link href="/contact">support team</Link> will work with you to fix it.</li>
      </ul>
      <h2>Start shopping</h2>
      <p>Browse the <Link href="/?view=shop">full catalogue</Link>, check <Link href="/delivery">delivery options</Link>, or read the <Link href="/faq">frequently asked questions</Link>.</p>
    </InfoPage>
  )
}
