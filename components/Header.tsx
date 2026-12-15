"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { NAV } from "@/lib/content";

function Item({ p }: { p: { slug: string; name: string; blurb: string } }) {
  const href = `/platform/${p.slug}`;
  return (
    <Link href={href} className="group flex items-start gap-3 rounded-xl p-2 hover:bg-white/5">
      <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-lg bg-white/10 text-pink">◆</span>
      <span className="flex-1"><span className="block text-[15px] font-medium text-white">{p.name}</span><span className="block text-xs text-white/50">{p.blurb}</span></span>
      <span className="text-white/60 transition group-hover:translate-x-1">→</span>
    </Link>
  );
}

export function Header({ overlay = false }: { overlay?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<null | "platform" | "resources">(null);
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 80);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const pill = scrolled || !overlay;
  return (
    <header className="fixed inset-x-0 top-0 z-50" onMouseLeave={() => setOpen(null)}>
      <div className={`mx-auto mt-3 flex max-w-[1290px] items-center justify-between px-6 transition-all duration-300 md:px-10 ${pill ? "rounded-full bg-ink py-3.5" : "py-3"}`}>
        <Link href="/"><Logo /></Link>
        <nav className="hidden items-center gap-8 text-[15px] text-white md:flex">
          <button onMouseEnter={() => setOpen("platform")} className={`flex items-center gap-1 ${open === "platform" ? "text-pink" : ""}`}>Platform <span className="text-pink text-xs">⌄</span></button>
          <button onMouseEnter={() => setOpen("resources")} className={`flex items-center gap-1 ${open === "resources" ? "text-pink" : ""}`}>Resources <span className="text-pink text-xs">⌄</span></button>
          <Link href="/research" onMouseEnter={() => setOpen(null)}>Research</Link>
          <Link href="/careers" onMouseEnter={() => setOpen(null)}>Careers</Link>
          <Link href="/pricing" onMouseEnter={() => setOpen(null)}>Pricing</Link>
        </nav>
        <div className="hidden gap-2 md:flex">
          <Link href="/login" className="btn btn-white !py-2.5">Sign in</Link>
          <Link href="/contact" className="btn btn-pink !py-2.5">Book a demo</Link>
        </div>
        <button className="text-2xl text-white md:hidden" onClick={() => setMobile(!mobile)} aria-label="Menu">{mobile ? "✕" : "☰"}</button>
      </div>

      {open === "platform" && (
        <div className="mx-auto mt-2 hidden max-w-[1290px] rounded-3xl border border-white/10 bg-[#101010] p-6 md:grid md:grid-cols-[1.1fr_1fr_1.1fr] md:gap-8">
          <Link href="/platform/node" className="relative block overflow-hidden rounded-2xl bg-gradient-to-br from-[#fb66ff] to-[#b13bb8] p-6 min-h-[230px]">
            <div className="floaty absolute -bottom-6 left-8 h-40 w-44 rounded-[48%_52%_40%_40%] bg-[#ffa0ff]"><i className="absolute left-10 top-14 h-5 w-5 rounded-full bg-black"/><i className="absolute left-24 top-14 h-5 w-5 rounded-full bg-black"/></div>
            <span className="relative text-sm text-white">Meet Drone</span>
            <span className="relative mt-1 block max-w-[220px] text-xs text-white/80">The assistant that works every deal in the background.</span>
          </Link>
          <div className="border-l border-white/10 pl-8">
            <div className="eyebrow mb-2 text-white/50">Platform</div>
            {NAV.platform.map((p) => <Item key={p.slug} p={p} />)}
            <div className="eyebrow mb-2 mt-4 text-white/50">Solutions</div>
            {NAV.solution.map((p) => <Item key={p.slug} p={p} />)}
          </div>
          <div className="border-l border-white/10 pl-8">
            <div className="eyebrow mb-2 text-white/50">Products</div>
            {NAV.product.map((p) => <Item key={p.slug} p={p} />)}
          </div>
        </div>
      )}
      {open === "resources" && (
        <div className="mx-auto mt-2 hidden max-w-[1290px] grid-cols-5 gap-4 rounded-3xl border border-white/10 bg-[#101010] p-6 text-white md:grid">
          {[["Blog","/resources/blog"],["Customer Stories","/resources/customer-stories"],["Guides","/resources/guides"],["Events","/resources/events"],["Partner Program","/resources/partners"]].map(([n,h]) => (
            <Link key={h} href={h} className="rounded-xl p-3 hover:bg-white/5"><span className="text-pink">◆</span><span className="mt-2 block">{n}</span></Link>
          ))}
        </div>
      )}
      {mobile && (
        <div className="mx-4 mt-2 max-h-[80vh] overflow-auto rounded-3xl bg-ink p-5 text-white md:hidden">
          {[...NAV.platform, ...NAV.solution, ...NAV.product].map((p) => <Link key={p.slug} onClick={() => setMobile(false)} href={`/platform/${p.slug}`} className="block py-2 text-white/80">{p.name}</Link>)}
          <hr className="my-3 border-white/10" />
          {[["Resources","/resources/blog"],["Research","/research"],["Careers","/careers"],["Pricing","/pricing"]].map(([n,h]) => <Link key={h} onClick={() => setMobile(false)} href={h} className="block py-2">{n}</Link>)}
          <div className="mt-3 flex gap-2"><Link href="/login" className="btn btn-white">Sign in</Link><Link href="/contact" className="btn btn-pink">Book a demo</Link></div>
        </div>
      )}
    </header>
  );
}
