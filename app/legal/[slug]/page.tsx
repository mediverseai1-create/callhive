import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { PageHero } from "@/components/PageHero";
const DOCS: Record<string, [string, string[]]> = {
  terms: ["Terms of Service", ["By using CallHive you agree to use the service lawfully and keep your credentials secure.", "Paid plans renew monthly until cancelled. AI features are metered by plan.", "We may update these terms and will post changes here."]],
  privacy: ["Privacy Policy", ["We store the account, lead and call data you enter so the product can work for you.", "Data is isolated per account using row-level security. We do not sell personal data.", "Transcripts you submit for analysis are sent to our AI provider to produce results."]],
  cookies: ["Cookie Policy", ["We use essential cookies to keep you signed in. We do not use advertising cookies."]],
  trust: ["Trust Center", ["Data is encrypted in transit. Access is restricted by per-user policies in the database.", "Secrets are held server-side only."]],
  disclosure: ["Responsible Disclosure", ["Found a vulnerability? Use the contact page with the topic 'Security' and we will respond promptly."]],
};
export default async function L({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const d = DOCS[slug]; if (!d) notFound();
  return (<Shell><PageHero eyebrow="Legal" title={d[0]} /><section className="bg-white py-16"><div className="mx-auto max-w-[760px] space-y-5 px-6 text-lg text-ink/75">{d[1].map((p) => <p key={p}>{p}</p>)}<p className="text-sm text-ink/40">Draft policy text for review by your counsel before launch.</p></div></section></Shell>);
}
