import Link from "next/link";
import { Shell } from "@/components/Shell";
import { Hero } from "@/components/Hero";
import { Lifecycle } from "@/components/Lifecycle";
import { Faq } from "@/components/Faq";
import { Reveal } from "@/components/Reveal";
import { Mark } from "@/components/Icon";
import { PAGES, PLANS } from "@/lib/content";

const verbs = ["Analyzes calls", "Predicts deal movement", "Decides next actions", "Automates outreach", "Scores performance", "Ranks accounts"];
const outcomes = [
  ["Revenue", "Concentrate selling time on the opportunities with the strongest evidence, ranked by AI Priorities."],
  ["Speed", "Move from transcript to summary, next steps and follow-up plan in one pass."],
  ["Cost", "Reduce hours spent on research, call notes and drafting as AI carries the preparation."],
  ["Risk", "Surface objections and missing next steps before a deal stalls."],
  ["Decisions", "Give leaders measured talk ratios, score trends and stated reasoning, not anecdotes."],
];
const tech: [string, string, string[]][] = [
  ["Execution", "AI turns analysis into action with sequences, next steps and ranked plans.", ["Sequencing", "Priorities", "Pipeline"]],
  ["Context", "Leads, calls and signals form one evidence base for every recommendation.", ["Lead records", "Call history", "Signals"]],
  ["Control", "Your operators review every draft. Data is isolated by account and calculations are done in code.", ["Human review", "Account isolation", "CSV export"]],
];

export default function Home() {
  return (
    <Shell overlay>
      <Hero />
      <section className="bg-white py-20 text-center">
        <h2 className="mx-auto max-w-3xl px-6 text-3xl tracking-tight md:text-5xl">One AI engine from first signal to next step</h2>
        <div className="marquee-mask mx-auto mt-12 max-w-[1200px]"><div className="marquee flex gap-16 pr-16 text-2xl font-medium text-ink/40">{[...verbs, ...verbs].map((v, i) => <span key={i} className="flex items-center gap-3 whitespace-nowrap"><Mark className="h-5 w-5 text-pink" />{v}</span>)}</div></div>
      </section>

      <section className="bg-mist py-24">
        <div className="mx-auto max-w-[1290px] px-6 lg:px-10">
          <div className="grid gap-6 md:grid-cols-2"><div className="eyebrow">The AI engine</div>
            <h2 className="text-4xl leading-[1.05] tracking-tight md:text-6xl">AI at the core of the entire revenue <span className="text-pink">lifecycle</span></h2></div>
          <div className="mt-14"><Lifecycle /></div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1290px] px-6 lg:px-10">
          <div className="eyebrow">Business outcomes</div>
          <h2 className="mt-4 max-w-2xl text-4xl tracking-tight md:text-5xl">Built to move the numbers leadership measures</h2>
          <Reveal className="mt-12"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {outcomes.map(([t, d]) => <div key={t} className="rounded-3xl bg-mist p-6"><h3 className="text-3xl text-pink">{t}</h3><p className="mt-3 text-sm text-ink/70">{d}</p></div>)}
          </div></Reveal>
        </div>
      </section>

      <section className="bg-ink py-24 text-white">
        <div className="mx-auto max-w-[1290px] px-6 lg:px-10">
          <div className="eyebrow text-pink">The platform</div>
          <h2 className="mt-4 max-w-3xl text-4xl tracking-tight md:text-5xl">Five AI capabilities that compound in one workspace</h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PAGES.map((x) => <Link key={x.slug} href={`/platform/${x.slug}`} className="rounded-3xl bg-white/5 p-6 transition hover:bg-white/10"><Mark className="h-7 w-7 text-pink" /><h3 className="mt-5 text-xl">{x.name}</h3><p className="mt-2 text-sm text-white/60">{x.blurb}</p></Link>)}
          </div>
        </div>
      </section>

      <section className="bg-mist py-24">
        <div className="mx-auto max-w-[1290px] px-6 lg:px-10">
          <h2 className="max-w-4xl text-4xl leading-tight tracking-tight md:text-5xl">Intelligence, context and control in one system</h2>
          <Reveal className="mt-10"><div className="grid gap-6 md:grid-cols-3">
            {tech.map(([t, d, tags]) => (
              <div key={t} className="rounded-3xl bg-white p-8"><h3 className="text-3xl">{t}</h3><p className="mt-3 text-ink/65">{d}</p>
                <div className="mt-6 flex flex-wrap gap-2">{tags.map((g) => <span key={g} className="chip">{g}</span>)}</div></div>
            ))}
          </div></Reveal>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1290px] px-6 lg:px-10">
          <h2 className="text-4xl tracking-tight md:text-5xl">Pricing that scales with output</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">{PLANS.map((p) => <div key={p.id} className="rounded-3xl bg-mist p-8"><div className="text-xl">{p.name}</div><div className="mt-3 text-5xl">${p.price}<span className="text-base text-ink/50">/mo</span></div><p className="mt-3 text-ink/60">{p.blurb}</p><Link href={`/signup?plan=${p.id}`} className="btn btn-dark mt-6">Sign up</Link></div>)}</div>
        </div>
      </section>

      <section className="bg-white pb-24">
        <div className="mx-auto grid max-w-[1290px] gap-10 px-6 lg:grid-cols-[1fr_1.6fr] lg:px-10">
          <h2 className="text-4xl tracking-tight md:text-5xl">Frequently asked questions</h2>
          <Faq />
        </div>
      </section>

      <section className="bg-ink px-6 py-24 text-center text-white">
        <h2 className="mx-auto max-w-3xl text-4xl tracking-tight md:text-5xl">Give your revenue team an AI operating advantage</h2>
        <div className="mt-8 flex justify-center gap-3"><Link href="/signup" className="btn btn-pink">Create account</Link><Link href="/login" className="btn btn-white">Log in</Link></div>
      </section>
    </Shell>
  );
}
