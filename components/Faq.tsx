"use client";
import { useState } from "react";
import { FAQ } from "@/lib/content";
export function Faq() {
  const [o, setO] = useState<number | null>(0);
  return (
    <div className="divide-y divide-ink/10 border-y border-ink/10">
      {FAQ.map(([q, a], i) => (
        <div key={q}>
          <button className="flex w-full items-center justify-between py-6 text-left text-xl md:text-2xl" onClick={() => setO(o === i ? null : i)}>
            {q}<svg className="h-5 w-5 shrink-0 text-pink" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2.5" aria-hidden><path d={o === i ? "M3 10h14" : "M3 10h14M10 3v14"} /></svg>
          </button>
          {o === i && <p className="max-w-2xl pb-6 text-ink/70">{a}</p>}
        </div>
      ))}
    </div>
  );
}
