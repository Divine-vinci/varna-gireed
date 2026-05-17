# Varna Health — GiREED Capsules — Product Requirements Document

**Project:** GiREED Capsules Landing Page Revamp
**Version:** 1.0
**Date:** 2026-05-17
**Owner:** Ayo (Vinci-virtuoso) on behalf of Varna Services Limited
**Status:** Approved for build
**MVP Timeline:** 2 working days

---

## 1. Executive Summary

Replace the existing WordPress landing page at `health.varna.com.ng/sff1gireed/` with a high-converting, NAFDAC-compliant Next.js direct-response funnel for **GiREED Capsules** — a natural Ayurvedic supplement supporting digestive health for people with ulcer symptoms.

Current page has three serious problems that this revamp addresses:

1. **Meta ad policy risk** — "permanent cure" + anti-doctor language threatens ad account
2. **CRO leak** — wall-of-text mobile layout, hidden pricing, 9-field form, missing trust signals
3. **Wasted assets** — real product photos exist but aren't featured; NAFDAC approval is invisible

Target: **2-3× conversion rate** on the same paid Meta traffic.

---

## 2. Goals & Success Metrics

### Primary Goal
Increase form submission rate on the GiREED landing page from Meta paid ads.

### Success Metrics

| Metric | Baseline (est.) | Target | Method |
|---|---|---|---|
| Mobile conversion rate | 1-2% | 3-4% | submissions ÷ unique sessions |
| Form completion rate | <50% | 70%+ | submissions ÷ form starts |
| CTA click rate | Unknown | 12-18% | primary CTA clicks ÷ sessions |
| AOV | ~₦35,000 (1-bottle dominant) | ₦45,000+ (more 2/3-bottle) | revenue ÷ orders |
| Bounce rate | ~65%+ | <50% | above-fold engagement |
| Meta ad-account status | At risk | Compliant | manual review against policy |

### Secondary Goals
- Reduce returns/complaints by setting honest expectations
- Filter out wrong-fit buyers (e.g., pregnant women) via FAQ
- Build trust via NAFDAC + real product photos + real testimonials
- Capture WhatsApp leads as alternative conversion path

---

## 3. Target Audience

### Primary Persona — "The relief-seeking patient"
- **Demographics:** Nigerian, 30-60, frequently female (caretaker)
- **Income:** ₦100K-500K/month — health-affordable mid-tier
- **Device:** 95%+ Android mobile, often older devices, capped data
- **Conditions:** Living with chronic ulcer symptoms (peptic, gastric, stomach, mouth, H-pylori)
- **History:** Tried antacids/PPIs (Gestid, Omeprazol, Ulsakit) with partial/temporary relief
- **Mindset:**
  - Skeptical but desperate
  - Trusts Pay-on-Delivery as non-negotiable
  - Influenced by WhatsApp recommendations from friends/relatives
  - Discovers products primarily via Facebook ads
- **Objections:**
  - "Will this actually arrive?"
  - "Is it safe with my other medication?"
  - "Is it real or fake?"
  - "Can I trust the doctor's claim?"

### Traffic Source
- **Primary:** Meta paid ads (Facebook + Instagram)
- **Secondary:** WhatsApp referrals, organic searches for ulcer remedies

---

## 4. Product Overview

### What it is
**GiREED Capsules** — a natural Ayurvedic supplement made in India by K Health Pharmaceuticals Pvt. Ltd., distributed in Nigeria by Varna Services Limited. NAFDAC-approved.

### Key product facts
- **Form:** Capsules (350mg, 120 per bottle)
- **Manufacturer:** K Health Pharmaceuticals Pvt. Ltd., Madhya Pradesh, India
- **Distributor:** Varna Services Limited, Ilorin, Kwara State
- **Regulatory:** NAFDAC approved
- **Active ingredients:** Aloe Vera, Licorice (Yashtimadhu), Indian Frankincense, Guduchi, Triphala
- **Recommended use:** 90-day Ayurvedic protocol (3 bottles for severe/long-standing cases)
- **Contraindications:** Not for pregnant or breastfeeding women

### Pricing (LOCKED per client decision)

| Quantity | Price | Notes |
|---|---|---|
| 1 bottle | ₦25,000 | Trial pack |
| 2 bottles | ₦45,000 | Popular — save ₦5,000 |
| 3 bottles | ₦60,000 | Recommended — Full 90-day plan, save ₦15,000 |

Cameroon pricing: 40,000 / 70,000 / 100,000 CFA (via waybill)

### Value Proposition
> Natural Ayurvedic relief for ulcer symptoms. NAFDAC approved. Pay only when it arrives. Free consultation with every order.

---

## 5. Page Structure

