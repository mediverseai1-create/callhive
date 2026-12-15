import Link from "next/link";
import { Logo } from "./Logo";

const cols: [string, [string, string][]][] = [
  ["Products", [["AI Sequencing", "/platform/sequencing"], ["AI Dialer", "/platform/dialer"], ["Signals and Intelligence", "/platform/signals"], ["AI Coaching", "/platform/coaching"]]],
  ["Resources", [["Blog", "/resources/blog"], ["Customer Stories", "/resources/customer-stories"], ["Guides", "/resources/guides"], ["Events", "/resources/events"], ["Partner Program", "/resources/partners"]]],
  ["Company", [["Wall of Love", "/wall-of-love"], ["Pricing", "/pricing"], ["Careers", "/careers"], ["About", "/about"], ["Sign in", "/login"]]],
];
export function Footer() {
  return (
    <footer className="bg-[#0b0b0b] text-white">
      <div className="mx-auto grid max-w-[1290px] gap-12 px-6 py-20 md:grid-cols-[1.3fr_1fr_1fr_1fr] md:px-10">
        <div><Logo /><p className="mt-5 max-w-xs text-2xl leading-tight text-white/90">Revenue agents that keep the hive humming.</p></div>
        {cols.map(([t, links]) => (
          <div key={t}><div className="eyebrow mb-5 text-white/50">/ {t}</div>
            <ul className="space-y-3">{links.map(([n, h]) => <li key={n}><Link href={h} className="text-lg hover:text-pink">{n}</Link></li>)}</ul></div>
        ))}
      </div>
      <div className="mx-auto flex max-w-[1290px] flex-wrap items-center justify-between gap-4 border-t border-white/10 px-6 py-6 text-xs text-white/60 md:px-10 eyebrow">
        <div className="flex flex-wrap gap-6">
          {[["Terms of Service","terms"],["Privacy Policy","privacy"],["Cookie Policy","cookies"],["Trust Center","trust"],["Responsible Disclosure","disclosure"]].map(([n,s]) => <Link key={s} href={`/legal/${s}`}>{n}</Link>)}
        </div>
        <span>© CallHive {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
