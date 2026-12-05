import Link from 'next/link'
import { InfoPage } from '@/components/site/InfoPage'

export const metadata = { title: 'FAQs | SA2ZIM', description: 'Answers to common questions about ordering, payment, delivery and returns with SA2ZIM.' }

const faqs: Array<[string, React.ReactNode, string]> = [
  ['How does SA2ZIM work?', <>You choose products, enter your delivery details in Zimbabwe and pay online. We purchase, pack and send your order, and you can follow it with order tracking. See <Link href="/about">About us</Link>.</>, 'You choose products, enter your delivery details in Zimbabwe and pay online. We purchase, pack and send your order, and you can follow it with order tracking.'],
  ['Which cities do you deliver to?', <>The current list, with fees and estimated times, is on the <Link href="/delivery">Delivery information</Link> page.</>, 'The current list, with fees and estimated times, is on the Delivery information page.'],
  ['How do I pay?', 'You pay securely online through Paystack, using a card or mobile money where available. Prices are in South African rand (ZAR).', 'You pay securely online through Paystack, using a card or mobile money where available. Prices are in South African rand (ZAR).'],
  ['When is my order confirmed?', 'Your order is received as soon as you place it, and it is marked as paid only after the payment provider has verified your payment. You will get an email at each stage.', 'Your order is received as soon as you place it, and it is marked as paid only after the payment provider has verified your payment.'],
  ['What is the service fee?', 'A fee of 8% of the product subtotal covers sourcing, checking and packing your order. It is shown at checkout before you pay, together with the delivery fee.', 'A fee of 8% of the product subtotal covers sourcing, checking and packing your order, shown at checkout before you pay.'],
  ['Can I track my order?', <>Yes. Use <Link href="/?view=track">Track order</Link> with your order number and email, or sign in to see every order and its progress.</>, 'Yes. Use Track order with your order number and email, or sign in to see every order and its progress.'],
  ['Can I cancel or change an order?', 'You can cancel online while an order is unpaid and has just been received. After that, please contact support and we will do what we can.', 'You can cancel online while an order is unpaid and has just been received. After that, please contact support.'],
  ['What if an item is damaged or missing?', <>Tell us as soon as possible — see <Link href="/returns">Returns &amp; refunds</Link>. Signed-in customers can request a return from the order page.</>, 'Tell us as soon as possible — see Returns & refunds. Signed-in customers can request a return from the order page.'],
  ['Do you offer discount codes?', 'Sometimes. If you have a code, enter it in the Discount code box at checkout and the saving is applied to your total.', 'Sometimes. If you have a code, enter it in the Discount code box at checkout.'],
  ['Do you sell to businesses?', <>Yes — see our <Link href="/?view=wholesale">wholesale</Link> page to tell us what your business needs.</>, 'Yes — see our wholesale page to tell us what your business needs.'],
]

export default function FAQPage() {
  const jsonLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, , text]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text } })) }
  return (
    <InfoPage eyebrow="Help" title="Frequently asked questions" intro="Quick answers about ordering, paying and delivery. Can’t find what you need? Contact us.">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    </InfoPage>
  )
}
