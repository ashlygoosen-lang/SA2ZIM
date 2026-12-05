import Link from 'next/link'
import { InfoPage } from '@/components/site/InfoPage'

export const metadata = { title: 'Terms & conditions | SA2ZIM', description: 'The terms that apply when you use SA2ZIM and place an order.' }

export default function TermsPage() {
  return (
    <InfoPage eyebrow="Legal" title="Terms & conditions" intro="By using SA2ZIM and placing an order you agree to these terms.">
      <h2>1. Our service</h2>
      <p>SA2ZIM sources South African products on your behalf and arranges delivery to Zimbabwe. Product availability depends on our suppliers and can change.</p>
      <h2>2. Orders and payment</h2>
      <p>Placing an order is a request to buy. Prices are shown in South African rand (ZAR). An order is confirmed as paid only once our payment provider verifies your payment. We may cancel and refund an order if an item is unavailable or a pricing error occurred.</p>
      <h2>3. Fees</h2>
      <p>Your total is made up of the product prices, a service fee and a delivery fee, all shown before you pay. Any customs duties or levies that apply to your order will be communicated to you.</p>
      <h2>4. Delivery</h2>
      <p>Delivery times are estimates. Please make sure your delivery address and phone number are correct so our delivery partners can reach the recipient. See <Link href="/delivery">Delivery information</Link>.</p>
      <h2>5. Returns and refunds</h2>
      <p>Problems with an order are handled as described in our <Link href="/returns">Returns &amp; refunds</Link> page.</p>
      <h2>6. Your account</h2>
      <p>Keep your password secure and tell us if you suspect unauthorised use of your account. We may suspend accounts that are used fraudulently or abusively.</p>
      <h2>7. Reviews</h2>
      <p>Reviews must be honest and respectful. We may remove reviews that are abusive, misleading or unrelated to the product.</p>
      <h2>8. Liability</h2>
      <p>To the extent permitted by law, SA2ZIM is not liable for indirect or consequential losses. Nothing in these terms limits any rights you have under applicable consumer-protection law.</p>
      <h2>9. Changes</h2>
      <p>We may update these terms from time to time; the version on this page applies to orders placed after the update. Questions? <Link href="/contact">Contact us</Link>.</p>
      <p className="info-note">These terms were last updated on 4 December 2026.</p>
    </InfoPage>
  )
}
