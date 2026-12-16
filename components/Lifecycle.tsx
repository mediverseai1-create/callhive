"use client";
import { useState } from "react";
import { WorkflowMock } from "./WorkflowMock";
const TABS = [
  { n: "Inbound", h: "Turn interest into action.", d: "Spot buying signals, rank the right accounts and reply while intent is still high.", tags: ["AI enrichment", "Data & signals", "Execution"], big: ["20%", "faster speed to lead"], m: ["New inbound prospect", "Enrich and score the account", ["Route to rep", "Draft reply"]] },
  { n: "Outbound", h: "Accelerate pipeline growth.", d: "Research, prioritise, personalise and run multi-channel outreach on infrastructure built to turn activity into conversations.", tags: ["AI prospecting", "AI dialing", "AI sequencing"], big: ["3x", "more meetings"], m: ["Lead added to list", "Research and write the opener", ["Call task", "Email step", "Social touch"]] },
  { n: "Deal Management", h: "Keep every deal moving.", d: "Calls become follow-ups, next steps and stakeholder notes automatically, so opportunities never stall unnoticed.", tags: ["Auto follow-up", "Revenue intelligence", "Next best action"], big: ["10hrs", "saved per rep per week"], m: ["Call transcript added", "Summarise and pull next steps", ["Recap", "Follow-up draft"]] },
  { n: "Expansion", h: "Find your next opportunity.", d: "Surface signals across your customer base, find the right stakeholders and act on expansion before it is missed.", tags: ["Account signals", "Revenue intelligence", "Expansion plays"], big: ["25%", "bigger deals"], m: ["Customer hiring signal", "Find stakeholders and whitespace", ["Expansion play", "Owner alert"]] },
  { n: "Coaching & Performance", h: "Turn every rep into a top performer.", d: "See what your best reps do differently, coach against real conversations and reinforce it with practice.", tags: ["Revenue intelligence", "AI coaching", "Learning loop"], big: ["50%", "faster ramp"], m: ["Call scored", "Compare against what good looks like", ["Scorecard", "Practice drill"]] },
] as const;
export function Lifecycle() {
  const [i, setI] = useState(0);
  const t = TABS[i];
  return (
    <div>
      <div className="flex gap-3 overflow-x-auto pb-2 md:justify-between" role="tablist">
        {TABS.map((x, k) => (
          <button key={x.n} role="tab" aria-selected={k === i} onClick={() => setI(k)} className={`flex flex-auto shrink-0 items-center gap-3 rounded-full border py-2.5 pl-3 pr-6 text-base transition ${k === i ? "border-pink bg-pink text-white" : "border-ink/10 bg-white hover:border-ink/30"}`}>
            <span className={`grid h-8 w-8 place-items-center rounded-full font-mono text-[11px] ${k === i ? "bg-white text-ink" : "bg-ink text-white"}`}>0{k + 1}</span>{x.n}
          </button>
        ))}
      </div>
      <div key={t.n} className="rise mt-8 grid gap-8 rounded-[32px] bg-panel p-6 md:grid-cols-2 md:p-14">
        <div className="flex flex-col">
          <div className="flex items-center gap-3 text-2xl"><i className="h-2.5 w-2.5 rounded-full bg-pink" />{t.h}</div>
          <p className="mt-4 max-w-md text-ink/70">{t.d}</p>
          <ul className="mt-8 space-y-2">{t.tags.map((g) => <li key={g} className="eyebrow flex items-center gap-3"><i className="h-1.5 w-1.5 rounded-full bg-pink" />{g}</li>)}</ul>
          <div className="mt-auto pt-10"><div className="text-7xl tracking-tight">{t.big[0]}</div><div className="eyebrow mt-1 text-ink/60">{t.big[1]}</div></div>
        </div>
        <WorkflowMock trigger={t.m[0]} step={t.m[1]} outputs={[...t.m[2]]} />
      </div>
    </div>
  );
}
