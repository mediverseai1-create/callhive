import Link from "next/link";
import { Shell } from "./Shell";
import { PageHero } from "./PageHero";
import { ARTICLES } from "@/lib/articles";
export function ArticleList({ kind, title, lede }: { kind: "blog" | "guides"; title: string; lede: string }) {
  return (<Shell><PageHero eyebrow="Resources" title={title} lede={lede} />
    <section className="bg-white py-20"><div className="mx-auto grid max-w-[1290px] gap-6 px-6 md:grid-cols-2 md:px-10">
      {ARTICLES.filter((a) => a.kind === kind).map((a, i) => <Link key={a.slug} href={`/resources/${kind}/${a.slug}`} className="group rounded-3xl bg-mist p-8 transition hover:bg-panel"><span className="eyebrow text-pink">0{i + 1} · {a.read}</span><h3 className="mt-4 text-2xl">{a.title}</h3><p className="mt-2 text-ink/60">{a.dek}</p><span className="mt-6 block text-ink/50 group-hover:text-ink">Read →</span></Link>)}
    </div></section></Shell>);
}
