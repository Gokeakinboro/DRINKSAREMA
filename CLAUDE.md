# DrinksArena — online drinks store

E-commerce storefront + admin. Domain **drinksarena.net**. Repo `DRINKSAREMA`.

## Where it runs (KEY topology — easy to get wrong)
- **Backend + database on server 176** (176.57.188.45): `/opt/drinks-arena`, port
  **5000**. Live API: api.drinksarena.net → 176. (⚠️ The 45 box also has a Postgres
  but it's a STALE leftover — ignore it.)
- **Frontend on 45** (45.141.122.223).

## Notes
- Paystack **sandbox** configured. Guest checkout needs `prisma generate` after any
  schema change (missing generate = the classic guest-checkout break).
- Admin at drinksarena.net/admin.
- Playwright e2e (44 tests). `products.js`: a non-UUID slug must 404, not 500.
- Catalogue loaded from CSV (price 0 → OUT OF STOCK) with per-product Openverse
  images + category fallback.

Detailed memory: this repo's Claude namespace `MEMORY.md`.
