export type Page = {
  slug: string; name: string; blurb: string; headline: string; lede: string;
  steps: { t: string; d: string }[]; points: { t: string; d: string }[]; faq: [string, string][];
};

export const PAGES: Page[] = [
  { slug: "priorities", name: "Priorities", blurb: "AI ranks the deals to work next",
    headline: "AI that decides where your team wins next",
    lede: "CallHive analyzes leads, calls and account signals together, predicts which opportunities can advance and assigns a next action to each.",
    steps: [{ t: "Unify", d: "Leads, call analyses and signals sit in one workspace." }, { t: "Analyze", d: "The model reads the evidence behind each open lead." }, { t: "Predict", d: "Each opportunity receives a likelihood estimate with its reasoning." }, { t: "Decide", d: "Operators get a ranked plan with one next action per deal." }],
    points: [{ t: "Ranked execution", d: "Focus selling hours on the opportunities with the strongest evidence." }, { t: "Reasoning on show", d: "Every recommendation states why, so managers can challenge it." }, { t: "Grounded in your data", d: "The model is instructed to use only the records in your workspace." }],
    faq: [["Is the likelihood figure guaranteed?", "No. It is an AI estimate built from workspace records and should inform judgment, not replace it."], ["When should teams run it?", "At the start of each day or before a pipeline review."]] },
  { slug: "sequencing", name: "Sequencing", blurb: "AI writes multi-step outreach",
    headline: "Automate researched outreach at pipeline scale",
    lede: "CallHive turns each lead record and offer into a multi-step sequence across email, calls and social touches, ready for your team to review.",
    steps: [{ t: "Select", d: "Choose a lead with context in its record." }, { t: "Position", d: "State the offer in one sentence." }, { t: "Generate", d: "The AI drafts a timed, multi-channel plan." }, { t: "Activate", d: "Review the steps, then mark the sequence active to track it." }],
    points: [{ t: "Specific by design", d: "Drafts are built from the facts on the lead record." }, { t: "Channel strategy", d: "The AI sets timing and channel for every step." }, { t: "Operator control", d: "Nothing is sent automatically. Your team sends from its own tools." }],
    faq: [["Does CallHive send the messages?", "No. It drafts and organizes sequences. Your team sends them."], ["What does each sequence cost?", "One AI action."]] },
  { slug: "conversation-intelligence", name: "Conversation Intelligence", blurb: "AI analyzes every sales call",
    headline: "Turn every sales call into decisions",
    lede: "Add a transcript and CallHive returns a summary, objections, next steps and a quality score, alongside a talk ratio measured directly from the text.",
    steps: [{ t: "Add", d: "Paste a transcript with Rep and Prospect labels." }, { t: "Measure", d: "Talk ratio is calculated from the words spoken." }, { t: "Analyze", d: "The AI extracts objections, commitments and risks." }, { t: "Act", d: "Next steps are stored against the lead." }],
    points: [{ t: "Consistent records", d: "The same structure for every call, across every rep." }, { t: "Measured, not guessed", d: "Ratios and averages are computed by code." }, { t: "Lasting history", d: "Reopen any analysis when the deal moves." }],
    faq: [["Which calls can be analyzed?", "Any call available as text, up to 30,000 characters."], ["Is call audio supported?", "Analysis works from text transcripts."]] },
  { slug: "signals", name: "Signals", blurb: "Rank accounts by buying evidence",
    headline: "Direct effort to the accounts that are moving",
    lede: "Record funding, hiring and technology signals, weight each one, and let CallHive rank accounts and feed the evidence into AI Priorities.",
    steps: [{ t: "Capture", d: "Log signals or import them from CSV." }, { t: "Weight", d: "Rate strength from 1 to 5." }, { t: "Rank", d: "Accounts are ordered by combined strength." }, { t: "Decide", d: "The AI factors signals into its recommendations." }],
    points: [{ t: "One evidence base", d: "Signals from every source in a single list." }, { t: "Transparent ranking", d: "Account scores are a plain sum your team can audit." }, { t: "Portable data", d: "Export to CSV at any time." }],
    faq: [["Where do signals come from?", "Your team records or imports them from the sources it already trusts."], ["How is ranking calculated?", "By adding signal strength for each account."]] },
  { slug: "coaching", name: "Coaching", blurb: "AI scores calls and exposes patterns",
    headline: "Raise win rates with evidence from real calls",
    lede: "CallHive scores each analyzed call, tracks the trend and surfaces the improvement areas that repeat most often.",
    steps: [{ t: "Score", d: "Each analysis produces a quality score." }, { t: "Trend", d: "Follow performance across recent calls." }, { t: "Pattern", d: "Recurring weaknesses are counted and ranked." }, { t: "Coach", d: "Managers target the behavior that costs deals." }],
    points: [{ t: "Objective starting point", d: "Reviews begin with data instead of memory." }, { t: "Targeted coaching", d: "See which skills need work first." }, { t: "Visible progress", d: "Score trends show whether coaching is landing." }],
    faq: [["Who decides the score?", "The AI rates each transcript and lists strengths and improvements. Averages are calculated."], ["How many calls appear in the trend?", "The 20 most recent analyses."]] },
];

export const FAQ: [string, string][] = [
  ["What is CallHive?", "CallHive is an AI-native revenue platform for B2B teams. AI analyzes calls and pipeline data, predicts which deals can advance, decides the next action and drafts the outreach."],
  ["Who is CallHive built for?", "B2B sales, revenue operations and leadership teams that need consistent execution across every account."],
  ["How does CallHive work with an existing CRM?", "Teams import leads and signals by CSV and export them at any time."],
  ["How is AI usage measured?", "Each sequence, call analysis or priority plan uses one AI action. Allowances renew every calendar month."],
  ["How do teams get started?", "Create an account, add leads and generate the first priority plan. The free tier includes 5 AI actions a month."],
];

const features = ["AI Priorities", "AI Sequencing", "Conversation Intelligence", "Signals and Coaching", "CSV import and export"];
export const PLANS = [
  { id: "starter", name: "Starter", price: 47, credits: 100, blurb: "For a focused outbound motion.", features: ["100 AI actions per month", ...features], link: process.env.NEXT_PUBLIC_PAYMENT_LINK_STARTER ?? "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00" },
  { id: "growth", name: "Plus", price: 57, credits: 400, blurb: "For revenue teams increasing pipeline.", features: ["400 AI actions per month", ...features], link: process.env.NEXT_PUBLIC_PAYMENT_LINK_GROWTH ?? "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01", popular: true },
  { id: "scale", name: "Pro", price: 97, credits: 1500, blurb: "For high-volume revenue operations.", features: ["1,500 AI actions per month", ...features], link: process.env.NEXT_PUBLIC_PAYMENT_LINK_SCALE ?? "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02" },
] as const;
export const FREE_CREDITS = 5;
export const planName = (id: string) => PLANS.find((p) => p.id === id)?.name ?? "Free";
export const CREDITS: Record<string, number> = { free: FREE_CREDITS, starter: 100, growth: 400, scale: 1500 };
export const AMOUNT_TO_PLAN: Record<number, string> = { 4700: "starter", 5700: "growth", 9700: "scale" };
