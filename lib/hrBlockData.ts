/* H&R Block: one role, four projects. The process is the same every time;
 * the reason behind each page is what changes, so the page states the
 * process once and gives every project the same beats: the brief, what the
 * data said, what I decided, and what shipped.
 *
 * Numbers come from the kickoff decks (Oct 2026). Noah cleared traffic,
 * device, conversion, schedule and audience numbers to publish (Dec 2026).
 * A/B test results stay qualitative: who won and roughly how, never the
 * exact lift. */

/** The green of the logo itself. */
export const HRB_ACCENT = "#14AA40";

export const HRB = {
  slug: "hr-block",
  title: "H&R Block",
  role: "UX Designer",
  intro:
    "I take pages from a kickoff brief to a locked file in AEM. Every page runs through the same six steps, but each one needs a different reason to exist. These are four of them.",
  columns: [
    {
      label: "What I own",
      items: ["Page design, kickoff to handoff", "Marquee systems", "Component library work", "Designing for A/B tests", "File lockdown and AEM handoff", "Mobile and desktop"],
    },
    {
      label: "Who I work with",
      items: ["Product managers", "Senior designer", "UX manager", "Content and SEO", "Legal", "AEM authors"],
    },
    {
      label: "Tools",
      items: ["Figma", "H&R Block's component library", "AEM", "Analytics and heatmaps"],
    },
  ],
};

/** The headline numbers for the whole role. */
export const HRB_STATS = [
  { value: "8+", label: "pages designed and locked since I started" },
  { value: "16", label: "marquees in one seasonal library" },
  { value: "10 days", label: "kickoff to approval, Tax Identity Shield" },
  { value: "2", label: "AI assistants, ChatGPT and Gemini" },
];

export interface HrbStep {
  title: string;
  body: string;
  /** Who else is in the room. Empty when it's mine alone. */
  with: string;
  /** Steps I lead, which the flow diagram fills in. */
  lead: boolean;
}

export const HRB_PROCESS: HrbStep[] = [
  { title: "Kickoff", body: "The PM brings the brief: the goal, the audience, the analytics and the SEO brief. I turn it into what the page has to do.", with: "PM, SEO", lead: false },
  { title: "Design", body: "I lead the design in Figma from the component library, detaching a component only where the layout needs it.", with: "", lead: true },
  { title: "Review", body: "I walk my senior designer, UX manager and PM through the reasoning behind each decision, then refine.", with: "Senior designer, UX manager, PM", lead: false },
  { title: "Sign-off", body: "A writer owns the copy and the PM takes the page through business, legal and bank review. I fold their changes back in.", with: "Writer, PM, legal", lead: false },
  { title: "Lockdown", body: "I lock the file, load every asset into AEM, and tell the authors it's ready to build.", with: "", lead: true },
  { title: "Build and test", body: "Authors build while I stay on call. Once it's live, testing decides what changes next.", with: "Authors, PM", lead: false },
];

/** A real schedule: Tax Identity Shield, from the kickoff deck. */
export const HRB_TIMELINE = [
  { task: "Kickoff", from: 5, to: 5, mine: false },
  { task: "Design", from: 5, to: 9, mine: true },
  { task: "PM review and revisions", from: 5, to: 9, mine: false },
  { task: "Business review", from: 10, to: 12, mine: false },
  { task: "Revisions and approval", from: 15, to: 15, mine: true },
];

/* ── 01 Small business services ─────────────────────────────────────── */

export const SMB = {
  url: "https://www.hrblock.com/tax-offices/business-services/",
  /** Going-in numbers from the testing and learnings slide. */
  metrics: [
    { value: "72%", label: "of this year's traffic from paid search", note: "Down 32% year over year" },
    { value: "67%", label: "of visitors on phones" },
    { value: "5.5%", label: "tax conversion rate", note: "DIY and assisted" },
    { value: "25%", label: "of visitors view the product cards" },
  ],
  pillars: [
    { n: "P1", name: "Expertise applied to you", use: "When the page needs credibility: tax complexity, entity needs, industry context." },
    { n: "P2", name: "Human help, on your terms", use: "When choice and access matter most: pro help, in person or virtual." },
    { n: "P3", name: "Money help, all year", use: "To sell bookkeeping, payroll, formation and support beyond the return." },
  ],
};

export interface Season {
  key: string;
  name: string;
  when: string;
  lead: string;
  theme: string;
  headline: string;
  support: string;
  cta: string;
  insight: string;
}

