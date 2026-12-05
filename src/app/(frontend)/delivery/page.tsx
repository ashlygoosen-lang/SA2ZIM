import { connection } from 'next/server'
import config from '@payload-config'
import { getPayload } from 'payload'
import { InfoPage } from '@/components/site/InfoPage'
import { money } from '@/lib/site'

export const metadata = { title: 'Delivery information | SA2ZIM', description: 'Delivery cities, fees and estimated times for orders sent from South Africa to Zimbabwe.' }

export default async function DeliveryPage() {
  await connection()
  const payload = await getPayload({ config })
  const cities = await payload.find({ collection: 'delivery-locations', depth: 0, limit: 50, sort: 'name', where: { active: { equals: true } } }).catch(() => null)
  return (
    <InfoPage eyebrow="Delivery" title="Delivery information" intro="We deliver South African products to cities and towns across Zimbabwe, to your door or to a collection point.">
      <h2>Where we deliver</h2>
      {cities && cities.docs.length > 0 ? (
        <div className="overflow-x-auto">
          <table>
            <thead><tr><th>Destination</th><th>Delivery fee</th><th>Estimated time</th><th>Options</th></tr></thead>
            <tbody>
              {cities.docs.map((c) => (
                <tr key={c.id}><td><strong>{c.name}</strong></td><td>{money(c.deliveryFeeZAR)}</td><td>{c.estimatedDays ? `${c.estimatedDays} days` : '—'}</td><td>{(c.methods ?? []).map((m) => m.replaceAll('-', ' ')).join(', ') || '—'}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : <p>Our delivery locations are being updated — please check back shortly.</p>}
      <p className="info-note">Estimated times start once your payment is verified and your order has been packed. They are estimates, not guarantees, and can be affected by customs processing, public holidays and road conditions.</p>
      <h2>What you pay</h2>
      <ul>
        <li>The price of your products.</li>
        <li>A service fee of 8% of the product subtotal, for sourcing, checking and packing your order.</li>
        <li>The delivery fee for your destination (above).</li>
      </ul>
      <p>All three are shown at checkout before you pay. Any discount code you use is deducted from the total.</p>
      <h2>Tracking your order</h2>
      <p>Use <a href="/?view=track">Track order</a> with your order number and email, or sign in to see all your orders. We also email you when the status changes.</p>
    </InfoPage>
  )
}
