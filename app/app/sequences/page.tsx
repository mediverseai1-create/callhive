"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabaseBrowser } from "@/lib/supabase/client";

export default function Sequences() {
  const sb = supabaseBrowser();
  const [seqs, setSeqs] = useState<any[]>([]); const [leads, setLeads] = useState<any[]>([]);
  const [leadId, setLeadId] = useState(""); const [offer, setOffer] = useState(""); const [channel, setChannel] = useState("mixed");
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [up, setUp] = useState(false);
  async function load() { const [s, l] = await Promise.all([sb.from("sequences").select("*").order("created_at", { ascending: false }), sb.from("leads").select("id,name,company")]); setSeqs(s.data ?? []); setLeads(l.data ?? []); }
  useEffect(() => { load(); }, []); // eslint-disable-line
  async function gen(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr(""); setUp(false);
    const r = await fetch("/api/ai", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "sequence", leadId, offer, channel }) });
    const j = await r.json().catch(() => ({})); if (!r.ok) { setErr(j.error ?? "Failed"); setUp(!!j.upgrade); } else load(); setBusy(false);
  }
  async function setStatus(id: string, status: string) { await sb.from("sequences").update({ status }).eq("id", id); load(); }
  async function del(id: string) { if (confirm("Delete sequence?")) { await sb.from("sequences").delete().eq("id", id); load(); } }
  return (
    <div>
      <h1 className="text-4xl tracking-tight">Sequences</h1>
      <p className="mt-2 text-ink/60">Pick a lead, describe your offer, and get a multi-step outreach draft built from the lead record.</p>
      {leads.length === 0 ? <p className="mt-6 rounded-2xl bg-white p-5">Add a lead first on the <Link className="underline" href="/app/leads">Leads</Link> page.</p> :
        <form onSubmit={gen} className="mt-6 grid gap-3 rounded-2xl bg-white p-5 md:grid-cols-[1fr_1fr_160px]">
          <select required value={leadId} onChange={(e) => setLeadId(e.target.value)} className="field"><option value="">Choose lead</option>{leads.map((l) => <option key={l.id} value={l.id}>{l.name}{l.company ? `, ${l.company}` : ""}</option>)}</select>
          <input required minLength={3} value={offer} onChange={(e) => setOffer(e.target.value)} placeholder="What are you offering?" className="field" />
          <select value={channel} onChange={(e) => setChannel(e.target.value)} className="field"><option value="mixed">Mixed</option><option value="email">Email</option><option value="call">Call</option></select>
          {err && <p className="text-sm text-red-600 md:col-span-3">{err} {up && <Link href="/app/billing" className="underline">Upgrade</Link>}</p>}
          <button disabled={busy} className="btn btn-pink w-fit">{busy ? "Writing..." : "Generate (1 AI action)"}</button></form>}
      <div className="mt-6 space-y-4">{seqs.map((s) => <div key={s.id} className="rounded-2xl bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-xl">{s.name}</h3><div className="flex items-center gap-3"><select value={s.status} onChange={(e) => setStatus(s.id, e.target.value)} className="rounded-lg bg-mist px-2 py-1 text-sm"><option>draft</option><option>active</option><option>paused</option></select><button onClick={() => del(s.id)} className="text-sm text-ink/40 hover:text-red-600">Delete</button></div></div>
        <ol className="mt-4 space-y-3">{(s.steps ?? []).map((st: any, i: number) => <li key={i} className="rounded-xl bg-mist p-4"><div className="eyebrow text-pink">Day {st.day} / {st.channel}</div>{st.subject && <div className="mt-1 font-medium">{st.subject}</div>}<p className="mt-1 whitespace-pre-wrap text-sm text-ink/75">{st.body}</p></li>)}</ol></div>)}
        {seqs.length === 0 && <p className="text-ink/50">No sequences yet.</p>}</div>
    </div>
  );
}
