"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";

const items = [["Overview", "/app"], ["Priorities", "/app/priorities"], ["Leads", "/app/leads"], ["Calls", "/app/calls"], ["Sequences", "/app/sequences"], ["Signals", "/app/signals"], ["Coaching", "/app/coaching"], ["Billing", "/app/billing"], ["Settings", "/app/settings"]];
export function Nav({ row = false }: { row?: boolean }) {
  const path = usePathname();
  return (
    <nav className={row ? "flex gap-2" : "mt-10 space-y-1"}>
      {items.map(([n, h]) => {
        const on = h === "/app" ? path === h : path.startsWith(h);
        return <Link key={h} href={h} className={`block whitespace-nowrap rounded-xl px-3 py-2 text-sm ${on ? "bg-pink text-white" : "text-white/70 hover:bg-white/10"}`}>{n}</Link>;
      })}
    </nav>
  );
}
export function SignOut() {
  const r = useRouter();
  return <button className="mt-2 text-left text-xs text-white/60 hover:text-white" onClick={async () => { await supabaseBrowser().auth.signOut(); r.push("/"); r.refresh(); }}>Log out</button>;
}
