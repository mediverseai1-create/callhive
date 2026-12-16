import { GoogleGenAI } from "@google/genai";

const FALLBACK = "gemini-3.5-flash-lite";

export async function askJson<T>(prompt: string): Promise<T> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("AI is not configured (GEMINI_API_KEY missing).");
  const ai = new GoogleGenAI({ apiKey: key });
  const request = (model: string) => ai.models.generateContent({ model, contents: prompt, config: { responseMimeType: "application/json", temperature: 0.4 } });
  const primary = process.env.GEMINI_MODEL || FALLBACK;
  let res;
  try { res = await request(primary); }
  catch (e) {
    console.error("Gemini request failed", e);
    // Retry once on the lightweight model (covers overload and retired model names).
    try { res = await request(FALLBACK); } catch (e2) { console.error("Gemini retry failed", e2); throw new Error("The AI service is unavailable right now. Please try again shortly."); }
  }
  const text = res.text ?? "";
  try { return JSON.parse(text) as T; } catch { throw new Error("The AI returned an unreadable response. Please retry."); }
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
