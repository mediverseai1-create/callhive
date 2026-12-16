export type Article = { slug: string; kind: "blog" | "guides"; title: string; dek: string; read: string; body: { h?: string; p: string }[] };
export const ARTICLES: Article[] = [
  { slug: "connect-rate-beats-dial-volume", kind: "blog", title: "Why connect rate beats dial volume", dek: "Activity fills a dashboard. Conversations fill a pipeline.", read: "3 min", body: [
    { p: "Many outbound teams manage to dial counts because dials are easy to measure. A call that rings out consumes capacity and produces nothing. The number that matters is how many dials become conversations." },
    { h: "Measure conversion, not motion", p: "Track dials, connects and meetings separately. Connects divided by dials gives the connect rate. When that rate is weak, added volume mostly adds cost." },
    { h: "Fix the list before the script", p: "Outdated numbers and wrong titles depress connect rate more than any opener can repair. Refresh the list before the calling block begins." },
    { h: "Test call windows", p: "Compare two calling windows for a week each and keep the one your buyers answer." } ] },
  { slug: "first-line-that-earns-a-second", kind: "blog", title: "Writing a first line that earns a second", dek: "Effective openers are specific, short and about the buyer.", read: "2 min", body: [
    { p: "The first line of a cold message has one job: earn the second." },
    { h: "State something true of this buyer", p: "A recent hire, a published goal or a tool in use. A line that fits a thousand companies will be ignored by most of them." },
    { h: "Keep it short", p: "Short lines display in full in notification previews, where many messages are judged." },
    { h: "Observe, do not flatter", p: "Compliments read as templates. A calm observation tied to a business problem reads as research." } ] },
  { slug: "five-minute-pipeline-review", kind: "blog", title: "The five-minute pipeline review", dek: "A short, repeatable check that exposes stalled deals.", read: "2 min", body: [
    { p: "Long pipeline meetings feel thorough but often change little. A short review, run the same way every week, changes behavior." },
    { h: "Ask three questions per deal", p: "What is the next step? When is it? Who owns it? A missing answer is the finding." },
    { h: "Sort by silence", p: "Order deals by days since the last real contact and start at the top." },
    { h: "Record the decision", p: "Put the next step in the system of record, not in a chat thread." } ] },
  { slug: "cold-calling-opener-playbook", kind: "guides", title: "Cold calling opener playbook", dek: "Three opener structures and a disciplined way to compare them.", read: "3 min", body: [
    { p: "An opener buys a few seconds of attention. Choose a structure deliberately and test it." },
    { h: "Permission opener", p: "State who is calling and ask for thirty seconds. Senior buyers often respond well to being asked." },
    { h: "Reason opener", p: "Lead with a specific observation about the buyer's business, then ask one short question." },
    { h: "Peer opener", p: "Name a problem that peers in the same role commonly face and ask whether it applies." },
    { h: "Run the test", p: "Use each opener for an equal block of dials and keep the one that produces the most agreed next steps." } ] },
  { slug: "signal-based-territory-plan", kind: "guides", title: "Building a signal-based territory plan", dek: "Rank accounts by what is changing, not only by size.", read: "2 min", body: [
    { p: "Fit shows who could buy. Signals show who is more likely to buy now. A strong territory plan uses both." },
    { h: "List the accounts", p: "Start with every account that matches the ideal customer profile." },
    { h: "Log signals weekly", p: "Record hiring, funding, leadership and technology changes, each rated from one to five." },
    { h: "Work the ranking", p: "Cover the highest-ranked accounts before the rest, then review monthly which signals led to conversations." } ] },
  { slug: "manager-call-review-checklist", kind: "guides", title: "A manager's call review checklist", dek: "Review fewer calls with sharper questions.", read: "2 min", body: [
    { p: "A consistent checklist turns a few reviewed calls into meaningful coaching." },
    { h: "Opening", p: "Did the rep set an agenda and earn permission to ask questions?" },
    { h: "Discovery", p: "Were the questions open, and did the rep follow up on the answers?" },
    { h: "Talk balance", p: "Check the measured talk ratio and discuss calls where the rep dominated." },
    { h: "Next step", p: "Was a dated next step agreed? If not, coach that first." } ] },
];
