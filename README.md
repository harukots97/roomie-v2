# Roomie V2

Landing page + auth + payments, built with [Next.js](https://nextjs.org) and TypeScript.

## Status

- ✅ Landing page with pricing section
- ✅ Sign in / sign up placeholder screens (no auth provider wired up yet)
- ✅ Pricing section links out to a [Stripe Payment Link](https://dashboard.stripe.com/payment-links)
- ⬜ Wire up an auth provider (e.g. Auth.js, Clerk)

## Getting started

This project was hand-authored without running `npm install`, since Node.js
wasn't available in the environment it was created in. Once you have
[Node.js](https://nodejs.org) installed:

```bash
npm install
cp .env.example .env.local
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Set `NEXT_PUBLIC_STRIPE_PAYMENT_LINK` in `.env.local` to your Stripe Payment
Link URL so the pricing button on the landing page works.
