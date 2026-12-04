import Link from 'next/link'
import { connection } from 'next/server'
import { settleByReference } from '@/lib/payments/service'
import { appAuth } from '@/lib/app-auth'

export const metadata = { title: 'Payment status', robots: { index: false } }

export default async function PaymentReturn({ searchParams }: { searchParams: Promise<{ reference?: string; trxref?: string }> }) {
  await connection()
  const params = await searchParams
  const reference = params.reference || params.trxref
  const result = reference ? await settleByReference(reference) : { state: 'unknown' as const, orderNumber: undefined }
  const user = await appAuth.currentUser()
  const copy = {
    paid: ['Payment received — thank you!', 'We have verified your payment and started preparing your order. A receipt is on its way to your email.'],
    pending: ['Payment is being confirmed', 'Your bank or wallet has not confirmed the payment yet. This page updates automatically once it does — you can also check your order any time.'],
    failed: ['Payment was not completed', 'No money was taken for this attempt. You can try again from your order page.'],
    unknown: ['We could not find that payment', 'If you were charged, contact us with your payment reference and we will sort it out right away.'],
  }[result.state]
  return (
    <main className="grid min-h-screen place-items-center bg-[#f6f8f5] px-5">
      <div className="w-full max-w-lg rounded-2xl border border-[#dfe6df] bg-white p-8 text-center shadow-sm">
        <div className={`mx-auto grid h-14 w-14 place-items-center rounded-full text-2xl ${result.state === 'paid' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>{result.state === 'paid' ? '✓' : '!'}</div>
        <h1 className="mt-5 text-2xl font-extrabold text-[#0a3f29]">{copy[0]}</h1>
        <p className="mt-3 text-zinc-600">{copy[1]}</p>
        {result.orderNumber && <p className="mt-4 text-sm text-zinc-500">Order <strong className="text-zinc-800">{result.orderNumber}</strong></p>}
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {result.orderNumber && user && <Link href={`/account/orders/${result.orderNumber}`} className="rounded-lg bg-[#16834A] px-5 py-3 text-sm font-bold text-white">View my order</Link>}
          {result.orderNumber && !user && <Link href="/?view=track" className="rounded-lg bg-[#16834A] px-5 py-3 text-sm font-bold text-white">Track my order</Link>}
          <Link href="/" className="rounded-lg border border-zinc-200 px-5 py-3 text-sm font-bold text-zinc-700">Keep shopping</Link>
        </div>
        {result.state === 'pending' && <meta httpEquiv="refresh" content="6" />}
      </div>
    </main>
  )
}
