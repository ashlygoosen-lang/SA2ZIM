import Link from 'next/link'
import { InfoPage } from '@/components/site/InfoPage'

export const metadata = { title: 'Privacy policy | SA2ZIM', description: 'How SA2ZIM collects, uses and protects your personal information.' }

export default function PrivacyPage() {
  return (
    <InfoPage eyebrow="Legal" title="Privacy policy" intro="This policy explains what personal information SA2ZIM collects, why, and the choices you have.">
      <h2>Information we collect</h2>
      <ul>
        <li><strong>Account details:</strong> your name, email address, phone number and password (stored securely, never in plain text).</li>
        <li><strong>Order details:</strong> products ordered, delivery address and recipient, order history and support requests.</li>
        <li><strong>Newsletter:</strong> your email address, if you subscribe.</li>
        <li><strong>Reviews:</strong> the ratings and comments you choose to post, shown with your name.</li>
      </ul>
      <h2>How we use it</h2>
      <p>To process and deliver orders, take payment, send order and account emails, provide support, prevent fraud, and — only if you subscribe — send offers and updates.</p>
      <h2>Payments</h2>
      <p>Payments are processed by Paystack. Your card or mobile money details are entered on Paystack’s secure pages and are not stored by SA2ZIM.</p>
      <h2>Who we share it with</h2>
      <p>Only service providers who help us run the shop — for example our payment provider, email delivery provider, hosting and delivery partners — and only what they need to do their job. We do not sell your personal information.</p>
      <h2>Cookies and local storage</h2>
      <p>We use a sign-in cookie to keep you logged in, and your browser’s local storage to remember the contents of your basket. These are essential to how the shop works.</p>
      <h2>Your choices</h2>
      <p>You can update your details in <Link href="/account/profile">your account</Link>, unsubscribe from marketing emails at any time, and ask us to access, correct or delete your personal information by <Link href="/contact">contacting us</Link>.</p>
      <p className="info-note">This policy was last updated on 4 December 2026.</p>
    </InfoPage>
  )
}
