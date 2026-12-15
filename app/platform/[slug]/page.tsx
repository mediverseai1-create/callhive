import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { PageHero } from "@/components/PageHero";
import { PAGES } from "@/lib/content";

export function generateStaticParams() { return PAGES.map((p) => ({ slug: p.slug })); }
export default async function P({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PAGES.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <Shell>
      <PageHero eyebrow={p.name} title={p.headline} lede={p.lede} />
      <section className="bg-mist pb-20"><div className="mx-auto max-w-[1290px] px-6 md:px-10">
        <div className="flex flex-wrap gap-2">{p.flow.map((f, i) => <span key={f} className="flex items-center gap-2 rounded-full bg-white px-4 py-2"><b className="grid h-6 w-6 place-items-center rounded-full bg-ink font-mono text-[10px] text-white">{i + 1}</b>{f}</span>)}</div>
      </div></section>
      <section className="bg-white py-24"><div className="mx-auto grid max-w-[1290px] gap-6 px-6 md:grid-cols-3 md:px-10">
        {p.points.map((x) => <div key={x.t} className="rounded-3xl bg-mist p-8"><i className="mb-6 block h-3 w-3 rounded-full bg-pink" /><h3 className="text-2xl">{x.t}</h3><p className="mt-3 text-ink/65">{x.d}</p></div>)}
      </div></section>
      <section className="bg-ink py-24 text-white"><div className="mx-auto flex max-w-[1290px] flex-wrap items-center justify-between gap-8 px-6 md:px-10">
        <div><div className="text-7xl text-pink">{p.stat[0]}</div><div className="eyebrow mt-2 text-white/60">{p.stat[1]}</div></div>
        <div className="flex gap-3"><Link href="/signup" className="btn btn-pink">Try it free</Link><Link href="/contact" className="btn btn-white">Book a demo</Link></div>
      </div></section>
    </Shell>
  );
}
