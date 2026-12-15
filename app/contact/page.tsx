import { Shell } from "@/components/Shell";
import { PageHero } from "@/components/PageHero";
import { DemoForm } from "./form";
export const metadata = { title: "Book a demo | CallHive" };
export default async function C({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { topic } = await searchParams;
  return (<Shell><PageHero eyebrow="Contact" title="Book a demo or ask us anything" lede="Tell us about your team and we will reply within one business day." />
    <section className="bg-white py-16"><div className="mx-auto max-w-[640px] px-6"><DemoForm topic={topic ?? ""} /></div></section></Shell>);
}
