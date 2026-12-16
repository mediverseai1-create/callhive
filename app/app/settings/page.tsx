"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
export default function Settings() {
  const sb = supabaseBrowser();
  const [name, setName] = useState(""); const [company, setCompany] = useState(""); const [email, setEmail] = useState(""); const [msg, setMsg] = useState("");
  useEffect(() => { (async () => { const { data: { user } } = await sb.auth.getUser(); setEmail(user?.email ?? ""); const { data } = await sb.from("profiles").select("full_name,company").eq("id", user!.id).maybeSingle(); setName(data?.full_name ?? ""); setCompany(data?.company ?? ""); })(); }, []); // eslint-disable-line
  async function save(e: React.FormEvent) { e.preventDefault(); const { data: { user } } = await sb.auth.getUser(); const { error } = await sb.from("profiles").update({ full_name: name, company }).eq("id", user!.id); setMsg(error ? error.message : "Profile saved."); }
  return (
    <div><h1 className="text-4xl tracking-tight">Settings</h1>
      <form onSubmit={save} className="mt-6 max-w-md space-y-3 rounded-2xl bg-white p-6">
        <input value={email} disabled className="field opacity-60" /><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="field" /><input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company" className="field" />
        <button className="btn btn-pink">Save profile</button>{msg && <p className="text-sm text-ink/60">{msg}</p>}</form></div>
  );
}
