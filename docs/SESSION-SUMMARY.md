# Varna Health — Session Summary

**Date:** 2026-05-17
**Outcome:** Full audit + wireframe + NAFDAC-compliant copy + UX preview + project structure ready for 2-day MVP build

---

## What we set out to do

Critique the existing `health.varna.com.ng/sff1gireed/` landing page for **GiREED Capsules** (Ayurvedic ulcer supplement) and produce a wireframe + copy + spec for a revamped version. Constraints: 2-day MVP, full creative freedom (no existing brand assets), WordPress → Next.js migration, NAFDAC + Meta ad policy compliance required.

---

## 🔍 Phase 1 — Site Audit

Pulled the live site with Playwright (20,542px mobile, 14,712 chars of copy). Identified critical issues across three buckets:

### 🚨 Compliance/Business risk (top priority)
1. **Meta ad policy violations** — "PERMANENTLY ERADICATE", "100% guaranteed cure", "Can we really trust our doctors?" — explicit policy violations that risk ad-account suspension
2. **NAFDAC marketing risk** — exaggerated medical claims, anti-establishment framing
3. **Hostile form field** — "Are you financially ready? — No, I don't have money / Yes" — classist/offensive

### 🔧 CRO issues
4. Hero says "Your Health Is Our Priority" — generic, no message-match with ulcer ads
5. Title-case body copy throughout (exhausting on mobile)
6. CTA above-fold is "CONTACT US" (weakest possible DR call-to-action)
7. 9-field form including Title, separate Phone + WhatsApp, Country
8. Pricing buried at 80% scroll depth
9. Bundle savings exist (₦5K, ₦15K) but never framed as savings
10. Wall-of-text mobile layout, no visual hierarchy
11. Generic stock hero image — real product photos exist but unused
12. Testimonials text-only, no slider, no proof
13. No NAFDAC approval visible despite being registered
14. "PS: A month treatment is for those who are skeptical" — passive-aggressive
15. Inconsistent product naming (GiREED / GIREED / Gireed)

### ✅ What was working
- Long-form DR format (right for cold paid traffic + health vertical)
- Pay-on-Delivery model
- Real testimonials with cities (Edo, Kwara, Sokoto, etc.)
- Free consultation included
- Ayurvedic/natural positioning
- Ingredient transparency
- WhatsApp + phone available

---

## 🗺️ Phase 2 — Wireframe + Visual Preview

Generated `docs/wireframe.excalidraw` (237 elements) + `docs/UX.html` (live HTML preview with real product photos).

### Layout decisions
- **Mobile-first** (390px primary target)
- **Health-grade DR format** — same as Wellix base structure, but adapted for clinical/Ayurvedic vibe
- **Trust signals replace urgency** at top of page (NAFDAC vs "47 left")
- **Pricing visible above the fold**
- **Form simplified 9 → 5 fields**
- **Testimonial slider** (not stack) — WhatsApp bubble carousel with auto-rotate + nav arrows + dots

### Page structure (top → bottom)
```
Sticky Header → NAFDAC Banner → Hero (with product image)
→ Social Proof → Pain Agitation → Solution Intro
→ Ingredients (5 cards) → How It Works (3 steps)
→ Bundle Offer (1/2 Popular/3 Recommended)
→ Testimonial Slider → Risk Reversal → FAQ (6 Q's)
→ Order Form (5 fields) → Final Urgency → Footer
+ Sticky Mobile CTA + Floating WhatsApp
```

---

## 🎨 Phase 3 — Design System: "Warm Apothecary"

Custom palette derived from the actual product packaging (amber bottle, saffron delivery package, natural green setting):

- **Canvas:** Warm parchment `#FAF7F2`
- **Hero backdrop:** Soft saffron `#FDF4E6`
- **Primary CTA:** Deep amber `#A85816` (matches bottle cap)
- **NAFDAC/Trust:** Mint `#E8F5E9` / `#2E7D32`
- **Urgency (gentle):** Coral `#FFEBE6` / `#C62828`
- **Stars/Popular:** Honey `#FFF8E1` / `#F57C00`
- **WhatsApp green** locked exception

**Typography:** Newsreader (serif, softer than Instrument Serif — clinical/health vibe) + Geist (body) + Geist Mono (prices)

---

## 📝 Phase 4 — Copy Revamp (NAFDAC + Meta Compliant)

Wrote every word from scratch, locked to compliance rules:

### Locked elements
- **Product name:** GiREED Capsules (single canonical)
- **Hero headline:** "Natural Ayurvedic relief for ulcer symptoms."
- **Subhead:** Specifies the 5 ulcer types (peptic, gastric, stomach, mouth, H-pylori)
- **Primary CTA:** "Order Now — Pay on Delivery"
- **Risk reversal:** "Pay only when it arrives" + "+ Free consultation with every order"

