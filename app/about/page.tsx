import { Shell } from "@/components/Shell";
import { PageHero } from "@/components/PageHero";
export const metadata = { title: "About | CallHive" };
export default function About() {
  return (<Shell><PageHero eyebrow="About" title="We build tools for people who sell for a living" lede="CallHive started from a simple frustration: reps spend most of their day on admin, not on buyers." />
    <section className="bg-white py-24"><div className="mx-auto grid max-w-[1290px] gap-6 px-6 md:grid-cols-3 md:px-10">
      {[["Reps first", "If a feature does not give a rep their time back, it does not ship."], ["Honest AI", "Agents show their work. Numbers are calculated, never invented."], ["Earned trust", "Customers keep control of their data and can export it any time."]].map(([t, d]) => <div key={t} className="rounded-3xl bg-mist p-8"><h3 className="text-2xl">{t}</h3><p className="mt-3 text-ink/65">{d}</p></div>)}
    </div></section></Shell>);
}
