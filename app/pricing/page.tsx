import Link from "next/link";
import { Shell } from "@/components/Shell";
import { PageHero } from "@/components/PageHero";
import { Faq } from "@/components/Faq";
import { PLANS } from "@/lib/content";

export const metadata = { title: "Pricing | CallHive" };
export default function Pricing() {
  return (
    <Shell>
      <PageHero eyebrow="Pricing" title="Simple plans that grow with your pipeline" lede="Start free with a handful of AI actions. Upgrade when your team needs more room." />
      <section className="bg-mist pb-24"><div className="mx-auto grid max-w-[1290px] gap-6 px-6 md:grid-cols-3 md:px-10">
        {PLANS.map((p) => (
          <div key={p.id} className={`flex flex-col rounded-3xl p-8 ${"popular" in p ? "bg-ink text-white" : "bg-white"}`}>
            <div className="flex items-center justify-between"><h3 className="text-2xl">{p.name}</h3>{"popular" in p && <span className="chip !border-pink text-pink">Most popular</span>}</div>
            <p className={`mt-2 text-sm ${"popular" in p ? "text-white/60" : "text-ink/60"}`}>{p.blurb}</p>
            <div className="mt-6 text-6xl tracking-tight">${p.price}<span className="text-lg opacity-60"> /mo</span></div>
            <ul className="mt-6 flex-1 space-y-3">{p.features.map((f) => <li key={f} className="flex gap-2"><span className="text-pink">✓</span>{f}</li>)}</ul>
            <Link href={`/signup?plan=${p.id}`} className="btn btn-pink mt-8 justify-center">Get {p.name}</Link>
          </div>
        ))}
      </div></section>
      <section className="bg-white py-20"><div className="mx-auto max-w-[1100px] px-6">
        <h2 className="mb-8 text-4xl">Compare plans</h2>
        <table className="w-full text-left text-sm"><thead><tr className="border-b border-ink/15"><th className="py-3">Feature</th><th>Free</th>{PLANS.map((p) => <th key={p.id}>{p.name}</th>)}</tr></thead>
          <tbody>{[["AI actions / month", "5", "100", "400", "1,500"], ["Leads", "25", "500", "Unlimited", "Unlimited"], ["Call analysis", "✓", "✓", "✓", "✓"], ["Signal scoring", "–", "–", "✓", "✓"], ["Coaching scorecards", "–", "–", "✓", "✓"], ["Support", "Community", "Email", "Priority", "Onboarding"]].map((r) => <tr key={r[0]} className="border-b border-ink/10">{r.map((c, i) => <td key={i} className={`py-3 ${i === 0 ? "font-medium" : ""}`}>{c}</td>)}</tr>)}</tbody></table>
      </div></section>
      <section className="bg-white pb-24"><div className="mx-auto max-w-[900px] px-6"><Faq /></div></section>
    </Shell>
  );
}
