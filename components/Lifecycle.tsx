"use client";
import { useState } from "react";
const TABS = [
  { n: "Inbound", h: "Turn interest into action.", d: "Spot buying signals, rank the right accounts and reply while intent is still high.", tags: ["AI enrichment", "Data & signals", "Execution"], big: ["20%", "faster speed to lead"] },
  { n: "Outbound", h: "Accelerate pipeline growth.", d: "Research, prioritise, personalise and run multi-channel outreach on infrastructure built to turn activity into conversations.", tags: ["AI prospecting", "AI dialing", "AI sequencing"], big: ["3x", "more meetings"] },
  { n: "Deal Management", h: "Keep every deal moving.", d: "Calls become follow-ups, next steps and stakeholder notes automatically, so opportunities never stall unnoticed.", tags: ["Auto follow-up", "Revenue intelligence", "Next best action"], big: ["10hrs", "saved per rep per week"] },
  { n: "Expansion", h: "Find your next opportunity.", d: "Surface signals across your customer base, find the right stakeholders and act on expansion before it is missed.", tags: ["Account signals", "Revenue intelligence", "Expansion plays"], big: ["25%", "bigger deals"] },
  { n: "Coaching & Performance", h: "Turn every rep into a top performer.", d: "See what your best reps do differently, coach against real conversations and reinforce it with practice.", tags: ["Revenue intelligence", "AI coaching", "Learning loop"], big: ["50%", "faster ramp"] },
];
export function Lifecycle() {
  const [i, setI] = useState(0);
  const t = TABS[i];
  return (
    <div>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {TABS.map((x, k) => (
          <button key={x.n} onClick={() => setI(k)} className={`flex shrink-0 items-center gap-3 rounded-full border px-4 py-2.5 text-lg transition ${k === i ? "border-pink bg-pink text-white" : "border-ink/10 bg-white"}`}>
            <span className={`grid h-7 w-7 place-items-center rounded-full font-mono text-[11px] ${k === i ? "bg-white text-ink" : "bg-ink text-white"}`}>0{k + 1}</span>{x.n}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-8 rounded-[32px] bg-panel p-8 md:grid-cols-2 md:p-14">
        <div>
          <div className="flex items-center gap-2 text-2xl"><i className="h-2.5 w-2.5 rounded-full bg-pink" />{t.h}</div>
          <p className="mt-4 max-w-md text-ink/70">{t.d}</p>
          <div className="mt-6 flex flex-wrap gap-2">{t.tags.map((g) => <span key={g} className="chip">{g}</span>)}</div>
          <div className="mt-10 text-6xl tracking-tight">{t.big[0]}</div>
          <div className="eyebrow mt-1 text-ink/60">{t.big[1]}</div>
        </div>
        <div className="relative min-h-[260px] overflow-hidden rounded-3xl bg-gradient-to-br from-[#6b4a3a] via-[#8b5e4a] to-[#3d2a22]">
          <div className="absolute bottom-6 left-1/2 w-[78%] -translate-x-1/2 rounded-xl bg-white p-3 text-[11px] shadow-2xl">
            <div className="flex justify-between"><b>Trigger</b><span className="text-pink">▲</span></div>
            <div className="text-ink/50">{t.n.toLowerCase()} prospect</div>
            <div className="mt-2 flex gap-1">{["Prospect", "Account", "Signal"].map((c) => <span key={c} className="rounded bg-green-100 px-1.5 py-0.5 text-green-700">{c}</span>)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
