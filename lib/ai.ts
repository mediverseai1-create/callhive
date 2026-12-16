import { GoogleGenAI } from "@google/genai";

const FALLBACKS = ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite"];

/** House style for generated text: no emoji and no long dashes. */
export function clean(v: unknown): unknown {
  if (typeof v === "string") return v.replace(/\s*[\u2014\u2015]\s*/g, ", ").replace(/[\p{Extended_Pictographic}\uFE0F]/gu, "").trim();
  if (Array.isArray(v)) return v.map(clean);
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, clean(x)]));
  return v;
}

export async function askJson<T>(prompt: string): Promise<T> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("AI is not configured (GEMINI_API_KEY missing).");
  const ai = new GoogleGenAI({ apiKey: key });
  const request = (model: string) => ai.models.generateContent({ model, contents: prompt, config: { responseMimeType: "application/json", temperature: 0.4 } });
  const primary = process.env.GEMINI_MODEL || FALLBACKS[0];
  // Overload and retired-model errors are common; walk through alternatives with a short pause.
  let res;
  for (const [i, model] of [primary, primary, ...FALLBACKS.filter((m) => m !== primary)].entries()) {
    if (i) await new Promise((r) => setTimeout(r, 1200 * i));
    try { res = await request(model); break; } catch (e) { console.error(`Gemini request failed (${model})`, e); }
  }
  if (!res) throw new Error("The AI service is unavailable right now. Please try again shortly.");
  const text = res.text ?? "";
  try { return clean(JSON.parse(text)) as T; } catch { throw new Error("The AI returned an unreadable response. Please retry."); }
}

/** Deterministic talk ratio from "Rep:" / "Prospect:" labelled transcripts. */
export function talkStats(transcript: string) {
  let rep = 0, pro = 0, cur: "rep" | "pro" | null = null;
  for (const line of transcript.split(/\r?\n/)) {
    const m = line.match(/^\s*(rep|seller|agent|me|you|prospect|buyer|customer|them)\s*[:\-]\s*(.*)$/i);
    let text = line;
    if (m) { cur = /^(rep|seller|agent|me|you)$/i.test(m[1]) ? "rep" : "pro"; text = m[2]; }
    const w = text.trim().split(/\s+/).filter(Boolean).length;
    if (cur === "rep") rep += w; else if (cur === "pro") pro += w;
  }
  return { rep, pro, repPct: rep + pro ? Math.round((rep / (rep + pro)) * 100) : null };
}
