import Link from "next/link";
import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";
import { Logo } from "@/components/Logo";
import { CREDITS, planName } from "@/lib/content";
import { Nav, SignOut } from "./nav";

export const dynamic = "force-dynamic";
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login");
  const { data: p } = await sb.from("profiles").select("plan, ai_credits_used, full_name").eq("id", user.id).maybeSingle();
  const plan = p?.plan ?? "free"; const limit = CREDITS[plan]; const month = new Date().toISOString().slice(0, 7);
  const used = user.app_metadata?.ai_period && user.app_metadata.ai_period !== month ? 0 : p?.ai_credits_used ?? 0;
  return (
    <div className="flex min-h-screen bg-mist">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-ink p-5 text-white md:flex">
        <Link href="/"><Logo /></Link>
        <Nav />
        <div className="mt-auto rounded-2xl bg-white/5 p-4 text-xs">
          <div className="eyebrow text-white/50">{planName(plan)} plan</div>
          <div className="mt-2">{used} / {limit} AI actions</div>
          <div className="mt-2 h-1.5 rounded-full bg-white/10"><div className="h-full rounded-full bg-pink" style={{ width: `${Math.min(100, (used / limit) * 100)}%` }} /></div>
          <Link href="/app/billing" className="mt-3 block text-pink">Upgrade</Link>
        </div>
        <div className="mt-4 truncate text-xs text-white/60">{user.email}</div><SignOut />
      </aside>
      <div className="min-w-0 flex-1">
        <div className="bg-ink p-3 text-white md:hidden">
          <div className="mb-3 flex items-center justify-between"><Link href="/"><Logo /></Link><SignOut /></div>
          <div className="flex gap-2 overflow-x-auto"><Nav row /></div>
        </div>
        <main className="mx-auto max-w-6xl p-6 md:p-10">{children}</main>
      </div>
    </div>
  );
}
