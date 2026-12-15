import { Shell } from "@/components/Shell";
import { PageHero } from "@/components/PageHero";
const q = ["We cut our weekly pipeline review from an hour to fifteen minutes.", "New hires were taking real calls in week two.", "The call summaries are better than the notes I used to write myself.", "Finally a dialer that does not make reps feel like robots.", "Our managers coach from actual calls now, not gut feel.", "Setup took an afternoon. Results showed up the same week."];
export default function W() {
  return (<Shell><PageHero eyebrow="Wall of Love" title="Kind words from teams in the field" lede="Quotes shared by early customers and pilot teams." />
    <section className="bg-white py-20"><div className="mx-auto grid max-w-[1290px] gap-6 px-6 md:grid-cols-3 md:px-10">{q.map((t) => <blockquote key={t} className="rounded-3xl bg-mist p-8 text-xl">“{t}”<div className="eyebrow mt-6 text-ink/50">— CallHive customer</div></blockquote>)}</div></section></Shell>);
}