/** The five moments, from the marquee library and messaging slides. */
export const SEASONS: Season[] = [
  { key: "pre", name: "Pre-season", when: "Mid Oct to Dec", lead: "P3 → P1", theme: "Year-end ready", headline: "Close the year ready for what's next.", support: "Tax, books and payroll, together", cta: "Explore small business services", insight: "Taxes are coming, but books are the worry. Owners are closing the year and want clarity on new tax changes." },
  { key: "peak1", name: "Peak 1", when: "Jan to mid Feb", lead: "P1 → P2", theme: "Start strong", headline: "Your business taxes deserve business expertise.", support: "Help for the return and the business behind it", cta: "Make a tax appointment", insight: "Forms arrive and the IRS opens. Owners want to start organized, and 1099s are due January 31." },
  { key: "entity", name: "Entity peak", when: "Mid Feb to Mar", lead: "P1 → P2", theme: "Entity deadline", headline: "Complex business return? Bring in an expert.", support: "Entity and industry expertise, plus access", cta: "Make a tax appointment", insight: "March 16 is the deadline for multi-member LLCs, S-Corps and partnerships." },
  { key: "peak2", name: "Peak 2", when: "Apr 1 to 15", lead: "P1 → P2", theme: "Deadline", headline: "Still time to get expert small-business tax help.", support: "Urgency, availability, confidence", cta: "Make a tax appointment", insight: "April 15 for sole props and single-member LLCs, plus the first quarterly payment. Late filers may need an extension." },
  { key: "post", name: "Post deadline", when: "Apr 16 on", lead: "P3 → P1", theme: "All year", headline: "Tax day is one day. Your business runs all year.", support: "Bookkeeping, payroll and formation", cta: "Explore business services", insight: "Quarterly estimates are due in June and September. Six months of receipts have piled up." },
];

/** Who the page talks to. */
export const AUDIENCES = [
  {
    name: "Rising small business",
    tag: "Primary",
    stats: ["2M target", "86% aware, 17% use"],
    lead: "P1 → P3 → P2",
    mindset: "Five employees or fewer, under five years old. Protective of the business, buried in paperwork, assumes a CPA is out of reach.",
    message: "Expertise that goes beyond the return, to the books, the payroll and the decisions that help your business grow.",
  },
  {
    name: "Gig workers",
    tag: "Secondary",
    stats: ["Largest SMB segment", "About 30% overlap"],
    lead: "P2 → P1 → P3",
    mindset: "Confused by 1099s, avoids the task, price sensitive and swayed by competitor promos. Wants deductions without wasting time or money.",
    message: "Do it yourself or hand it over to us. Either way, real experts make sure you get every dollar you deserve.",
  },
];

/** The marquee library, as the requirements slide counted it. */
export const LIBRARY: { group: string; items: string[] }[] = [
  { group: "Seasonal", items: ["Pre-season", "Peak 1", "Entity peak", "Peak 2", "Post deadline"] },
  { group: "Pillar", items: ["Expertise", "Human help", "Money help"] },
  { group: "Deadline", items: ["Entity countdown", "April 15 countdown"] },
  { group: "Service", items: ["Year-end bookkeeping", "W-2 and 1099 support", "Small business services"] },
  { group: "Returning", items: ["Price urgency", "Filed last year, virtual", "Filed last year, in office"] },
];

/** The team's 2026 A/B tests, run before I joined. They shaped the brief;
 *  none of them are mine. Results are kept general on purpose: an arrow for
 *  the direction, words for what moved, no exact lifts. */
export const TESTS = [
  { name: "Service chiclets", q: "Do icon chiclets explain the services better than the old descriptions?", result: "↑", verdict: "Chiclets won", note: "A clear lift. They're the four tiles under the marquee today." },
  { name: "Countdown marquee", q: "Does a live countdown beat the standard 50/50 marquee near a deadline?", result: "↑", verdict: "Countdown won", note: "More assisted conversions near the deadline." },
  { name: "“Expert” in the claim", q: "Does adding “expert” to the 50% savings claim change anything?", result: "↑", verdict: "Expert won", note: "More assisted appointments, while marquee clicks held steady." },
  { name: "Year-end bookkeeping", q: "Does a big “50% off” beat a more personal marquee?", result: "→", verdict: "Inconclusive", note: "Not enough volume before the campaign ended." },
];

/* ── 02 Tax Identity Shield ─────────────────────────────────────────── */