```
1.  Sticky Header                  Logo + rating + Call CTA
2.  NAFDAC Trust Banner            Mint strip
3.  Hero                           Ulcer-specific headline + product image + 3 trust badges + 2 CTAs
4.  Social Proof Strip             4.9/5 + featured quote
5.  Pain Agitation                 4 symptoms + "you're not alone"
6.  Solution Intro                 What is GiREED + bottle image
7.  Ingredients                    5 active naturals
8.  How It Works                   3 steps
9.  Bundle Offer                   1 / 2 Popular / 3 Recommended
10. Testimonial Slider             WhatsApp bubble carousel
11. Risk Reversal                  POD + free consultation
12. FAQ                            6 questions, BEFORE form
13. Order Form                     5 fields
14. Final Urgency                  5pm cutoff
15. Footer                         NAFDAC + precaution + contact
16. Sticky Mobile CTA              Order + WhatsApp
17. Floating WhatsApp              All viewports
```

---

## 6. Functional Requirements

### 6.1 Hero
- **Headline:** "Natural Ayurvedic relief for ulcer symptoms."
- **Subheadline:** "GiREED Capsules — supports digestive healing for people living with peptic, gastric, stomach, mouth, and H-pylori ulcer symptoms."
- **Trust badges:** NAFDAC approved / Pay on Delivery / Free Consultation
- **Hero image:** Real product (front + back of bottle)
- **Primary CTA:** "Order Now — Pay on Delivery" → scrolls to form
- **Secondary CTA:** "Talk to Our Consultant on WhatsApp" → opens WA chat

### 6.2 Testimonial Slider (new component)
- 5 customer testimonials in WhatsApp chat-bubble format
- Auto-rotate every 6 seconds
- Manual nav: prev/next arrows + dot indicators
- Persistent WhatsApp green header bar
- Cream chat background (`#ECE5DD`)
- Uses original site customer names (compliance + continuity)

### 6.3 Order Form
- **Fields (5 total):**
  1. Full Name (text, required)
  2. Phone Number (tel, required, Nigerian format)
  3. Delivery Address (textarea, required)
  4. City & State (text + dropdown of 36 states + FCT + Cameroon)
  5. Bottles (radio: 1 / 2 / 3, with prices shown)
- **Validation:**
  - Phone: `/^(\+?234|0)[789]\d{9}$/`
  - State: dropdown
- **Submission:**
  - POST `/api/orders` → Supabase insert → Resend admin email
  - Redirect to `/thank-you/[orderId]`
- **CTA:** "Order Now — Pay on Delivery"

### 6.4 WhatsApp Integration
- All "WhatsApp" buttons: `wa.me/2347047000536` with prefilled message
- Floating bottom-right button on all viewports
- Sticky mobile CTA includes secondary WA icon button

### 6.5 Responsive Breakpoints
- **Mobile:** 320-767px (primary target, 95%+ traffic)
- **Tablet:** 768-1023px
- **Desktop:** 1024px+ (max content width: 1100px)

### 6.6 Trust & Compliance Elements
- NAFDAC approval banner above-fold
- NAFDAC badge in footer
- Precaution disclaimer in FAQ + footer
- Real product photos throughout (no stock imagery)
- Manufacturer + distributor info in footer

---

## 7. Design Requirements

### 7.1 Visual Style — "Warm Apothecary"
- **Direction:** Soft, clinical, premium herbal — not aggressive DR
- **Palette:**
  - Canvas: `#FAF7F2` (warm parchment)
  - Hero backdrop: `#FDF4E6` (soft saffron)
  - Primary CTA: `#A85816` (deep amber, matches bottle cap)
  - WhatsApp: `#25D366` (locked)
  - Trust/NAFDAC: `#E8F5E9` / `#2E7D32`
- **Typography:**
  - Headlines: Newsreader 600 (Google Font) — softer/clinical than Instrument Serif
  - Body: Geist (or system fallback)
  - Mono (prices): Geist Mono

### 7.2 Component Library
- `<Hero />`, `<NafdacBanner />`, `<TrustBadge />`
- `<IngredientCard />`, `<BenefitCard />`
- `<StepCard />` (How It Works)
- `<BundleCard />` (with ribbon variants)
- `<TestimonialSlider />` (WhatsApp chat carousel)
- `<FAQItem />` (accordion, strip-style)
- `<OrderForm />`
- `<FloatingWhatsApp />`
- `<StickyMobileCTA />`

---

## 8. Technical Stack

| Layer | Tech | Reason |
|---|---|---|
| Framework | **Next.js 16** (App Router) | SEO + fast LCP for paid traffic |
| Styling | **Tailwind CSS** | Mobile-first, fast iteration |
| Forms / DB | **Supabase** | Existing org account, free tier |
| Hosting | **Vercel** | Existing account, zero-config |
| Email | **Resend** | 100/day free, easy NextJS integration |
| Analytics | **Vercel Analytics** | Built-in Web Vitals |
| Video | None at MVP | — |

