/**
 * All public copy in one place. Updated to the C6 Website Update Brief
 * (December 2026); earlier copy came from the original developer brief.
 * Import only from server components so commercial copy is not shipped in
 * client JavaScript while the site is in stealth mode.
 */

export const brand = {
  name: "C6",
  tagline: "Intelligence Multiplied.",
};

export const seo = {
  keywords: [
    "AI-enabled talent", "offshore staffing UK", "Sri Lanka talent", "remote team UK hours", "AI-powered executive assistant",
    "GTM engineer", "RevOps outsourcing", "SDR outsourcing", "SOC analyst outsourcing", "data engineers", "global workforce partner",
    "extended coverage teams", "follow-the-sun teams", "AI adoption for traditional industries",
  ],
  title: "C6 | Intelligence Multiplied. AI-enabled global teams",
  description: "Exceptional people, amplified by AI. Build your team with trained, AI-enabled professionals from Sri Lanka, aligned to your working day.",
  // Homepage search and link-preview wording from Jack (24 Dec 2026). Other pages keep their own titles.
  home: {
    title: "Hire AI-Trained Talent from Sri Lanka | C6", // Jack left the order to Claude: search words first
    description: "Scale your business with experienced, AI-trained professionals from Sri Lanka. Fully managed, aligned to your working hours. From £2,400/month.",
    shareTitle: "C6 | Intelligence Multiplied.",
    shareDescription: "Build your AI-native workforce. Exceptional talent, trained and fully managed.",
  },
};

export const stealth = {
  headline: "Intelligence Multiplied.",
  lines: ["Exceptional talent.", "Borderless careers.", "Human potential, amplified by AI."],
  status: "Currently building.",
  employerButton: "I’m hiring",
  talentButton: "I want to join",
};

