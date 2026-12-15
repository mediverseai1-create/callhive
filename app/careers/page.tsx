import Link from "next/link";
import { Shell } from "@/components/Shell";
import { PageHero } from "@/components/PageHero";
export const metadata = { title: "Careers | CallHive" };
const roles = [["Senior Full-Stack Engineer", "Engineering", "Remote"], ["Applied AI Researcher", "Research", "Remote"], ["Account Executive", "Sales", "Remote (US)"], ["Customer Success Manager", "Success", "Remote"], ["Product Designer", "Design", "Remote"]];
export default function Careers() {
  return (<Shell><PageHero eyebrow="Careers" title="Help us build the hive" lede="A small, remote-first team shipping software that salespeople actually enjoy." />
    <section className="bg-white py-20"><div className="mx-auto max-w-[1100px] px-6">{roles.map(([r, d, l]) => <Link key={r} href={`/contact?topic=${encodeURIComponent("Careers: " + r)}`} className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 py-6 text-2xl hover:text-pink"><span>{r}</span><span className="eyebrow text-ink/50">{d} · {l}</span></Link>)}</div></section></Shell>);
}
