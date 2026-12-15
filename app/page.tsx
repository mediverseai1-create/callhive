import Link from "next/link";
import { Shell } from "@/components/Shell";
import { Hero } from "@/components/Hero";
import { Lifecycle } from "@/components/Lifecycle";
import { Faq } from "@/components/Faq";

const logos = ["Northwind", "Lumen&Co", "Ardent", "Fieldstone", "Pivotal Labs", "Marlow", "Quillfish", "Brightside"];
const metrics = [["+25%", "Average deal size"], ["120%", "Low-performer attainment"], ["40%", "Faster ramp time"], ["+22%", "Team quotas"], ["+50%", "Book sizes"]];
const stories = [
  ["+31%", "Meetings", "Seeing a 31% jump in meetings was the moment it clicked. We retired two other tools the same quarter.", "Dana Whitfield", "Head of Sales Development"],
  ["100%", "Reps at quota", "It gives the whole team a wider, smarter way to reach buyers. Leaders who skip this will fall behind.", "Marcus Oyelaran", "GTM Lead, Plotline"],
  ["30%", "Faster ramp", "It lifted morale on our remote teams and delivered numbers we could take to the board.", "Priya Raman", "Senior Director, BDR"],
];
const tech = [
  ["Execution", "Purpose-built infrastructure so calls connect, emails land and revenue work gets done at scale.", ["Dialer", "Deliverability", "Orchestration", "Guardrails"]],
  ["Context", "Signals, history, relationships and business context that people and agents use to decide what to do next.", ["Account state", "Signals", "Memory", "Warm paths"]],
  ["Learning loop", "Every interaction adds context, so the whole system learns what works and keeps improving.", ["Grading", "Attribution", "Evals", "Simulation"]],
];

export default function Home() {
  return (
    <Shell overlay>
      <Hero />
      <section className="bg-white py-24 text-center">
        <h2 className="mx-auto max-w-3xl text-4xl tracking-tight md:text-5xl">The companies redefining software are redefining revenue with CallHive</h2>
        <div className="mx-auto mt-12 flex max-w-[1100px] flex-wrap justify-center gap-x-12 gap-y-6 px-6 text-2xl font-medium text-ink/35">{logos.map((l) => <span key={l}>{l}</span>)}</div>
      </section>

      <section className="bg-mist py-24">
        <div className="mx-auto max-w-[1290px] px-6 md:px-10">
          <div className="grid gap-8 md:grid-cols-2"><div className="eyebrow">/ &nbsp; The revenue agent platform</div>
            <h2 className="text-5xl leading-[1.05] tracking-tight md:text-6xl">Run agents across the entire revenue <span className="text-pink">lifecycle</span></h2></div>
          <div className="mt-16"><Lifecycle /></div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1290px] px-6 md:px-10">
          <div className="eyebrow">/ &nbsp; Outcomes speak loudest</div>
          <h2 className="mt-4 max-w-2xl text-5xl tracking-tight">Agents that deliver. Numbers that prove it.</h2>
          <p className="mt-3 text-ink/60">Customers rate CallHive the leader in AI-powered selling.</p>
          <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-ink/10 md:grid-cols-5">
            {metrics.map(([n, l]) => <div key={l} className="bg-white p-6"><div className="text-4xl tracking-tight">{n}</div><div className="mt-2 text-sm text-ink/60">{l}</div></div>)}
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {stories.map(([n, l, q, who, role]) => (
              <figure key={who} className="flex flex-col justify-between rounded-3xl bg-mist p-8">
                <div><div className="text-5xl text-pink">{n}</div><div className="eyebrow mt-1 text-ink/60">{l}</div><blockquote className="mt-6 text-lg leading-snug">“{q}”</blockquote></div>
                <figcaption className="eyebrow mt-8 text-ink/70">{who}<br />{role}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {[["25%", "Increase in meetings booked"], ["50%", "Increase in opportunities generated"], ["33%", "Of meetings come from signals"]].map(([n, l]) => <div key={l} className="rounded-3xl border border-ink/10 p-8"><div className="text-5xl">{n}</div><div className="eyebrow mt-2 text-ink/60">{l}</div></div>)}
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 text-white">
        <div className="mx-auto grid max-w-[1290px] items-center gap-12 px-6 md:grid-cols-2 md:px-10">
          <div><div className="text-6xl text-pink">2x</div><h2 className="mt-3 text-4xl tracking-tight">more email replies with CallHive AI Sequencing</h2>
            <p className="mt-4 max-w-md text-white/60">Run email, calls and social touches from one intelligent timeline.</p>
            <Link href="/platform/sequencing" className="btn btn-pink mt-8">Explore sequencing</Link></div>
          <div className="rounded-3xl bg-white/5 p-6 font-mono text-xs text-white/70">
            {["Day 1 · Email · Personal opener", "Day 2 · Call · Connect attempt", "Day 4 · LinkedIn · Light touch", "Day 7 · Email · Value follow-up"].map((s, i) => <div key={s} className="mb-3 flex items-center gap-3 rounded-xl bg-white/5 p-4"><span className="grid h-7 w-7 place-items-center rounded-full bg-pink text-ink">{i + 1}</span>{s}</div>)}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-[#1a0f1d] to-ink py-28 text-white">
        <div className="mx-auto max-w-[1290px] px-6 md:px-10">
          <div className="eyebrow text-pink">/ &nbsp; CallHive Research</div>
          <h2 className="mt-4 max-w-3xl text-4xl tracking-tight md:text-5xl">We are building AI that understands complex human situations, plans a strategy and earns trust over time.</h2>
          <p className="mt-6 max-w-xl text-white/60">The research team behind our agents publishes benchmarks, methods and lessons from working with real sales conversations.</p>
          <Link href="/research" className="btn btn-white mt-8">Discover CallHive Research</Link>
        </div>
      </section>

      <section className="bg-mist py-24">
        <div className="mx-auto max-w-[1290px] px-6 md:px-10">
          <div className="eyebrow">/ &nbsp; Technology that makes quota easier</div>
          <h2 className="mt-4 max-w-4xl text-4xl leading-tight tracking-tight md:text-6xl">Pre-built execution systems, customisable agents and room to fit your own go-to-market motion.</h2>
          <Link href="/contact" className="btn btn-dark mt-8">Book a demo</Link>
          <p className="mt-16 text-ink/60">The agent platform for modern GTM teams</p>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {tech.map(([t, d, tags]) => (
              <div key={t as string} className="rounded-3xl bg-white p-8"><h3 className="text-3xl">{t as string}</h3><p className="mt-3 text-ink/65">{d as string}</p>
                <div className="mt-6 flex flex-wrap gap-2">{(tags as string[]).map((g) => <span key={g} className="chip">{g}</span>)}</div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-[1290px] gap-12 px-6 md:grid-cols-[1fr_1.4fr] md:px-10">
          <h2 className="text-5xl tracking-tight">FAQ.<span className="mt-4 block text-xl text-ink/60">Questions we hear most, answered plainly.</span></h2>
          <Faq />
        </div>
      </section>

      <section className="bg-ink py-24 text-center text-white">
        <h2 className="mx-auto max-w-2xl text-5xl tracking-tight">Ready to put the hive to work?</h2>
        <div className="mt-8 flex justify-center gap-3"><Link href="/signup" className="btn btn-pink">Start free</Link><Link href="/contact" className="btn btn-white">Book a demo</Link></div>
      </section>
    </Shell>
  );
}
