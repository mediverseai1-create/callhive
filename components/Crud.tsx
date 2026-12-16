"use client";
import { useCallback, useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

export type Col = { key: string; label: string; type?: "text" | "email" | "select" | "textarea" | "number"; options?: string[]; required?: boolean; table?: boolean };
export function Crud({ table, cols, title, noun, exportName }: { table: string; cols: Col[]; title: string; noun: string; exportName: string }) {
  const sb = supabaseBrowser();
  const [rows, setRows] = useState<Record<string, any>[]>([]);
  const [q, setQ] = useState(""); const [err, setErr] = useState(""); const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<Record<string, any>>({}); const [open, setOpen] = useState(false);
  const load = useCallback(async () => {
    const { data, error } = await sb.from(table).select("*").order("created_at", { ascending: false });
    if (error) setErr(error.message); else setRows(data ?? []); setLoading(false);
  }, [table]); // eslint-disable-line
  useEffect(() => { load(); }, [load]);
  async function add(e: React.FormEvent) {
    e.preventDefault(); setErr("");
    const { data: { user } } = await sb.auth.getUser();
    const { error } = await sb.from(table).insert({ ...form, user_id: user!.id });
    if (error) return setErr(error.message);
    setForm({}); setOpen(false); load();
  }
  async function del(id: string) { if (!confirm(`Delete this ${noun}?`)) return; await sb.from(table).delete().eq("id", id); load(); }
  async function patch(id: string, k: string, v: string) { await sb.from(table).update({ [k]: v }).eq("id", id); load(); }
  const shown = rows.filter((r) => !q || JSON.stringify(r).toLowerCase().includes(q.toLowerCase()));
  function exportCsv() {
    const keys = cols.map((c) => c.key);
    const csv = [keys.join(","), ...shown.map((r) => keys.map((k) => `"${String(r[k] ?? "").replace(/"/g, '""')}"`).join(","))].join("\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = `${exportName}.csv`; a.click();
  }
  async function importCsv(f: File) {
    const lines = (await f.text()).split(/\r?\n/).filter(Boolean); const head = lines[0].split(",").map((h) => h.trim().replace(/"/g, ""));
    const { data: { user } } = await sb.auth.getUser();
    const recs = lines.slice(1).map((l) => { const v = l.split(","); const o: Record<string, any> = { user_id: user!.id }; head.forEach((h, i) => { if (cols.some((c) => c.key === h)) o[h] = v[i]?.trim().replace(/"/g, ""); }); return o; });
    const { error } = await sb.from(table).insert(recs); if (error) setErr(error.message); load();
  }
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-4xl tracking-tight">{title}</h1>
        <div className="flex flex-wrap gap-2"><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" className="field !w-48 !py-2" />
          <label className="btn btn-white cursor-pointer !py-2">Import CSV<input type="file" accept=".csv" hidden onChange={(e) => e.target.files?.[0] && importCsv(e.target.files[0])} /></label>
          <button onClick={exportCsv} className="btn btn-white !py-2">Export</button>
          <button onClick={() => setOpen(!open)} className="btn btn-pink !py-2">Add {noun}</button></div></div>
      {err && <p className="mt-4 text-sm text-red-600">{err}</p>}
      {open && <form onSubmit={add} className="mt-6 grid gap-3 rounded-2xl bg-white p-5 md:grid-cols-3">
        {cols.map((c) => c.type === "select" ? <select key={c.key} className="field" value={form[c.key] ?? c.options![0]} onChange={(e) => setForm({ ...form, [c.key]: e.target.value })}>{c.options!.map((o) => <option key={o}>{o}</option>)}</select>
          : c.type === "textarea" ? <textarea key={c.key} placeholder={c.label} className="field md:col-span-3" value={form[c.key] ?? ""} onChange={(e) => setForm({ ...form, [c.key]: e.target.value })} />
          : <input key={c.key} type={c.type ?? "text"} required={c.required} placeholder={c.label} className="field" value={form[c.key] ?? ""} onChange={(e) => setForm({ ...form, [c.key]: e.target.value })} />)}
        <button className="btn btn-dark w-fit">Save</button></form>}
      <div className="mt-6 overflow-x-auto rounded-2xl bg-white">
        <table className="w-full text-left text-sm"><thead className="eyebrow text-ink/50"><tr>{cols.filter((c) => c.table !== false).map((c) => <th key={c.key} className="p-4">{c.label}</th>)}<th /></tr></thead>
          <tbody>{loading ? <tr><td className="p-6 text-ink/50">Loading...</td></tr> : shown.length === 0 ? <tr><td colSpan={9} className="p-6 text-ink/50">Nothing here yet. Add your first {noun}.</td></tr> :
            shown.map((r) => <tr key={r.id} className="border-t border-ink/5">{cols.filter((c) => c.table !== false).map((c) => <td key={c.key} className="p-4">
              {c.type === "select" ? <select className="rounded-lg bg-mist px-2 py-1" value={r[c.key]} onChange={(e) => patch(r.id, c.key, e.target.value)}>{c.options!.map((o) => <option key={o}>{o}</option>)}</select> : String(r[c.key] || "Not set")}</td>)}
              <td className="p-4 text-right"><button onClick={() => del(r.id)} className="text-ink/40 hover:text-red-600">Delete</button></td></tr>)}</tbody></table>
      </div>
    </div>
  );
}
