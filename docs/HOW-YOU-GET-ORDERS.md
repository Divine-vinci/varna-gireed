# How You Get Orders — Varna Admin Guide

Non-technical guide for **Varna (admin)** on what happens when a customer places an order, how you're notified, and what you do next.

---

## What happens when a customer orders

The instant a customer fills the form and clicks "Order Now":

1. ✅ Their order is **saved** in Supabase (source of truth — cannot be lost)
2. 📧 You get an **email** in your inbox within seconds
3. 🙋 The customer sees a **thank-you page** with their order summary + "we'll call within 1 hour"

You don't need to do anything for that to happen. The system runs itself.

---

## How you're notified — Two ways

### Way 1: Email (real-time alert)

Every new order triggers an email to **`support@varna.com.ng`**.

**Subject:** `New GiREED order — [Customer Name] — ₦[Total]`

**Inside the email:**

```
Adaobi Okafor
2 × GiREED Capsules — ₦45,000 (Save ₦5,000)

Name:        Adaobi Okafor
Phone:       08012345678 · [WhatsApp link]
Address:     12 Lekki Phase 1
City/State:  Lekki, Lagos
Bottles:     2
Total:       ₦45,000
Order ID:    abc-123-uuid
UTM:         facebook / cpc / gireed-may-2026

[Reply on WhatsApp]   [Open in Supabase]
```

**Two buttons in the email:**
- **Reply on WhatsApp** → instantly open WhatsApp chat with customer
- **Open in Supabase** → jumps to order row to update status

### Way 2: Supabase Dashboard (master view)

Every order is in Supabase, even if email fails.

1. Go to `supabase.com/dashboard`
2. Open the Varna project
3. Click **Table Editor** → **`orders`** table

Spreadsheet view of every order, filterable by status, date, city, etc.

---

## Daily workflow (estimate: 15-30 min for ~30 orders/day)

### Morning routine

1. Open inbox → review overnight orders
2. Open Supabase → orders table, sort by `created_at` desc
3. For each `pending` order:
   - Tap **Reply on WhatsApp** in the email
   - Send template:
     ```
     Hi [Name], thanks for ordering GiREED from Varna Health.

     Just confirming your order:
     • [X] × GiREED Capsules
     • Delivery to: [address], [city]
     • Total to pay on delivery: ₦[total]

     Is this all correct? Reply YES and we'll dispatch today.
     ```
   - When confirmed: update status to `confirmed`
   - No reply within 4 hours: stays `pending`, follow up next morning

### Afternoon — dispatch

4. For all `confirmed` orders:
   - Pack bottle(s) + diet plan card + Varna delivery package (yellow bag)
   - Hand to courier (DHL, GIG, your usual rider)
   - Update Supabase status to `dispatched`
   - Send customer:
     ```
     Hi [Name], your GiREED Capsules have been dispatched. The rider will call you on [phone] when nearby. Pay ₦[total] cash or transfer on delivery. After receiving, our consultant will reach out to share your free diet plan. Thanks!
     ```

### Evening — close the loop

5. Check for delivered orders:
   - Update status to `delivered`
   - If cancelled/unreachable: status `cancelled`

### Within 1-3 days post-delivery — consultation

6. Assigned consultant calls/WhatsApps customer:
   - Share diet plan PDF
   - Answer questions about dosage
   - Set expectation for follow-up at 2 weeks
   - Update status to `consultation_done`

---

## Updating an order status

1. Supabase → orders table
2. Find the row (filter/search by phone or name)
3. Click `status` cell → pick from dropdown
4. (Optional) Click `admin_notes` → add note like "Customer requested afternoon delivery"
5. Hit Enter to save

---

## Status reference

| Status | Meaning |
|---|---|
| `pending` | Just placed, not yet confirmed by phone |
| `confirmed` | Customer confirmed details, ready to dispatch |
| `dispatched` | Out for delivery |
| `delivered` | Customer received + paid |
| `consultation_done` | Free consultation completed |
| `cancelled` | Customer cancelled or unreachable |
| `refunded` | 30-day refund processed |

---

## Reading the orders table

