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
