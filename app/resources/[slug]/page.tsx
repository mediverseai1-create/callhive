import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { PageHero } from "@/components/PageHero";
import { RESOURCES } from "@/lib/content";
export function generateStaticParams() { return RESOURCES.filter((r) => r.slug !== "blog" && r.slug !== "guides").map((r) => ({ slug: r.slug })); }
export default async function Res({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const r = RESOURCES.find((x) => x.slug === slug); if (!r) notFound();
  return (<Shell><PageHero eyebrow="Resources" title={r.name} lede={r.d} />
    <section className="bg-white py-20"><div className="mx-auto grid max-w-[1290px] gap-6 px-6 md:grid-cols-2 md:px-10">
      {r.items.map((t, i) => <Link key={t} href={`/contact?topic=${encodeURIComponent(r.name + ": " + t)}`} className="group rounded-3xl bg-mist p-8 transition hover:bg-panel"><span className="eyebrow text-pink">0{i + 1}</span><h3 className="mt-4 text-2xl">{t}</h3><span className="mt-6 block text-ink/50 group-hover:text-ink">Request this →</span></Link>)}
    </div></section></Shell>);
}
