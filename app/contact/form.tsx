"use client";
import { useState } from "react";
export function DemoForm({ topic }: { topic: string }) {
  const [s, setS] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setS("busy");
    const body = Object.fromEntries(new FormData(e.currentTarget));
    const r = await fetch("/api/demo", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) setS("ok"); else { setS("err"); setMsg(j.error ?? "Something went wrong"); }
  }
  if (s === "ok") return <div className="rounded-3xl bg-mist p-10 text-2xl">Thanks! We will be in touch shortly.</div>;
  return (
    <form onSubmit={submit} className="space-y-4">
      <input name="name" required placeholder="Full name" className="field" />
      <input name="email" type="email" required placeholder="Work email" className="field" />
      <input name="company" placeholder="Company" className="field" />
      <select name="team_size" className="field"><option value="">Team size</option><option>1–10</option><option>11–50</option><option>51–200</option><option>200+</option></select>
      <textarea name="message" defaultValue={topic} rows={4} placeholder="How can we help?" className="field" />
      {s === "err" && <p className="text-red-600">{msg}</p>}
      <button disabled={s === "busy"} className="btn btn-pink">{s === "busy" ? "Sending…" : "Request demo"}</button>
    </form>
  );
}
