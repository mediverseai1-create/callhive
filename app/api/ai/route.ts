import { z } from "zod";
import { NextResponse } from "next/server";
import { supabaseServer, supabaseAdmin } from "@/lib/supabase/server";
import { askJson, talkStats } from "@/lib/ai";
import { CREDITS } from "@/lib/content";

const Body = z.discriminatedUnion("action", [
  z.object({ action: z.literal("sequence"), leadId: z.string().uuid(), offer: z.string().min(3).max(500), channel: z.enum(["email", "call", "mixed"]).default("mixed") }),
  z.object({ action: z.literal("call"), title: z.string().min(1).max(160), transcript: z.string().min(40).max(30000), leadId: z.string().uuid().optional() }),
]);

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  const b = parsed.data;
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });

  const admin = supabaseAdmin();
  const { data: prof } = await admin.from("profiles").select("plan, ai_credits_used").eq("id", user.id).single();
  const limit = CREDITS[prof?.plan ?? "free"] ?? 5; const used = prof?.ai_credits_used ?? 0;
  if (used >= limit) return NextResponse.json({ error: "You have used all AI actions on your plan. Upgrade on the Billing page.", upgrade: true }, { status: 402 });

  try {
    if (b.action === "sequence") {
      const { data: lead } = await sb.from("leads").select("*").eq("id", b.leadId).single();
      if (!lead) return NextResponse.json({ error: "Lead not found" }, { status: 404 });
      const out = await askJson<{ steps: { day: number; channel: string; subject?: string; body: string }[] }>(
        `You write concise, human B2B outreach. Only use facts given below; never invent facts about the person or company.\nLead: ${JSON.stringify({ name: lead.name, title: lead.title, company: lead.company, notes: lead.notes })}\nOur offer: ${b.offer}\nChannel preference: ${b.channel}\nReturn JSON {"steps":[{"day":number,"channel":"email|call|linkedin","subject":string?,"body":string}]} with 4 steps, bodies under 90 words.`);
      if (!Array.isArray(out.steps) || !out.steps.length) throw new Error("No steps returned");
      const { data, error } = await sb.from("sequences").insert({ user_id: user.id, lead_id: lead.id, name: `${lead.name} · ${lead.company ?? "outreach"}`, channel: b.channel, steps: out.steps }).select().single();
      if (error) throw error;
      await admin.from("profiles").update({ ai_credits_used: used + 1 }).eq("id", user.id);
      return NextResponse.json({ ok: true, sequence: data });
    }
    const stats = talkStats(b.transcript);
    const out = await askJson<{ summary: string; objections: string[]; next_steps: string[]; strengths: string[]; improvements: string[]; score: number }>(
      `Analyse this sales call transcript. Base everything strictly on the transcript.\nReturn JSON {"summary":string,"objections":string[],"next_steps":string[],"strengths":string[],"improvements":string[],"score":integer 0-100 for overall call quality}.\nTranscript:\n${b.transcript}`);
    const analysis = { ...out, score: Math.max(0, Math.min(100, Math.round(Number(out.score) || 0))), talk_ratio_rep_pct: stats.repPct };
    const { data, error } = await sb.from("calls").insert({ user_id: user.id, lead_id: b.leadId ?? null, title: b.title, transcript: b.transcript, rep_words: stats.rep, prospect_words: stats.pro, analysis }).select().single();
    if (error) throw error;
    await admin.from("profiles").update({ ai_credits_used: used + 1 }).eq("id", user.id);
    return NextResponse.json({ ok: true, call: data });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "AI request failed" }, { status: 502 });
  }
}