export const nav = {
  links: [
    { label: "Solutions", href: "#solutions" },
    { label: "How it works", href: "/how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "Industries", href: "/industries" },
    { label: "Our story", href: "/our-story" },
    { label: "Hiring guides", href: "/hiring" },
    { label: "Careers", href: "/talent" },
  ],
  cta: "Book free assessment",
};

// Hero copy is the "publishable copy" from the update brief.
export const hero = {
  eyebrow: "Your next hire is already AI-trained.",
  headline: "Intelligence Multiplied.",
  subhead: "Exceptional people. Amplified by AI.",
  body: "Build your competitive advantage with AI-enabled professionals, developed through professional training and embedded into your business. Rooted in Sri Lanka. Built for the world.",
  primaryCta: "Book free assessment", // one main label for every hiring-form button (audit, Jack 24 Dec 2026)
  secondaryCta: "See how it works",
  // Outcome-led promise, approved by Jack 20 Dec 2026. {region} is filled by the region switcher.
  promise: "Fully managed, AI-trained talent. Delivering from day one.",
  // What C6 sells, on the first screen (audit, approved by Jack 24 Dec 2026). {price} is the region's from-price.
  sells: "Full-time, AI-trained professionals in Sri Lanka, from {price} a month.",
  // Short hero ticks, approved by Jack 24 Dec 2026. The pricing section keeps the fuller promisePoints.
  heroPoints: [
    "3+ years' experience in the role",
    "CPD-accredited AI training",
    "Your working hours. We handle the rest.",
  ],
  promisePoints: [
    "Experienced professionals: 3+ years of role-specific experience.",
    "Deep, hands-on AI training: CPD-accredited, on the tools your team already uses.",
    "Works your business hours, wherever you are, with no time-zone lag.",
    "We manage payroll, workspace, hardware, performance and ongoing upskilling, so you just get the output.",
  ],
};

export const proof = {
  eyebrow: "Training-led",
  headline: "We don’t just find exceptional talent.",
  headlineAccent: "We develop it.",
  body: "C6 brings established technology training expertise, international industry relationships and practical professional development into the future of global work. Hiring great people is only the beginning. Developing them is where the real advantage lies.",
};

// Jack's figure (20 Dec 2026): AI and technology projects delivered by the team.
export const proofStat = { value: 493, suffix: "+", label: "AI and technology deployments delivered by our team" }; // Jack, 24 Dec 2026: "493+", backed up

export const problems = {
  eyebrow: "Solutions",
  headline: "Your competitors are already using AI. Are you?",
  intro: "Tell us the outcome you need. We’ll put AI-trained people on it in weeks.",
  // AI-forward rewrite at Jack's request (20 Dec 2026); reordered and tightened (21 Dec 2026); cards 2 and 4 replaced 24 Dec 2026 (Jack: they overlapped).
  items: [
    { title: "Grow revenue", body: "AI-powered SDRs, GTM engineers, RevOps and marketing talent who research accounts, personalise outreach at scale and keep your pipeline and CRM full. A human on every conversation." },
    { title: "Put AI to work across your business", body: "AI operations specialists who automate reporting, research and admin, build agents across your tools, then train your team to use AI every day." },
    { title: "Strengthen technical capability", body: "Data, security and forward-deployed engineers who build AI-ready data pipelines, secure your cloud and ship AI solutions. Subject to availability and assessment." },
    { title: "Give leaders their time back", body: "Founders associates and AI-powered executive assistants who run the inbox, diary, research and follow-ups, so leaders spend their time on the decisions only they can make." },
  ],
  // C6 Talent and C6 Managed merged into one offer at Jack's request (24 Dec 2026): "same thing".
  waysEyebrow: "Two ways to work with C6",
  ways: [
    { name: "C6 Talent", status: "Available now", body: "Dedicated, assessed, AI-enabled professionals, fully managed by C6. From one hire to a whole team, embedded in your business and working on your priorities, while we handle payroll, workspace, performance and ongoing AI training.", live: true },
    { name: "C6 Labs", status: "Register interest", body: "In development: AI workflow engineering, automation and intelligent business transformation.", live: false },
  ],
  cta: "Book free assessment",
};

export const assessment = {
  eyebrow: "Complimentary workforce & AI assessment",
  headline: "Where could intelligence multiply your business?",
  body: "Book a complimentary workforce & AI assessment. We’ll explore your talent requirements, operational bottlenecks, automation opportunities and extended coverage.",
  cta: "Book free assessment",
};

/**
 * Coverage models. Times are illustrative and configurable, never a promise.
 * `zone` says which local clock the shift is planned in: "client" shifts stay
 * at the same time in the visitor's region (UK, US, Dubai or Australia); "lk"
 * shifts stay at the same Sri Lanka time.
 */
export const coverage = {
  eyebrow: "Operating models",
  headline: "Your business doesn’t have to stop at 5pm.",
  body: "C6 helps you design intelligent global teams around the operational needs of your business. From UK working-day alignment to extended coverage and staggered international teams, explore how to build more capacity, improve handovers and give your leadership team more time to focus on growth.",
  strap: "More capability. More coverage. Less complexity.",
  outcomes: ["Wake up to work already completed.", "Give your customers greater coverage.", "Build around your business needs, not just traditional working hours."],
  models: [
    {
      title: "Aligned to your working day",
      body: "Real-time collaboration throughout your agreed working day.",
      shifts: [{ label: "C6 professional", zone: "client", start: "09:00", end: "17:30" }],
    },
    {
      title: "Early and extended coverage",
      body: "Research, reporting and preparation outside your team’s hours, so work is ready when you need it.",
      shifts: [{ label: "C6 professional", zone: "lk", start: "11:00", end: "19:30" }],
    },
    {
      title: "Staggered team shifts",
      body: "Separate, sustainably scheduled teams can extend sales, support and operational coverage.",
      shifts: [
        { label: "Team one", zone: "lk", start: "10:00", end: "18:30" },
        { label: "Team two", zone: "client", start: "09:30", end: "18:00" },
      ],
    },
    {
      title: "Follow-the-sun / dedicated teams",
      body: "Structured handovers across regions, and dedicated project or operational capacity as your needs evolve.",
      shifts: [
        { label: "Sri Lanka team", zone: "lk", start: "09:00", end: "17:30" },
        { label: "Your team", zone: "client", start: "09:00", end: "17:30", client: true },
      ],
    },
  ],
  note: "Illustrative only. Coverage is configurable and subject to staffing, contracts and feasibility. We don’t offer guaranteed 24/7 availability or split shifts for individuals.",
};

export const intelligence = {
  eyebrow: "Intelligence in action",
  headline: "AI-powered.",
  headlineAccent: "Human-orchestrated.",
  intro: "Practical, human-reviewed uses of approved AI, embedded in the work your team already does. Our people conduct the systems; AI multiplies what they deliver.",
  cases: [
    { area: "Revenue", body: "An SDR uses approved AI to research accounts, prioritise prospects and draft personalised outreach for human review." },
    { area: "Leadership", body: "An AI-powered EA turns every meeting into a brief, a summary and a sent follow-up. You walk in prepared and walk out done." },
    { area: "Operations", body: "An AI engineer maps recurring tasks, improves SOPs and introduces approved workflow automation." },
    { area: "RevOps & data", body: "A specialist streamlines CRM enrichment, reporting and data pipelines, with appropriate quality and security checks." },
  ],
  researchLabel: "External research, not C6 results",
};

/** AI tools the talent is trained to use. Names only: no partnership or endorsement implied. */
export const aiTools = {
  label: "Trained on the tools your team already uses",
  groups: [
    {
      label: "AI tools",
      tools: [
        { name: "ChatGPT", maker: "OpenAI" },
        { name: "Claude", maker: "Anthropic" },
        { name: "Grok", maker: "xAI" },
        { name: "Gemini", maker: "Google" },
        { name: "Microsoft Copilot", maker: "Microsoft" },
        { name: "Perplexity", maker: "" },
        { name: "Manus", maker: "" },
      ],
    },
    {
      label: "Operational architecture",
      tools: [
        { name: "Salesforce", maker: "" },
        { name: "HubSpot", maker: "" },
        { name: "LinkedIn Sales Navigator", maker: "LinkedIn" },
        { name: "Slack", maker: "Salesforce" },
        { name: "Jira", maker: "Atlassian" },
        { name: "Notion", maker: "" },
        { name: "n8n", maker: "Automation" },
        { name: "Outlook", maker: "Microsoft" },
        { name: "Google Drive", maker: "Google" },
        { name: "Canva", maker: "" },
        { name: "Miro", maker: "" },
        { name: "Google Ads", maker: "Google" },
        { name: "Meta Ads", maker: "Meta" },
        { name: "TikTok Ads", maker: "TikTok" },
      ],
    },
  ],
  disclaimer: "Product names are trademarks of their owners. No affiliation or endorsement implied.",
};

/**
 * Third-party research, sourced and dated. Not C6 results. Re-check before
 * reusing elsewhere.
 */
export const research = [
  {
    value: "4×",
    label: "faster productivity growth in the industries most exposed to AI",
    source: "PwC Global AI Jobs Barometer, 2025",
    href: "https://www.pwc.com/gx/en/news-room/press-releases/2025/ai-linked-to-a-fourfold-increase-in-productivity-growth.html",
  },
  {
    value: "27%",
    label: "growth in revenue per employee in the most AI-exposed industries, against 9% in the least exposed",
    source: "PwC Global AI Jobs Barometer, 2025",
    href: "https://www.pwc.com/gx/en/news-room/press-releases/2025/ai-linked-to-a-fourfold-increase-in-productivity-growth.html",
  },
  {
    value: "82%",
    label: "of UK daily AI users report higher productivity",
    source: "Slack Workforce Index, 2025",
    href: "https://www.salesforce.com/uk/news/stories/daily-ai-workforce-use-growth",
  },
];

// The C6 Standard is the brief's *proposed* framework. Publish in production
// only once scorecards are in use (APPROVED_DELIVERY).
export const standard = {
  eyebrow: "Our approach",
  headline: "The C6 Standard.",
  intro: "Every C6 professional brings 3+ years of role-specific experience. We assess six more things before they ever meet you. And we move fast: a shortlist in 24 hours and a typical start in about 2 weeks.",
  items: [
    { title: "Communication", body: "Written and spoken business English, clarity and professional communication." },
    { title: "Intelligence", body: "Critical thinking, commercial awareness and problem-solving." },
    { title: "Adaptability", body: "Learning unfamiliar tools through a practical task; resilience and resourcefulness." },
    { title: "AI fluency", body: "Practical use of approved AI and automation, with sound judgement." },
    { title: "Ownership", body: "Initiative, accountability and independent execution." },
    { title: "Role mastery", body: "Timed, role-specific simulations that test quality and pace, plus experience and reference checks. Built for speed: shortlist in 24 hours, starting in about two weeks." },
  ],
};

/** Why not the usual options (contrast block, inspired by Throxy's pain-point framing). */
export const contrast = {
  headline: "Most agencies find a CV. Most outsourcers sell hours.",
  accent: "C6 builds capability.",
  items: [
    { problem: "Recruiters hand over a CV and leave", answer: "We assess, train and stay with you, with a dedicated C6 partner." },
    { problem: "Outsourcers sell hours, not outcomes", answer: "Your professional joins your team and works to your goals and KPIs." },
    { problem: "Remote hires arrive without AI skills", answer: "Every hire completes Institute of Sales Professionals (ISP) and CPD-accredited AI training before day one." },
  ],
};

/** Ramp-up timeline. Restates existing commitments only. */
export const timeline = {
  headline: "Shortlist in a day. Working in about two weeks.",
  steps: [
    { when: "Day 1", what: "Assessment call: your goals, tools and the role." },
    { when: "Within 24 hours", what: "A pre-assessed shortlist, scored on the C6 Standard." },
    { when: "Week 1", what: "You interview and choose. Nobody starts without your approval." },
    { when: "Week 2", what: "Training on your tools and AI policies, then day one." },
    { when: "Months 1 to 3", what: "Low-risk pilot with regular reviews. Then month to month." },
  ],
};

export const howItWorks = {
  eyebrow: "How C6 works",
  steps: [
    { title: "Understand", body: "Your business goals, systems and ways of working." },
    { title: "Source and assess", body: "Against the C6 Standard and your role." },
    { title: "Prepare", body: "Client-specific training before day one." },
    { title: "Integrate", body: "Into your team, tools and rhythms." },
    { title: "Develop and review", body: "Ongoing training, feedback and reviews." },
  ],
  trainingNote: "Pre-deployment training can cover your CRM, products, market, workflows, tools and AI and security policies, subject to agreed scope.",
};

export const retention = {
  eyebrow: "Why your hires stay",
  headline: "Built for performance.",
  headlineAccent: "Designed for retention.",
  body: "Great teams are built through trust, development, opportunity and belonging. C6 is building a model where professionals grow alongside their clients through mentorship, continuous learning and meaningful career pathways.",
  points: [
    { title: "Accredited AI training", body: "ISP and CPD-accredited AI training, plus practitioners who do the job every day." },
    { title: "Mentors on call", body: "Your hire can reach C6 trainers and experts for advice when they need it." },
    { title: "A real community", body: "Peers in similar roles, sharing what works. Nobody figures it out alone." },
    { title: "Room to grow", body: "Clear progression and ongoing upskilling, so great people grow with your business." },
  ],
  // Operational commitments: publish only once each is established (APPROVED_DELIVERY).
  oversightTitle: "Operational oversight",
  oversight: [
    "Documented SOPs for every role",
    "KPIs agreed with you up front",
    "Regular performance reviews",
    "Absence and holiday planning",
    "Turnkey legal and compliance, handled end to end by C6",
    "Office or remote workspace, with secure devices and access",
    "Fair replacement and continuity processes",
  ],
};

/** Pricing and terms. Jack asked to publish these (20 Dec 2026), matching the market leader. */
export const pricing = {
  eyebrow: "Pricing",
  headline: "One simple monthly price.",
  intro: "One monthly fee per full-time professional, with everything below included.",
  from: "£2,400", // UK price; other regions in src/lib/regions.ts
  unit: "per month, per full-time professional",
  fromNote: "Final price depends on role and seniority. We confirm it in your assessment call.",
  includes: [
    "Sourcing, assessment and a shortlist in 24 hours",
    "Turnkey legal and compliance: employment contracts, payroll, tax and local compliance in Sri Lanka",
    "Workspace and hardware: an office desk or a fully equipped remote setup, with a business laptop and the kit each role needs",
    "Onboarding and role training before day one",
    "Ongoing ISP and CPD-accredited AI training",
    "A dedicated C6 partner and regular check-ins",
    "UK working-day alignment",
  ],
  terms: [
    { title: "3-month low-risk pilot", body: "See results before you commit. Start with a 3-month pilot, then it’s month to month, with no long lock-in." },
    { title: "6-month replacement guarantee", body: "Not the right fit in your first 6 months? We find you a replacement at no extra cost." },
    { title: "Start in about 2 weeks", body: "Shortlist in 24 hours. Your new hire typically starts within 2 weeks." },
  ],
  cta: "Book free assessment",
};

// Industries Jack listed (20 Dec 2026). The "help" lines are draft examples of
// where C6 talent fits, not client claims.
/**
 * Sample shortlist scorecards. ILLUSTRATIVE ONLY: not real candidates. They show
 * the format and calibre of a C6 shortlist, and are labelled as examples.
 */
export const profiles = {
  eyebrow: "What your shortlist looks like",
  headline: "Assessed. AI-fluent. Ready.",
  intro: "Every shortlist profile shows how a candidate performed against the C6 Standard, so you interview fewer people and decide faster.",
  label: "Sample scorecard",
  note: "Sample scorecards showing the format each client receives. Experience, scores, strengths and tools are illustrative, not a real candidate's assessment.",
  // Real C6 professionals (Jack, 24 Dec 2026). No names, roles or scores attached until Jack supplies real details.
  people: {
    heading: "The people behind C6",
    // Names and titles approved by the three people (Jack, 24 Dec 2026). Names are changed for privacy.
    // Keep them out of llms.txt and JSON-LD, and never next to the sample scorecards.
    photos: [
      { src: "/people/gtm-engineer.webp", name: "Daniel Perera", role: "GTM engineer" },
      { src: "/people/ai-operations.webp", name: "Natasha Fernando", role: "AI operations specialist" },
      { src: "/people/data-engineer.webp", name: "Ryan de Silva", role: "Data engineer" },
    ],
    privacy: "Names changed for privacy.",
  },
  items: [
    { role: "GTM engineer", focus: "Revenue automation and outbound systems", experience: "3+ years building outbound for B2B teams", english: "Fluent, business-level", tools: ["Clay", "HubSpot", "LinkedIn Sales Navigator", "n8n", "Claude"], strengths: ["Builds AI-assisted prospect research", "Automates outbound sequences end to end", "Keeps CRM data clean and reportable"], standard: [5, 5, 4, 5, 5, 4] },
    { role: "AI operations specialist", focus: "Process automation and reporting", experience: "3+ years in operations and automation", english: "Fluent, business-level", tools: ["Claude", "ChatGPT", "n8n", "Notion", "Slack"], strengths: ["Maps and automates recurring tasks", "Builds live reporting dashboards", "Writes clear SOPs and trains teams"], standard: [5, 5, 5, 5, 4, 5] },
    { role: "Data engineer", focus: "Data infrastructure and workflows", experience: "3+ years building data pipelines", english: "Fluent, business-level", tools: ["Python", "SQL", "dbt", "Google Cloud", "ChatGPT"], strengths: ["Designs reliable data pipelines", "Connects CRM, finance and product data", "Documents every workflow"], standard: [5, 5, 4, 5, 5, 5] },
  ],
};

/**
 * How C6 could work for typical clients (Jack, 24 Dec 2026: no "example scenario" labels). Not real clients,
 * people or results. They show how a C6 engagement could be set up, and what
 * success would be measured against. Labelled on the page as examples.
 */
/**
 * Real result, from Jack's LinkedIn post (Dec 2026). Delivered by Entr Tech students,
 * so it is credited to the founding training arm, not to C6.
 */
export const caseStudy = {
  label: "Case study",
  tag: "Y Combinator-backed startup",
  headline: "27 SDRs placed in 48 hours.",
  body: "Students from our founding training arm joined a Y Combinator-backed startup as fractional SDRs and interns. One booked a meeting within 2 hours of starting.",
  stats: [
    { value: "70", label: "qualified meetings booked" },
    { value: "$1.9m", label: "revenue pipeline created" },
    { value: "48 hrs", label: "from brief to hire" },
  ],
  note: "Results delivered in under 30 days by students of our founding training arm.",
};

export const scenarios = {
  eyebrow: "In practice",
  headline: "How C6 could work for you.",
  intro: "Four common situations, and how we would set up your team.",
  note: "How we would set up your team. Your plan, timings and outcomes depend on your business.",
  items: [
    {
      industry: "UK B2B SaaS",
      company: "For a UK SaaS company at Series A",
      challenge: "If your founders still run most sales calls, pipeline is patchy and a UK SDR team is beyond your budget.",
      team: ["GTM engineer", "2 × SDR"],
      plan: [
        "Your GTM engineer would build AI-assisted prospect research and enrichment in your CRM.",
        "Your SDRs would run personalised outbound on LinkedIn and email, inside UK hours.",
        "You would review pipeline weekly, with C6 managing performance.",
      ],
      measures: ["Qualified meetings booked per month", "Founder hours back on closing", "Cost per meeting against a UK hire"],
    },
    {
      industry: "Fintech",
      company: "For a UK fintech scaling after a funding round",
      challenge: "If customer onboarding checks are backing up and your operations team spends its day on manual data entry.",
      team: ["AI operations specialist", "Data engineer"],
      plan: [
        "Your AI operations specialist would map the onboarding workflow and automate the repeat steps.",
        "Your data engineer would clean up reporting so your team sees the backlog in one place.",
        "All work would stay within your own systems, data and compliance policies.",
      ],
      measures: ["Onboarding time per customer", "Backlog size each week", "Hours of manual work removed"],
    },
    {
      industry: "Cyber security",
      company: "For a UK managed security provider",
      challenge: "If your clients want round-the-clock monitoring and UK night shifts are hard to staff and keep.",
      team: ["2 × SOC analyst", "Cloud security engineer"],
      plan: [
        "Your SOC analysts would cover the overnight UK window from Sri Lanka’s daytime.",
        "Your cloud security engineer would tune alert rules to cut noise for the whole team.",
        "Each shift change would come with handover notes, written with AI and checked by the analyst.",
      ],
      measures: ["Overnight coverage hours", "Alert response times", "False positives per week"],
    },
    {
      industry: "Construction",
      company: "For a family-owned UK contractor",
      challenge: "If your project managers lose hours every week to tenders, reports and paperwork, and no one in-house knows how to use AI.",
      team: ["AI-powered executive assistant", "AI operations specialist"],
      plan: [
        "Your executive assistant would take on the directors’ inboxes, diaries and meeting follow-ups.",
        "Your AI operations specialist would build templates for tenders and site reports, and train staff on approved tools.",
        "A simple monthly report would show the time saved and what to automate next.",
      ],
      measures: ["Hours per tender", "Reports delivered on time", "Staff using AI tools each week"],
    },
  ],
};

/** Approved testimonials only. Each quote here was approved by the person named. */
export const testimonials = [
  {
    quote: "C6 is the team I’d want building my own go-to-market. AI-trained, properly managed, and working our hours from day one.",
    name: "Krish",
    title: "Founder and CTO, Genie AI Labs",
  },
];

export const storyPhotos = {
  caption: "Our team and talent community in Colombo, Sri Lanka.",
  items: [
    { src: "/story/procession.webp", alt: "The team walks in with traditional Kandyan drummers, wearing orchid garlands" },
    { src: "/story/lamp.webp", alt: "Lighting the traditional oil lamp to open the event" },
    { src: "/story/opening.webp", alt: "Guests light the oil lamp together at the opening ceremony" },
    { src: "/story/auditorium.webp", alt: "Talent community members standing in the auditorium" },
    { src: "/story/welcome.webp", alt: "Hosts in black with orchid garlands waiting to welcome guests" },
  ],
};

/** Conversion copy. Only real commitments: no fake urgency or scarcity. All CTAs go to the assessment form. */
/** "Sound familiar?": common AI blockers, each paired with the C6 role that fixes it. */
export const blockers = {
  eyebrow: "Sound familiar?",
  headline: "AI stalls for human reasons.",
  intro: "The tools are ready. What’s usually missing is the person who makes them work. Here’s what we hear most, and who fixes it.",
  fixLabel: "The fix",
  // The first `shown` items are visible; the rest sit behind "See more" (Jack, 24 Dec 2026) but stay in the HTML.
  shown: 3,
  more: "See 3 more",
  less: "Show fewer",
  items: [
    { blocker: "Our AI pilots never leave the pilot.", fix: "An AI engineer who turns proofs of concept into workflows your team uses every day.", role: "AI engineer", slug: "hire-an-ai-engineer" },
    { blocker: "We bought the tools. Nobody uses them.", fix: "An AI operations specialist who embeds them in real processes and trains the team.", role: "AI operations", slug: "hire-an-ai-operations-specialist" },
    { blocker: "Pipeline still depends on the founder.", fix: "A GTM engineer and SDRs who build AI-assisted outbound that runs without you.", role: "GTM engineer", slug: "hire-a-gtm-engineer" },
    { blocker: "Leadership is too busy to lead the change.", fix: "A chief of staff or AI-powered EA who takes the admin off leaders’ plates.", role: "Chief of staff", slug: "hire-a-chief-of-staff" },
    { blocker: "Our data is too messy for AI to use.", fix: "A data engineer who cleans, connects and structures it so AI can do its job.", role: "Data engineer", slug: "hire-a-data-engineer" },
    { blocker: "Security worries stop every AI idea.", fix: "SOC analysts and cloud security engineers who make adoption safe, not slow.", role: "Cloud security", slug: "hire-a-cloud-security-engineer" },
  ],
};

/** AI readiness quiz: five questions, four levels, suggested roles. Scores 0–3 per answer. */
// AI readiness check v2 (24 Dec 2026, approved by Jack): 8 scored questions in
// 4 areas (each 0-6, total 24), then an unscored goal question that picks the
// second role. The result shows at once, with no email gate.
export const readiness = {
  eyebrow: "AI readiness check",
  headline: "How AI-ready is your team?",
  intro: "Nine quick questions. See your level, the one thing slowing you down, and who could fix it. No email needed.",
  start: "Start the check",
  minutes: "Takes about two minutes",
  areas: ["People", "Workflows", "Data and safeguards", "Ownership"] as const,
  /** Ties for the weakest area go to the first in this order. */
  tieOrder: ["Ownership", "People", "Workflows", "Data and safeguards"] as const,
  questions: [
    { area: "People", q: "Think of last week. Who on your team used AI for real work?", options: ["Nobody I know of", "One or two keen people", "Most of one team", "People in every team"] },
    { area: "People", q: "How do your people learn to use AI well?", options: ["They don’t, yet", "They teach themselves", "We’ve run some training", "Hands-on training for each role"] },
    { area: "Workflows", q: "Where does AI do its work?", options: ["It doesn’t yet", "In a chat window, copied across by hand", "Inside a few of our tools", "Inside most tools, passing work between them"] },
    { area: "Workflows", q: "What happened to your last AI pilot?", options: ["We haven’t run one", "It stalled", "One team uses it every week", "It runs across the business"] },
    { area: "Data and safeguards", q: "If AI needed your customer data today, what would it find?", options: ["Spreadsheets and inboxes", "Several systems that don’t match", "Mostly clean, partly connected", "Clean, connected and access-controlled"] },
    { area: "Data and safeguards", q: "Do people know what they can and can’t put into AI tools?", options: ["We’ve never said", "There’s a document somewhere", "Most people know the rules", "They know, and our tools enforce it"] },
    { area: "Ownership", q: "Who gets asked when AI needs a decision?", options: ["No one", "Whoever is keenest", "A named lead, alongside their main job", "Someone whose job it is"] },
    { area: "Ownership", q: "How is AI planned and paid for?", options: ["It isn’t", "Case by case", "There’s a budget", "A budget and roadmap, tied to results"] },
  ],
  goal: {
    q: "If you could hand one thing over next month, what would it be?",
    options: [
      { label: "Finding and winning customers", role: "GTM engineer", slug: "hire-a-gtm-engineer" },
      { label: "Reporting, admin and handovers", role: "RevOps specialist", slug: "hire-a-revops-specialist" },
      { label: "My own diary, inbox and follow-ups", role: "Chief of staff", slug: "hire-a-chief-of-staff" },
      { label: "Building AI into our product or service", role: "Forward deployed engineer", slug: "hire-a-forward-deployed-engineer" },
    ],
  },
  levels: [
    { name: "Exploring", summary: "You know AI matters, but it isn’t part of the work yet. The fastest win is a person who brings practical AI into the day-to-day and shows the team what good looks like." },
    { name: "Experimenting", summary: "There’s energy and a few pilots, but little has stuck. You need someone who owns adoption and turns experiments into workflows people actually use." },
    { name: "Embedding", summary: "AI is working in parts of the business. Now it’s about scale: putting AI-fluent people into revenue, operations and data so the gains compound." },
    { name: "Multiplying", summary: "AI is part of how you operate. The constraint is capacity. Add AI-native builders and operators to ship faster than competitors can hire." },
  ],
  fixes: {
    Ownership: { text: "AI is happening around the edges because nobody is paid to make it happen. Give it an owner and the rest gets easier.", role: "AI operations specialist", slug: "hire-an-ai-operations-specialist" },
    People: { text: "The tools are there, but the habit isn’t. One AI-trained person working inside the team shows everyone else what good looks like.", role: "AI-powered executive assistant", slug: "hire-an-ai-executive-assistant" },
    Workflows: { text: "People are using AI, then copying and pasting the results. The gain comes when it’s built into the tools where work already happens.", role: "AI engineer", slug: "hire-an-ai-engineer" },
    "Data and safeguards": { text: "AI is only as useful as what it can safely reach. Sort the data and the rules now, and every later project moves faster.", role: "Data engineer", slug: "hire-a-data-engineer" },
  },
  allStrong: "No weak spots here. Your limit now is capacity.",
  resultLabel: "Your level",
  areasLabel: "By area",
  fixLabel: "Fix this first",
  rolesLabel: "Who could fix it",
  cta: "Get my AI roadmap",
  ctaNote: "Free assessment call. We’ll bring your result, so you won’t have to repeat yourself.",
  carryNote: "Your level, the area to fix first and your next role are added to the enquiry form, where you can remove them. Nothing is sent unless you submit the form.",
  retake: "Retake the check",
  note: "A quick self-assessment to start a conversation, not a formal audit.",
};

export const ctas = {
  sticky: { label: "Book free assessment", note: "Free call. Shortlist in 24 hours." },
  afterCoverage: { line: "Need cover in your time zone? We’ll map the right model with you.", cta: "Book free assessment" },
  afterProfiles: { line: "Want a shortlist like this in 24 hours?", cta: "Book free assessment" },
  afterScenarios: { line: "Sound like your business? Let’s map your scenario.", cta: "Book free assessment" },
  afterStory: { line: "Ready to build your team in Sri Lanka?", cta: "Book free assessment" },
  afterFaq: { line: "Still have questions? Ask us on a free call.", cta: "Book free assessment" },
  explainerLabel: "How C6 works, in 34 seconds",
};

/**
 * 2027 New Year offer, approved by Jack 24 Dec 2026 ("Yes offer first month free
 * and have a cta as 2027 new year offer"). Conditions must show wherever it appears.
 * No countdown or places-left figure: we have no real count. Set `ends` once Jack
 * confirms an end date (e.g. "31 January 2027"); set `live` to false to withdraw it.
 */
export const offer = {
  live: true,
  name: "2027 New Year offer",
  headline: "Your first month free.",
  terms: "For our first 10 new clients of 2027, on a 3-month pilot.",
  stripName: "New Year offer",
  strip: "first month free for our first 10 new clients of 2027, on a 3-month pilot. Ends 31 January 2027.",
  stripCta: "Claim it",
  cta: "Claim your free month",
  formNote: "You're claiming the 2027 New Year offer: first month free for our first 10 new clients of 2027, on a 3-month pilot. Ends 31 January 2027.",
  ends: "31 January 2027", // Jack agreed 24 Dec 2026
  /** End of 31 Jan 2027, UK time (GMT). The offer hides itself after this. */
  endsAt: "2027-02-01T00:00:00Z",
};

/** Whether the New Year offer is still running at the given time. */
export function offerLive(now: number = Date.now()) {
  return offer.live && now < Date.parse(offer.endsAt);
}

export const riskReversal = {
  eyebrow: "Low risk, by design",
  headline: "Try C6 without the hiring risk.",
  body: "Start with one professional on a 3-month pilot. If they’re not the right fit, we replace them. Month to month after the pilot.",
  cta: "Book free assessment",
  points: [
    { title: "3-month pilot", body: "Prove the value before you commit long term." },
    { title: "6-month replacement guarantee", body: "Not the right fit in the first 6 months? We find a replacement at no extra cost." },
    { title: "Shortlist in 24 hours", body: "Assessed, AI-trained candidates, fast." },
  ],
};

/** Shown beside the enquiry form. */
export const formTrust = [
  "Free, no-obligation assessment call",
  "Shortlist within 24 hours of your brief",
  "3-month pilot and 6-month replacement guarantee",
];

export const industries = {
  eyebrow: "Industries we serve",
  headline: "Intelligence belongs in every industry.",
  body: "Any established business can become a tech business. It starts with the right people. We work with fast-moving tech teams and with traditional industries that have been underserved by AI so far.",
  groups: [
    {
      title: "Technology",
      items: [
        { name: "SaaS", help: "SDRs, RevOps and GTM engineers to grow pipeline without growing UK headcount." },
        { name: "Fintech", help: "Operations, onboarding and data roles that keep pace with regulated growth." },
        { name: "Cyber security", help: "SOC analysts and cloud security engineers to extend monitoring coverage." },
        { name: "Education", help: "Admissions, learner support and marketing teams, with AI doing the admin." },
      ],
    },
    {
      title: "Traditional industries",
      // Wording agreed with Jack, 24 Dec 2026.
      lead: {
        heading: "Built on bricks and mortar. Ready for the digital world.",
        body: "AI is reaching every industry. We help physical businesses go digital and become tech businesses in their own right.",
      },
      items: [
        { name: "Healthcare", help: "Scheduling, patient admin and reporting support, within your data policies." },
        { name: "Manufacturing", help: "Procurement coordination, order processing and sales support." },
        { name: "Construction", help: "Tender research, project coordination and document control." },
        { name: "Agriculture", help: "Supply chain admin, reporting and outbound to new buyers." },
        { name: "Logistics and supply chain", help: "Track-and-trace, customer updates and operations reporting." },
      ],
    },
  ],
  alsoLabel: "Also",
  also: ["E-commerce and retail", "Chemicals", "Professional services", "Financial services", "Private equity portfolio companies"],
};

export const solutions = {
  eyebrow: "Solutions",
  headline: "Build the capabilities your business needs next.",
  body: "C6 Talent connects you with assessed professionals who can work as an extension of your team. Our approach starts with your objectives, systems and working practices, not simply a job description.",
  // Role areas and role names are from the brief. The one-line role descriptions
  // ("line") and area summaries are DRAFT copy added for the roles showcase:
  // they describe what each role does, make no delivery claims, and need approval.
  // These are capability areas C6 places, not current vacancies.
  areas: [
    {
      title: "Revenue & GTM",
      summary: "Pipeline, customers and the systems behind growth.",
      roles: [
        { name: "GTM engineer", line: "Go-to-market engineer: builds the AI tools, automations and data that help your sales team find and win more customers." },
        { name: "GTM associate", line: "Go-to-market associate: runs sales and marketing campaigns end to end, from research and outreach to data." },
        { name: "SDR", line: "Sales development rep: finds the right prospects and books qualified sales meetings for your team." },
        { name: "RevOps", line: "Revenue operations: keeps your CRM, sales data, reporting and sales processes running smoothly." },
      ],
    },
    {
      title: "AI & growth",
      summary: "Practical AI and automation, applied to real workflows.",
      roles: [
        { name: "AI operations", line: "Puts AI tools to work across day-to-day operations." },
        { name: "Founders associate", line: "Takes on projects across the business alongside founders." },
        { name: "Marketing & growth", line: "Runs campaigns, content and data to drive demand and growth." },
        { name: "AI-powered executive assistant", line: "Owns calendars, inboxes and follow-through, with AI doing the heavy lifting." },
        { name: "Chief of staff", line: "Runs the operating rhythm for leadership: priorities, projects and follow-through across the business." },
      ],
    },
    {
      title: "Technical & project-based",
      summary: "Specialist engineering, security and data talent, for ongoing roles or project-based work.",
      roles: [
        { name: "AI engineer", line: "Designs and builds AI solutions on your systems and data: agents, integrations and LLM-powered tools." },
        { name: "Forward deployed engineer", line: "Embeds with your team to build, integrate and ship AI and software solutions, often project by project." },
        { name: "SOC analysts", line: "Monitors, triages and escalates security events." },
        { name: "Cloud security engineers", line: "Secures cloud infrastructure, identity and configuration." },
        { name: "Data engineers", line: "Builds and maintains reliable data pipelines." },
      ],
      note: "Subject to role-specific availability and assessment.",
    },
  ],
  rolesEyebrow: "Roles we place",
  rolesNote: "Every professional is assessed for practical use of technology, adaptability and learning agility.",
  cta: "Book free assessment",
  developing: "AI workflow solutions (C6 Labs) are a developing capability.",
  developingCta: "Register interest",
};

export const story = {
  eyebrow: "Our story",
  headline: "Greatness knows no geography.",
  chapters: [
    {
      year: "2,000+ yrs",
      title: "An island built on trade",
      paragraphs: [
        "For more than two thousand years, ships crossing the Indian Ocean stopped at Sri Lanka’s ports, trading spices, gems and ideas long before “global” was a business word. Independent since 1948, the island has come through civil war, the 2004 tsunami and economic crisis, and rebuilt every time.",
      ],
    },
    {
      year: "1996",
      title: "Small island. World champions.",
      paragraphs: [
        "Sri Lanka won the Cricket World Cup in 1996. A small nation competing against established global giants, and winning.",
      ],
    },
    {
      year: "Today",
      title: "Now it’s happening in tech.",
      paragraphs: [
        "Sri Lanka has around 175,000 IT and business-services professionals and 17,000 new tech graduates every year. AI has changed the rules: great people no longer need to move to compete. C6 connects them to the world, trained, managed and AI-ready.",
      ],
    },
  ],
  quote: {
    text: "In 1996, Sri Lanka showed the world that the size of a country doesn’t determine its ability to compete on the global stage. Thirty years later, I believe Sri Lanka has another opportunity to do exactly that - this time in technology, artificial intelligence and international business.",
    by: "Jack Rogers",
    role: "Founder of C6",
  },
  name: {
    eyebrow: "Why C6",
    headline: "Carbon. Element six.",
    body: "C is carbon, and 6 is its atomic number. Carbon is the most adaptable element there is: the backbone of life, and under pressure it becomes diamond. That’s the resilience we see in Sri Lanka, and the standard we hold our people to.",
  },
};

/** Sri Lanka facts for the story section and FAQ. Sourced; re-check yearly. */
export const lankaFacts = {
  title: "Sri Lanka today",
  ties: "A Commonwealth country with long-standing ties to the UK, Sri Lanka uses English widely in business, and many professionals already know UK working culture.",
  items: [
    { value: "97.4%", label: "literacy, one of the highest in South Asia", source: "Census of Population and Housing 2024", href: "https://www.thestar.com.my/aseanplus/aseanplus-news/2026/04/13/sri-lanka039s-overall-literacy-reaches-974-census-shows" },
    { value: "175,000", label: "IT and business-services professionals", source: "SLASSCOM, 2026", href: "https://www.ft.lk/it-telecom-tech/SLASSCOM-reflects-on-a-year-of-creating-opportunities-strengthening-Sri-Lanka-s-knowledge-and-innovation-industry/50-794672" },
    { value: "17,000", label: "new graduates entering the tech workforce each year", source: "SLASSCOM, 2026", href: "https://www.ft.lk/it-telecom-tech/SLASSCOM-reflects-on-a-year-of-creating-opportunities-strengthening-Sri-Lanka-s-knowledge-and-innovation-industry/50-794672" },
  ],
};

// Publish only after founder approval (APPROVED_FOUNDER_NOTE).
export const founder = {
  headline: "A return home. A new beginning.",
  paragraphs: [
    "I lived in Colombo in the 1990s. My career took me into international technology, where I spent a decade building commercial teams and developing talent across global markets. That journey led me to build a training business helping people from different backgrounds access careers in technology.",
    "Returning to Sri Lanka felt like a natural route home. With C6, we are bringing together our training expertise, international industry relationships and the opportunities created by AI. I believe talent is everywhere. Opportunity is not. C6 exists to change that.",
  ],
  signature: "Jack Rogers",
  role: "Founder of C6",
};

export const faq = {
  eyebrow: "FAQ",
  headline: "Questions about AI-enabled teams.",
  items: [
    { q: "How experienced are C6 professionals?", a: "C6 professionals have 3+ years of role-specific experience. On top of that, every hire is assessed against the C6 Standard and completes ISP and CPD-accredited AI training before day one." },
    { q: "Who handles legal and compliance?", a: "We do, end to end. C6 is a turnkey service: we handle employment contracts, payroll, tax and local compliance in Sri Lanka, so you don’t need a local entity, lawyers or a payroll provider. You get one monthly invoice." },
    { q: "Do C6 professionals work from an office or remotely?", a: "Either, whichever suits you. C6 provides the workspace and hardware: a desk in a professional office, or a fully equipped remote setup at home with a business laptop and the equipment the role needs. Devices are set up to your security requirements before day one, and it’s all included in the monthly fee." },
    { q: "Who employs and manages the professional?", a: "C6 handles contracts, payroll and local compliance in Sri Lanka. Day to day, your professional works as part of your team, on your tools and priorities, with a dedicated C6 partner supporting you both." },
    { q: "Can they work UK hours?", a: "Yes. Our standard model is aligned to the UK working day, and we also support teams in the US, Dubai, Singapore and Australia. Early, staggered and extended coverage can also be designed around your needs, subject to staffing and feasibility." },
    { q: "How are English and technical ability assessed?", a: "Every candidate is assessed against the C6 Standard: written and spoken English, a video introduction, practical role and tool-learning tasks, AI fluency and interviews. You then meet a shortlist." },
    { q: "How is confidential data protected?", a: "We agree devices, access and data-handling rules with you before work begins, and professionals work within your security and AI policies. Tell us your requirements and we’ll walk you through how we’d meet them." },
    { q: "What happens if a hire is not the right fit?", a: "Every engagement starts with a 3-month pilot. If it isn’t working, tell your C6 partner. Every hire comes with a 6-month replacement guarantee: we find you a replacement at no extra cost." },
    { q: "How does training work?", a: "Every professional completes Institute of Sales Professionals (ISP) and CPD-accredited AI training and learns to use tools like ChatGPT, Claude, Gemini and Grok in their role. Before day one we also train them on your CRM, products, workflows and policies, as agreed with you." },
    { q: "What are the commercial arrangements?", a: "One monthly fee per full-time professional, from £2,400 in the UK ($3,000 in the US, AED 11,000 in Dubai, A$4,600 in Australia; Singapore businesses are quoted in US dollars) depending on role and seniority. It covers recruitment, contracts, payroll, onboarding and ongoing training. After the 3-month pilot it runs month to month. We’ll confirm everything in writing before you start." },
    // AI, SEO and GEO questions added 20 Dec 2026. Answers only restate what the site already commits to.
    { q: "What is AI-enabled talent?", a: "AI-enabled talent are professionals trained to use AI tools such as ChatGPT, Claude, Gemini and Grok, plus workflow automation, in their everyday work. At C6, every hire completes ISP and CPD-accredited AI training, so they research, write, analyse and automate faster, with human judgement on every output." },
    { q: "How do I hire AI-trained remote staff for my business?", a: "Book a complimentary workforce and AI assessment. We define the role and outcomes with you, send a pre-assessed shortlist within 24 hours, train your hire on your tools and AI policies, and most hires start within about 2 weeks. C6 handles contracts, payroll and ongoing upskilling." },
    { q: "How much does offshore AI talent cost compared with a UK hire?", a: "C6 professionals start from £2,400 a month in the UK ($3,000 in the US, AED 11,000 in Dubai, A$4,600 in Australia, and US dollars for Singapore), covering recruitment, contracts, payroll, onboarding and AI training. Use the ROI calculator on this page to compare that with your current cost per hire." },
    { q: "Can AI-enabled talent increase revenue per head?", a: "It can. PwC’s 2025 Global AI Jobs Barometer revenue per employee grew 27% in the industries most exposed to AI, against 9% in the least exposed. Our ROI calculator starts with your cost saving, and you can add your own estimate of an AI uplift. These are projections, not guarantees." },
    { q: "Why hire from Sri Lanka instead of India or the Philippines?", a: "Sri Lanka has one of the highest literacy rates in South Asia (97.4% in the 2024 census), around 175,000 IT and business-services professionals and about 17,000 new graduates entering the workforce each year (SLASSCOM). As a Commonwealth country with long-standing ties to the UK, English is widely used in business and many professionals know UK working culture. Add a time zone that suits the UK, Europe, the Middle East, Singapore and Australia, and C6’s accredited AI training and full management, and you get AI-enabled output rather than just lower-cost headcount." },
    { q: "Is Sri Lanka a good place to find AI and tech talent?", a: "Yes. Sri Lanka’s IT and business-services industry employs around 175,000 professionals across more than 680 companies, with about 17,000 graduates joining each year (SLASSCOM, 2026). Literacy is 97.4% and digital literacy 67.6% (Census of Population and Housing 2024). C6 adds ISP and CPD-accredited AI training on top." },
    { q: "Which AI tools will my C6 professional use?", a: "They are trained on leading AI assistants including ChatGPT, Claude, Gemini and Grok, and on automation across tools like your CRM. They only use the AI tools and data you approve, in line with your security and AI policies." },
    { q: "We’re not a tech company. Can C6 help us adopt AI?", a: "Yes. We work with SaaS, fintech, cyber and education businesses, and with traditional industries such as healthcare, manufacturing, construction, agriculture and logistics. Our talent brings practical AI skills to everyday work like reporting, admin, sales and customer operations." },
    { q: "What’s the difference between C6 Talent and C6 Labs?", a: "C6 Talent is available now: dedicated, AI-enabled professionals embedded in your team and fully managed by C6, from one hire to a whole team. C6 Labs is in development, for AI workflow engineering and automation projects. You can register interest." },
    { q: "Do you work with businesses outside the UK?", a: "Yes. As well as the UK, we support businesses in the United States, Dubai, Singapore and Australia, with coverage designed around your local working day." },
    { q: "Is my C6 professional dedicated to my business?", a: "Yes. With C6 Talent you get a dedicated, full-time professional embedded in your team, working on your priorities and tools every day." },
    { offer: true, q: "Is there a free first month?", a: "Yes, until 31 January 2027. Our 2027 New Year offer gives your first month free if you are one of our first 10 new clients of 2027, on a 3-month pilot. After the pilot it runs month to month. We confirm the terms in writing before you start." },
    { q: "Is there a long-term contract?", a: "No long lock-in. Every engagement starts with a 3-month pilot and then runs month to month." },
    { q: "How many people can C6 help me hire?", a: "From a single hire to a whole team. Every C6 professional is fully managed by us, however many you hire." },
    { q: "Can they use our CRM and tools?", a: "Yes. They’re trained on common tools such as Salesforce, HubSpot, Slack and LinkedIn Sales Navigator, and before day one we train them on your specific CRM, workflows and AI policies." },
    { q: "Are C6 professionals people or AI?", a: "People. Every C6 professional is a real, assessed human who uses AI to work faster. AI drafts and automates; your professional reviews, decides and owns the result." },
    { q: "What do I need to do to get started?", a: "One assessment call to share your goals, then interviews with your shortlist and access to your tools for your chosen hire. C6 handles sourcing, contracts, payroll, onboarding and training." },
    { q: "How is C6 different from a recruitment agency or outsourcing firm?", a: "A recruitment agency finds a candidate and leaves. A traditional outsourcer sells hours. C6 assesses, trains and manages AI-enabled professionals who become part of your team, with ongoing upskilling, a C6 partner and a focus on outcomes." },
    { q: "How do you make sure candidates are high quality?", a: "Every candidate is assessed against the C6 Standard, including timed role simulations, AI fluency and English, before you meet them. You also have a 3-month pilot and a 6-month replacement guarantee." },
    { q: "Can C6 support businesses in Singapore?", a: "Yes. Sri Lanka is 2 hours 30 minutes behind Singapore, so a C6 professional’s working day overlaps most of yours, making real-time collaboration easy. Singapore engagements are quoted in US dollars, from $3,000 a month. Book an assessment and we’ll confirm the details." },
  ],
};

export const employerClose = {
  eyebrow: "Book your assessment",
  headline: "Build your team.",
  headlineAccent: "We’ll handle the rest.",
  body: "Tell us about your business challenge or the capability you need. We’ll explore talent requirements, operational bottlenecks, automation opportunities and coverage with you, free of charge.",
  submit: "Book your assessment",
  success: "Thank you. We’ve received your request and will be in touch to arrange your assessment.",
  successBooking: "Prefer to pick a time now? Choose a slot for your assessment call.",
  bookingCta: "Choose a time",
};

export const talent = {
  eyebrow: "Careers at C6",
  headline: "Born here. Built for the world.",
  subhead: "You shouldn’t have to leave Sri Lanka to build an extraordinary international career. Work with ambitious global businesses, master emerging technology and build a career without borders.",
  futureHeadline: "Don’t fear the future. Build it.",
  futureBody: "AI should expand human potential, not diminish it. C6 is building a community of professionals who embrace change, take ownership and continuously develop.",
  ambitionsIntro: "What we’re building for our people",
  ambitions: ["International exposure", "Competitive compensation", "Mentoring", "Progression", "Stability", "Community"],
  ambitionsNote: "These are our ambitions. Actual pay, benefits and terms are set out in each offer of employment.",
  intro: [
    "C6 is building a selective network of ambitious Sri Lankan professionals who want to work internationally, embrace technology and build extraordinary careers.",
    "Develop your capabilities through Institute of Sales Professionals (ISP) and CPD-accredited AI training, build real AI fluency and do meaningful work for international businesses.",
  ],
  qualitiesIntro: "We look for",
  qualities: ["Curiosity", "Ownership", "Communication", "Learning agility", "Resilience", "Resourcefulness", "Role-specific capability"],
  processIntro: "Our selection process may include",
  rolesEyebrow: "Roles we’re building for",
  rolesHeadline: "Where your career could go.",
  rolesNote: "These are role areas, not current vacancies. Opportunities depend on employer demand and assessment.",
  process: ["Written and spoken English", "A video introduction", "Practical role and tool-learning tasks", "Interviews"],
  cta: "Apply to C6",
  ctaSecondary: "Join the talent network",
  submit: "Apply to C6",
  success: "Thank you for applying. We’ll review your application and contact suitable candidates about next steps.",
  disclaimer: "Joining the talent network does not guarantee employment or placement.",
};

export const footer = {
  line: "C6. Intelligence Multiplied.",
  links: { employer: "Book your assessment", careers: "Careers", privacy: "Privacy" },
};

/**
 * Logo wall (supplied by Jack, Dec 2026), shown as text wordmarks. Jack asked
 * (20 Dec) to remove every training-partner mention but keep the logos, and to
 * add RealGenie and Genie AI Labs. Caption awaiting Jack's choice.
 */
export const alumni = {
  eyebrow: "Where our people have worked",
  // Main proof heading (Jack, 24 Dec 2026: "highlight this as the main point", "people" not "network").
  // Checked 21 Dec 2026 against public funding records: Deel (a16z, Y Combinator), Sentry (Accel), Rubrik (Lightspeed).
  headline: "Our people have worked at companies backed by",
  investors: "a16z, Accel, Lightspeed and Y Combinator.",
  note: "",
  // Jack owns the training business that holds these (confirmed 20 Dec 2026);
  // worded so C6 itself doesn't claim the partnership or the backing.
  /** Shown under the badges so the Salesforce badge stays accurate: the status is held by the founder’s training company, not C6 itself. */
  cpdNote: "CPD-accredited AI training, delivered by our CPD-accredited training partner.",
  credentialsNote: "*Partner status held by our founding training arm, which trains C6 professionals.",
  credentials: ["CPD-accredited AI training", "Gold Standard Salesforce Trailhead Partner*", "Founding team backed by Virgin StartUp"],
  companies: [
    "RealGenie", "Genie AI Labs", "Oracle", "The Estée Lauder Companies", "Accor", "AlphaSense", "Retool", "LUX Resorts & Hotels", "Light AI", "Deel", "ContractPodAi", "Salesforce", "ZoomInfo", "UpSlide", "Dojo", "BrightEdge",
    "Wellhub", "Contentful", "Tenable", "Nokia", "Sitecore", "Anaplan", "HubSpot", "Vertice",
    "IRIS", "Coveo", "Gartner", "Cision", "S&P Global", "Klaviyo", "Varonis", "Rubrik", "Odoo", "BT Group",
    // Added 20 Dec 2026 from the employer success stories on Jack's training site.
    "Easygenerator", "Commusoft", "InPost", "Global Lingo", "Tipalti", "Bechtle", "Flex Legal", "Speechmatics",
    "Careem", "Sentry", "Backstop Solutions", "CloudPay", "iDeals",
  ],
  /** Brand colours shown on hover (only where well known); others light up in C6 green. */
  /**
   * Brand colours for each name on the wall, tuned to read on the dark tiles
   * (very dark brand colours are lightened). Names whose brand mark is black,
   * or whose colour we haven't confirmed, show in chalk white.
   */
  hoverColours: {
    Oracle: "#FF3B30", Salesforce: "#00A1E0", HubSpot: "#FF7A59", Nokia: "#4F8EF7", "BT Group": "#A36BFF",
    "S&P Global": "#FF3B3B", Odoo: "#C79BC0", InPost: "#FFCD00", Careem: "#37B44E", Tenable: "#00B1E1",
    "Genie AI Labs": "#8FF903", RealGenie: "#8FF903",
    Accor: "#C9A86A", AlphaSense: "#4D8BFF", Deel: "#5B8CFF", ZoomInfo: "#FF4D5E", BrightEdge: "#F7941D",
    Wellhub: "#FF4F8B", Contentful: "#4A90E2", Sitecore: "#FF4B4B", Anaplan: "#4C8DFF", Coveo: "#F05245",
    Gartner: "#4F8CDB", Varonis: "#F26B21", Rubrik: "#17C8B4", Bechtle: "#3D8EDB", Sentry: "#A491FF",
  } as Record<string, string>,
};

/** FAQ items to show now: the offer question drops out once the offer ends. */
export function faqItems(now: number = Date.now()) {
  return faq.items.filter((f) => !("offer" in f && f.offer) || offerLive(now));
}

/** The FAQ questions shown on the homepage; the full list is on /how-it-works. */
export const homeFaq = [
  "How is C6 different from a recruitment agency or outsourcing firm?",
  "What are the commercial arrangements?",
  "What happens if a hire is not the right fit?",
  "Who employs and manages the professional?",
  "Can they work UK hours?",
  "Is there a free first month?",
];

export function homeFaqItems(now: number = Date.now()) {
  return faqItems(now).filter((f) => homeFaq.includes(f.q));
}

/** Short homepage versions of sections that now have their own pages (Jack, 24 Dec 2026). */
export const teasers = {
  story: { eyebrow: "Our story", headline: "Greatness knows no geography.", cta: "Read our story", href: "/our-story" },
  industries: { eyebrow: "Industries we serve", cta: "See industries and how C6 could work for you", href: "/industries" },
  howItWorks: { eyebrow: "How it works", headline: "From brief to working professional in about two weeks.", body: "See how we assess, train and manage every C6 professional, the AI tools they use, how coverage works across time zones, and what you could save.", cta: "See how it works", href: "/how-it-works" },
  faqMore: "See all questions",
};
