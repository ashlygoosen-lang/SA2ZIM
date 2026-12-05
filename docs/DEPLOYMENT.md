# SA2ZIM deployment (Railway)

One Railway project, two services:

| Service | Purpose |
| --- | --- |
| `web` (this repo) | Next.js storefront + Payload CMS/API at `/admin` and `/api` |
| `Postgres` | Railway Postgres plugin |

## Environment variables (web service)

| Variable | Value |
| --- | --- |
| `DATABASE_URL` | `${{Postgres.DATABASE_URL}}` |
| `PAYLOAD_SECRET` | long random string (`openssl rand -hex 32`) |
| `NEXT_PUBLIC_SITE_URL` | public origin, e.g. `https://sa2zim.up.railway.app` (falls back to `RAILWAY_PUBLIC_DOMAIN`) |
| `MEDIA_DIR` | `/data/media` — mount a Railway volume at `/data` |

Optional variables:

| Variable | Purpose |
| --- | --- |
| `PAYSTACK_SECRET_KEY` | Turns on online payment (cards + mobile money). Without it, orders stay *awaiting payment*. |
| `PAYSTACK_CURRENCY` | Currency charged on Paystack (default `ZAR`; must be enabled on your Paystack account). |
| `RESEND_API_KEY`, `EMAIL_FROM_ADDRESS`, `EMAIL_FROM_NAME` | Turns on order emails, password reset and email verification. Without a key, emails print to the log and new accounts are auto-verified. |
| `CONTACT_EMAIL`, `CONTACT_PHONE`, `WHATSAPP_NUMBER` (digits, e.g. `27821234567`), `CONTACT_HOURS`, `SOCIAL_FACEBOOK` / `SOCIAL_INSTAGRAM` / `SOCIAL_TIKTOK` / `SOCIAL_X` | Contact details for the footer, contact page and WhatsApp chat buttons. Anything left unset is simply hidden. |
| `ALLOWED_ORIGINS` | Extra comma-separated origins (e.g. your custom domain) allowed to sign in. |

`pnpm start:prod` runs `payload migrate` (applies `src/migrations`), then `pnpm seed`, then starts Next.js.
`pnpm seed` only inserts sample categories, 24 products, delivery cities and the `WELCOME10` code when the catalogue is **empty**; it never touches an existing shop.

## Paystack setup

1. In the Paystack dashboard (Settings → API Keys & Webhooks) copy the **secret key** into `PAYSTACK_SECRET_KEY`.
2. Set the **Webhook URL** to `https://<your-domain>/api/webhooks/paystack`.
3. Place a test order with a test key before switching to live keys.

Orders are only marked paid after the server verifies the transaction and amount with Paystack.

## Content you manage in /admin

- **Grocery packages** (Catalogue → Grocery packages): choose products and quantities and an optional saving; the price is always calculated from live product prices.
- **Newsletter subscribers** (Marketing): emails collected by the footer form.
- Policy pages (`/privacy`, `/terms`, `/returns`, `/delivery`, `/faq`) are written in code under `src/app/(frontend)/` — have them reviewed against your actual policies before launch.

## Staff dashboard

`/staff` (sign in through `/admin/login` first) shows revenue, margin, orders by status, low stock, reviews to moderate and open tickets, with quick actions for order status, restocking and review approval.

## First run

1. Open `/admin` — the first visit shows **Create first user**; this becomes the master administrator.
2. Configure delivery locations, categories, products (set import eligibility to `eligible`) and promotions.

## Changing the schema

Edit a collection, then `pnpm migrate:create <name>` and commit the generated files in `src/migrations`.

## Before commercial launch

- Set `RESEND_API_KEY` (and verify your sending domain in Resend) and `PAYSTACK_SECRET_KEY` + webhook URL.
- Replace the sample products with your real catalogue (and upload product photos — mount a volume for `MEDIA_DIR`).
- Replace `public/assets/sa2zim-hero.png` (placeholder) with the real hero image.
- Review staff roles, legal pages and product import eligibility.
