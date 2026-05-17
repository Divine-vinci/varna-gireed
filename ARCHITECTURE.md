# Varna Health — System Architecture (BMAD Style)

**Project:** GiREED Capsules Landing Page
**Version:** 1.0
**Date:** 2026-05-17
**Status:** Approved for implementation
**MVP timeline:** 2 days

---

# B — Business Context

## What we're solving

The existing `health.varna.com.ng/sff1gireed/` WordPress page has serious conversion + compliance problems:

- **Meta ad policy risk** — "permanent cure", "100% eradication", "trust our doctors?" language will trigger ad-account suspension
- **NAFDAC marketing risk** — exaggerated medical claims
- **Mismatched hero** — corporate "Your health is our priority" instead of ulcer-specific value prop
- **Hostile UX** — "Are you financially ready?" form field is classist + offensive
- **Title-case body copy** throughout — exhausting on mobile
- **9-field form** with unnecessary inputs (Title, separate Phone + WhatsApp, Country)
- **Pricing buried at 80% scroll depth** — high-ticket Naira pricing needs upfront framing
- **Bundle savings exist but never framed as savings** — losing AOV uplift
- **Wall-of-text mobile layout** — 20,500px tall with no visual hierarchy
- **Generic stock hero** — actual product photos exist but aren't featured
- **No NAFDAC approval visible** despite product being approved

Goal: revamp with **NAFDAC-compliant + Meta-policy-safe copy**, **scannable mobile layout**, **real product photos**, **shorter form**, and **trust-first positioning** to achieve **2-3× conversion uplift** on the same paid ad traffic.

## Who it's for

**Primary persona — "The relief-seeking patient":**
- Nigerian, 30-60, frequently female (caretaker + self-care decision-maker)
- Living with chronic ulcer symptoms (peptic, gastric, stomach, mouth, H-pylori)
- Has likely tried antacids (Gestid, Omeprazol, Ulsakit) with partial/temporary relief
- Skeptical of online purchases but desperate for relief
- Trusts Pay-on-Delivery as the non-negotiable purchase mechanism
- Often discovers products via Facebook ads, tested by relatives or friends
- Mid-tier disposable income — ₦25K-60K is meaningful but doable for health

**Traffic source:** Meta paid ads (Facebook + Instagram), targeting ulcer-related symptoms and lifestyle conditions in Nigeria.

## Business success metrics

| Metric | Baseline (estimate) | Target |
|---|---|---|
| Mobile conversion rate | 1-2% | 3-4% |
| Form completion rate (start → submit) | <50% | 70%+ |
| AOV (avg order value) | ₦35,000 (mostly 1-bottle) | ₦45,000+ (more 2- and 3-bottle) |
| Ad-account compliance | At risk | Safe |
| Cost per acquisition | Unknown — likely high | 30-50% reduction |

---

# M — Mission & Constraints

## Mission statement

Build a single-page direct-response funnel that:

1. **Stays compliant** with NAFDAC marketing rules + Meta health-ad policy
2. **Communicates ulcer-specific value** above the fold (no generic brand fluff)
3. **Builds trust through proof** — NAFDAC approval, real product photos, real customer testimonials
4. **Reduces purchase friction** — 5-field form, Pay-on-Delivery, free consultation
5. **Frames bundle value clearly** — 2-bottle (Save ₦5K) and 3-bottle (Save ₦15K) as upsells
6. **Loads fast on Nigerian 3G mobile**
7. **Converts cold paid traffic** into orders worth ₦25K-60K

## Hard constraints

| Constraint | Why |
|---|---|
| Mobile-first (≤390px primary) | 95%+ of paid traffic is mobile |
| LCP <2.5s on simulated 3G | Nigerian mobile data is metered + slow |
| Pay-on-Delivery only at v1 | Standard NG e-com expectation; no online payments yet |
| NAFDAC approval visible at top + footer | Compliance + trust |
| "Consult your doctor" precaution required | NAFDAC + Meta policy |
| No "cure" / "permanent" / "100% guaranteed" claims | NAFDAC + Meta policy |
| WhatsApp deep-links everywhere | Cultural preference |
| Pricing fixed (per client): ₦25K / ₦45K / ₦60K | Client decision |
| Testimonial names must match those used on original site | Continuity for repeat traffic |

