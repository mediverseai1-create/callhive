import Link from "next/link";
import { supabaseServer } from "@/lib/supabase/server";
export const dynamic = "force-dynamic";
export default async function Overview() {
  const sb = await supabaseServer();
  const count = async (t: string) => (await sb.from(t).select("*", { count: "exact", head: true })).count ?? 0;
  const [leads, calls, seqs, sigs] = await Promise.all([count("leads"), count("calls"), count("sequences"), count("signals")]);
  const { data: byStatus } = await sb.from("leads").select("status");
  const st: Record<string, number> = {}; (byStatus ?? []).forEach((l) => (st[l.status] = (st[l.status] ?? 0) + 1));
  const { data: sg } = await sb.from("signals").select("account,strength");
  const rank: Record<string, number> = {}; (sg ?? []).forEach((s) => (rank[s.account] = (rank[s.account] ?? 0) + s.strength));
  const hot = Object.entries(rank).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const max = Math.max(1, ...Object.values(st));
  return (
    <div>
      <h1 className="text-4xl tracking-tight">Overview</h1>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">{[["Leads", leads, "/app/leads"], ["Calls analyzed", calls, "/app/calls"], ["Sequences", seqs, "/app/sequences"], ["Signals", sigs, "/app/signals"]].map(([l, v, h]) => <Link key={l as string} href={h as string} className="rounded-2xl bg-white p-6 hover:shadow-lg"><div className="text-5xl">{v}</div><div className="eyebrow mt-2 text-ink/50">{l}</div></Link>)}</div>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-6"><h2 className="text-2xl">Pipeline by status</h2><div className="mt-4 space-y-3">{["new", "contacted", "meeting", "qualified", "lost"].map((s) => <div key={s}><div className="flex justify-between text-sm"><span>{s}</span><span>{st[s] ?? 0}</span></div><div className="mt-1 h-2 rounded-full bg-mist"><div className="h-full rounded-full bg-pink" style={{ width: `${((st[s] ?? 0) / max) * 100}%` }} /></div></div>)}</div></div>
        <div className="rounded-2xl bg-white p-6"><h2 className="text-2xl">Hottest accounts</h2><p className="text-sm text-ink/50">Sum of signal strength per account.</p><ul className="mt-4 space-y-2">{hot.length ? hot.map(([a, s]) => <li key={a} className="flex justify-between border-b border-ink/5 pb-2"><span>{a}</span><span className="text-pink">{s}</span></li>) : <li className="text-ink/50">Add signals to rank accounts.</li>}</ul></div>
      </div>
      {leads === 0 && <div className="mt-6 rounded-2xl bg-ink p-8 text-white"><h2 className="text-2xl">Get started</h2><p className="mt-2 text-white/60">Add a lead, generate a sequence, then analyze a call.</p><Link href="/app/leads" className="btn btn-pink mt-5">Add your first lead</Link></div>}
    </div>
  );
}
