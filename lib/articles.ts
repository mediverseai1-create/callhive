export type Article = { slug: string; kind: "blog" | "guides"; title: string; dek: string; read: string; body: { h?: string; p: string }[] };
export const ARTICLES: Article[] = [
  { slug: "connect-rate-beats-dial-volume", kind: "blog", title: "Why connect rate beats dial volume", dek: "More dials feel productive. More conversations are productive.", read: "5 min", body: [
    { p: "Most outbound teams track dials because dials are easy to count. But a dial that rings out is effort without outcome. The number that matters is how many of those dials turn into a person on the line." },
    { h: "Measure the right thing", p: "Start by splitting your day into three numbers: dials, connects and meetings set. Divide connects by dials to get your connect rate. If it sits below ten percent, adding volume mostly adds fatigue." },
    { h: "Fix the list before the script", p: "Stale numbers and wrong titles drag connect rate down more than any opener can lift it. Spend the first twenty minutes of the day refreshing the list you are about to call." },
    { h: "Call when people answer", p: "Test two windows for a week each and compare. Mid-morning and late afternoon often outperform the lunch hour, but your buyers will tell you if you log the times." },
    { h: "Protect the follow-up", p: "A connect without a next step is a lost connect. End every conversation by naming the next action and putting a date on it." } ] },
  { slug: "first-line-that-earns-a-second", kind: "blog", title: "Writing a first line that earns a second", dek: "Openers that work are specific, short and about the reader.", read: "4 min", body: [
    { p: "The first line of a cold message has one job: make the second line worth reading. Everything else can wait." },
    { h: "Say something only true for them", p: "A recent hire, a published goal, a tool they use. If the line could be sent to a thousand people, it will be ignored by most of them." },
    { h: "Keep it under twenty words", p: "Short lines render fully in notification previews. That preview is often the whole audition." },
    { h: "Do not flatter, observe", p: "Compliments read as templates. A calm observation tied to a real problem reads as research." } ] },
  { slug: "five-minute-pipeline-review", kind: "blog", title: "The five-minute pipeline review", dek: "A short, repeatable check that catches stalled deals.", read: "4 min", body: [
    { p: "Long pipeline meetings feel thorough but rarely change what anyone does on Tuesday afternoon. A short review run the same way each week does." },
    { h: "Ask three questions per deal", p: "What is the next step? When is it? Who owns it? If any answer is missing, that is the finding." },
    { h: "Sort by silence", p: "List deals by days since last real contact. The top of that list is where attention pays back first." },
    { h: "Write it down", p: "Capture the next step in the record, not in a chat thread. Tomorrow's you will thank today's you." } ] },
  { slug: "what-good-discovery-sounds-like", kind: "blog", title: "What a good discovery call sounds like", dek: "Fewer pitches, better questions, clear next steps.", read: "6 min", body: [
    { p: "Good discovery feels like a conversation the buyer was glad to have. You leave knowing more than when you arrived, and so do they." },
    { h: "Let them talk", p: "Aim for the buyer speaking more than half the time. Measure it on a few calls; the number is often a surprise." },
    { h: "Follow the pain", p: "When something costs them time or money, ask how often, who is affected and what they have tried." },
    { h: "Close with a date", p: "Summarise what you heard, check you got it right, and agree on a dated next step before the call ends." } ] },
  { slug: "cold-calling-opener-playbook", kind: "guides", title: "Cold calling opener playbook", dek: "Three openers, when to use each, and how to test them.", read: "8 min", body: [
    { p: "An opener buys you fifteen seconds. This guide gives you three structures and a way to compare them honestly." },
    { h: "1. The permission opener", p: "State who you are and ask for thirty seconds. Works well with senior buyers who value being asked." },
    { h: "2. The reason-for-calling opener", p: "Lead with a specific, relevant observation about their business, then a short question." },
    { h: "3. The peer opener", p: "Reference a problem peers in their role commonly raise and ask whether it applies to them." },
    { h: "Run the test", p: "Use each opener for 50 dials. Log connects and next steps. Keep the one with the most next steps, not the most laughs." } ] },
  { slug: "signal-based-territory-plan", kind: "guides", title: "Building a signal-based territory plan", dek: "Rank accounts by what is changing, not just by size.", read: "7 min", body: [
    { p: "Size and fit tell you who could buy. Signals tell you who might buy now. A good territory plan uses both." },
    { h: "Step 1: List your accounts", p: "Start with every account that fits your profile. Add them as leads or signals." },
    { h: "Step 2: Log signals weekly", p: "Hiring, funding, leadership changes and tool changes. Rate each from one to five." },
    { h: "Step 3: Rank", p: "Sum the scores by account. Work the top ten before touching the rest." },
    { h: "Step 4: Review monthly", p: "Drop signals that never led to conversations and double down on the ones that did." } ] },
  { slug: "first-sequence-setup", kind: "guides", title: "Setting up your first sequence", dek: "From a blank lead record to a four-step plan.", read: "5 min", body: [
    { p: "A sequence is only as good as the lead record behind it. Spend your effort there first." },
    { h: "Write real notes", p: "Add two or three facts to the notes field: a recent event, a stated priority, a tool they use." },
    { h: "Describe one offer", p: "One plain sentence about what you help with. Avoid feature lists." },
    { h: "Review every step", p: "Read each draft aloud. Cut anything you would not say to the person's face." },
    { h: "Mark it active", p: "Set the sequence to active and note the date so you can judge results two weeks later." } ] },
  { slug: "manager-call-review-checklist", kind: "guides", title: "A manager's call-review checklist", dek: "Review fewer calls, with better questions.", read: "6 min", body: [
    { p: "Managers rarely have time to hear every call. A consistent checklist turns three calls a week into real coaching." },
    { h: "Opening", p: "Did the rep set an agenda and earn permission to ask questions?" },
    { h: "Discovery", p: "Were the questions open? Did the rep follow up on the buyer's answers?" },
    { h: "Talk balance", p: "Check the measured talk ratio. Discuss any call where the rep spoke far more than the buyer." },
    { h: "Next step", p: "Was a dated next step agreed? If not, that is the single best thing to coach." } ] },
];
