"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { Logo } from "./Logo";

type Mode = "login" | "signup" | "forgot" | "reset";
const T: Record<Mode, [string, string]> = { login: ["Log in to CallHive", "Log in"], signup: ["Create your CallHive account", "Create account"], forgot: ["Reset your password", "Email reset link"], reset: ["Choose a new password", "Update password"] };

function Inner({ mode }: { mode: Mode }) {
  const router = useRouter(); const sp = useSearchParams();
  const [err, setErr] = useState(""); const [info, setInfo] = useState(sp.get("notice") === "link" ? "Log in to continue. If you were resetting a password, open the newest email link in the same browser you requested it from." : ""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(""); setInfo(""); setBusy(true);
    const f = new FormData(e.currentTarget); const email = String(f.get("email") ?? ""); const password = String(f.get("password") ?? "");
    const sb = supabaseBrowser(); const origin = window.location.origin;
    try {
      if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error;
        router.push(sp.get("next")?.startsWith("/app") ? sp.get("next")! : "/app"); router.refresh();
      } else if (mode === "signup") {
        const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: String(f.get("name") ?? "") }, emailRedirectTo: `${origin}/auth/callback?next=/app${sp.get("plan") ? "/billing" : ""}` } });
        if (error) throw error;
        if (data.session) { router.push(sp.get("plan") ? "/app/billing" : "/app"); router.refresh(); } else setInfo("Check your inbox to confirm your email, then sign in.");
      } else if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` }); if (error) throw error;
        setInfo("If that email exists, a reset link is on its way.");
      } else {
        const { error } = await sb.auth.updateUser({ password }); if (error) throw new Error(/session/i.test(error.message) ? "This reset link has expired. Request a new one from the Log in page." : error.message); router.push("/app");
      }
    } catch (x) { setErr(x instanceof Error ? x.message : "Something went wrong"); }
    setBusy(false);
  }
  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <div className="hidden flex-col justify-between bg-gradient-to-br from-[#7a5240] via-[#4a2f24] to-[#1d120e] p-12 text-white md:flex">
        <Link href="/"><Logo /></Link><p className="max-w-md text-4xl leading-tight">AI that reads your pipeline and decides what your team should do next.</p>
      </div>
      <div className="flex items-center justify-center bg-mist p-6">
        <form onSubmit={submit} className="w-full max-w-sm space-y-4">
          <Link href="/" className="mb-8 inline-block md:hidden"><Logo dark /></Link>
          <h1 className="text-3xl">{T[mode][0]}</h1>
          {mode === "signup" && <input name="name" required placeholder="Full name" className="field" />}
          {mode !== "reset" && <input name="email" type="email" required placeholder="Work email" className="field" />}
          {mode !== "forgot" && <input name="password" type="password" required minLength={8} placeholder="Password (8+ characters)" className="field" />}
          {err && <p className="text-sm text-red-600">{err}</p>}{info && <p className="text-sm text-green-700">{info}</p>}
          <button disabled={busy} className="btn btn-pink w-full justify-center">{busy ? "Please wait..." : T[mode][1]}</button>
          <div className="space-y-1 text-sm text-ink/60">
            {mode === "login" && <><p><Link href="/forgot-password" className="underline">Forgot password?</Link></p><p>New here? <Link href="/signup" className="underline">Create an account</Link></p></>}
            {mode === "signup" && <p>Already have an account? <Link href="/login" className="underline">Log in</Link></p>}
            {mode === "forgot" && <p><Link href="/login" className="underline">Back to Log in</Link></p>}
          </div>
        </form>
      </div>
    </div>
  );
}
export function AuthForm({ mode }: { mode: Mode }) { return <Suspense><Inner mode={mode} /></Suspense>; }
