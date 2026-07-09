# Lenscandy commerce

Next.js storefront with a separate Express API, MongoDB persistence, and an
authenticated admin workspace.

## Local setup

1. Make sure MongoDB is running at `127.0.0.1:27017`.
2. Copy `.env.example` to `.env.local` and update secrets for non-local use.
3. Install and create the starter catalog:

```bash
npm install
npm run seed
```

4. Start frontend and backend with one command:

```bash
npm run dev
```

| Service | URL |
| --- | --- |
| Storefront | http://localhost:3000 |
| Admin | http://localhost:3000/admin |
| Backend API | http://localhost:3001/api |
| Health check | http://localhost:3001/api/health |

The local admin is `admin@lenscandy.com` / `Admin@123`. Override it with
`ADMIN_EMAIL` and `ADMIN_PASSWORD` before running the seed command.

## Managed data

- Products, inventory, pricing and frame attributes
- Categories and merchandising collections
- Orders, fulfilment and payment states
- Store contact, shipping and announcement settings
