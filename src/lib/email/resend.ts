import type { EmailAdapter } from 'payload'

type Addr = string | { name?: string; address: string } | undefined
const fmt = (a: Addr): string | undefined => (!a ? undefined : typeof a === 'string' ? a : a.name ? `${a.name} <${a.address}>` : a.address)
const list = (a: unknown): string[] | undefined => {
  if (!a) return undefined
  return (Array.isArray(a) ? a : [a]).map((x) => fmt(x as Addr)!).filter(Boolean)
}

/** Sends mail through the Resend HTTP API. Enabled only when RESEND_API_KEY is set. */
export const resendAdapter: EmailAdapter = () => {
  const fromAddress = process.env.EMAIL_FROM_ADDRESS || 'onboarding@resend.dev'
  const fromName = process.env.EMAIL_FROM_NAME || 'SA2ZIM'
  return {
    name: 'resend',
    defaultFromAddress: fromAddress,
    defaultFromName: fromName,
    sendEmail: async (message) => {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: fmt(message.from as Addr) || `${fromName} <${fromAddress}>`,
          to: list(message.to),
          cc: list(message.cc),
          bcc: list(message.bcc),
          reply_to: process.env.EMAIL_REPLY_TO || undefined,
          subject: message.subject,
          html: message.html,
          text: message.text,
        }),
      })
      if (!res.ok) throw new Error(`Resend error ${res.status}: ${await res.text()}`)
      return res.json()
    },
  }
}

export const emailEnabled = () => Boolean(process.env.RESEND_API_KEY)
