import { z } from "zod";
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/server";

const Body = z.object({ name: z.string().min(1).max(120), email: z.string().email(), company: z.string().max(120).optional(), team_size: z.string().max(20).optional(), message: z.string().max(2000).optional() });
export async function POST(req: Request) {
  const p = Body.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Please check your details." }, { status: 400 });
  try {
    const { error } = await supabaseAdmin().from("demo_requests").insert(p.data);
    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch { return NextResponse.json({ error: "Could not save your request right now." }, { status: 500 }); }
}
