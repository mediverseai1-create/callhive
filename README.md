# CallHive

Next.js 16 (webpack build) + Supabase + Gemini. Hosting: Hostinger Node.js Web App.

## Setup
1. Create a Supabase project, run `supabase/schema.sql` in the SQL editor (existing installs: run `supabase/grants.sql`).
2. Copy `.env.example` to `.env.local` and fill values.
3. `npm install && npm run dev`

## Hostinger settings
Framework: Next.js · Node 22 · Package manager: npm · Build: `npm run build` (runs `next build --webpack`) · Start: `npm run start` · Output: `.next`
Set every variable from `.env.example` in the Hostinger dashboard.

## Payments
Stripe payment links are used for checkout (`client_reference_id` = user id). Plans activate only via the signed webhook
`POST /api/stripe/webhook` (event `checkout.session.completed`). Add that endpoint in Stripe and set `STRIPE_WEBHOOK_SECRET`.
Plan is derived from amount: 4700/5700/9700 cents. Note: AI action counters reset on each confirmed payment; no automatic monthly renewal reset yet.

## Known gaps
Dialer, direct CRM sync and file upload are not implemented; marketing stats/quotes are labelled sample content.
