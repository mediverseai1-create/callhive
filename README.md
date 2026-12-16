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
`POST /api/stripe/webhook` (events `checkout.session.completed` and `customer.subscription.deleted`). Add that endpoint in Stripe and set `STRIPE_WEBHOOK_SECRET`.
Plan is derived from amount: 4700 (Starter), 5700 (Plus), 9700 (Pro) cents. AI actions renew each calendar month.

## Supabase settings for production
Authentication, URL Configuration: set Site URL to the live domain and allow `https://YOUR-DOMAIN/auth/callback`. Set `NEXT_PUBLIC_SITE_URL` to the same domain.