| Column | Meaning |
|---|---|
| `id` | Unique order code — use for support questions |
| `created_at` | When the order came in |
| `full_name` | Customer name |
| `phone` | Primary phone — tap to call/WhatsApp |
| `delivery_address` | Street + area |
| `city`, `state` | Routing |
| `quantity` | 1, 2, or 3 bottles |
| `unit_price` | ₦25,000 |
| `total_price` | What they pay on delivery |
| `status` | Workflow position |
| `admin_notes` | Your free-form notes |
| `consultant_assigned` | Which consultant handles follow-up |
| `utm_source`, `utm_campaign` | Which ad drove the order |

---

## Common scenarios

### "I got the email but no order in Supabase"
Should never happen — Supabase insert runs BEFORE the email. Check Vercel logs.

### "Order in Supabase but no email"
Order is valid. Check:
- Resend hit 100/day limit? (upgrade to Resend Pro = $20/mo for 50K emails)
- Email in spam? Whitelist `orders@varna.com.ng`
- DNS broken? Verify SPF/DKIM in Resend

### "Customer says they ordered but I don't see it"
Search Supabase by phone number. If not found → submission failed, have them re-submit.

### "Customer wants to cancel"
Set status to `cancelled`, add reason in `admin_notes`. If already dispatched, arrange return per Pay-on-Delivery policy.

### "Customer wants to change address"
Edit `delivery_address`, `city`, `state` in the table. Add note: "Address updated [date]".

### "How many orders did I get today?"
Filter `created_at` = today. Count rows. (Or export CSV.)

### "Which ads are working?"
Filter by `utm_source` = `facebook`, group by `utm_campaign`, count orders. For real attribution analytics, add Meta Pixel + GA4 in post-MVP (see backlog).

### "Customer needs medical question answered"
Don't answer medical questions directly. Forward to assigned consultant. The page disclaimer reads: "Consult a healthcare professional before use." Always reinforce that line.

### "Customer wants to take it but is on prescription medication"
Direct them to consult their doctor BEFORE shipping. Add `admin_notes`: "Awaiting customer's doctor confirmation."

### "Customer is pregnant"
**Do not ship.** Politely decline:
```
Hi [Name], thanks for reaching out. GiREED Capsules are not recommended for pregnant or breastfeeding women. Please consult your doctor for alternative care. We'd love to help once that phase passes.
```
Set status to `cancelled`, note "Pregnant — not eligible".

---

## What this system does NOT do (yet — see backlog)

- ❌ Auto-WhatsApp confirmation to customer
- ❌ SMS notifications
- ❌ Real-time stock counter
- ❌ Automated rider dispatch
- ❌ Online payments
- ❌ Auto-consultant assignment

You handle these manually for now. Once order volume hits 30+/day, we add automation.

---

## Pricing reference

| Bottles | Price | Notes |
|---|---|---|
| 1 | ₦25,000 | Trial pack |
| 2 | ₦45,000 | Popular — save ₦5,000 |
| 3 | ₦60,000 | Recommended — Full 90-day plan, save ₦15,000 |

Cameroon (via waybill): 40K / 70K / 100K CFA

All prices include free delivery.

---

## Emergency contacts

| Issue | Where to look |
|---|---|
| Site is down | [Vercel dashboard](https://vercel.com) → varna-gireed project |
| Form failing | Vercel → Functions → `/api/orders` logs |
| No emails sending | [Resend dashboard](https://resend.com/emails) |
| Database issues | [Supabase dashboard](https://supabase.com/dashboard) → Logs |

---

## Quick reference card

```
┌─────────────────────────────────────────────┐
│  VARNA HEALTH — ORDER FLOW QUICK REFERENCE  │
├─────────────────────────────────────────────┤
│                                             │
│  Customer orders → email + Supabase row     │
│         ↓                                   │
│  Open email → "Reply on WhatsApp" button    │
│         ↓                                   │
│  Confirm order details with customer        │
│         ↓                                   │
│  Update Supabase status: confirmed          │
│         ↓                                   │
│  Pack + dispatch                            │
│         ↓                                   │
│  Update Supabase status: dispatched         │
│         ↓                                   │
│  Rider delivers + collects payment          │
│         ↓                                   │
│  Update Supabase status: delivered          │
│         ↓                                   │
│  Consultant follows up + diet plan          │
│         ↓                                   │
│  Update status: consultation_done           │
│                                             │
├─────────────────────────────────────────────┤
│  Admin: 0704 700 0536                       │
│  Email: support@varna.com.ng                │
│  Resend: resend.com/emails                  │
│  Supabase: supabase.com/dashboard           │
└─────────────────────────────────────────────┘
```
