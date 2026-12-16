import Link from "next/link";
import { Shell } from "@/components/Shell";
import { PageHero } from "@/components/PageHero";
import { Faq } from "@/components/Faq";
import { Check } from "@/components/Icon";
import { PLANS } from "@/lib/content";

export const metadata = { title: "Pricing | CallHive" };
export default function Pricing() {
  return (
    <Shell>
      <PageHero eyebrow="Pricing" title="Invest in pipeline output, not busywork" lede="Every paid plan includes the full AI platform. Choose the monthly volume of AI actions your revenue team needs. The free tier includes 5 actions a month." />
      <section className="bg-mist pb-24"><div className="mx-auto grid max-w-[1290px] gap-6 px-6 lg:grid-cols-3 lg:px-10">
        {PLANS.map((p) => (
          <div key={p.id} className={`flex flex-col rounded-3xl p-8 ${"popular" in p ? "bg-ink text-white" : "bg-white"}`}>
            <h3 className="text-2xl">{p.name}</h3>
            <p className="mt-2 text-sm opacity-60">{p.blurb}</p>
            <div className="mt-6 text-6xl tracking-tight">${p.price}<span className="text-lg opacity-60"> /mo</span></div>
            <ul className="mt-6 flex-1 space-y-3">{p.features.map((f) => <li key={f} className="flex gap-2"><Check />{f}</li>)}</ul>
            <Link href={`/signup?plan=${p.id}`} className="btn btn-pink mt-8 justify-center">Sign up</Link>
          </div>
        ))}
      </div></section>
      <section className="bg-white py-20"><div className="mx-auto max-w-[900px] px-6"><h2 className="mb-8 text-4xl">Frequently asked questions</h2><Faq /></div></section>
    </Shell>
  );
}
