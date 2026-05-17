# CLAUDE.md

Guidance for Claude Code (claude.ai/code) when working with code in this repository.

---

## Project status

**Pre-build phase.** All planning, copy, design system, real product photos, and templates are complete. Templates for the order API, sticky CTA, and testimonial slider are staged in `templates/`. No Next.js scaffold yet — building begins on first run of the build sequence below.

**MVP target: 2 working days.**

---

## Read these first (in order)

1. `README.md` — Project overview + folder structure
2. `ARCHITECTURE.md` — BMAD-style architecture (Business, Mission, Approach, Decisions)
3. `docs/COPY.md` — **NAFDAC-compliant locked copy.** Use verbatim. Do not paraphrase.
4. `docs/PRD.md` — Product requirements
5. `docs/ORDER-HANDLING.md` — Form → Supabase → email flow
6. `docs/HOW-YOU-GET-ORDERS.md` — Admin operational guide
7. `docs/UX.html` — Visual wireframe (open in browser)
8. `docs/wireframe.excalidraw` — Editable wireframe
9. `docs/BACKLOG.md` — Post-MVP backlog

---

## Build sequence

### 1. Scaffold Next.js

```bash
cd /c/Users/ayo/varna-gireed
npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*"
# Say YES to overwriting tailwind.config.ts and globals.css
```

### 2. Apply templates

```bash
cp templates/tailwind.config.ts ./tailwind.config.ts
cp templates/globals.css ./app/globals.css
mkdir -p app/api/orders components lib
cp templates/api-orders-route.ts ./app/api/orders/route.ts
cp templates/StickyMobileCTA.tsx ./components/StickyMobileCTA.tsx
cp templates/TestimonialSlider.tsx ./components/TestimonialSlider.tsx
cp templates/VideoTestimonials.tsx ./components/VideoTestimonials.tsx
npm install @supabase/supabase-js resend geist
```

### 3. Environment variables

Create `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://<project>.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJ...
RESEND_API_KEY=re_...
ADMIN_EMAIL=support@varna.com.ng
FROM_EMAIL=orders@varna.com.ng
NEXT_PUBLIC_WHATSAPP_NUMBER=2347047000536
```

### 4. Initialise Supabase

Run `supabase/schema.sql` once in the SQL editor of the Supabase project.

### 5. Build components per `docs/UX.html`

Build in this order:

1. `Hero.tsx`
2. `OrderForm.tsx` + wire to `/api/orders`
3. `ThankYou` page at `app/thank-you/[id]/page.tsx`
4. Remaining sections: `NafdacBanner`, `SocialProofStrip`, `PainAgitation`, `SolutionIntro`, `Ingredients`, `HowItWorks`, `BundleOffer`, `VideoTestimonials`, `TestimonialSlider`, `RiskReversal`, `FAQ`, `FinalUrgency`, `Footer`
5. `StickyMobileCTA.tsx` (already in `templates/`)
6. `FloatingWhatsApp.tsx`
7. Layout + metadata
8. QA pass — Lighthouse, mobile real-device, form smoke test

### 6. Deploy to Vercel

```bash
vercel --prod
```

Set env vars in Vercel dashboard. Point landing subdomain (e.g., `gireed.varna.com.ng`) at Vercel.

---

## Stack

- **Next.js 16** (App Router) — SSR for SEO + fast LCP on paid traffic
- **Tailwind CSS** — utility-first, mobile-first
- **Supabase** (PostgreSQL) — order storage
- **Resend** — admin email alerts (100/day free)
- **Vercel** — hosting
- **Geist + Newsreader + Geist Mono** — typography

---

## Key implementation rules

### Copy is locked
- **Product name:** `GiREED Capsules` (never "Gireed", "GIREED", or "GiREED Pills")
- **Brand:** `Varna Health` (consumer-facing), `Varna Services Limited` (legal)
- **All copy lives in `docs/COPY.md`** — verbatim, do not paraphrase
- **Sentence case everywhere** (except `VARNA HEALTH` wordmark and pill badges)
- **No emojis in production text** — use Phosphor SVGs or `★` / `✓` characters

### NAFDAC + Meta ad compliance (HARD RULES)
- ✅ Use: "supports", "helps", "soothes", "relief from symptoms", "many report"
- ❌ Never use: "cure", "permanent eradication", "100% guaranteed", "guaranteed results"
- ✅ NAFDAC approval visible above-fold AND in footer
- ✅ Precaution disclaimer in FAQ + footer ("Consult your doctor...")
- ❌ No anti-doctor / conspiracy framing anywhere
- ❌ No before/after medical imagery
- ✅ Testimonials framed as personal experience, not medical claims

### Design tokens — Warm Apothecary (full in `templates/tailwind.config.ts`)

