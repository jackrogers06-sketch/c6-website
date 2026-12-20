/**
 * All public copy in one place, taken from the approved brief (December 2026).
 * Import only from server components so commercial copy is not shipped in
 * client JavaScript while the site is in stealth mode.
 */

export const brand = {
  name: "C6",
  tagline: "Intelligence Multiplied.",
  poweredBy: "Powered by Entr Tech",
};

export const seo = {
  title: "C6 | AI-Native Global Talent & Intelligent Teams",
  description: "Build smarter teams with assessed global talent, professional development and AI enablement.",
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
    { label: "How hiring works", href: "#how" },
    { label: "Support", href: "#support" },
    { label: "Our story", href: "#story" },
    { label: "Careers", href: "/talent" },
  ],
  cta: "Build your team",
};

/**
 * Figures from the updated page design (December 2026) that C6 still has to
 * confirm. While null they render as visible "[X]" placeholders in the preview
 * and must be set (or the line removed) before SITE_MODE=commercial.
 */
export const claims = {
  shortlistDays: null as string | null, // e.g. "10"
  startWeeks: null as string | null, // e.g. "3–4"
  replacementPromise: null as string | null, // e.g. "Free replacement within 90 days"
};

// Hero, pillars, hiring process, support and "why C6" follow the updated
// page design Jack supplied (C6 website pages – updated, December 2026).
export const hero = {
  eyebrow: "Sri Lankan talent for UK teams",
  headline: "Intelligence Multiplied.",
  subhead: "Trained, AI-enabled professionals who join your team ready to work, without the hiring headache.",
  body: "You tell us the role. We find, assess, train and onboard the right person, then stay with you both long after day one. One partner, one point of contact, working on UK hours.",
  primaryCta: "Book a discovery call",
  secondaryCta: "See how it works",
  element: { number: "6", symbol: "C", mass: "12.011", name: "Carbon", line: "Under pressure, it becomes diamond." },
};

export const pillars = [
  { title: "One point of contact", body: "A dedicated C6 partner handles everything, from first call to long after your hire starts." },
  { title: "Shortlist in {shortlistDays} days", liveFallback: "A pre-assessed shortlist", body: "Pre-assessed candidates, already tested on practical tasks and AI tools for your kind of role." },
  { title: "Ready from week one", body: "We train your new hire on your tools and workflows before they start, so they add value fast." },
];

export const hiring = {
  eyebrow: "How hiring works",
  headline: "Hiring, made simple.",
  headlineAccent: "From first call to first day.",
  intro: "Most of the work sits with us. Here is what you do, and what we take care of, at each step.",
  steps: [
    { title: "Tell us the role", you: "one 30-minute call about goals, tools and team.", we: "turn it into a clear role profile and skills test." },
    { title: "Meet your shortlist", you: "interview a small, pre-vetted shortlist.", we: "source, assess English, practical tasks and AI fluency." },
    { title: "Onboard with ease", you: "pick your hire and share access to your tools.", we: "handle contracts, set-up and role training before day one." },
    { title: "We stay with you", you: "focus on the work.", we: "regular check-ins, ongoing training and quick help if anything needs fixing." },
  ],
  facts: ["Typical time to start: {startWeeks} weeks", "Aligned to UK working hours", "{replacementPromise}"],
};

export const support = {
  eyebrow: "Why your hires stay",
  headline: "Supported people do better work. So we never leave them on their own.",
  points: [
    { title: "Trained by experts", body: "Development informed by Entr Tech and practitioners who do the job every day." },
    { title: "Mentors on call", body: "Your hire can reach C6 trainers and experts for advice whenever they need it." },
    { title: "A real community", body: "Peers in similar roles, sharing what works. Nobody figures it out alone." },
    { title: "Room to grow", body: "Clear progression and ongoing upskilling, so great people grow with your business." },
  ],
};

export const whyName = {
  eyebrow: "Why we’re called C6",
  headline: "Carbon, the sixth element.",
  headlineAccent: "Pressure makes diamonds.",
  body: "Sri Lanka has been through war, a tsunami and economic crisis, and kept rebuilding every time. That resilience is what you get in our people: calm under pressure, resourceful, and built to last.",
  link: "Read our story",
};

export const closing = {
  headline: "Build your next team.",
  headlineAccent: "We’ll handle the rest.",
  cta: "Book a discovery call",
};

// Previous hero copy (from the original brief), kept for reference/reuse.
export const heroOriginal = {
  eyebrow: "The next generation of global talent",
  subhead: "Build smarter teams with AI-enabled global talent.",
  body: "C6 connects ambitious businesses with exceptional professionals, developed through professional training and equipped to use AI effectively. Starting in Sri Lanka. Built for the world.",
  supporting: ["AI-native talent.", "UK working-day alignment.", "Continuous development."],
  credibility: "Powered by Entr Tech.",
};

