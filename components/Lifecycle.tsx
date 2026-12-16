"use client";
import { useState } from "react";
const TABS = [
  { n: "Analyze", h: "Read every conversation.", d: "AI converts call transcripts into summaries, objections, commitments and a quality score, cutting manual note work.", tags: ["Call analysis", "Measured talk ratio", "Objection capture"], m: ["Call transcript", "AI extracts decisions and risk", "Summary, next steps, score"] },
  { n: "Predict", h: "See which deals can move.", d: "AI weighs lead records, recent calls and account signals to estimate the likelihood of each opportunity advancing.", tags: ["Likelihood estimate", "Signal weighting", "Stated reasoning"], m: ["Open pipeline", "AI weighs the evidence", "Likelihood and reasoning"] },
  { n: "Decide", h: "Put selling hours where they pay.", d: "Teams receive a ranked plan with one next action for each priority account.", tags: ["Ranked priorities", "Next best action", "Daily plan"], m: ["Ranked accounts", "AI selects the next action", "Priority plan"] },
  { n: "Automate", h: "Scale outreach without scaling headcount.", d: "AI drafts multi-step, multi-channel sequences from the facts on each lead, ready for review.", tags: ["Sequence drafting", "Channel timing", "Operator review"], m: ["Lead and offer", "AI writes the sequence", "Email, call and social steps"] },
];
export function Lifecycle() {
  const [i, setI] = useState(0);
  const t = TABS[i];
  return (
    <div>
      <div className="flex gap-3 overflow-x-auto pb-2" role="tablist">
        {TABS.map((x, k) => (
          <button key={x.n} role="tab" aria-selected={k === i} onClick={() => setI(k)} className={`flex flex-auto shrink-0 items-center gap-3 rounded-full border py-2.5 pl-3 pr-6 transition ${k === i ? "border-pink bg-pink text-white" : "border-ink/10 bg-white hover:border-ink/30"}`}>
            <span className={`grid h-8 w-8 place-items-center rounded-full font-mono text-[11px] ${k === i ? "bg-white text-ink" : "bg-ink text-white"}`}>0{k + 1}</span>{x.n}
          </button>
        ))}
      </div>
      <div key={t.n} className="rise mt-8 grid gap-8 rounded-[32px] bg-panel p-6 md:grid-cols-2 md:p-12">
        <div>
          <div className="flex items-center gap-3 text-2xl"><i className="h-2.5 w-2.5 shrink-0 rounded-full bg-pink" />{t.h}</div>
          <p className="mt-4 max-w-md text-ink/70">{t.d}</p>
          <ul className="mt-8 space-y-2">{t.tags.map((g) => <li key={g} className="eyebrow flex items-center gap-3"><i className="h-1.5 w-1.5 rounded-full bg-pink" />{g}</li>)}</ul>
        </div>
        <div className="flex flex-col justify-center rounded-3xl bg-gradient-to-br from-[#6b4a3a] via-[#8b5e4a] to-[#3d2a22] px-4 py-8 text-[13px]">
          {["Input", "AI engine", "Output"].map((label, k) => <div key={label}>
            {k > 0 && <div className="mx-auto h-5 w-px bg-white/60" />}
            <div className="mx-auto w-full max-w-[340px] rounded-xl bg-white p-4 shadow-2xl"><b>{label}</b><div className="text-ink/60">{t.m[k]}</div></div>
          </div>)}
        </div>
      </div>
    </div>
  );
}
