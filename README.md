# Vectrabot waitlist

Next.js static landing page with an illustrated workspace tour, product comparison and early-access form.

## Local development

Use Node.js 24 and run `npm ci`, then `npm run dev`. Open http://localhost:3000.

## Build

Run `npm run build` to generate the Next.js static site in `out/` and a standalone preview at `out/page.html`.

## Waitlist endpoint

The host must provide a same-origin `POST /api/waitlist` endpoint. The form sends URL-encoded `email` and `website` (honeypot) fields. A successful HTTP response triggers the confirmation. This repository contains the frontend only.
