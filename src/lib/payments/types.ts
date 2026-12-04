export type PaymentCurrency = 'ZAR' | 'USD' | 'ZWG'
export type PaymentStatus = 'pending' | 'processing' | 'paid' | 'failed' | 'cancelled' | 'refunded'

export type PaymentRequest = {
  orderNumber: string
  amount: number
  currency: PaymentCurrency
  returnPath: string
  cancelPath: string
  idempotencyKey: string
  customerEmail: string
}

export type PaymentInitiation =
  | { available: true; providerReference: string; redirectURL: string }
  | { available: false; reason: string }

export interface PaymentGateway {
  readonly id: string
  readonly supportedCurrencies: PaymentCurrency[]
  initiate(request: PaymentRequest): Promise<PaymentInitiation>
  verify(reference: string): Promise<{ status: PaymentStatus; verified: boolean; amount?: number; currency?: string }>
  verifyWebhook(body: string, headers: Headers): Promise<{ valid: boolean; eventId?: string; reference?: string }>
  refund(reference: string, amount: number): Promise<{ accepted: boolean; refundReference?: string }>
}
