import { supabaseServer } from "@/lib/supabase/server";
import { Generate } from "./generate";
export const dynamic = "force-dynamic";
type Item = { lead: string; company: string; likelihood: number; reason: string; next_action: string };
export default async function Priorities() {
  const { data: { user } } = await (await supabaseServer()).auth.getUser();
  const saved = user?.app_metadata?.priorities as { items: Item[]; generated_at: string } | undefined;
  return (
    <div>
      <h1 className="text-4xl tracking-tight">Priorities</h1>
      <p className="mt-2 text-ink/60">The AI analyzes your leads, calls and signals, predicts which deals can advance and decides the next action for each.</p>
      <Generate />
      {saved ? <>
        <p className="eyebrow mt-8 text-ink/50">Generated {new Date(saved.generated_at).toUTCString()}</p>
        <ol className="mt-3 space-y-3">{saved.items.map((p, i) => <li key={i} className="rounded-2xl bg-white p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2"><h2 className="text-xl">{i + 1}. {p.lead}{p.company && `, ${p.company}`}</h2><span className="text-pink">{p.likelihood}% predicted</span></div>
          <p className="mt-2 text-ink/70">{p.reason}</p><p className="mt-2 font-medium">Next action: {p.next_action}</p></li>)}</ol>
        <p className="mt-3 text-xs text-ink/50">Predictions are AI estimates from the records in your workspace.</p>
      </> : <p className="mt-8 rounded-2xl bg-white p-6 text-ink/60">No priorities yet. Add leads, then generate your first ranked plan.</p>}
    </div>
  );
}
