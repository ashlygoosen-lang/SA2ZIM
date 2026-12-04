import { money, siteURL } from '../site'

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)

export function layout(title: string, bodyHTML: string, cta?: { label: string; href: string }) {
  return `<!doctype html><html><body style="margin:0;background:#f6f8f5;font-family:Arial,Helvetica,sans-serif;color:#1f2a24">
<table width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px"><tr><td align="center">
<table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fff;border-radius:14px;overflow:hidden;border:1px solid #dfe6df">
<tr><td style="background:#0a3f29;padding:20px 28px;color:#fff;font-size:22px;font-weight:800">SA<span style="color:#f2b705">2</span>ZIM<div style="font-size:11px;letter-spacing:.14em;font-weight:600;opacity:.75">SHOP SA. DELIVER ZIM.</div></td></tr>
<tr><td style="padding:28px"><h1 style="margin:0 0 14px;font-size:22px;color:#0a3f29">${esc(title)}</h1>${bodyHTML}
${cta ? `<p style="margin:26px 0 4px"><a href="${cta.href}" style="background:#16834A;color:#fff;text-decoration:none;font-weight:700;padding:13px 22px;border-radius:9px;display:inline-block">${esc(cta.label)}</a></p>` : ''}
</td></tr><tr><td style="padding:18px 28px;background:#f6f8f5;font-size:12px;color:#6b776f">SA2ZIM · South African products delivered across Zimbabwe.<br>Questions? Just reply to this email.</td></tr>
</table></td></tr></table></body></html>`
}

type OrderLike = {
  orderNumber: string
  customerName: string
  grandTotal: number
  destinationCity: string
  status: string
  paymentStatus: string
  items?: Array<{ productName: string; quantity: number; unitPrice: number }> | null
}

const itemsTable = (o: OrderLike) =>
  `<table width="100%" cellpadding="6" cellspacing="0" style="border-collapse:collapse;font-size:14px">${(o.items ?? [])
    .map((i) => `<tr style="border-bottom:1px solid #eef2ee"><td>${esc(i.productName)} × ${i.quantity}</td><td align="right">${money(i.unitPrice * i.quantity)}</td></tr>`)
    .join('')}<tr><td style="font-weight:700;padding-top:12px">Total</td><td align="right" style="font-weight:800;padding-top:12px">${money(o.grandTotal)}</td></tr></table>`

const orderLink = (o: OrderLike) => `${siteURL()}/account/orders/${encodeURIComponent(o.orderNumber)}`
const human = (s: string) => s.replaceAll('-', ' ')

export const orderConfirmation = (o: OrderLike) => ({
  subject: `We received your order ${o.orderNumber}`,
  html: layout(
    `Thanks, ${o.customerName.split(' ')[0]} — order received`,
    `<p>Your order <strong>${o.orderNumber}</strong> for delivery to <strong>${esc(o.destinationCity)}</strong> is in. ${o.paymentStatus === 'paid' ? '' : 'It will move forward as soon as payment is verified.'}</p>${itemsTable(o)}`,
    { label: o.paymentStatus === 'paid' ? 'Track your order' : 'View order & pay', href: orderLink(o) },
  ),
})

export const paymentReceipt = (o: OrderLike) => ({
  subject: `Payment received for ${o.orderNumber}`,
  html: layout('Payment received', `<p>We have verified your payment of <strong>${money(o.grandTotal)}</strong> for order <strong>${o.orderNumber}</strong>. We are now getting your items ready.</p>${itemsTable(o)}`, {
    label: 'Track your order',
    href: orderLink(o),
  }),
})

export const statusUpdate = (o: OrderLike) => ({
  subject: `Order ${o.orderNumber}: ${human(o.status)}`,
  html: layout('Your order has moved', `<p>Order <strong>${o.orderNumber}</strong> is now <strong style="text-transform:capitalize">${human(o.status)}</strong>.</p>`, {
    label: 'Track your order',
    href: orderLink(o),
  }),
})

export const passwordReset = (token: string) => ({
  subject: 'Reset your SA2ZIM password',
  html: layout('Reset your password', `<p>We received a request to reset your password. This link works for one hour. If it wasn’t you, you can ignore this email.</p>`, {
    label: 'Choose a new password',
    href: `${siteURL()}/account/reset-password?token=${encodeURIComponent(token)}`,
  }),
})

export const verifyEmail = (token: string, name?: string) => ({
  subject: 'Verify your SA2ZIM email',
  html: layout(`Welcome${name ? `, ${esc(name.split(' ')[0])}` : ''}!`, `<p>Please confirm your email address to finish creating your SA2ZIM account.</p>`, {
    label: 'Verify email',
    href: `${siteURL()}/account/verify?token=${encodeURIComponent(token)}`,
  }),
})