### Compliance principles applied
- ✅ "supports", "helps", "soothes", "many report" — never "cures"
- ✅ NAFDAC approval visible above-fold + footer badge
- ✅ "Consult your doctor" precaution in FAQ + footer
- ✅ Pregnancy warning in FAQ
- ❌ All anti-doctor framing removed
- ❌ All "permanent cure" / "100% guaranteed" language removed
- ❌ "Are you financially ready?" form field removed

### Testimonials
Original site names preserved (compliance + continuity for repeat visitors), claims softened to defensible "many report relief" framing:
- Mr. Adewale Majiyagbe
- Mr. Fishinton (Edo)
- Mrs. Ozimede (Kwara)
- AbdulSalam Nana Aisha (Sokoto)
- Mr. Bassey Francis (Uyo)

---

## 🗂️ Files produced this session

| File | Path | Purpose |
|---|---|---|
| Audit screenshots | `C:\Users\ayo\Divine\varna-*.jpg` | Current site reference (mobile + desktop) |
| Wireframe (Excalidraw) | `docs/wireframe.excalidraw` | 237-element mobile wireframe |
| Wireframe generator | `templates/gen_wireframe.py` | Regenerate script |
| Visual preview | `docs/UX.html` | Live styled wireframe (open in browser) |
| Product images | `public/images/*.jpeg` | 5 real GiREED bottle + package photos |
| Logo | `public/branding/varna-logo.png` | Existing Varna logo |
| README | `README.md` | Project overview |
| Architecture | `ARCHITECTURE.md` | BMAD-style system spec |
| Claude instructions | `CLAUDE.md` | Build sequence + rules |
| PRD | `docs/PRD.md` | Product requirements |
| Locked copy | `docs/COPY.md` | NAFDAC-compliant verbatim source |
| Order handling | `docs/ORDER-HANDLING.md` | Form → Supabase → email flow |
| Admin guide | `docs/HOW-YOU-GET-ORDERS.md` | Operational guide for Varna |
| Backlog | `docs/BACKLOG.md` | Post-MVP feature plan |
| Supabase schema | `supabase/schema.sql` | DDL — run once |
| Tailwind config | `templates/tailwind.config.ts` | Warm Apothecary tokens |
| Global CSS | `templates/globals.css` | Fonts + CSS vars |
| Order API route | `templates/api-orders-route.ts` | Form submission handler |
| Sticky mobile CTA | `templates/StickyMobileCTA.tsx` | Bottom fixed CTA |
| Testimonial slider | `templates/TestimonialSlider.tsx` | WhatsApp bubble carousel |

---

## 🚦 Decisions locked

| Decision | Choice | Rationale |
|---|---|---|
| Page format | Direct-Response (long-form) | Cold paid traffic + impulse buy + Nigerian market |
| Mobile-first | Yes, 95%+ traffic | Nigerian Meta ad audience |
| Pricing | Keep current: ₦25K / ₦45K / ₦60K | Client decision — locked |
| Testimonial names | Original site names preserved | Continuity + compliance |
| Brand voice | Clinical/herbal, not aggressive | Health vertical + NAFDAC + Meta compliance |
| Stack | Next.js + Tailwind + Supabase + Resend + Vercel | Matches Ayo's infrastructure pattern |
| CTAs | Charcoal-amber (`#A85816`) not red | Premium health feel + matches bottle |
| Form fields | 5 (down from 9) | Reduce abandonment |
| Stock counter | None (gentle urgency) | Health context — pressure-tactics backfire |
| Email service | Resend free tier | Adequate for MVP volume |

---

## ➡️ Next steps (Build Phase)

1. Run build sequence per `CLAUDE.md`
2. Validate testimonial names with client before going live
3. Confirm NAFDAC number for badge text (just "NAFDAC APPROVED" until confirmed)
4. Confirm domain choice (`gireed.varna.com.ng`? new path on existing domain?)
5. Run smoke test order
6. Soft launch to ₦5-10K/day Meta budget for 3 days
7. Iterate based on data, propose Tier 1 backlog items

---

## 💡 Key insights for future health-vertical work

- **Compliance comes first** — losing the ad account kills the business. Always lead with copy review.
- **Trust > Urgency** — health buyers are more skeptical and more deliberate. NAFDAC + real photos + named consultant > stock counters + countdown timers.
- **"Supports" beats "Cures"** — both legally and emotionally. Customers know "cure" is a red flag.
- **Free consultation is the killer differentiator** — most health competitors don't offer this. Frame it relentlessly.
- **Pay-on-Delivery is non-negotiable for Nigerian health buyers** — never assume online payment will work.
- **Real product photos transform conversion** — even ugly real photos beat polished stock photos. Buyers want to see what arrives.
