import { paymentGateways } from '@/lib/payments'
import { settleByReference } from '@/lib/payments/service'

export async function POST(request: Request) {
  const body = await request.text()
  const check = await paymentGateways.paystack.verifyWebhook(body, request.headers)
  if (!check.valid) return new Response('Invalid signature', { status: 401 })
  const event = JSON.parse(body) as { event?: string }
  if (event.event === 'charge.success' && check.reference) await settleByReference(check.reference, check.eventId)
  return new Response('ok')
}