export const credibility = {
  headline: "We don’t just find exceptional talent. We develop it.",
  body: "Powered by the training expertise and established technology-industry relationships of Entr Tech, C6 brings together international experience, practical professional development and AI-enabled talent. We understand what ambitious employers expect because developing commercial technology talent is already part of our DNA.",
  // Publish only after approval (APPROVED_PROOF_STRIP). All proof attributed to Entr Tech or the founder.
  proof: [
    { label: "Accredited professional development", source: "Entr Tech" },
    { label: "Graduate career outcomes", source: "Entr Tech" },
    { label: "Established employer relationships", source: "Entr Tech" },
    { label: "A decade of international technology experience", source: "Founder" },
  ],
};

export const solutions = {
  eyebrow: "Solutions",
  headline: "Build the capabilities your business needs next.",
  body: "C6 Talent connects you with assessed professionals who can work as an extension of your team. Our approach starts with your objectives, systems and working practices — not simply a job description.",
  // Role areas and role names are from the brief. The one-line role descriptions
  // ("line") and area summaries are DRAFT copy added for the roles showcase:
  // they describe what each role does, make no delivery claims, and need approval.
  // These are capability areas C6 places, not current vacancies.
  areas: [
    {
      title: "Revenue & GTM",
      summary: "Pipeline, customers and the systems behind growth.",
      roles: [
        { name: "SDR / BDR", line: "Researches accounts and books qualified first conversations." },
        { name: "Account management", line: "Grows and retains relationships with existing customers." },
        { name: "Customer success", line: "Onboards customers and drives adoption and renewal." },
        { name: "RevOps", line: "Keeps CRM data, reporting and revenue processes in order." },
        { name: "GTM engineering", line: "Builds the automations and tooling that power outbound." },
      ],
    },
    {
      title: "AI & growth",
      summary: "Practical AI and automation, applied to real workflows.",
      roles: [
        { name: "AI operations", line: "Puts AI tools to work across day-to-day operations." },
        { name: "Automation", line: "Connects systems and removes repetitive manual work." },
        { name: "Marketing operations", line: "Runs campaigns, data and martech behind demand." },
        { name: "CRM specialists", line: "Configures and maintains the CRM your teams rely on." },
      ],
    },
    {
      title: "Business operations",
      summary: "Leverage for founders and leadership teams.",
      roles: [
        { name: "Executive assistants", line: "Owns calendars, inboxes, travel and follow-through." },
        { name: "Founder associates", line: "Takes on projects across the business alongside founders." },
        { name: "Operations managers", line: "Runs processes, vendors and internal operations." },
      ],
    },
    {
      title: "Technical talent",
      summary: "Specialist security and data capability.",
      roles: [
        { name: "SOC analysts", line: "Monitors, triages and escalates security events." },
        { name: "Cloud security engineers", line: "Secures cloud infrastructure, identity and configuration." },
        { name: "Data engineers", line: "Builds and maintains reliable data pipelines." },
      ],
      note: "Subject to role-specific availability and assessment.",
    },
  ],
  rolesEyebrow: "The roles",
  rolesNote: "Every professional is assessed for practical use of technology, adaptability and learning agility.",
  cta: "Discuss your requirements",
  developing: "Managed teams and AI workflow solutions are developing capabilities.",
  developingCta: "Register interest",
};

export const why = {
  eyebrow: "Why C6",
  headline: "More than recruitment. Multiplied potential.",
  pillars: [
    { title: "Training-led", body: "Professional development informed by Entr Tech, tailored to your needs." },
    { title: "AI-native", body: "We assess practical use of technology, adaptability and learning agility." },
    { title: "Aligned to your working day", body: "Designed for UK business-hour collaboration, agreed per engagement." },
    { title: "Human first", body: "Meaningful careers, continuous development and long-term performance." },
  ],
};

export const how = {
  eyebrow: "How it works",
  steps: [
    "Understand your goals.",
    "Identify and assess the right talent.",
    "Prepare for your workflows.",
    "Integrate with your team.",
    "Develop through ongoing feedback.",
  ],
  cta: "Book a discovery call",
};

export const serve = {
  eyebrow: "Who we serve",
  headline: "Intelligence belongs in every industry.",
  body: "From technology scaleups to established businesses modernising operations, we help leaders explore new capabilities across SaaS, professional services, e-commerce, logistics, manufacturing, financial services and beyond.",
  industries: ["SaaS", "Professional services", "E-commerce", "Logistics", "Manufacturing", "Financial services", "And beyond"],
};

export const story = {
  eyebrow: "Our story",
  headline: "Greatness knows no geography.",
  chapters: [
    {
      year: "1996",
      paragraphs: [
        "Sri Lanka arrived at the Cricket World Cup as an underdog. With an attacking approach and collective belief, they challenged the established powers. On 17 March, they defeated Australia to become world champions. A small island showed the world that greatness can come from anywhere.",
        "Sri Lanka’s story is also one of resilience. Through civil war, the 2004 tsunami, the 2019 Easter Sunday bombings and the 2022 economic and energy crisis, communities have faced profound loss and worked to rebuild. Their resourcefulness and adaptability inspire C6 and the qualities we seek in our people.",
      ],
    },
    {
      year: "2026",
      paragraphs: [
        "Artificial intelligence is changing the rules again. C6 exists to connect exceptional people with the training, technology and international opportunity that can multiply their potential. Rooted in Sri Lanka. Built for the world.",
      ],
    },
  ],
};

