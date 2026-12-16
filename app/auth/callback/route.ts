import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";

/** Public origin of the site. Behind a hosting proxy, req.url can report localhost. */
function publicOrigin(req: Request) {
  const site = process.env.NEXT_PUBLIC_SITE_URL;
  if (site && !site.includes("localhost")) return new URL(site).origin;
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  const proto = req.headers.get("x-forwarded-proto") ?? new URL(req.url).protocol.replace(":", "");
  return host ? `${proto}://${host}` : new URL(req.url).origin;
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const raw = url.searchParams.get("next") ?? "/app";
  const next = raw.startsWith("/") && !raw.startsWith("//") ? raw : "/app";
  let ok = false;
  if (code) ok = !(await (await supabaseServer()).auth.exchangeCodeForSession(code)).error;
  // A link opened on another device still confirms the email, but cannot start a session there.
  return NextResponse.redirect(new URL(ok ? next : "/login?notice=link", publicOrigin(req)));
}
