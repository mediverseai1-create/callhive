import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { PageHero } from "@/components/PageHero";
const DOCS: Record<string, [string, string[]]> = {
  terms: ["Terms of Service", ["By using CallHive, your organization agrees to use the service lawfully and to keep account credentials secure.", "Paid plans are billed through Stripe on the terms shown at checkout. AI usage is limited by the monthly allowance of each plan.", "AI output can be inaccurate. Your team is responsible for reviewing it before acting on it or sending it.", "Updates to these terms are posted on this page."]],
  privacy: ["Privacy Policy", ["CallHive stores the account, lead, signal and call data your team enters in order to provide the service.", "Data is isolated per account with row-level security. CallHive does not sell personal data.", "Service providers process data on our behalf: Supabase for storage and authentication, Google for AI analysis and Stripe for payments.", "Lead details, signals and transcripts are sent to the AI provider when an AI action is run."]],
  cookies: ["Cookie Policy", ["CallHive uses essential cookies to keep users logged in. It does not use advertising cookies."]],
};
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(DOCS).map((slug) => ({ slug })); }
export default async function L({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const d = DOCS[slug]; if (!d) notFound();
  return (<Shell><PageHero eyebrow="Legal" title={d[0]} /><section className="bg-white py-16"><div className="mx-auto max-w-[760px] space-y-5 px-6 text-lg text-ink/75">{d[1].map((p) => <p key={p}>{p}</p>)}</div></section></Shell>);
}