// Publish only after approval (APPROVED_FOUNDER_NOTE).
export const founder = {
  headline: "A return home. A new beginning.",
  paragraphs: [
    "I lived in Colombo in the 1990s. A decade in international technology and building commercial teams led me to create Entr Tech, helping people from different backgrounds access technology careers. Returning to Sri Lanka felt like a natural route home.",
    "With C6, we are bringing together our training expertise, international industry relationships and the opportunity created by AI. Talent is everywhere. Opportunity is not. Sri Lanka is where our story begins, not where it ends.",
  ],
  signature: "Jack Rogers",
  role: "Founder of C6 & Entr Tech",
};

export const employerClose = {
  eyebrow: "Book a discovery call",
  headline: "Build your next competitive advantage.",
  body: "Tell us what you’re building and the capabilities you need. Whether you are hiring your first international team member or exploring AI-enabled operations, we would love to understand your ambitions.",
  submit: "Book a discovery call",
  success: "Thank you. We’ve received your enquiry.",
  successBooking: "If you’d like to discuss your requirements now, choose a time for an introductory call.",
  bookingCta: "Choose a time",
};

export const talent = {
  eyebrow: "Careers at C6",
  headline: "Your talent deserves a global stage.",
  subhead: "Join the next generation of AI-enabled professionals.",
  intro: [
    "Your postcode should never define your potential. C6 is building a selective network of ambitious Sri Lankan professionals who want to work internationally, embrace technology and build extraordinary careers.",
    "Access international opportunities, develop your capabilities through training informed by Entr Tech, build AI fluency and pursue meaningful work with competitive compensation and opportunities for progression.",
  ],
  qualitiesIntro: "We look for",
  qualities: ["Curiosity", "Ownership", "Communication", "Learning agility", "Resilience", "Resourcefulness", "Role-specific capability"],
  processIntro: "Our selection process may include",
  rolesEyebrow: "Roles we’re building for",
  rolesHeadline: "Where your career could go.",
  rolesNote: "These are role areas, not current vacancies. Opportunities depend on employer demand and assessment.",
  process: ["Written and spoken English", "A video introduction", "Practical role and tool-learning tasks", "Interviews"],
  cta: "Apply to C6",
  submit: "Apply to C6",
  success: "Thank you for registering your interest. We’ll review your application and contact suitable candidates about next steps.",
  disclaimer: "Joining the talent network does not guarantee employment or placement.",
};

export const footer = {
  line: "C6. Intelligence Multiplied.",
  links: { employer: "Employer enquiries", careers: "Careers", privacy: "Privacy" },
};

/**
 * "Where our people work": companies Entr Tech alumni have joined, taken from
 * Entr Tech's "Where our students work" strip (supplied by Jack, Dec 2026).
 * Shown as text wordmarks; attributed to Entr Tech per the brief.
 */
export const alumni = {
  eyebrow: "Where our people work",
  note: "Companies Entr Tech alumni have joined.",
  // Entr Tech credentials, supplied by Jack (Dec 2026). Confirm exact wording before heavy use.
  credentials: ["Powered by Entr Tech", "Salesforce Partner", "CPD-accredited training", "Backed by Virgin StartUp"],
  companies: [
    "Oracle", "Deel", "ContractPodAi", "Salesforce", "ZoomInfo", "UpSlide", "Dojo", "BrightEdge",
    "Wellhub", "Contentful", "Tenable", "Nokia", "Sitecore", "Anaplan", "HubSpot", "Vertice",
    "IRIS", "Coveo", "Gartner", "Cision", "S&P Global", "Klaviyo", "Varonis", "Rubrik", "Odoo", "BT Group",
  ],
};

/**
 * Hero stats (replaces the carbon tile at Jack's request, Dec 2026). Every
 * figure is third-party research with its source shown on the page; C6 makes
 * no claim of its own here. Re-check before reusing elsewhere.
 */
export const heroStats = {
  title: "Why AI-enabled talent",
  items: [
    {
      value: "3×",
      label: "faster growth in revenue per employee in the industries most exposed to AI",
      source: "PwC, 2025 Global AI Jobs Barometer",
      href: "https://www.pwc.com/gx/en/news-room/press-releases/2025/ai-linked-to-a-fourfold-increase-in-productivity-growth.html",
    },
    {
      value: "4×",
      label: "faster productivity growth in AI-exposed industries: 27% (2018–24), up from 7% (2018–22)",
      source: "PwC, 2025 Global AI Jobs Barometer",
      href: "https://www.pwc.com/gx/en/news-room/press-releases/2025/ai-linked-to-a-fourfold-increase-in-productivity-growth.html",
    },
    {
      value: "82%",
      label: "productivity increase reported by UK workers who use AI every day",
      source: "Slack Workforce Index, 2025",
      href: "https://www.salesforce.com/uk/news/stories/daily-ai-workforce-use-growth",
    },
  ],
};
