import { z } from "zod";
import { NextResponse } from "next/server";
import { supabaseServer, supabaseAdmin } from "@/lib/supabase/server";
import { askJson, talkStats } from "@/lib/ai";
import { CREDITS } from "@/lib/content";

const Body = z.discriminatedUnion("action", [
  z.object({ action: z.literal("sequence"), leadId: z.string().uuid(), offer: z.string().min(3).max(500), channel: z.enum(["email", "call", "mixed"]).default("mixed") }),
  z.object({ action: z.literal("priorities") }),
  z.object({ action: z.literal("call"), title: z.string().min(1).max(160), transcript: z.string().min(40).max(30000), leadId: z.string().uuid().optional() }),
]);

const Step = z.object({ day: z.coerce.number().optional().catch(undefined), channel: z.string().catch("email"), subject: z.string().nullish().catch(null), body: z.string().min(1) });
/** Models vary the shape: a bare array, another wrapper key, or "content" instead of "body". */
function parseSteps(raw: unknown) {
  const list = Array.isArray(raw) ? raw : Object.values((raw ?? {}) as Record<string, unknown>).find(Array.isArray) ?? [];
  return (list as Record<string, unknown>[]).flatMap((x, i) => {
    const r = Step.safeParse({ ...x, body: x?.body ?? x?.content ?? x?.message ?? x?.script });
    return r.success ? [{ ...r.data, day: r.data.day ?? i * 3 + 1 }] : [];
  });
}
const Priority = z.object({ lead: z.string().min(1), company: z.string().catch(""), likelihood: z.coerce.number().min(0).max(100).catch(0), reason: z.string().catch(""), next_action: z.string().catch("") });
function parsePriorities(raw: unknown) {
  const list = Array.isArray(raw) ? raw : Object.values((raw ?? {}) as Record<string, unknown>).find(Array.isArray) ?? [];
  return (list as unknown[]).flatMap((x) => { const r = Priority.safeParse(x); return r.success ? [r.data] : []; }).slice(0, 5);
}
const Strings = z.array(z.coerce.string()).catch([]);
const Analysis = z.object({ summary: z.string().catch(""), objections: Strings, next_steps: Strings, strengths: Strings, improvements: Strings, score: z.coerce.number().catch(0) });

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  const b = parsed.data;
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });

  const admin = supabaseAdmin();
  const { data: prof } = await admin.from("profiles").select("plan, ai_credits_used").eq("id", user.id).single();
  const limit = CREDITS[prof?.plan ?? "free"] ?? 5;
  // AI actions renew each calendar month.
  const period = new Date().toISOString().slice(0, 7);
  let used = prof?.ai_credits_used ?? 0;
  if (user.app_metadata?.ai_period !== period) {
    if (user.app_metadata?.ai_period) { used = 0; await admin.from("profiles").update({ ai_credits_used: 0 }).eq("id", user.id); }
    await admin.auth.admin.updateUserById(user.id, { app_metadata: { ai_period: period } });
  }
  if (used >= limit) return NextResponse.json({ error: "You have used all AI actions on your plan. Upgrade on the Billing page.", upgrade: true }, { status: 402 });

  try {
    if (b.action === "sequence") {
      const { data: lead } = await sb.from("leads").select("*").eq("id", b.leadId).single();
      if (!lead) return NextResponse.json({ error: "Lead not found" }, { status: 404 });
      const prompt = (
        `You write concise, human B2B outreach. Only use facts given below. Never invent facts, statistics or results, and never claim to have observed anything about the person or company. No emoji and no long dashes.\nLead: ${JSON.stringify({ name: lead.name, title: lead.title, company: lead.company, notes: lead.notes })}\nOur offer: ${b.offer}\nChannel preference: ${b.channel}\nReturn JSON {"steps":[{"day":number,"channel":"email|call|linkedin","subject":string?,"body":string}]} with 4 steps, bodies under 90 words.`);
      let out = { steps: parseSteps(await askJson<unknown>(prompt)) };
      if (!out.steps.length) out = { steps: parseSteps(await askJson<unknown>(prompt)) };
      if (!out.steps.length) throw new Error("The AI did not return usable steps. Please try again.");
      const { data, error } = await sb.from("sequences").insert({ user_id: user.id, lead_id: lead.id, name: `${lead.name}, ${lead.company || "outreach"}`, channel: b.channel, steps: out.steps }).select().single();
      if (error) throw error;
      await admin.from("profiles").update({ ai_credits_used: used + 1 }).eq("id", user.id);
      return NextResponse.json({ ok: true, sequence: data });
    }
    if (b.action === "priorities") {
      const [l, c, s] = await Promise.all([
        sb.from("leads").select("id,name,company,title,status,notes,created_at").neq("status", "lost").order("created_at", { ascending: false }).limit(50),
        sb.from("calls").select("lead_id,title,analysis,created_at").order("created_at", { ascending: false }).limit(15),
        sb.from("signals").select("account,kind,detail,strength,created_at").order("created_at", { ascending: false }).limit(50),
      ]);
      if (!l.data?.length) return NextResponse.json({ error: "Add at least one lead so the AI has a pipeline to analyze." }, { status: 400 });
      const calls = (c.data ?? []).map((x) => ({ lead_id: x.lead_id, title: x.title, summary: x.analysis?.summary, next_steps: x.analysis?.next_steps, objections: x.analysis?.objections }));
      const raw = await askJson<unknown>(
        `You are a B2B revenue analyst. Using only the data below, rank up to 5 leads the team should work next. Do not invent facts.\nLeads: ${JSON.stringify(l.data)}\nRecent calls: ${JSON.stringify(calls)}\nAccount signals: ${JSON.stringify(s.data ?? [])}\nReturn JSON {"priorities":[{"lead":string,"company":string,"likelihood":integer 0-100 estimated chance of advancing,"reason":string,"next_action":string}]}`);
      const items = parsePriorities(raw);
      if (!items.length) throw new Error("The AI did not return usable priorities. Please try again.");
      const result = { items, generated_at: new Date().toISOString() };
      await admin.auth.admin.updateUserById(user.id, { app_metadata: { ai_period: period, priorities: result } });
      await admin.from("profiles").update({ ai_credits_used: used + 1 }).eq("id", user.id);
      return NextResponse.json({ ok: true, result });
    }
    const stats = talkStats(b.transcript);
    const out = Analysis.parse(await askJson<unknown>(
      `Analyse this sales call transcript. Base everything strictly on the transcript.\nReturn JSON {"summary":string,"objections":string[],"next_steps":string[],"strengths":string[],"improvements":string[],"score":integer 0-100 for overall call quality}.\nTranscript:\n${b.transcript}`));
    const analysis = { ...out, score: Math.max(0, Math.min(100, Math.round(out.score))), talk_ratio_rep_pct: stats.repPct };
    const { data, error } = await sb.from("calls").insert({ user_id: user.id, lead_id: b.leadId ?? null, title: b.title, transcript: b.transcript, rep_words: stats.rep, prospect_words: stats.pro, analysis }).select().single();
    if (error) throw error;
    await admin.from("profiles").update({ ai_credits_used: used + 1 }).eq("id", user.id);
    return NextResponse.json({ ok: true, call: data });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "AI request failed" }, { status: 502 });
  }
}
