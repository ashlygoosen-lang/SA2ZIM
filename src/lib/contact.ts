/**
 * Public contact details, all optional and configured through environment variables
 * so nothing is invented. Anything left unset is simply not shown.
 */
const clean = (v?: string) => (v?.trim() ? v.trim() : undefined)
const digits = (v?: string) => clean(v)?.replace(/[^\d]/g, '')

export const contact = {
  email: clean(process.env.CONTACT_EMAIL),
  phone: clean(process.env.CONTACT_PHONE),
  whatsapp: digits(process.env.WHATSAPP_NUMBER),
  hours: clean(process.env.CONTACT_HOURS),
  social: [
    ['Facebook', clean(process.env.SOCIAL_FACEBOOK)],
    ['Instagram', clean(process.env.SOCIAL_INSTAGRAM)],
    ['TikTok', clean(process.env.SOCIAL_TIKTOK)],
    ['X', clean(process.env.SOCIAL_X)],
  ].filter((s): s is [string, string] => Boolean(s[1])),
}

export const whatsappLink = (text = 'Hi SA2ZIM, I need some help.') =>
  contact.whatsapp ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}` : undefined
