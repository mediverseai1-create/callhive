"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabaseBrowser } from "@/lib/supabase/client";

type Call = { id: string; title: string; created_at: string; rep_words: number; prospect_words: number; analysis: any };
export default function Calls() {
  const sb = supabaseBrowser();
  const [calls, setCalls] = useState<Call[]>([]); const [leads, setLeads] = useState<any[]>([]);
  const [title, setTitle] = useState(""); const [transcript, setTranscript] = useState(""); const [leadId, setLeadId] = useState("");
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [upgrade, setUpgrade] = useState(false); const [sel, setSel] = useState<Call | null>(null);
  async function load() { const [c, l] = await Promise.all([sb.from("calls").select("id,title,created_at,rep_words,prospect_words,analysis").order("created_at", { ascending: false }), sb.from("leads").select("id,name")]); setCalls((c.data as Call[]) ?? []); setLeads(l.data ?? []); }
  useEffect(() => { load(); }, []); // eslint-disable-line
  async function run(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr(""); setUpgrade(false);
    const r = await fetch("/api/ai", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "call", title, transcript, leadId: leadId || undefined }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { setErr(j.error ?? "Failed"); setUpgrade(!!j.upgrade); } else { setTitle(""); setTranscript(""); setSel(j.call); load(); }
    setBusy(false);
  }
  async function del(id: string) { if (confirm("Delete this call?")) { await sb.from("calls").delete().eq("id", id); setSel(null); load(); } }
  const a = sel?.analysis;
  return (
    <div>
      <h1 className="text-4xl tracking-tight">Calls</h1>
      <p className="mt-2 text-ink/60">Paste a transcript (label turns "Rep:" and "Prospect:") to get a structured analysis. Talk ratio is measured directly from the text.</p>
      <form onSubmit={run} className="mt-6 space-y-3 rounded-2xl bg-white p-5">
        <div className="grid gap-3 md:grid-cols-2"><input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Call title" className="field" />
          <select value={leadId} onChange={(e) => setLeadId(e.target.value)} className="field"><option value="">No linked lead</option>{leads.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}</select></div>
        <textarea required minLength={40} rows={7} value={transcript} onChange={(e) => setTranscript(e.target.value)} placeholder={"Rep: Thanks for taking the time.\nProspect: Sure, we're reviewing options."} className="field font-mono text-sm" />
        {err && <p className="text-sm text-red-600">{err} {upgrade && <Link href="/app/billing" className="underline">Upgrade</Link>}</p>}
        <button disabled={busy} className="btn btn-pink">{busy ? "Analyzing..." : "Analyze call (1 AI action)"}</button>
      </form>
      {a && <div className="mt-6 rounded-2xl bg-ink p-6 text-white"><div className="flex justify-between"><h2 className="text-2xl">{sel!.title}</h2><button onClick={() => del(sel!.id)} className="text-sm text-white/50">Delete</button></div>
        <div className="mt-4 flex gap-8"><div><div className="text-5xl text-pink">{a.score}</div><div className="eyebrow text-white/50">Score</div></div><div><div className="text-5xl">{a.talk_ratio_rep_pct ?? "n/a"}{a.talk_ratio_rep_pct != null && "%"}</div><div className="eyebrow text-white/50">Rep talk share</div></div></div>
        <p className="mt-6 text-white/80">{a.summary}</p>
        <div className="mt-6 grid gap-6 md:grid-cols-4">{([["Objections", a.objections], ["Next steps", a.next_steps], ["Strengths", a.strengths], ["Improve", a.improvements]] as [string, string[]][]).map(([t, l]) => <div key={t}><div className="eyebrow text-pink">{t}</div><ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-white/80">{(l ?? []).map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div></div>}
      <div className="mt-6 overflow-x-auto rounded-2xl bg-white"><table className="w-full text-left text-sm"><thead className="eyebrow text-ink/50"><tr><th className="p-4">Call</th><th>Score</th><th>Rep talk</th><th>Date</th></tr></thead>
        <tbody>{calls.length === 0 ? <tr><td colSpan={4} className="p-6 text-ink/50">No calls analyzed yet.</td></tr> : calls.map((c) => <tr key={c.id} onClick={() => setSel(c)} className="cursor-pointer border-t border-ink/5 hover:bg-mist"><td className="p-4">{c.title}</td><td>{c.analysis?.score ?? "n/a"}</td><td>{c.analysis?.talk_ratio_rep_pct != null ? `${c.analysis.talk_ratio_rep_pct}%` : "n/a"}</td><td>{new Date(c.created_at).toLocaleDateString()}</td></tr>)}</tbody></table></div>
    </div>
  );
}
