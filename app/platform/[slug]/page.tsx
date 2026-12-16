import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { PageHero } from "@/components/PageHero";
import { PAGES } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() { return PAGES.map((p) => ({ slug: p.slug })); }
export default async function P({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PAGES.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <Shell>
      <PageHero eyebrow={p.name} title={p.headline} lede={p.lede} />
      <section className="bg-mist pb-24"><div className="mx-auto grid max-w-[1290px] gap-4 px-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
        {p.steps.map((x, i) => <div key={x.t} className="rounded-3xl bg-white p-6"><span className="grid h-9 w-9 place-items-center rounded-full bg-ink font-mono text-xs text-white">0{i + 1}</span><h3 className="mt-5 text-xl">{x.t}</h3><p className="mt-2 text-sm text-ink/65">{x.d}</p></div>)}
      </div></section>
      <section className="bg-white py-24"><div className="mx-auto grid max-w-[1290px] gap-6 px-6 md:grid-cols-3 lg:px-10">
        {p.points.map((x) => <div key={x.t} className="rounded-3xl bg-mist p-8"><i className="mb-6 block h-3 w-3 rounded-full bg-pink" /><h3 className="text-2xl">{x.t}</h3><p className="mt-3 text-ink/65">{x.d}</p></div>)}
      </div></section>
      <section className="bg-mist py-20"><div className="mx-auto grid max-w-[1290px] gap-10 px-6 lg:grid-cols-[1fr_1.5fr] lg:px-10"><h2 className="text-4xl tracking-tight">Common questions</h2><div className="divide-y divide-ink/10 border-y border-ink/10">{p.faq.map(([q, a]) => <div key={q} className="py-5"><h3 className="text-xl">{q}</h3><p className="mt-2 text-ink/65">{a}</p></div>)}</div></div></section>
      <section className="bg-ink px-6 py-20 text-center text-white">
        <h2 className="text-3xl tracking-tight md:text-4xl">Put {p.name} to work across your pipeline</h2>
        <div className="mt-8 flex justify-center gap-3"><Link href="/signup" className="btn btn-pink">Sign up</Link><Link href="/login" className="btn btn-white">Log in</Link></div>
      </section>
    </Shell>
  );
}
