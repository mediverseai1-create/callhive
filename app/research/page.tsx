import { Shell } from "@/components/Shell";
import { PageHero } from "@/components/PageHero";
export const metadata = { title: "Research | CallHive" };
export default function R() {
  return (<Shell><PageHero eyebrow="CallHive Research" title="AI that earns trust over long sales cycles" lede="Our research team studies how agents can read a situation, plan a strategy and stay honest about what they know." />
    <section className="bg-white py-24"><div className="mx-auto grid max-w-[1290px] gap-6 px-6 md:grid-cols-3 md:px-10">
      {[["Benchmarks", "Open evaluations for call analysis and outreach quality, scored against human reviewers."], ["Methods", "How we combine deterministic calculation with language models so figures are never guessed."], ["Lessons", "What we learned grading thousands of conversations and what changed in the product as a result."]].map(([t, d]) => <div key={t} className="rounded-3xl bg-mist p-8"><h3 className="text-2xl">{t}</h3><p className="mt-3 text-ink/65">{d}</p></div>)}
    </div></section></Shell>);
}
