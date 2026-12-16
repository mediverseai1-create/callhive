"use client";
import { useState } from "react";
/** Illustrative agent workflow: trigger, agent step, outputs. */
export function WorkflowMock({ trigger, step, outputs }: { trigger: string; step: string; outputs: string[] }) {
  const [mode, setMode] = useState<"Edit" | "Test">("Edit");
  const card = "mx-auto w-[82%] max-w-[360px] rounded-xl bg-white p-3 text-[12px] text-ink shadow-2xl";
  return (
    <div className="relative min-h-[340px] overflow-hidden rounded-3xl bg-gradient-to-br from-[#6b4a3a] via-[#8b5e4a] to-[#3d2a22] py-5">
      <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#d99a7a]/40 blur-2xl" />
      <div className="relative mx-auto mb-4 flex w-fit rounded-full bg-black/35 p-1">
        {(["Edit", "Test"] as const).map((m) => <button key={m} onClick={() => setMode(m)} className={`rounded-full px-4 py-1 text-[11px] ${mode === m ? "bg-white text-ink" : "text-white/80"}`}>{m}</button>)}
      </div>
      <div className="relative">
        <div className={card}><div className="flex justify-between"><b>Trigger</b><span className="text-pink">▲</span></div><div className="text-ink/50">{trigger}</div>
          <div className="mt-2 flex gap-1">{["Prospect", "Account"].map((c) => <span key={c} className="rounded bg-green-100 px-1.5 py-0.5 text-green-700">{c}</span>)}</div></div>
        <div className="mx-auto h-5 w-px bg-white/60" />
        <div className={card}><b>Agent</b><div className="text-ink/50">{step}</div>{mode === "Test" && <div className="mt-2 flex items-center gap-2 text-green-700"><i className="h-2 w-2 animate-pulse rounded-full bg-green-500" />Sample run passed</div>}</div>
        <div className="mx-auto h-5 w-px bg-white/60" />
        <div className={card}><b>Output</b><div className="mt-2 flex flex-wrap gap-1">{outputs.map((o) => <span key={o} className="rounded bg-[#fb66ff]/15 px-2 py-0.5 text-[#b12fb5]">{o}</span>)}</div></div>
      </div>
    </div>
  );
}
