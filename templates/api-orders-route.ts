/**
 * Varna Health — Order submission API route
 *
 * Drop in as: app/api/orders/route.ts
 *
 * Env vars:
 *   NEXT_PUBLIC_SUPABASE_URL
 *   SUPABASE_SERVICE_ROLE_KEY  (server-only)
 *   RESEND_API_KEY             (resend.com — 100 emails/day free)
 *   ADMIN_EMAIL                (e.g. support@varna.com.ng)
 *   FROM_EMAIL                 (e.g. orders@varna.com.ng — verified in Resend)
 */
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } }
);

const resend = new Resend(process.env.RESEND_API_KEY!);

// GiREED bundle pricing — LOCKED
const PRICING: Record<number, number> = {
  1: 25_000,
  2: 45_000,
  3: 60_000,
};
const SAVINGS: Record<number, number> = {
  1: 0,
  2: 5_000,
  3: 15_000,
};

const NAIRA = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      full_name,
      phone,
      delivery_address,
      city,
      state,
      quantity,
      utm_source,
      utm_medium,
      utm_campaign,
    } = body;

    // Validation
    if (!full_name?.trim())
      return NextResponse.json({ error: "Name required" }, { status: 400 });
    if (!phone?.match(/^(\+?234|0)[789]\d{9}$/))
      return NextResponse.json({ error: "Valid Nigerian phone required" }, { status: 400 });
    if (!delivery_address?.trim() || !city?.trim() || !state?.trim())
      return NextResponse.json({ error: "Full delivery address required" }, { status: 400 });

    const qty = Number(quantity);
    if (![1, 2, 3].includes(qty))
      return NextResponse.json({ error: "Invalid quantity" }, { status: 400 });

    const total = PRICING[qty];
    const saving = SAVINGS[qty];

    // Insert order
    const { data: order, error: insertError } = await supabase
      .from("orders")
      .insert({
        full_name: full_name.trim(),
        phone: phone.trim(),
        delivery_address: delivery_address.trim(),
        city: city.trim(),
        state: state.trim(),
        quantity: qty,
        unit_price: PRICING[1],
        total_price: total,
        utm_source: utm_source || null,
        utm_medium: utm_medium || null,
        utm_campaign: utm_campaign || null,
        user_agent: req.headers.get("user-agent") || null,
        ip_address: req.headers.get("x-forwarded-for") || null,
      })
      .select()
      .single();

    if (insertError) {
      console.error("Supabase insert failed:", insertError);
      return NextResponse.json({ error: "Order failed. Please retry." }, { status: 500 });
    }

    // Send admin email (best-effort)
    try {
      await resend.emails.send({
        from: process.env.FROM_EMAIL!,
        to: process.env.ADMIN_EMAIL!,
        replyTo: `${full_name} <noreply@varna.com.ng>`,
        subject: `New GiREED order — ${full_name} — ${NAIRA.format(total)}`,
        html: buildAdminEmail({ order, qty, total, saving }),
      });
    } catch (emailErr) {
      console.error("Admin email failed:", emailErr);
    }

    return NextResponse.json({ orderId: order.id }, { status: 201 });
  } catch (err) {
    console.error("Order POST error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

// ============================================================
// EMAIL TEMPLATE
// ============================================================
function buildAdminEmail({ order, qty, total, saving }: any) {
  const summary = `<b>${qty} × GiREED Capsules — ${NAIRA.format(total)}${saving > 0 ? ` (Save ${NAIRA.format(saving)})` : ""}</b>`;

  const waLink = `https://wa.me/${order.phone.replace(/^0/, "234").replace(/\+/, "")}`;
  const supabaseLink = `https://supabase.com/dashboard/project/_/editor?table=orders&filter=id.eq.${order.id}`;

  return `
    <div style="font-family: -apple-system, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; background: #FAF7F2;">
      <div style="background: #FFFFFF; border: 1px solid #EAE5DC; border-radius: 12px; padding: 32px;">
        <div style="display: inline-block; background: #E8F5E9; color: #2E7D32; padding: 3px 10px; border-radius: 999px; font-size: 11px; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; margin-bottom: 16px;">NEW ORDER · NAFDAC APPROVED</div>
        <h1 style="font-size: 22px; color: #1A1A1A; margin: 0 0 8px;">New GiREED order</h1>
        <p style="color: #787774; margin: 0 0 24px;">${summary}</p>

        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="color: #787774; padding: 6px 0;">Name</td><td style="color: #1A1A1A; font-weight: 600; padding: 6px 0;">${order.full_name}</td></tr>
          <tr><td style="color: #787774; padding: 6px 0;">Phone</td><td style="color: #1A1A1A; padding: 6px 0;"><a href="tel:${order.phone}" style="color: #1A1A1A;">${order.phone}</a> · <a href="${waLink}" style="color: #25D366;">WhatsApp</a></td></tr>
          <tr><td style="color: #787774; padding: 6px 0;">Address</td><td style="color: #1A1A1A; padding: 6px 0;">${order.delivery_address}</td></tr>
          <tr><td style="color: #787774; padding: 6px 0;">City/State</td><td style="color: #1A1A1A; padding: 6px 0;">${order.city}, ${order.state}</td></tr>
          <tr><td style="color: #787774; padding: 6px 0;">Bottles</td><td style="color: #1A1A1A; padding: 6px 0;">${qty}</td></tr>
          <tr><td style="color: #787774; padding: 6px 0;">Total</td><td style="color: #1A1A1A; font-weight: 600; padding: 6px 0;">${NAIRA.format(total)}</td></tr>
          ${saving > 0 ? `<tr><td style="color: #787774; padding: 6px 0;">Savings</td><td style="color: #2E7D32; font-weight: 600; padding: 6px 0;">${NAIRA.format(saving)}</td></tr>` : ""}
          <tr><td style="color: #787774; padding: 6px 0;">Source</td><td style="color: #1A1A1A; padding: 6px 0;">${order.utm_source || "direct"} / ${order.utm_campaign || "—"}</td></tr>
          <tr><td style="color: #787774; padding: 6px 0;">Order ID</td><td style="color: #A8A29E; font-family: monospace; font-size: 12px; padding: 6px 0;">${order.id}</td></tr>
        </table>

        <div style="margin-top: 24px; padding-top: 24px; border-top: 1px solid #EAE5DC;">
          <a href="${waLink}" style="display: inline-block; background: #25D366; color: #FFF; text-decoration: none; padding: 12px 20px; border-radius: 8px; font-weight: 500; margin-right: 8px;">Reply on WhatsApp</a>
          <a href="${supabaseLink}" style="display: inline-block; background: #A85816; color: #FFF; text-decoration: none; padding: 12px 20px; border-radius: 8px; font-weight: 500;">Open in Supabase</a>
        </div>

        <p style="font-size: 11px; color: #A8A29E; margin-top: 20px; line-height: 1.5;">
          Confirm order via WhatsApp, then update status in Supabase: pending → confirmed → dispatched → delivered → consultation_done.
        </p>
      </div>
    </div>
  `;
}
