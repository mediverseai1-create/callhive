"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
export function Generate() {
  const router = useRouter();
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [upgrade, setUpgrade] = useState(false);
  async function run() {
    setBusy(true); setErr(""); setUpgrade(false);
    try {
      const r = await fetch("/api/ai", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "priorities" }) });
      const j = await r.json().catch(() => ({}));
      if (r.ok) router.refresh(); else { setErr(j.error ?? "Something went wrong. Please try again."); setUpgrade(!!j.upgrade); }
    } catch { setErr("Network error. Please try again."); }
    setBusy(false);
  }
  return (<div className="mt-6"><button onClick={run} disabled={busy} className="btn btn-pink">{busy ? "Analyzing pipeline..." : "Generate priorities (1 AI action)"}</button>
    {err && <p className="mt-3 text-sm text-red-600">{err} {upgrade && <Link href="/app/billing" className="underline">Upgrade</Link>}</p>}</div>);
}
