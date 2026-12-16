import Link from "next/link";
import { Shell } from "@/components/Shell";
import { Hero } from "@/components/Hero";
import { Lifecycle } from "@/components/Lifecycle";
import { Faq } from "@/components/Faq";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { NAV, PLANS } from "@/lib/content";

const logos = ["Your logo","Your logo","Your logo","Your logo","Your logo","Your logo"];
const metrics = [["+25%", "Average deal size"], ["120%", "Low-performer attainment"], ["40%", "Faster ramp time"], ["+22%", "Team quotas"], ["+50%", "Book sizes"]];
const stories = [
  ["+31%", "Meetings", "Seeing a 31% jump in meetings was the moment it clicked. We retired two other tools the same quarter.", "Sample customer", "Sales Development"],
  ["100%", "Reps at quota", "It gives the whole team a wider, smarter way to reach buyers. Leaders who skip this will fall behind.", "Sample customer", "GTM Lead"],
  ["30%", "Faster ramp", "It lifted morale on our remote teams and delivered numbers we could take to the board.", "Sample customer", "Director, BDR"],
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
        <h2 className="mx-auto max-w-3xl text-4xl tracking-tight md:text-5xl">Built for the teams redefining revenue</h2>
        <div className="marquee-mask mx-auto mt-12 max-w-[1200px]"><div className="marquee flex gap-20 pr-20 text-2xl font-medium text-ink/35">{[...logos, ...logos].map((l, i) => <span key={i} className="whitespace-nowrap">◆ {l}</span>)}</div></div>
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
          <p className="mt-3 text-ink/60">Sample figures and quotes shown for layout. Replace with verified customer results before launch.</p>
          <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-ink/10 md:grid-cols-5">
            {metrics.map(([n, l]) => <div key={l} className="bg-white p-6"><div className="text-4xl tracking-tight"><CountUp value={n} /></div><div className="mt-2 text-sm text-ink/60">{l}</div></div>)}
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {stories.map(([n, l, q, who, role]) => (
              <Reveal key={who} className="h-full"><figure className="flex h-full flex-col justify-between rounded-3xl bg-mist p-8">
                <div><div className="text-5xl text-pink">{n}</div><div className="eyebrow mt-1 text-ink/60">{l}</div><blockquote className="mt-6 text-lg leading-snug">“{q}”</blockquote></div>
                <figcaption className="eyebrow mt-8 text-ink/70">{who}<br />{role}</figcaption>
              </figure></Reveal>
            ))}
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {[["25%", "Increase in meetings booked"], ["50%", "Increase in opportunities generated"], ["33%", "Of meetings come from signals"]].map(([n, l]) => <div key={l} className="rounded-3xl border border-ink/10 p-8"><div className="text-5xl"><CountUp value={n} /></div><div className="eyebrow mt-2 text-ink/60">{l}</div></div>)}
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
              <Reveal key={t as string} className="h-full"><div className="h-full rounded-3xl bg-white p-8"><h3 className="text-3xl">{t as string}</h3><p className="mt-3 text-ink/65">{d as string}</p>
                <div className="mt-6 flex flex-wrap gap-2">{(tags as string[]).map((g) => <span key={g} className="chip">{g}</span>)}</div></div></Reveal>
            ))}
          </div>
        </div>
      </section>


      <section className="bg-ink py-24 text-white">
        <div className="mx-auto grid max-w-[1290px] items-center gap-12 px-6 md:grid-cols-2 md:px-10">
          <div className="relative grid min-h-[320px] place-items-center overflow-hidden rounded-3xl bg-gradient-to-br from-[#fb66ff] to-[#9c2fa3]">
            <div className="floaty relative h-48 w-56 rounded-[48%_52%_40%_40%] bg-[#ffb0ff]"><i className="absolute left-14 top-20 h-6 w-6 rounded-full bg-black" /><i className="absolute left-32 top-20 h-6 w-6 rounded-full bg-black" /></div>
          </div>
          <div><div className="eyebrow text-pink">/ &nbsp; Meet Drone</div><h2 className="mt-4 text-5xl tracking-tight">The assistant that nudges you before you think to ask.</h2>
            <p className="mt-5 max-w-md text-white/60">Drone watches your leads, calls and signals in the background, then hands you the one next move worth making, with a draft ready to go.</p>
            <Link href="/platform/node" className="btn btn-pink mt-8">Meet Drone</Link></div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1290px] px-6 md:px-10">
          <div className="eyebrow">/ &nbsp; The product suite</div><h2 className="mt-4 max-w-2xl text-5xl tracking-tight">Everything a revenue team runs on, in one hive</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {NAV.product.map((x) => <Link key={x.slug} href={`/platform/${x.slug}`} className="group rounded-3xl bg-mist p-7 transition hover:bg-panel"><span className="grid h-11 w-11 place-items-center rounded-xl bg-ink text-pink">◆</span><h3 className="mt-6 text-2xl">{x.name}</h3><p className="mt-1 text-ink/60">{x.blurb}</p><span className="mt-6 block text-ink/40 transition group-hover:translate-x-1 group-hover:text-pink">→</span></Link>)}
          </div>
        </div>
      </section>

      <section className="bg-mist py-24">
        <div className="mx-auto max-w-[1290px] px-6 md:px-10">
          <div className="grid gap-10 md:grid-cols-2"><div><div className="eyebrow">/ &nbsp; Trust and control</div><h2 className="mt-4 text-5xl tracking-tight">Agents that show their work and stay inside the lines</h2></div>
            <div className="grid gap-4 sm:grid-cols-2">{[["Account isolation", "Every account's data is walled off with row-level security."], ["Calculated numbers", "Ratios and averages are computed, never guessed by a model."], ["Approval rules", "Decide what an agent may do alone."], ["Your data, exportable", "Download leads and signals as CSV any time."]].map(([t, d]) => <div key={t} className="rounded-2xl bg-white p-5"><h3 className="text-lg">{t}</h3><p className="mt-1 text-sm text-ink/60">{d}</p></div>)}</div></div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1290px] px-6 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4"><h2 className="text-5xl tracking-tight">Pricing that fits the team you have</h2><Link href="/pricing" className="btn btn-dark">See full pricing</Link></div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">{PLANS.map((p) => <div key={p.id} className="rounded-3xl bg-mist p-8"><div className="text-xl">{p.name}</div><div className="mt-3 text-5xl">${p.price}<span className="text-base text-ink/50">/mo</span></div><p className="mt-3 text-ink/60">{p.blurb}</p></div>)}</div>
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
