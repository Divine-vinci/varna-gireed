# Order Handling Architecture — GiREED

How customer orders flow from form click to admin notification.

---

## Overview

```
Customer fills form on gireed.varna.com.ng
      ↓
POST /api/orders  (Next.js API route)
      ↓
1. Validate (Nigerian phone, required fields)
2. Compute total_price from quantity (locked pricing)
3. Insert into Supabase `orders` table
4. Send admin email via Resend
5. Return { orderId } to client
      ↓
Client redirects to /thank-you/[orderId]
      ↓
Admin (Varna) receives email → calls/WhatsApps customer → confirms order → dispatches → updates status
```

---

## 1. Form submission (client-side)

**Source:** `<OrderForm />` component in `app/page.tsx`.

5 fields:

| Field | Type | Validation |
|---|---|---|
| Full name | text | Required, ≥2 chars |
| Phone | tel | Required, Nigerian: `/^(\+?234\|0)[789]\d{9}$/` |
| Delivery address | textarea | Required |
| City + State | text + select | Both required |
| Bottles | radio | 1 / 2 / 3 |

UTM params read from `window.location.search` and passed in payload.

On submit:
1. Client validates → inline errors
2. `fetch("/api/orders", { method: "POST", body: JSON.stringify(formData) })`
3. On success: redirect to `/thank-you/[orderId]`
4. On error: inline error message + WhatsApp escape link

---

## 2. API route (server-side)

**File:** `app/api/orders/route.ts` (template in `templates/api-orders-route.ts`)

### Responsibilities

1. **Server-side validation** (never trust client)
2. **Compute total_price**:
   ```ts
   const PRICING = { 1: 25_000, 2: 45_000, 3: 60_000 };
   ```
3. **Insert into Supabase** orders table
4. **Send admin email** via Resend (HTML template embedded)
5. **Return** `{ orderId }` with status `201`

### Failure handling

| Failure | Behavior |
|---|---|
| Validation fails | Return `400` with field-specific error |
| Supabase insert fails | Return `500`, log error |
| Resend email fails | **Order still saves** — email is best-effort, logged |
| Resend rate limit hit | 100/day free; alert if approaching |

Order is "saved" if it lands in Supabase. Email is the notification mechanism.

---

## 3. Supabase orders table

**Schema:** See `supabase/schema.sql` for full DDL.

### Key columns

| Column | Type | Purpose |
|---|---|---|
| `id` | uuid | Primary key |
| `created_at` | timestamptz | Auto-set on insert |
| `full_name` | text | Customer name |
| `phone` | text | Phone (used for WhatsApp link) |
| `delivery_address` | text | Street + area |
| `city` | text | City |
| `state` | text | Nigerian state (1 of 36 + FCT, or Cameroon) |
| `quantity` | int | 1, 2, or 3 bottles |
| `unit_price` | int | ₦25,000 |
| `total_price` | int | ₦25K / ₦45K / ₦60K |
| `status` | enum | `pending → confirmed → dispatched → delivered → ...` |
| `admin_notes` | text \| null | Internal notes |
| `consultant_assigned` | text \| null | Which consultant handles the consultation |
| `utm_source`, `utm_medium`, `utm_campaign` | text \| null | Ad attribution |
| `user_agent`, `ip_address` | text \| null | Debug / fraud detection |

### Row Level Security (RLS)

- **Anyone** can `INSERT` (form needs this)
- **Only authenticated admins** can `SELECT`, `UPDATE`, `DELETE`

---

## 4. Admin email (Resend)

When an order is placed, Resend sends a styled HTML email to `ADMIN_EMAIL`.

### Email structure

```
Subject: New GiREED order — Adaobi Okafor — ₦45,000

[Customer Name]
2 × GiREED Capsules — ₦45,000 (Save ₦5,000)

Name:        Adaobi Okafor
Phone:       08012345678 · [WhatsApp link]
Address:     12 Lekki Phase 1, off Admiralty Way
City/State:  Lekki, Lagos
Bottles:     2
Total:       ₦45,000
Order ID:    [uuid]
UTM:         facebook / cpc / gireed-may-2026

[Reply on WhatsApp]   [Open in Supabase]
```

Two CTA buttons:
- **Reply on WhatsApp** → opens `wa.me/<customer-phone>` directly
- **Open in Supabase** → jumps to order row

---

## 5. Customer confirmation page

**Route:** `/thank-you/[orderId]`

**What it shows:**
- Order summary (bottles, total, address)
- Expected delivery timeline (24-72hrs)
- "We'll call within 1 hour" promise
- WhatsApp support link
- Note: "After delivery, our consultant will reach out with your free diet plan"
- Order ID for support reference

**Why it matters:**
- Reduces "did my order go through?" calls
- Reinforces purchase commitment
- Builds trust by showing the system works
- Sets expectation for consultation follow-up

---

## 6. Order lifecycle

```
pending ──► confirmed ──► dispatched ──► delivered ──► consultation_done
   │
   └──► cancelled (any pre-delivery)
                                            ▲
                                            │
delivered ──► refunded (within 30 days)
```

| Status | Set when | By whom |
|---|---|---|
| `pending` | Form submitted | Auto (API route) |
| `confirmed` | Admin called + customer confirmed | Admin (manual in Supabase) |
| `dispatched` | Rider picked up | Admin (manual) |
| `delivered` | Customer received + paid | Admin (manual) |
| `consultation_done` | Free consultation completed | Admin / Consultant |
| `cancelled` | Customer cancelled / ghosted | Admin |
| `refunded` | Refund processed | Admin |

All status changes manual in Supabase at v1. Automation comes later (see `docs/BACKLOG.md` #14).

---

## 7. Required environment variables

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...

# Resend
RESEND_API_KEY=re_...
ADMIN_EMAIL=support@varna.com.ng
FROM_EMAIL=orders@varna.com.ng

# WhatsApp
NEXT_PUBLIC_WHATSAPP_NUMBER=2347047000536
```

Set in Vercel dashboard. Never commit `.env.local`.

---

## 8. Testing the order flow

### Local test (pre-deploy)

1. `npm run dev`
2. Fill form with test data
3. Check:
   - Network tab: POST to `/api/orders` returns 201
   - Supabase orders table: new row appears
   - Resend dashboard: email sent
   - Browser redirects to `/thank-you/[id]`
   - Thank-you page renders order details

### Production smoke test (post-deploy)

1. Submit one real order with your own phone
2. Verify:
   - Email arrives in `ADMIN_EMAIL`
   - Row in Supabase
   - Thank-you page loads
3. Manually set status to `cancelled` to avoid polluting real data

---

## 9. What's NOT in this flow (intentionally — deferred to backlog)

- ❌ Auto-WhatsApp confirmation to customer
- ❌ Meta Pixel + CAPI events
- ❌ Live order toast notifications
- ❌ Exit-intent capture
- ❌ Admin dashboard UI (use Supabase table editor)
- ❌ Auto-assignment to consultants
- ❌ SMS reminders before delivery

See `docs/BACKLOG.md` for full post-MVP feature plan.
