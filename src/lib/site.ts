export const SITE_NAME = 'SA2ZIM'
export const SITE_TAGLINE = 'Shop SA. Deliver ZIM.'

export function siteURL() {
  return (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.RAILWAY_PUBLIC_DOMAIN ? `https://${process.env.RAILWAY_PUBLIC_DOMAIN}` : 'http://localhost:3000')
  ).replace(/\/$/, '')
}

export const money = (value: number) => `R ${value.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
