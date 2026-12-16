import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { PageHero } from "@/components/PageHero";
import { PAGES } from "@/lib/content";
import { DETAIL } from "@/lib/detail";
import { WorkflowMock } from "@/components/WorkflowMock";

export function generateStaticParams() { return PAGES.map((p) => ({ slug: p.slug })); }
export default async function P({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PAGES.find((x) => x.slug === slug);
  if (!p) notFound();
 const d = DETAIL[p.slug];
  return (
    <Shell>
      <PageHero eyebrow={p.name} title={p.headline} lede={p.lede} />
      <section className="bg-mist pb-20"><div className="mx-auto max-w-[1290px] px-6 md:px-10">
        <div className="flex flex-wrap gap-2">{p.flow.map((f, i) => <span key={f} className="flex items-center gap-2 rounded-full bg-white px-4 py-2"><b className="grid h-6 w-6 place-items-center rounded-full bg-ink font-mono text-[10px] text-white">{i + 1}</b>{f}</span>)}</div>
      </div></section>
      {d && <section className="bg-mist pb-20"><div className="mx-auto max-w-[900px] px-6"><WorkflowMock trigger={d.steps[0].t} step={d.steps[1].d} outputs={d.steps.slice(2).map((s) => s.t)} /></div></section>}
      <section className="bg-white py-24"><div className="mx-auto grid max-w-[1290px] gap-6 px-6 md:grid-cols-3 md:px-10">
        {p.points.map((x) => <div key={x.t} className="rounded-3xl bg-mist p-8"><i className="mb-6 block h-3 w-3 rounded-full bg-pink" /><h3 className="text-2xl">{x.t}</h3><p className="mt-3 text-ink/65">{x.d}</p></div>)}
      </div></section>
      {d && <>
      <section className="bg-mist py-24"><div className="mx-auto max-w-[1290px] px-6 md:px-10"><div className="eyebrow">/ &nbsp; How it works</div>
        <div className="mt-8 grid gap-4 md:grid-cols-4">{d.steps.map((x, i) => <div key={x.t} className="rounded-3xl bg-white p-6"><span className="grid h-9 w-9 place-items-center rounded-full bg-ink font-mono text-xs text-white">0{i + 1}</span><h3 className="mt-5 text-xl">{x.t}</h3><p className="mt-2 text-sm text-ink/65">{x.d}</p></div>)}</div></div></section>
      <section className="bg-white py-20"><div className="mx-auto grid max-w-[1290px] gap-6 px-6 md:grid-cols-3 md:px-10">{d.metrics.map(([n, l]) => <div key={l} className="border-t border-ink/15 pt-6"><div className="text-6xl tracking-tight">{n}</div><div className="eyebrow mt-2 text-ink/55">{l}</div></div>)}</div>
        <p className="mx-auto mt-6 max-w-[1290px] px-6 text-xs text-ink/40 md:px-10">Figures are illustrative targets from pilot conversations, not guarantees.</p></section>
      <section className="bg-mist py-20"><div className="mx-auto grid max-w-[1290px] gap-10 px-6 md:grid-cols-[1fr_1.5fr] md:px-10"><h2 className="text-4xl tracking-tight">Common questions</h2><div className="divide-y divide-ink/10 border-y border-ink/10">{d.faq.map(([q, a]) => <div key={q} className="py-5"><div className="text-xl">{q}</div><p className="mt-2 text-ink/65">{a}</p></div>)}</div></div></section>
      <section className="bg-white py-20"><div className="mx-auto max-w-[1290px] px-6 md:px-10"><div className="eyebrow">/ &nbsp; Related</div><div className="mt-6 grid gap-4 md:grid-cols-3">{d.related.map((r) => { const x = PAGES.find((y) => y.slug === r)!; return <Link key={r} href={`/platform/${r}`} className="group rounded-3xl bg-mist p-6 hover:bg-panel"><h3 className="text-xl">{x.name}</h3><p className="mt-1 text-sm text-ink/60">{x.blurb}</p><span className="mt-4 block text-pink transition group-hover:translate-x-1">→</span></Link>; })}</div></div></section>
      </>}
      <section className="bg-ink py-24 text-white"><div className="mx-auto flex max-w-[1290px] flex-wrap items-center justify-between gap-8 px-6 md:px-10">
        <div><div className="text-7xl text-pink">{p.stat[0]}</div><div className="eyebrow mt-2 text-white/60">{p.stat[1]}</div></div>
        <div className="flex gap-3"><Link href="/signup" className="btn btn-pink">Try it free</Link><Link href="/contact" className="btn btn-white">Book a demo</Link></div>
      </div></section>
    </Shell>
  );
}
