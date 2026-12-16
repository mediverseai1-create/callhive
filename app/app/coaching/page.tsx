import { supabaseServer } from "@/lib/supabase/server";
export const dynamic = "force-dynamic";
export default async function Coaching() {
  const sb = await supabaseServer();
  const { data } = await sb.from("calls").select("title,created_at,analysis").order("created_at", { ascending: true });
  const calls = (data ?? []).filter((c) => c.analysis);
  const avg = (f: (a: any) => number | null) => { const v = calls.map((c) => f(c.analysis)).filter((x): x is number => typeof x === "number"); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null; };
  const imp: Record<string, number> = {}; calls.forEach((c) => (c.analysis.improvements ?? []).forEach((i: string) => (imp[i] = (imp[i] ?? 0) + 1)));
  const top = Object.entries(imp).sort((a, b) => b[1] - a[1]).slice(0, 5);
  return (
    <div>
      <h1 className="text-4xl tracking-tight">Coaching</h1>
      <p className="mt-2 text-ink/60">Built from your analyzed calls. Averages are calculated, not generated.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">{[["Calls scored", String(calls.length)], ["Average score", avg((a) => a.score)?.toString() ?? "n/a"], ["Avg rep talk share", avg((a) => a.talk_ratio_rep_pct) != null ? avg((a) => a.talk_ratio_rep_pct) + "%" : "n/a"]].map(([l, v]) => <div key={l} className="rounded-2xl bg-white p-6"><div className="text-5xl">{v}</div><div className="eyebrow mt-2 text-ink/50">{l}</div></div>)}</div>
      <div className="mt-6 rounded-2xl bg-white p-6"><h2 className="text-2xl">Score trend</h2>
        {calls.length === 0 ? <p className="mt-3 text-ink/50">Analyze a call to see your trend.</p> : <div className="mt-4 flex h-40 items-end gap-2">{calls.slice(-20).map((c, i) => <div key={i} title={`${c.title}: ${c.analysis.score}`} className="flex-1 rounded-t bg-pink" style={{ height: `${Math.max(4, c.analysis.score)}%` }} />)}</div>}</div>
      <div className="mt-6 rounded-2xl bg-white p-6"><h2 className="text-2xl">Most repeated improvement areas</h2><ul className="mt-3 space-y-2">{top.length ? top.map(([t, n]) => <li key={t} className="flex justify-between border-b border-ink/5 pb-2"><span>{t}</span><span className="text-ink/50">{n}x</span></li>) : <li className="text-ink/50">Nothing yet.</li>}</ul></div>
    </div>
  );
}
