import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/server";
import { AMOUNT_TO_PLAN } from "@/lib/content";

// Verifies the Stripe signature manually (no SDK needed) before activating a plan.
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Webhook not configured" }, { status: 500 });
  const raw = await req.text();
  const header = req.headers.get("stripe-signature") ?? "";
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=") as [string, string]));
  const t = parts.t; const v1 = header.split(",").filter((p) => p.startsWith("v1=")).map((p) => p.slice(3));
  if (!t || !v1.length || Math.abs(Date.now() / 1000 - Number(t)) > 300) return NextResponse.json({ error: "Bad signature" }, { status: 400 });
  const expected = createHmac("sha256", secret).update(`${t}.${raw}`).digest("hex");
  const ok = v1.some((s) => s.length === expected.length && timingSafeEqual(Buffer.from(s), Buffer.from(expected)));
  if (!ok) return NextResponse.json({ error: "Bad signature" }, { status: 400 });

  const event = JSON.parse(raw);
  if (event.type === "checkout.session.completed" && event.data.object.payment_status === "paid") {
    const s = event.data.object; const uid = s.client_reference_id; const plan = AMOUNT_TO_PLAN[s.amount_total];
    if (uid && plan) {
      const db = supabaseAdmin();
      const { error } = await db.from("payments").insert({ user_id: uid, stripe_session_id: s.id, amount_total: s.amount_total, plan });
      if (!error) {
        await db.from("profiles").update({ plan, ai_credits_used: 0 }).eq("id", uid);
        if (s.customer) await db.auth.admin.updateUserById(uid, { app_metadata: { stripe_customer: s.customer } });
      }
    }
  }
  // Cancelled subscriptions return the account to the free tier.
  if (event.type === "customer.subscription.deleted") {
    const db = supabaseAdmin();
    for (let page = 1; ; page++) {
      const { data, error } = await db.auth.admin.listUsers({ page, perPage: 200 });
      if (error) return NextResponse.json({ error: "Lookup failed" }, { status: 500 });
      const user = data.users.find((u) => u.app_metadata?.stripe_customer === event.data.object.customer);
      if (user) await db.from("profiles").update({ plan: "free" }).eq("id", user.id);
      if (user || data.users.length < 200) break;
    }
  }
  return NextResponse.json({ received: true });
}