## Out of scope (v1)

- Multi-product catalog (GiREED only)
- User accounts / login
- Online card payments
- Live chat widget (WhatsApp deep-link only)
- Real-time inventory counter
- Automated SMS follow-ups
- Meta Pixel + CAPI (top of post-MVP backlog)
- A/B testing infrastructure

---

# A — Approach & Architecture

## High-level system

```
┌─────────────────┐
│  Customer       │
│  (Nigerian      │
│  mobile, 3G,    │
│  ulcer patient) │
└────────┬────────┘
         │ HTTPS
         ▼
┌─────────────────────────────────────────┐
│  Vercel Edge Network (CDN)              │
│  - Next.js SSR/SSG                      │
│  - Cached static assets                 │
└────────┬────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────────┐
│  Next.js 16 App (App Router)            │
│  - Single landing page                  │
│  - /thank-you/[id] confirmation         │
│  - /api/orders (Edge API route)         │
└────────┬────────────────────────────────┘
         │ Order POST
         ▼
┌─────────────────────────────────────────┐
│  /api/orders Route                      │
│  1. Validate phone (Nigerian format)    │
│  2. Insert into Supabase orders         │
│  3. Send admin alert via Resend         │
│  4. Return orderId                      │
└────────┬──────────────────┬─────────────┘
         │                  │
         ▼                  ▼
┌──────────────────┐  ┌──────────────────┐
│  Supabase        │  │  Resend          │
│  - orders table  │  │  - 100/day free  │
│  - RLS enabled   │  │  - HTML alert    │
└──────────────────┘  └────────┬─────────┘
                               │
                               ▼
                      ┌──────────────────┐
                      │  Admin Inbox     │
                      │  + WhatsApp link │
                      │  + Supabase link │
                      └──────────────────┘
```

## Data flow — order placement

1. **User fills form** on `/`
2. **Client validates** required fields
3. **POST `/api/orders`** with form payload + UTM params
4. **Server validates** Nigerian phone, quantity, address
5. **Insert into Supabase** with `status: 'pending'`
6. **Resend sends email** to admin with WhatsApp + Supabase deep-links
7. **API returns** `{ orderId }` to client
8. **Client redirects** to `/thank-you/[orderId]`
9. **Admin (Varna)** calls/WhatsApps customer, updates Supabase status

## Why this stack

| Choice | Rationale |
|---|---|
| **Next.js 16 (App Router)** | SSR for fast LCP, edge runtime, easy Vercel deploy |
| **Tailwind CSS** | Mobile-first, fast iteration |
| **Supabase (Postgres)** | Free tier covers expected volume, easy RLS |
| **Resend** | 100/day free, simple API, good deliverability |
| **Vercel** | Zero-config Next.js, edge network, free SSL |
| **Geist + Newsreader + Geist Mono** | All free, premium feel, Newsreader is softer/clinical for health |

## Why NOT these alternatives

| Rejected | Reason |
|---|---|
| Keep WordPress | Plugin sprawl, slow on 3G, hard to harden against Meta policy review |
| Shopify | Locked into their checkout, can't do POD natively in Nigeria |
| Webflow | Form/backend logic harder to wire to Supabase |
| Online payments at launch | Customers don't trust prepayment for health products yet |
| Twilio for SMS/WhatsApp | Paid + complex; manual + email-link is sufficient at v1 |

---

# D — Decisions & Details

## 7. Component hierarchy

