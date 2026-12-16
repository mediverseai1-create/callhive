import Link from "next/link";
import { Logo } from "./Logo";
import { PAGES } from "@/lib/content";

const cols: [string, string[][]][] = [
  ["Platform", PAGES.map((p) => [p.name, `/platform/${p.slug}`])],
  ["Resources", [["Blog", "/resources/blog"], ["Guides", "/resources/guides"]]],
  ["Company", [["About", "/about"], ["Pricing", "/pricing"], ["Log in", "/login"]]],
];
export function Footer() {
  return (
    <footer className="bg-[#0b0b0b] text-white">
      <div className="h-12 rounded-b-[48px] bg-white" aria-hidden />
      <div className="mx-auto grid max-w-[1290px] gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-10">
        <div><Logo /><p className="mt-5 max-w-xs text-xl leading-snug text-white/80">The AI revenue platform for B2B teams.</p></div>
        {cols.map(([t, links]) => (
          <div key={t}><div className="eyebrow mb-4 text-white/50">{t}</div>
            <ul className="space-y-2">{links.map(([n, h]) => <li key={h}><Link href={h} className="hover:text-pink">{n}</Link></li>)}</ul></div>
        ))}
      </div>
      <div className="eyebrow mx-auto flex max-w-[1290px] flex-wrap items-center justify-between gap-4 border-t border-white/10 px-6 py-6 text-white/60 lg:px-10">
        <div className="flex flex-wrap gap-6">
          {[["Terms of Service", "terms"], ["Privacy Policy", "privacy"], ["Cookie Policy", "cookies"]].map(([n, s]) => <Link key={s} href={`/legal/${s}`}>{n}</Link>)}
        </div>
        <span>© CallHive {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
