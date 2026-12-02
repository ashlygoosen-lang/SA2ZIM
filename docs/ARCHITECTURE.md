# SA2ZIM commerce architecture

## Runtime boundaries

- **Next.js App Router** renders the customer application and owns validated server actions.
- **Payload** is the durable source of truth and provides the staff administration workspace at `/admin`.
- **Figma Cloud** provides the managed database, file storage, deployment runtime and Payload Admin authentication.
- **Public app accounts** use the separate `users` auth collection and the isolated HTTP-only `app-session` cookie. They never grant access to Payload Admin.
- **Payment providers** implement the `PaymentGateway` interface. Unconfigured providers return `available: false`; the browser never decides that a payment succeeded.

## Data domains

| Domain | Collections |
| --- | --- |
| Identity | `admins`, `users`, `addresses` |
| Catalogue | `categories`, `products`, `media` |
| Commerce | `baskets`, `orders`, `payments`, `promotions` |
| Purchasing | `suppliers`, `purchase-orders`, `inventory-movements` |
| Logistics | `shipments`, `delivery-locations` |
| Service | `support-tickets`, `returns` |
| Finance and governance | `expenses`, `audit-logs` |

Orders store product names, SKUs, unit prices, purchase costs, exchange rates and fee components at purchase time. Later catalogue edits therefore do not rewrite historical transactions.

## Security model

- Public catalogue reads expose only active products.
- Customer data is owner-scoped at the Payload collection boundary.
- Order creation requires the private `validatedCheckout` request context, after the server recalculates prices, stock and delivery eligibility.
- Public tracking requires both order number and checkout email and exposes only a sanitized status timeline.
- Payment and audit records are staff-only and cannot be deleted through normal collection access.
- Raw card numbers and CVV values are never accepted or stored.
- Product import eligibility defaults to `requires-review`; no item is assumed legally importable.

## Rendering lifecycle

- `/` is **request-time operational** because product prices and availability change frequently. A bounded read timeout renders a truthful empty state if the managed backend is temporarily unavailable.
- `/account` is **request-time protected** and reads the isolated customer session.
- `/account/login` and `/account/register` are fixed UI routes with request-time query-message handling.
- `/admin` is managed by Payload.

## Payment workflow

1. Validate customer and delivery fields on the server.
2. Re-read active products and verified prices from Payload.
3. Validate held stock or mark supplier-purchase items pending.
4. Read the configured delivery location and method.
5. Calculate service and delivery fees on the server.
6. Create an immutable order request with `awaiting-payment`.
7. When a provider is configured, create a pending payment with a unique idempotency key.
8. Verify signed webhooks and independently verify provider status where supported.
9. Mark the payment and order paid only after server-side verification.
10. Store webhook identifiers to prevent duplicate processing.

## Remaining provider dependencies

Commercial launch requires selecting and onboarding licensed payment providers, an email delivery provider, WhatsApp Business access, an exchange-rate provider, and the legal/customs rules applicable to SA2ZIM’s actual product catalogue. Provider credentials must be added through Make environment-variable settings and read only by server-side modules.
