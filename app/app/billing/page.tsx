import { supabaseServer } from "@/lib/supabase/server";
import { CREDITS, PLANS, planName } from "@/lib/content";
export const dynamic = "force-dynamic";
export default async function Billing() {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  const { data: p } = await sb.from("profiles").select("plan, ai_credits_used").eq("id", user!.id).maybeSingle();
  const { data: pays } = await sb.from("payments").select("plan, amount_total, created_at").order("created_at", { ascending: false });
  const plan = p?.plan ?? "free";
  const month = new Date().toISOString().slice(0, 7);
  const used = user!.app_metadata?.ai_period && user!.app_metadata.ai_period !== month ? 0 : p?.ai_credits_used ?? 0;
  return (
    <div>
      <h1 className="text-4xl tracking-tight">Billing</h1>
      <div className="mt-6 rounded-2xl bg-white p-6"><div className="eyebrow text-ink/50">Current plan</div><div className="mt-1 text-4xl">{planName(plan)}</div><div className="mt-2 text-ink/60">{used} of {CREDITS[plan]} AI actions used this month</div></div>
      <p className="mt-6 rounded-2xl bg-white p-4 text-sm text-ink/60">Paid access is activated only after Stripe confirms your payment to our server, which can take a minute. Returning from checkout does not by itself change your plan.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">{PLANS.map((x) => {
        const url = `${x.link}${x.link.includes("?") ? "&" : "?"}client_reference_id=${user!.id}&prefilled_email=${encodeURIComponent(user!.email ?? "")}`;
        return <div key={x.id} className={`rounded-2xl p-6 ${plan === x.id ? "bg-ink text-white" : "bg-white"}`}><h3 className="text-2xl">{x.name}</h3><div className="mt-2 text-4xl">${x.price}<span className="text-base opacity-60">/mo</span></div><p className="mt-2 text-sm opacity-60">{x.credits} AI actions</p>
          {plan === x.id ? <div className="eyebrow mt-5 text-pink">Current plan</div> : <a href={url} className="btn btn-pink mt-5">Upgrade to {x.name}</a>}</div>; })}</div>
      <h2 className="mt-10 text-2xl">Payment history</h2>
      <div className="mt-3 rounded-2xl bg-white">{(pays ?? []).length ? pays!.map((x, i) => <div key={i} className="flex justify-between border-b border-ink/5 p-4"><span>{planName(x.plan)}</span><span>${(x.amount_total / 100).toFixed(2)} on {new Date(x.created_at).toLocaleDateString()}</span></div>) : <p className="p-4 text-ink/50">No payments yet.</p>}</div>
    </div>
  );
}
