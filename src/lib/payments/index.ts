import 'server-only'

import { PaystackGateway } from './paystack'
import type { PaymentGateway, PaymentRequest } from './types'

class UnconfiguredGateway implements PaymentGateway {
  constructor(
    readonly id: string,
    readonly supportedCurrencies: Array<'ZAR' | 'USD' | 'ZWG'>,
  ) {}

  async initiate(_request: PaymentRequest) {
    return { available: false as const, reason: `${this.id} has not been configured for this environment.` }
  }

  async verify(_reference: string) {
    return { status: 'pending' as const, verified: false as boolean }
  }

  async verifyWebhook(_body: string, _headers: Headers) {
    return { valid: false }
  }

  async refund(_reference: string, _amount: number) {
    return { accepted: false }
  }
}

export const paymentGateways: Record<string, PaymentGateway> = {
  paystack: new PaystackGateway(),
  payfast: new UnconfiguredGateway('PayFast', ['ZAR']),
  peach: new UnconfiguredGateway('Peach Payments', ['ZAR', 'USD']),
  paygate: new UnconfiguredGateway('PayGate', ['ZAR']),
  ecocash: new UnconfiguredGateway('EcoCash', ['USD', 'ZWG']),
  onemoney: new UnconfiguredGateway('OneMoney', ['USD', 'ZWG']),
  innbucks: new UnconfiguredGateway('InnBucks', ['USD']),
}
