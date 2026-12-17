# Africano Shop (أفريكانو شوب)

Trust-first marketplace for new and used electronics in Egypt. Built as a real Next.js 14 project: App Router, TypeScript, Tailwind CSS, full Arabic RTL.

This is the app UI and flow layer running on mock data. There is no backend, no database and no real payment gateway yet (see "What is real vs mocked" below).

## Requirements

- Node.js 20.9+ (tested on Node 22)
- npm 9+
- Next.js 16.5.2 (Active LTS) with React 19, built with Turbopack

## Run locally

```bash
npm install
npm run dev
```

`next dev` and `next build` both run on Turbopack in Next.js 16.

Open http://localhost:3000 — the app starts in Arabic RTL.

Production build:

```bash
npm run build
npm start
```

## Pages

| Route | What it does |
| --- | --- |
| `/` | Home: hero, trust strip, category filters, search, sort, listing grid (verified listings rank first) |
| `/listing/[id]` | Device page: Device Passport (health, power-on hours, reallocated sectors, battery health/cycles, memory test, shutter count, serial check, QR), fair price meter, seller card, buy / chat actions |
| `/checkout/[id]` | Escrow checkout: delivery details, payment method (Vodafone Cash, InstaPay, Fawry, cash on delivery), escrow steps, order creation |
| `/sell` | Sell flow: publish a listing, plus a trade-in value estimator |
| `/chat` | Buyer/seller conversation list and thread |
| `/profile` | Account: orders with escrow state machine (held → inspection → released / disputed) and my listings |
| `/compatibility` | Upgrade compatibility checker: RAM type, max capacity, slots, supported storage per laptop model, plus matching parts |

## Structure

```
src/
  app/            routes (App Router)
  components/     Header, Footer, ListingCard, PassportPanel, FairPriceMeter, EscrowSteps, Stars
  lib/
    data.ts       mock sellers, listings, laptop model DB, payment methods, trade-in table
    store.tsx     React context state (listings, orders, conversations) persisted to localStorage
    format.ts     EGP formatting, fair-price banding, Arabic dates
    types.ts      domain types
```

## Design

- Arabic first, `dir="rtl"`, Cairo font (loaded with `next/font/google`)
- Brand colors: deep green `#0B6E4F` (`brand`), gold `#F4B942` (`gold`), defined in `tailwind.config.ts`
- Mobile-first layouts, sticky header, responsive grids

## What is real vs mocked

Real: routing, RTL layout and typography, Device Passport rendering and verification badges, fair-price calculation from listing price vs market average, escrow order state machine, listing creation flow, compatibility lookup against a seeded model table, persistence of orders/listings/chats in the browser's localStorage.

Mocked: all listings, sellers and prices are seed data in `src/lib/data.ts`; the QR code is a decorative placeholder, not a real encoded link; payments are simulated (no gateway); no server, auth, database or image uploads; chat messages stay on the device and the seller never replies automatically.

## Next steps to go production

1. Replace `src/lib/data.ts` with a database (Postgres/Supabase) and API routes.
2. Add authentication and real user roles (buyer, seller, technician, admin).
3. Wire the payment providers behind one `PaymentProvider` interface (Vodafone Cash, InstaPay, Fawry, COD), then escrow ledger + webhooks.
4. Move the Device Passport to a signed, immutable report record; generate a real QR that resolves to the report URL.
5. Add technician app endpoints for uploading test results (SMART, MemTest, shutter count).
6. Localisation: `next-intl` with `ar` / `en` / `fr` dictionaries and multi-currency.
