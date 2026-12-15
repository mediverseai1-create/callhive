import { GoogleGenAI } from "@google/genai";

export async function askJson<T>(prompt: string): Promise<T> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("AI is not configured (GEMINI_API_KEY missing).");
  const ai = new GoogleGenAI({ apiKey: key });
  const res = await ai.models.generateContent({ model: process.env.GEMINI_MODEL ?? "gemini-2.5-flash", contents: prompt, config: { responseMimeType: "application/json", temperature: 0.4 } });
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
