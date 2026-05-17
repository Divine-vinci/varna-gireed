# Varna Health — Conversion Backlog (Post-MVP)

**MVP Scope (Day 1-2):** Wireframe build + order flow + 5 sections + sticky CTA + testimonial slider + email-to-admin.
**Goal:** Deliver to client, hit 2-3× current conversion, demonstrate compliant copy works on Meta.
**Post-payment:** Pick from this backlog based on order volume + ad performance.

---

## Tier 1 — Highest Impact (recommend tackling first)

### 1. Meta Pixel + Conversion API (CAPI)
**Why:** Without CAPI, iOS 14+ kills 30-50% of conversion tracking. Meta ad optimization is starved → spend 2× to get same result.
**Effort:** 0.5 day · **Impact:** Massive (affects every ad ₦ forever after)
**Notes:** Health vertical especially benefits — Meta is stricter on health-ad performance signals.

### 2. NAFDAC Certificate Modal
**Why:** Adding a clickable NAFDAC badge that opens a modal showing the actual certificate scan = enormous trust boost for skeptical health buyers. Most competitors don't do this.
**Effort:** 0.5 day · **Impact:** +10-20% conversion from skeptical segment
**Notes:** Requires getting the certificate scan from client.

### 3. Order Confirmation Page + Auto-WhatsApp
**Why:** Reduces "did my order go through?" calls by 80%. Reduces COD ghosting.
**Effort:** 0.5 day · **Impact:** Less support time, more delivery success
**Notes:** WhatsApp Cloud API via n8n.

### 4. Live Order Notifications
**Why:** "Adaobi from Lagos ordered 2 minutes ago" toast every 20-40s. Culturally aligned for Nigerian health buyers.
**Effort:** 0.5 day · **Impact:** +5-15% conversion from social proof
**Notes:** Use curated real-ish names + cities first; pull from real Supabase data after 100 orders.

### 5. Exit-Intent / Scroll-Out Capture
**Why:** Recovers 10-20% of bouncing traffic. Especially valuable in health where ulcer pain creates strong return-intent.
**Effort:** 0.5 day · **Impact:** Pure recovery revenue
**Notes:** Modal: "Wait — talk to our consultant first?" → captures phone for WhatsApp follow-up.

---

## Tier 2 — Strong ROI (within 2 weeks of launch)

### 6. UGC Video Testimonials ⭐ Killer Move
**Why:** Real customers showing their bottle, sharing their story = 10× more powerful than text. THE asset that scales ad spend profitably for health products.
**Effort:** Operational (not dev). After first 50 orders, message buyers offering ₦5K back for a 30-sec WhatsApp video.
**Impact:** Can 2-3× ad CTR.

### 7. Symptom Quiz / Lead Magnet
**Why:** "Take our 60-second ulcer symptom quiz" → captures email + recommends bottle count. Massive lead capture + qualification tool.
**Effort:** 1-2 days · **Impact:** Captures top-of-funnel traffic that doesn't buy immediately

### 8. Free Diet Plan Download (Lead Magnet)
**Why:** "Get our free ulcer-friendly diet plan PDF" as exit-intent or above-fold secondary CTA. Captures emails → nurture sequence.
**Effort:** 0.5 day (need the PDF asset) · **Impact:** 5-10× email list growth

### 9. Microsoft Clarity (free)
**Why:** Free session recordings + heatmaps. See exactly where users tap/scroll/leave.
**Effort:** 5 minutes · **Impact:** Reveals what's broken faster than any analytics dashboard
**Notes:** Should ideally install pre-launch.

### 10. Real Customer Reviews System
**Why:** Replace static WhatsApp testimonials with auto-collected reviews 7 days post-delivery. Verified-buyer badges.
**Effort:** 1 day · **Impact:** Compounding trust over time

---

## Tier 3 — Nice to Have (4-8 weeks post-launch)

### 11. Consultant Profile Page
**Why:** "Meet your consultant — Miss Rukayat, certified herbal therapist" with photo. Personal trust > brand trust for health.
**Effort:** 0.5 day · **Impact:** +5-10% trust signal

### 12. Pidgin English Variant
**Why:** Could 2-3× reach into untapped markets.
**Effort:** 1 day · **Impact:** Larger addressable audience

### 13. Doctor Endorsement
**Why:** A named Nigerian doctor's endorsement (with photo + credentials) is the single highest-trust asset for a health product.
**Effort:** Operational — outreach to friendly doctors · **Impact:** Massive

### 14. WhatsApp Catalog Integration
**Why:** Hook WhatsApp Business catalog so DM buyers see future products inline.
**Effort:** 0.5 day setup

### 15. Referral Program
**Why:** "Refer a friend with ulcer → both get ₦5K off." Viral loop, free traffic.
**Effort:** 1 day

---

## Tier 4 — Infrastructure / Operational

### 16. Admin Dashboard for Orders
**Why:** Supabase table view is fine until ~50 orders/day. Then a custom dashboard with consultant assignment, follow-up tracking, etc. becomes worth building.
**Effort:** 1-2 days · **Trigger:** Hit 50+ orders/day.

### 17. Consultant Follow-up Workflow
**Why:** Track which customers got their consultation, when, what was discussed. Improve retention + upsell to 2nd/3rd bottle.
**Effort:** 1 day

### 18. Auto-SMS / WhatsApp Reminders
**Why:** "Your GiREED ships tomorrow — be available at [phone]". Reduces missed deliveries.
**Effort:** 1 day + WhatsApp Cloud API setup

### 19. Inventory + Reorder Logic
**Why:** Auto-alert when stock < 30 days. Avoids "out of stock" embarrassment.
**Effort:** 0.5 day

### 20. GA4 Funnel Tracking
**Why:** Find the biggest leak (probably scroll-to-CTA-click). Direct iteration target.
**Effort:** 0.25 day install + ongoing analysis

---

## Future Product Expansion

### 21. Multi-Product Catalog
Varna has more health products (per their footer: Homeopathic, Ayurvedic, Allopathic, Cosmetics, Others). Transition to a catalog model.
**Effort:** 3-5 days

### 22. Subscription Model
"Get a fresh bottle every 30 days, save 10%." Massive LTV unlock for a 90-day protocol product.
**Effort:** 2-3 days

### 23. Loyalty Credits
Wallet of credits for repeat customers + referrals.
**Effort:** 2 days

---

## Commercial / Engagement Notes

**Recommended pricing approach for client:**
- MVP delivery: fixed fee
- Tier 1 backlog items: ₦X per item (commission-aligned with results)
- Ongoing maintenance + Tier 2-4 features: monthly retainer

**Trigger points to upsell next features:**
- When client hits 100+ orders/month → propose Tier 1 (Pixel/CAPI/Notifications)
- When ad spend > ₦100K/month → strongly recommend CAPI
- When stock starts running low → pitch inventory + UGC reviews
- When 2nd product launches → catalog migration

**Specific to health vertical:**
- Compliance review every 6 weeks (Meta policy + NAFDAC changes)
- Build a "compliance audit" checklist into ongoing maintenance
- Track ad-account warnings carefully — one suspension can sink the business