| # | Component | Section | Notes |
|---|---|---|---|
| 1 | `<Header />` | Sticky top | Varna logo + rating + Call CTA |
| 2 | `<NafdacBanner />` | Mint strip | "NAFDAC approved · Free consultation" |
| 3 | `<Hero />` | Above-fold | Headline + product image + 3 trust badges + 2 CTAs |
| 4 | `<SocialProofStrip />` | Honey accent | 4.9/5 + featured quote |
| 5 | `<PainAgitation />` | 4-symptom list | "If you've ever..." |
| 6 | `<SolutionIntro />` | What is GiREED | Ayurvedic intro + bottle image |
| 7 | `<Ingredients />` | 5-card grid | Aloe Vera, Licorice, etc. |
| 8 | `<HowItWorks />` | 3-step | Order → Deliver → Pay+Consult |
| 9 | `<BundleOffer />` | 3 quantity cards | 1 Trial / 2 Popular / 3 Recommended |
| 10 | `<VideoTestimonials />` | 3 YouTube videos | Lite-embed (thumbnail → click to play) for fast 3G load |
| 11 | `<TestimonialSlider />` | WhatsApp bubble carousel | 5 text testimonials, auto-rotate + arrows + dots |
| 12 | `<RiskReversal />` | Mint block | POD + free consultation |
| 13 | `<FAQ />` | Accordion (6 items) | Medication safety, pregnancy, delivery cost, etc. |
| 14 | `<OrderForm />` | 5 fields | Submits to `/api/orders` |
| 15 | `<FinalUrgency />` | Coral strip | "Order before 5pm" |
| 16 | `<Footer />` | Contact + NAFDAC + precaution | Required disclaimer |
| ∞ | `<StickyMobileCTA />` | Bottom fixed | Order + WhatsApp |
| ∞ | `<FloatingWhatsApp />` | Bottom-right fixed | All viewports |

## 8. Design system — "Warm Apothecary"

### Color tokens

| Token | Hex | Use |
|---|---|---|
| `--bg-canvas` | `#FAF7F2` | Page bg — warm parchment |
| `--bg-surface` | `#FFFFFF` | Card bg |
| `--bg-muted` | `#FDF4E6` | Hero backdrop — soft saffron |
| `--border` | `#EAE5DC` | All borders, 1px |
| `--ink` | `#1A1A1A` | Primary text |
| `--ink-secondary` | `#787774` | Subheads |
| `--ink-tertiary` | `#A8A29E` | Microcopy |
| `--cta` | `#A85816` | Deep amber primary CTA (matches bottle cap) |
| `--cta-hover` | `#8B4513` | Hover state |
| `--whatsapp` | `#25D366` | WhatsApp green (brand-locked) |
| `--mint-bg` / `--mint-ink` | `#E8F5E9` / `#2E7D32` | NAFDAC, trust, guarantee |
| `--coral-bg` / `--coral-ink` | `#FFEBE6` / `#C62828` | Urgency (gentle for health) |
| `--honey-bg` / `--honey-ink` | `#FFF8E1` / `#F57C00` | Stars, "Popular" ribbon |

### Typography

| Role | Font | Notes |
|---|---|---|
| **Editorial Serif** | Newsreader (Google Font) | Softer than Instrument Serif — clinical/health vibe |
| **Body Sans** | Geist | Modern, clean, premium |
| **Mono** | Geist Mono | Prices (₦25,000), specs |

### Type scale

| Use | Mobile | Desktop |
|---|---|---|
| Hero headline | 38px / 1.1 lh / -0.015em | 64-72px |
| Section head | 26px / 1.15 lh | 44-48px |
| Body | 14-16px / 1.65 lh | 16-17px |
| Microcopy | 11-12px / 1.5 lh | 12-13px |
| Tag | 10-11px / 0.06em tracking | 11px |

### Component spec rules

- **Buttons:** Solid `#A85816` (deep amber), white text, 8px radius, no shadow. Hover: darken to `#8B4513` + `scale(0.98)` on active.
- **Cards:** White bg, 1px `#EAE5DC` border, 12px radius, 16-24px padding.
- **Badges:** Pill, uppercase, wide tracking, 10-11px, pastel bg + matching ink.
- **Shadows:** Effectively none. Only hover-lift `0 2px 8px rgba(0,0,0,0.04)`.
- **Section padding:** `py-24` mobile, `py-32` desktop.

## 9. Routing

```
/                          ← Landing page
/thank-you/[orderId]       ← Order confirmation
/api/orders                ← POST (server-only)
```

## 10. Forms & validation

### Order form (5 fields)

| Field | Type | Validation |
|---|---|---|
| Full name | text | Required, trim, ≥2 chars |
| Phone number | tel | Required, Nigerian format `/^(\+?234\|0)[789]\d{9}$/` |
| Delivery address | textarea | Required |
| City & state | (text + select) | Both required |
| Bottles | radio | 1 / 2 / 3 |

