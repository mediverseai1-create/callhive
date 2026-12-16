import { notFound } from "next/navigation";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { PageHero } from "@/components/PageHero";
import { ARTICLES } from "@/lib/articles";
export function generateStaticParams() { return ARTICLES.filter((a) => a.kind === "guides").map((a) => ({ post: a.slug })); }
export default async function Post({ params }: { params: Promise<{ post: string }> }) {
  const { post } = await params; const a = ARTICLES.find((x) => x.slug === post && x.kind === "guides"); if (!a) notFound();
  return (<Shell><PageHero eyebrow={`Guide, ${a.read} read`} title={a.title} lede={a.dek} />
    <article className="bg-white py-16"><div className="mx-auto max-w-[720px] space-y-5 px-6 text-lg leading-relaxed text-ink/80">
      {a.body.map((b, i) => <div key={i}>{b.h && <h2 className="mb-2 mt-6 text-3xl text-ink">{b.h}</h2>}<p>{b.p}</p></div>)}
      <Link href="/resources/guides" className="mt-8 inline-block underline">All guides</Link></div></article></Shell>);
}
