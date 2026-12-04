import 'server-only'

import { createHmac, timingSafeEqual } from 'crypto'
import { siteURL } from '../site'
import type { PaymentCurrency, PaymentGateway, PaymentRequest, PaymentStatus } from './types'

const API = process.env.PAYSTACK_API_URL || 'https://api.paystack.co'
const secret = () => process.env.PAYSTACK_SECRET_KEY || ''
export const paystackConfigured = () => Boolean(secret())

async function call<T>(path: string, init?: RequestInit): Promise<{ status: boolean; message: string; data: T }> {
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${secret()}`, 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    cache: 'no-store',
  })
  return res.json()
}

// Paystack amounts are in the currency's smallest unit (cents).
const toMinor = (amount: number) => Math.round(amount * 100)
const fromMinor = (amount: number) => amount / 100

export class PaystackGateway implements PaymentGateway {
  readonly id = 'Paystack'
  readonly supportedCurrencies: PaymentCurrency[] = ['ZAR', 'USD']

  async initiate(request: PaymentRequest) {
    if (!paystackConfigured()) return { available: false as const, reason: 'Paystack has not been configured for this environment.' }
    try {
      const response = await call<{ authorization_url: string; reference: string }>('/transaction/initialize', {
        method: 'POST',
        body: JSON.stringify({
          email: request.customerEmail,
          amount: toMinor(request.amount),
          currency: process.env.PAYSTACK_CURRENCY || request.currency,
          reference: request.idempotencyKey,
          callback_url: `${siteURL()}${request.returnPath}`,
          metadata: { orderNumber: request.orderNumber, cancel_action: `${siteURL()}${request.cancelPath}` },
        }),
      })
      if (!response.status) return { available: false as const, reason: response.message || 'Paystack could not start the payment.' }
      return { available: true as const, providerReference: response.data.reference, redirectURL: response.data.authorization_url }
    } catch {
      return { available: false as const, reason: 'Paystack is temporarily unreachable. Please try again.' }
    }
  }

  async verify(reference: string) {
    if (!paystackConfigured()) return { status: 'pending' as PaymentStatus, verified: false }
    const response = await call<{ status: string; amount: number; currency: string }>(`/transaction/verify/${encodeURIComponent(reference)}`)
    if (!response.status) return { status: 'pending' as PaymentStatus, verified: false }
    const map: Record<string, PaymentStatus> = { success: 'paid', failed: 'failed', abandoned: 'cancelled', reversed: 'refunded', ongoing: 'processing', pending: 'pending', processing: 'processing' }
    return {
      status: map[response.data.status] ?? 'pending',
      verified: response.data.status === 'success',
      amount: fromMinor(response.data.amount),
      currency: response.data.currency,
    }
  }

  async verifyWebhook(body: string, headers: Headers) {
    const signature = headers.get('x-paystack-signature') || ''
    if (!paystackConfigured() || !signature) return { valid: false }
    const expected = createHmac('sha512', secret()).update(body).digest('hex')
    const a = Buffer.from(expected)
    const b = Buffer.from(signature)
    if (a.length !== b.length || !timingSafeEqual(a, b)) return { valid: false }
    try {
      const event = JSON.parse(body) as { data?: { id?: number | string; reference?: string } }
      return { valid: true, eventId: event.data?.id ? String(event.data.id) : undefined, reference: event.data?.reference }
    } catch {
      return { valid: false }
    }
  }

  async refund(reference: string, amount: number) {
    if (!paystackConfigured()) return { accepted: false }
    const response = await call<{ id?: number }>('/refund', { method: 'POST', body: JSON.stringify({ transaction: reference, amount: toMinor(amount) }) })
    return { accepted: response.status, refundReference: response.data?.id ? String(response.data.id) : undefined }
  }
}
