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

`pnpm start:prod` runs `payload migrate` (applies `src/migrations`) and then starts Next.js.

## First run

1. Open `/admin` — the first visit shows **Create first user**; this becomes the master administrator.
2. Configure delivery locations, categories, products (set import eligibility to `eligible`) and promotions.

## Changing the schema

Edit a collection, then `pnpm migrate:create <name>` and commit the generated files in `src/migrations`.

## Before commercial launch

- Add an email provider (customer email verification and password reset currently log to the console).
- Onboard payment providers (gateways report unavailable until configured; orders stay `awaiting-payment`).
- Replace `public/assets/sa2zim-hero.png` (placeholder) with the real hero image.
- Review staff roles, legal pages and product import eligibility.