| Purpose | Token / Hex |
|---|---|
| Page background | `bg-canvas` / `#FAF7F2` (warm parchment) |
| Hero backdrop | `bg-muted` / `#FDF4E6` (soft saffron) |
| Primary CTA | `bg-cta` / `#A85816` (deep amber — matches bottle) |
| WhatsApp CTA | `bg-whatsapp` / `#25D366` (locked) |
| NAFDAC / trust | `bg-mint-bg` / `text-mint-ink` |
| Urgency (gentle) | `bg-coral-bg` / `text-coral-ink` |
| Stars / Popular | `bg-honey-bg` / `text-honey-ink` |
| Borders | `border-border` / `#EAE5DC` (1px only) |

### Typography
- **Hero & section heads:** `font-serif` (Newsreader 600), tracking `-0.015em`
- **Body & UI:** `font-sans` (Geist)
- **Prices & specs:** `font-mono` (Geist Mono)

### WhatsApp integration
- All "WhatsApp" links: `https://wa.me/2347047000536?text=Hi%2C%20I'm%20interested%20in%20GiREED%20Capsules.`
- `FloatingWhatsApp` fixed bottom-right on all viewports
- `StickyMobileCTA` includes secondary WA icon button on mobile

### Order form
- Phone validation: `/^(\+?234|0)[789]\d{9}$/`
- State: dropdown of all 36 Nigerian states + FCT (also Cameroon option per legacy site)
- Flow: `POST /api/orders` → Supabase insert → Resend email → redirect `/thank-you/[id]`
- Bundle pricing in `templates/api-orders-route.ts`: 1×=₦25,000 · 2×=₦45,000 · 3×=₦60,000

### Performance targets
- LCP <2.5s on simulated 3G above fold
- Lighthouse: Performance ≥ 85, Accessibility ≥ 95, SEO ≥ 95
- Use `next/image` for all photos (WebP, lazy-load below fold)

### Testimonials
- Use the **slider variant** (not stacked) — see `templates/TestimonialSlider.tsx`
- Auto-rotate every 6s, with nav arrows + dot indicators
- WhatsApp-style chat bubbles on `#ECE5DD` background
- Names from original site preserved (Mr. Adewale, Mr. Fishinton, Mrs. Ozimede, etc.)

### Stock counter
- No stock counter at v1 (health context — urgency is gentler)
- Final-urgency banner uses time-based cutoff ("Order before 5pm")

---

## Component map

| Component | Section |
|---|---|
| `Header.tsx` | Sticky — logo + rating + Call CTA |
| `NafdacBanner.tsx` | Mint strip — "NAFDAC approved · Free consultation" |
| `Hero.tsx` | Above-fold — headline + product image + trust badges + 2 CTAs |
| `SocialProofStrip.tsx` | Honey accent — 4.9/5 + featured quote |
| `PainAgitation.tsx` | 4-symptom list |
| `SolutionIntro.tsx` | What is GiREED + bottle image |
| `Ingredients.tsx` | 5-card grid |
| `HowItWorks.tsx` | 3-step (Order → Deliver → Pay+Consult) |
| `BundleOffer.tsx` | 3 quantity cards (Trial / Popular / Recommended) |
| `VideoTestimonials.tsx` | 3 YouTube video testimonials, lite-embed pattern (thumb → click to play) |
| `TestimonialSlider.tsx` | WhatsApp bubble carousel — 5 text testimonials, auto-rotate |
| `RiskReversal.tsx` | Mint block — POD + free consultation |
| `FAQ.tsx` | Accordion — 6 questions (incl. pregnancy/medication safety) |
| `OrderForm.tsx` | 5-field form → `POST /api/orders` |
| `FinalUrgency.tsx` | Coral strip — 5pm cutoff |
| `Footer.tsx` | NAFDAC badge + precaution + contact |
| `StickyMobileCTA.tsx` | Fixed bottom — mobile only |
| `FloatingWhatsApp.tsx` | Fixed bottom-right — all viewports |

---

## Out of scope (v1) — see `docs/BACKLOG.md`

Multi-product catalog, user accounts, card payments, email automation, A/B testing, Meta Pixel + CAPI, real-time inventory, live chat, NAFDAC certificate modal.

---

## Source of truth files

| File | Purpose |
|---|---|
| `README.md` | Project overview |
| `ARCHITECTURE.md` | Full system architecture |
| `docs/COPY.md` | Locked NAFDAC-compliant copy |
| `docs/PRD.md` | Product requirements |
| `docs/ORDER-HANDLING.md` | Form → Supabase → email flow |
| `docs/HOW-YOU-GET-ORDERS.md` | Admin operational guide |
| `docs/UX.html` | Visual wireframe preview |
| `docs/wireframe.excalidraw` | Editable wireframe |
| `docs/BACKLOG.md` | Post-MVP feature backlog |
| `templates/` | Pre-built code drops |
| `supabase/schema.sql` | DDL — run once |

---

## Contacts

- **Client:** Varna Services Limited (Ilorin, Kwara, Nigeria)
- **Admin contact:** 0704 700 0536 (WhatsApp + voice)
- **Email:** support@varna.com.ng
- **Manufactured by:** K Health Pharmaceuticals Pvt. Ltd. (India)