### Repo Structure
```
varna-gireed/
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   ├── api/orders/route.ts
│   └── thank-you/[id]/page.tsx
├── components/
│   ├── Header.tsx
│   ├── NafdacBanner.tsx
│   ├── Hero.tsx
│   ├── SocialProofStrip.tsx
│   ├── PainAgitation.tsx
│   ├── SolutionIntro.tsx
│   ├── Ingredients.tsx
│   ├── HowItWorks.tsx
│   ├── BundleOffer.tsx
│   ├── TestimonialSlider.tsx
│   ├── RiskReversal.tsx
│   ├── FAQ.tsx
│   ├── OrderForm.tsx
│   ├── FinalUrgency.tsx
│   ├── Footer.tsx
│   ├── StickyMobileCTA.tsx
│   └── FloatingWhatsApp.tsx
├── lib/
│   ├── supabase.ts
│   └── config.ts        (STOCK_COUNT, brand constants)
├── public/
│   ├── images/
│   └── branding/
├── supabase/schema.sql
└── README.md
```

---

## 9. Copy (Source of Truth)

**All copy locked in:** `docs/COPY.md`

**Key locked elements:**
- **Product name:** GiREED Capsules
- **Brand:** Varna Health / Varna Services Limited
- **Hero headline:** "Natural Ayurvedic relief for ulcer symptoms."
- **Primary CTA:** "Order Now — Pay on Delivery"
- **Risk reversal closer:** "+ Free consultation with every order"
- **All medical claims:** NAFDAC + Meta-policy reviewed

---

## 10. Out of Scope (v1)

- Real-time inventory counter
- Multi-product catalog (GiREED only)
- User accounts / login
- Online card payments (POD only)
- Live chat (WhatsApp deep-link only)
- Auto-SMS / WhatsApp customer confirmation (manual at v1)
- Meta Pixel + CAPI (top of post-MVP backlog)
- A/B testing infrastructure
- Pidgin English variant
- Color selection
- Referral program

---

## 11. Risks & Mitigations

| Risk | Mitigation |
|---|---|
| Meta ad account suspension from non-compliant claims | Locked NAFDAC-compliant copy; "supports/helps" language only |
| NAFDAC marketing complaint | Display approval, conservative claims, precaution disclaimer |
| Customer ghosting on COD | Manual confirmation call before dispatch |
| Form spam | Phone validation + admin review before dispatch |
| Medical interaction issues | "Consult your doctor" precaution in FAQ + footer |
| Refund disputes from unmet expectations | Honest copy ("supports", "many report"), free consultation reduces post-delivery friction |
| Mobile load time (image-heavy) | `next/image` + WebP + lazy-load below fold |

---

## 12. Acceptance Criteria

A feature is "done" when:
- ✅ Renders correctly on iPhone SE (375px) through desktop (1440px)
- ✅ Above-fold loads in <2.5s on simulated 3G
- ✅ Form submits to Supabase + triggers admin email
- ✅ All CTAs route correctly (form scroll, WhatsApp deep-link, thank-you page)
- ✅ Copy matches `docs/COPY.md` verbatim
- ✅ NAFDAC approval visible above-fold + in footer
- ✅ Precaution disclaimer visible
- ✅ Lighthouse: Performance ≥85, Accessibility ≥95, SEO ≥95

---

## 13. Timeline (2-day MVP)

| Day | Phase | Hours |
|---|---|---|
| 1 — AM | Scaffold Next.js, apply templates, set env vars, Supabase init | 2 |
| 1 — PM | Build Hero + SocialProofStrip + PainAgitation + SolutionIntro + Ingredients | 4 |
| 2 — AM | Build HowItWorks + BundleOffer + TestimonialSlider + RiskReversal + FAQ | 4 |
| 2 — PM | Build OrderForm + Wiring + ThankYou page + StickyMobileCTA + FloatingWhatsApp | 3 |
| 2 — PM | QA + Lighthouse pass + Deploy to Vercel + DNS | 1 |

Total: ~14 working hours across 2 days.

---

## 14. Next Steps

1. **Stakeholder review** of `docs/UX.html` and `docs/COPY.md`
2. **Confirm domain** (`gireed.varna.com.ng`? Or replace `/sff1gireed/`?)
3. **Confirm Supabase project** to use (new or existing)
4. **Resend domain verification** for `varna.com.ng`
5. **Begin build** per `CLAUDE.md` build sequence
6. **Soft launch** to small ad spend (₦5K-10K/day) for 3 days
7. **Iterate** on conversion data, add Tier 1 backlog items

---

## Appendix — Files Produced

| File | Purpose |
|---|---|
| `docs/wireframe.excalidraw` | Mobile wireframe (237 elements) |
| `docs/UX.html` | Visual preview with live styling |
| `docs/COPY.md` | NAFDAC-compliant locked copy |
| `docs/ARCHITECTURE.md` | BMAD-style architecture |
| `docs/ORDER-HANDLING.md` | Form → Supabase → email flow |
| `docs/HOW-YOU-GET-ORDERS.md` | Admin operational guide |
| `docs/BACKLOG.md` | Post-MVP feature backlog |
| `public/images/*.jpeg` | Real GiREED product photos |
| `templates/*` | Pre-built code drops |
