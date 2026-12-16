"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { Mark } from "./Icon";
import { PAGES } from "@/lib/content";

const links = [["Blog", "/resources/blog"], ["Guides", "/resources/guides"], ["About", "/about"], ["Pricing", "/pricing"]];

export function Header({ overlay = false }: { overlay?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 80);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const pill = scrolled || !overlay;
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3" onMouseLeave={() => setOpen(false)}>
      <div className={`mx-auto mt-3 flex max-w-[1290px] items-center justify-between rounded-full px-5 py-3 transition-colors duration-300 lg:px-8 ${pill ? "bg-ink" : ""}`}>
        <Link href="/"><Logo /></Link>
        <nav className="hidden items-center gap-8 text-[15px] text-white lg:flex">
          <button aria-expanded={open} onMouseEnter={() => setOpen(true)} onClick={() => setOpen(true)} className={open ? "text-pink" : ""}>Platform</button>
          {links.map(([n, h]) => <Link key={h} href={h} onMouseEnter={() => setOpen(false)} className="hover:text-pink">{n}</Link>)}
        </nav>
        <div className="hidden gap-2 lg:flex">
          <Link href="/login" className="btn btn-white !py-2.5">Log in</Link>
          <Link href="/signup" className="btn btn-pink !py-2.5">Sign up</Link>
        </div>
        <button className="p-1 text-white lg:hidden" onClick={() => setMobile(!mobile)} aria-label="Menu" aria-expanded={mobile}>
          <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden>{mobile ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 7h18M3 12h18M3 17h18" />}</svg>
        </button>
      </div>
      {open && (
        <div className="mx-auto mt-2 hidden max-w-[1290px] grid-cols-5 gap-3 rounded-3xl border border-white/10 bg-ink p-5 lg:grid">
          {PAGES.map((p) => (
            <Link key={p.slug} href={`/platform/${p.slug}`} onClick={() => setOpen(false)} className="rounded-2xl p-4 hover:bg-white/5">
              <Mark className="h-6 w-6 text-pink" /><span className="mt-3 block text-white">{p.name}</span><span className="mt-1 block text-xs text-white/55">{p.blurb}</span>
            </Link>
          ))}
        </div>
      )}
      {mobile && (
        <div className="mx-auto mt-2 max-h-[80vh] overflow-auto rounded-3xl bg-ink p-5 text-white lg:hidden">
          {PAGES.map((p) => <Link key={p.slug} onClick={() => setMobile(false)} href={`/platform/${p.slug}`} className="block py-2 text-white/80">{p.name}</Link>)}
          <hr className="my-3 border-white/10" />
          {links.map(([n, h]) => <Link key={h} onClick={() => setMobile(false)} href={h} className="block py-2">{n}</Link>)}
          <div className="mt-3 flex gap-2"><Link href="/login" className="btn btn-white">Log in</Link><Link href="/signup" className="btn btn-pink">Sign up</Link></div>
        </div>
      )}
    </header>
  );
}
