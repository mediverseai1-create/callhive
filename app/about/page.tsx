import { Shell } from "@/components/Shell";
import { PageHero } from "@/components/PageHero";
export const metadata = { title: "About | CallHive" };
export default function About() {
  return (<Shell><PageHero eyebrow="About" title="We are building the AI operating layer for B2B revenue" lede="Revenue teams lose selling capacity to research, notes and guesswork. CallHive puts AI on that work so operators can focus on decisions and buyers." />
    <section className="bg-white py-24"><div className="mx-auto grid max-w-[1290px] gap-6 px-6 md:grid-cols-3 lg:px-10">
      {[["Outcomes first", "Every capability must improve revenue, speed, cost, risk or decision quality."], ["Accountable AI", "Recommendations state their reasoning. Ratios and averages are calculated in code."], ["Customer control", "Your team reviews every draft and can export its leads and signals at any time."]].map(([t, d]) => <div key={t} className="rounded-3xl bg-mist p-8"><h3 className="text-2xl">{t}</h3><p className="mt-3 text-ink/65">{d}</p></div>)}
    </div></section></Shell>);
}