### Bundle pricing (locked)

```typescript
const PRICING = {
  1: 25_000,    // Trial pack
  2: 45_000,    // Popular (Save ₦5,000)
  3: 60_000,    // Recommended — Full 90-day plan (Save ₦15,000)
};
```

## 11. SEO & metadata

```html
<title>GiREED Capsules — Natural Ayurvedic Relief for Ulcer Symptoms | NAFDAC Approved</title>
<meta name="description" content="GiREED Capsules — natural Ayurvedic support for peptic, gastric, stomach & H-pylori ulcer symptoms. NAFDAC approved. Pay on delivery. Free consultation. ₦25,000.">
<link rel="icon" href="/favicon.ico">
<meta property="og:image" content="/og-image.png">
<meta property="og:title" content="GiREED Capsules — NAFDAC-approved natural ulcer support">
```

## 12. Performance budget

| Metric | Budget |
|---|---|
| LCP (3G, above-fold) | <2.5s |
| Total page weight (initial) | <500 KB |
| Hero image | <100 KB (WebP via `next/image`) |
| Total JS | <100 KB gzipped |
| Video testimonials | **Lite YouTube pattern** — thumbnail (~30 KB each) until user clicks. Full iframe (~500 KB) only loads on user interaction. Critical for 3G mobile. |
| Lighthouse: Performance | ≥85 |
| Lighthouse: Accessibility | ≥95 |
| Lighthouse: SEO | ≥95 |

## 13. Security

### RLS policies (Supabase)
- **Anyone** can INSERT (public form)
- **Only authenticated admins** can SELECT/UPDATE/DELETE

### Secrets
- `SUPABASE_SERVICE_ROLE_KEY` — server-only
- `RESEND_API_KEY` — server-only
- Stored in Vercel env vars only

## 14. Observability (v1)

- Vercel Analytics (Web Vitals)
- Vercel deployment logs
- Supabase logs in dashboard
- Resend dashboard for email delivery

Post-MVP: Microsoft Clarity, Meta Pixel + CAPI, GA4 funnel — see `docs/BACKLOG.md`.

## 15. Deployment

| Env | URL | Branch | Purpose |
|---|---|---|---|
| Production | `gireed.varna.com.ng` (or similar) | `main` | Live customer traffic |
| Preview | `varna-gireed-pr-N.vercel.app` | PR branches | QA |
| Dev | `localhost:3000` | local | Dev work |

Vercel auto-deploys on push to `main`. DNS update points subdomain to Vercel.

## 16. Open questions (resolve during build)

| Question | Owner |
|---|---|
| Does Varna have an existing Supabase project to reuse? | Client |
| What's the official ad-tracking subdomain to use? (`gireed.varna.com.ng`?) | Client |
| Are testimonial names defensible if challenged? (Mr. Adewale, Mr. Fishinton, etc.) | Client legal/marketing |
| Is `1,000+ customers` an accurate claim, or should we soften to `hundreds`? | Client |
| Does Varna have a NAFDAC certificate scan we can embed as a trust modal? | Client |

---

# Appendix A — File ownership

| File | Owner | Notes |
|---|---|---|
| `docs/COPY.md` | Locked | Verbatim source — NAFDAC + Meta compliance reviewed |
| `docs/PRD.md` | Locked | Approved by stakeholder |
| `ARCHITECTURE.md` | This document | Update only on architectural changes |
| `tailwind.config.ts` | Locked | Reflects approved design system |
| `supabase/schema.sql` | Locked | Run once; migrations go in `supabase/migrations/` |

# Appendix B — Glossary

- **NAFDAC:** National Agency for Food and Drug Administration and Control (Nigerian regulator)
- **POD:** Pay on Delivery
- **DR:** Direct Response (marketing format)
- **CRO:** Conversion Rate Optimization
- **LCP:** Largest Contentful Paint
- **CAPI:** Conversion API (Meta server-side tracking)
- **AOV:** Average Order Value
- **Ayurvedic:** Traditional Indian medicine system using plant-based remedies
