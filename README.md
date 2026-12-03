# Onchwati and Associates, Advocates: website

Next.js 14 (App Router), TypeScript and Tailwind CSS. Maroon and white identity, service-first layout.

## Run it

```bash
npm install
cp .env.example .env.local   # then edit it
npm run dev                   # http://localhost:3000
npm run build && npm start    # production
```

## What to edit

| What | Where |
| --- | --- |
| Phone, email, address, hours, social links | `lib/data.ts` (`firm`) |
| Services, FAQs, related links | `lib/data.ts` (`services`) |
| Team profiles | `lib/data.ts` (`team`) |
| Articles | `lib/data.ts` (`articles`) |
| Photos | `public/images/` (see `docs/IMAGES.md`) |
| Colours and fonts | `tailwind.config.ts`, `app/layout.tsx` |

## Before launch (please confirm)

1. **Services**: keep only the practice areas the firm offers. The list in `lib/data.ts` is a proposal.
2. **Advocate profile**: replace every `[PLACEHOLDER ...]` in `team` (education, admission year, memberships, bio). Add real associates or delete the placeholder cards.
3. **Office hours** and **social links**.
4. **Articles** are drafts. They carry a "draft awaiting review" notice until `reviewed: true`.
5. **Privacy policy and Terms** are drafts to be reviewed against the Data Protection Act, 2019.
6. Set `NEXT_PUBLIC_SITE_URL` to the live domain so canonical links, sitemap and sharing previews are correct.
7. **Email delivery**: create a Resend API key and put it in `.env.local` as `RESEND_API_KEY`. The firm notification is delivered to `onchwatialbertadv@gmail.com` (or `INQUIRY_TO_EMAIL`). For Resend trial testing, use `INQUIRY_FROM_EMAIL="Onchwati and Associates <onboarding@resend.dev>"`; trial sending is restricted to your verified Resend account recipient, so test with the firm's account email. To send confirmation emails to any visitor, verify a sending domain in Resend and use a sender address on that domain. The API now returns an error instead of claiming success when the firm email fails.

## Photos

16 of the 24 photo slots already use your supplied photographs (the two blue desk shots were toned to maroon to keep the palette). The remaining 8 slots (people portraits, hero advocate, a few article images) show placeholders until you add pictures; prompts are in `docs/IMAGES.md`.

## Included

Home, About, Services (8 pages), Team, Insights (4 articles), Contact, Consultation request, Privacy, Terms, 404, sitemap, robots, structured data, WhatsApp button, mobile menu, accessible FAQ accordions, secure inquiry API (validation, sanitising, honeypot, rate limit, security headers).

## Visual refresh (November 2026)

- Reworked the mobile navigation into a full-screen portal-based sliding drawer so it cannot be clipped or hidden by the sticky header; added clear close behavior, escape-key close, active states, contact shortcuts, and consultation CTA.
- Added a frosted mobile bottom navigation dock (Home, Services, Insights, Contact, More) with active states and safe-area spacing; moved the floating WhatsApp shortcut to desktop to prevent overlap on mobile.
- Added the supplied legal-office and brand photography to `public/images/user-supplied/` and surfaced them in the homepage identity gallery.
- Mapped the supplied portrait/legal imagery to existing photo slots so missing-image placeholders are avoided.
- Existing routes, content, service pages, form, and project structure were retained.


## Production domains and brand assets

The canonical production hostname is `https://www.onchwatiadvocates.com`. The `.co.ke` domain and the apex `.com` domain are configured as aliases and are redirected to that canonical hostname by `middleware.ts`, preserving paths and query strings. Keep all three hostnames attached to the same Vercel project and ensure the DNS records match the values shown in Vercel. The sitemap intentionally lists only the canonical `.com` URLs; listing both domains would create duplicate URL signals for search engines.

The official firm artwork is stored at `public/logo-full.png`. The App Router icon assets are `app/favicon.ico`, `app/icon.png` and `app/apple-icon.png`; the manifest is `public/manifest.webmanifest`. Smaller PNG favicon variants are in `public/`.

## Resend email setup

The inquiry endpoint sends email server-side using the Resend HTTP API. Set `RESEND_API_KEY` in Vercel Environment Variables (Production and Preview as required), `INQUIRY_TO_EMAIL` to the firm's verified Gmail address, and `INQUIRY_FROM_EMAIL` to `Onchwati and Associates <onboarding@resend.dev>` while using Resend's testing sender. Resend's unverified testing sender is restricted: the recipient must be an address verified for the Resend account. Verify a sending domain in Resend before sending from an address at the firm's own domain or reliably sending confirmations to arbitrary clients. Never put the API key in a `NEXT_PUBLIC_` variable, source file, or committed `.env` file.