export const TIS = {
  url: "https://www.hrblock.com/tax-offices/product-services/tax-identity-shield/",
  /** From the traffic slide. */
  metrics: [
    { value: "+45.7%", label: "visits, year over year" },
    { value: "54.9%", label: "of visits on desktop", note: "43.7% on phones" },
    { value: "Top 2", label: "channels: natural search and direct" },
  ],
  /** Clicks on the old page, relative. The deck says the first equals the
   *  next four combined; the split of the other four is drawn, not exact. */
  clicks: [
    { label: "Get started (MyBlock sign-in)", where: "Below the marquee", v: 100 },
    { label: "Download the app", where: "Below the marquee", v: 34 },
    { label: "FAQ", where: "Bottom of the page", v: 24 },
    { label: "FAQ", where: "Bottom of the page", v: 22 },
    { label: "FAQ", where: "Bottom of the page", v: 20 },
    { label: "Marquee buttons", where: "In the marquee", v: 6 },
  ],
  decisions: [
    { title: "The most-used button moves up", body: "Get started drew as many clicks as the next four combined, from below the marquee. It's now the marquee's main action, and the two buttons nobody used are gone." },
    { title: "Answers come out of the FAQs", body: "Three of the top five clicks were FAQs at the bottom of the page. The answers people were digging for now sit in the page itself." },
    { title: "A price, in legal's words", body: "SEO wanted price transparency. Legal ruled out “/year”, so the page says plans start at $20." },
    { title: "Speak to people who already filed", body: "Much of the traffic has already filed, so the page leans on adding protection later through MyBlock." },
    { title: "Both screens, equally", body: "Traffic is close to half and half, so every section was designed for phone and desktop together." },
    { title: "New imagery", body: "The brief asked for fresh imagery, and the go-to-market team wanted the runner photo halfway down the page gone. A new band about the risks of identity theft took its place." },
  ],
};

/* ── 03 Fund Her Future ─────────────────────────────────────────────── */

export const FHF = {
  url: "https://www.hrblock.com/fund-her-future-small-business-grants/",
  metrics: [
    { value: "4", label: "recipients this year" },
    { value: "$45K", label: "grant for each" },
    { value: "$5,000", label: "in services for each" },
    { value: "3rd", label: "class of winners on the page" },
  ],
  deliverables: ["Refresh the marquee to announce the winners", "A winners section on the landing page", "Reorder the page around the announcement", "A new recipient component for the recipients page"],
};

/* ── 04 AI landing pages ────────────────────────────────────────────── */

export const AI = {
  status: "Designed and locked. Waiting on other teams before authoring.",
  kpis: ["Offsite engagement", "Traffic from AI assistants", "Tax starts from AI assistants"],
  chatgpt: ["Open Plugins in the left menu", "Search for “H&R Block”", "Add it with +", "Start a chat with @H&R Block"],
  gemini: ["No plugin to install", "No special prompt", "Ask: “Estimate my refund with H&R Block”"],
  jobs: [
    { ask: "“Schedule an H&R Block appointment”", result: "Nearby offices as cards, then a booked time" },
    { ask: "“Estimate my refund”", result: "A refund estimate, then three ways to file" },
  ],
};

/* ── Everything shipped ─────────────────────────────────────────────── */

/** Everything so far, in the page's order. Files with nothing to show yet
 *  carry a short description instead. */
export const HRB_INDEX: { name: string; kind: string; status: string; href?: string; body?: string }[] = [
  { name: "Small business services", kind: "Marquee library and page", status: "Live", href: SMB.url },
  { name: "ChatGPT landing page", kind: "New page", status: "Locked, awaiting build" },
  { name: "Gemini landing page", kind: "New page", status: "Locked, awaiting build" },
  { name: "Tax Identity Shield", kind: "Page refresh", status: "Live", href: TIS.url },
  { name: "Fund Her Future winners", kind: "Announcement", status: "Live", href: FHF.url },
  { name: "Fund Her Future recipients", kind: "2026 recipient component", status: "Live", href: "https://www.hrblock.com/fund-her-future-small-business-grants/recipients/" },
  {
    name: "Filing options",
    kind: "Experience fragment, reused across the site",
    status: "Locked, awaiting build",
    body: "One component that shows up on many pages. It keeps the old structure of three ways to file: on your own, online with help by your side, or stress free with a tax pro. I gave it a new look with imagery and Second Look overlays, help choosing between the options, product cards for filing with a pro or on your own, and cross-sells to the small business pages.",
  },
  {
    name: "Austin, TX",
    kind: "Local page",
    status: "Locked, awaiting build",
    body: "For Austin residents getting ready to file: booking an appointment nearby, working with a tax pro, and uploading documents early so the pro can review them before the appointment and it goes smoothly.",
  },];

export const HRB_SECTIONS = [
  { id: "context", label: "Context" },
  { id: "small-business", label: "Small business" },
  { id: "ai-pages", label: "AI pages" },
  { id: "identity-shield", label: "Identity Shield" },
  { id: "fund-her-future", label: "Fund Her Future" },
  { id: "process", label: "Process" },
  { id: "learning", label: "Learning" },
  { id: "shipped", label: "Shipped" },
];
