# SA2ZIM Shopping

Shop South African products delivered across Zimbabwe. Next.js 16 storefront + Payload 4 CMS/backend on Postgres.

```bash
cp .env.example .env      # set DATABASE_URL and PAYLOAD_SECRET
pnpm install
pnpm migrate              # create tables
pnpm dev                  # http://localhost:3000  (admin: /admin)
```

See `docs/ARCHITECTURE.md` and `docs/DEPLOYMENT.md`.
