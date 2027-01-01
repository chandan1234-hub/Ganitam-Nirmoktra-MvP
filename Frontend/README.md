# Frontend (Next.js App Router)

This is the Next.js frontend for Ganitam Nirmoktra. The Express backend in `../Backend` remains unchanged; `/api/*` is proxied to it.

## Setup

```bash
npm install
cp .env.example .env.local
# fill in NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY (and CLERK_SECRET_KEY for server-side route protection)
npm run dev
```

The dev server runs on `http://localhost:5173` and proxies `/api/*` to `http://localhost:8000` (override with `API_PROXY_URL` or `NEXT_PUBLIC_API_URL`).

## Scripts

- `npm run dev` — start Next.js in development mode
- `npm run build` — production build
- `npm run start` — run the production build on port 5173
- `npm run lint` — ESLint

## Environment variables

All variables previously prefixed with `VITE_` are now prefixed with `NEXT_PUBLIC_`:

| Old | New |
|---|---|
| `VITE_CLERK_PUBLISHABLE_KEY` | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` |
| `VITE_API_URL` | `NEXT_PUBLIC_API_URL` |
| `VITE_AI_ENDPOINT` | `NEXT_PUBLIC_AI_ENDPOINT` |
| `VITE_USER_SYNC_ENDPOINT` | `NEXT_PUBLIC_USER_SYNC_ENDPOINT` |
| `VITE_USER_USAGE_ENDPOINT` | `NEXT_PUBLIC_USER_USAGE_ENDPOINT` |
| `VITE_EMAILJS_SERVICE_KEY` | `NEXT_PUBLIC_EMAILJS_SERVICE_KEY` |
| `VITE_EMAILJS_TEMPLATE_KEY` | `NEXT_PUBLIC_EMAILJS_TEMPLATE_KEY` |
| `VITE_EMAILJS_PUBLIC_KEY` | `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` |

`CLERK_SECRET_KEY` is used by `middleware.js` to protect `/chat` and `/dashboard` on the server. When it is absent, client-side protection via `ProtectedRoute` still applies.

Solver, chat-history, OCR, and user routes require a Clerk bearer token. The usage display uses the Free plan's five-chat count shown on the plans page.
