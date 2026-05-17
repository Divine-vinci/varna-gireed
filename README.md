# Varna Health — GiREED Capsules Landing Page

A NAFDAC-compliant direct-response landing page for **GiREED Capsules** — a natural Ayurvedic supplement that supports digestive healing for people experiencing ulcer symptoms. Targets Nigerian cold paid traffic on Meta. Pay-on-delivery, free delivery, free consultation included.

---

## What this project is

A single-page Next.js 16 landing funnel that replaces the existing `health.varna.com.ng/sff1gireed/` WordPress page. Goal: **2-3× current conversion rate** while staying within **Meta health-ad policy** and **NAFDAC marketing compliance**.

**Stack:** Next.js 16 (App Router) + Tailwind CSS + Supabase + Resend + Vercel

---

## Project status

| Phase | Status |
|---|---|
| Audit + CRO analysis | ✅ Complete |
| Wireframe (Excalidraw) | ✅ Complete — `docs/wireframe.excalidraw` |
| Visual preview | ✅ Complete — `docs/UX.html` |
| Copy revamp (NAFDAC-compliant) | ✅ Complete — `docs/COPY.md` |
| Design system (Warm Apothecary palette) | ✅ Complete — `ARCHITECTURE.md` |
| Visual assets (real product photos) | ✅ Complete — `public/images/` |
| Tailwind theme config | ✅ Complete — `templates/tailwind.config.ts` |
| Order handling backend | ✅ Specified — `docs/ORDER-HANDLING.md` |
| Admin order workflow | ✅ Specified — `docs/HOW-YOU-GET-ORDERS.md` |
| **Next.js implementation** | ⏳ **TO BUILD** |

---

## Quick orientation (read in order)

1. `README.md` — you are here
2. `ARCHITECTURE.md` — BMAD-style architecture doc
3. `docs/PRD.md` — Product requirements
4. `docs/COPY.md` — **Locked copy, NAFDAC-compliant** (build verbatim)
5. `docs/ORDER-HANDLING.md` — Form → Supabase → email flow
6. `docs/HOW-YOU-GET-ORDERS.md` — Operational guide for admin
7. `docs/UX.html` — Visual preview (open in browser)
8. `docs/wireframe.excalidraw` — Editable wireframe
9. `docs/BACKLOG.md` — Post-MVP feature backlog
10. `docs/SESSION-SUMMARY.md` — Narrative of how we got here

---

## Folder structure

```
varna-gireed/
├── README.md                   ← you are here
├── ARCHITECTURE.md             ← BMAD architecture
├── CLAUDE.md                   ← Claude Code working instructions
├── docs/
│   ├── PRD.md
│   ├── COPY.md                 ← Locked NAFDAC-compliant copy
│   ├── ORDER-HANDLING.md
│   ├── HOW-YOU-GET-ORDERS.md
│   ├── UX.html                 ← Visual preview
│   ├── wireframe.excalidraw
│   ├── BACKLOG.md
│   └── SESSION-SUMMARY.md
├── public/
│   ├── images/                 ← Real GiREED product photos
│   │   ├── hero-bottle-front-back.jpeg
│   │   ├── bundle-1-bottle.jpeg
│   │   ├── bundle-2-bottles.jpeg
│   │   ├── bundle-3-bottles.jpeg
│   │   └── varna-delivery-package.jpeg
│   └── branding/
│       └── varna-logo.png
├── supabase/
│   └── schema.sql              ← Run once on new Supabase project
├── templates/                  ← Pre-built code drops
│   ├── tailwind.config.ts      ← Warm Apothecary palette
│   ├── globals.css             ← Fonts + CSS vars
│   ├── api-orders-route.ts     ← → app/api/orders/route.ts
│   ├── StickyMobileCTA.tsx     ← → components/StickyMobileCTA.tsx
│   ├── TestimonialSlider.tsx   ← → components/TestimonialSlider.tsx
│   └── gen_wireframe.py        ← Regenerate wireframe
└── assets/raw/                 ← Reference / scratch
```

---

## How to build

### Step 1 — Scaffold Next.js

```bash
cd /c/Users/ayo/varna-gireed
npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*"
# Say YES when prompted about overwriting tailwind.config.ts and globals.css
```

### Step 2 — Apply templates

```bash
cp templates/tailwind.config.ts ./tailwind.config.ts
cp templates/globals.css ./app/globals.css
mkdir -p app/api/orders components lib
cp templates/api-orders-route.ts ./app/api/orders/route.ts
cp templates/StickyMobileCTA.tsx ./components/StickyMobileCTA.tsx
cp templates/TestimonialSlider.tsx ./components/TestimonialSlider.tsx
npm install @supabase/supabase-js resend geist
```

### Step 3 — Set environment variables

Create `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://<project>.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJ...
RESEND_API_KEY=re_...
ADMIN_EMAIL=support@varna.com.ng
FROM_EMAIL=orders@varna.com.ng
NEXT_PUBLIC_WHATSAPP_NUMBER=2347047000536
```

### Step 4 — Set up Supabase

1. Create new Supabase project (or reuse Varna's existing project)
2. Run `supabase/schema.sql` in the SQL editor
3. Paste URL + service role key into `.env.local`

### Step 5 — Set up Resend

1. Sign up at [resend.com](https://resend.com) (free, 100 emails/day)
2. Verify `varna.com.ng` domain via DNS records
3. Copy API key into `.env.local`

### Step 6 — Build components per `docs/UX.html`

Use **`docs/COPY.md` verbatim** — do not paraphrase. Medical claims are locked for NAFDAC + Meta ad compliance.

### Step 7 — Deploy to Vercel

```bash
vercel --prod
```

Add env vars in Vercel dashboard. Point landing page subdomain (e.g., `gireed.varna.com.ng`) at Vercel.

---

## Critical rules (do not break)

1. **Product name is "GiREED Capsules"** — never "Gireed", "GIREED", or "GiREED Pills"
2. **Brand name is "Varna Health"** (consumer-facing) / **"Varna Services Limited"** (legal)
3. **Copy is locked** in `docs/COPY.md`
4. **Sentence case only** — never Title Case
5. **No medical claims beyond "supports", "helps", "soothes", "relief from symptoms"**
6. **No "cure", "permanent eradication", "100% guarantee" language** — would violate Meta + NAFDAC rules
7. **NAFDAC approval must be visible** above the fold AND in the footer
8. **Precaution disclaimer must appear** in FAQ + footer
9. **Pay on Delivery is the primary trust signal** — visible at every CTA
10. **Free consultation is the differentiator** — emphasize alongside POD

---

## Compliance summary

This page is built for:
- ✅ **NAFDAC marketing compliance** — registered product, no exaggerated medical claims
- ✅ **Meta health-ad policy** — no "guaranteed cure" promises, no anti-establishment framing
- ✅ **Nigerian consumer protection** — Pay on Delivery, clear precaution disclaimer
- ✅ **Honest customer expectations** — "supports", "many report relief", real testimonials only

---

## Contacts

- **Client:** Varna Services Limited (Nigeria)
- **Admin contact:** 0704 700 0536 (WhatsApp + voice)
- **Email:** support@varna.com.ng
- **Address:** No. 2, Iyin Adefin Street, GRA, Ilorin, Kwara State
- **Distributor of:** K Health Pharmaceuticals Pvt. Ltd. (India)

---

## License

Private. Proprietary to Varna Services Limited.
