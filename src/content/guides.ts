/**
 * Hiring guides for employers, one per role C6 places (written 20 Dec 2026
 * at Jack's request, for SEO and AI search). Every commitment here repeats
 * what the homepage already says: from-prices, 24-hour shortlist, typical
 * start in about 2 weeks, 3-month pilot, 6-month replacement guarantee, ISP and
 * CPD-accredited AI training. No market salary figures are quoted: readers
 * use the ROI calculator with their own numbers.
 */
export type Guide = {
  slug: string;
  role: string;
  /** Plain-English name for non-technical buyers. */
  plain: string;
  title: string;
  description: string;
  intro: string;
  does: string[];
  skills: string[];
  aiEdge: string[];
  signs: string[];
  faqs: { q: string; a: string }[];
};

export const GUIDES_UPDATED = "2026-12-20";

const howToHire = (role: string) =>
  `Book a complimentary workforce and AI assessment with C6. We turn your goals into a clear ${role} role profile, send a pre-assessed shortlist within 24 hours, and train your hire on your tools and AI policies before day one. Most hires start within about 2 weeks, with a 3-month pilot and a 6-month replacement guarantee.`;

export const guides: Guide[] = [
  {
    slug: "hire-a-gtm-engineer",
    role: "GTM engineer",
    plain: "Go-to-market engineer",
    title: "How to hire a GTM engineer: skills, AI tools and costs",
    description: "What a go-to-market (GTM) engineer does, the skills to look for, how AI changes the role, and how to hire an AI-trained GTM engineer for less than a local hire.",
    intro: "A GTM engineer is the technical engine behind modern sales and marketing. They build the data, automations and AI tooling that help your team find the right buyers and win them faster. For many growing businesses, one good GTM engineer does the work of a whole sales operations team.",
    does: [
      "Builds automated prospecting workflows that find and enrich target accounts and contacts",
      "Connects your CRM, data providers and outreach tools so information flows without manual work",
      "Sets up AI agents to research accounts and draft personalised outreach for human review",
      "Creates dashboards that show what's working across your pipeline",
      "Tests new channels and tools quickly, and scales the ones that work",
    ],
    skills: [
      "CRM and sales tool administration (for example HubSpot or Salesforce)",
      "Workflow automation and APIs, including no-code tools",
      "Data enrichment, list building and data quality",
      "Practical use of AI assistants and agents, with good judgement",
      "A commercial mindset: understands pipeline, conversion and revenue",
    ],
    aiEdge: [
      "Account research that took hours runs in minutes with AI agents",
      "Personalised messaging at scale, always reviewed by a person",
      "Faster experiments, so you learn what converts sooner",
    ],
    signs: ["Your sellers spend more time on admin than selling", "Your CRM data is messy or incomplete", "You want AI in your sales process but no one owns it"],
    faqs: [
      { q: "What does a GTM engineer do?", a: "A go-to-market engineer builds the systems behind sales and marketing: data, automations and AI tools that help your team find and win customers faster." },
      { q: "How do I hire a GTM engineer?", a: howToHire("GTM engineer") },
    ],
  },
  {
    slug: "hire-a-gtm-associate",
    role: "GTM associate",
    plain: "Go-to-market associate",
    title: "How to hire a GTM associate: the all-rounder for sales and marketing",
    description: "What a go-to-market associate does, which skills matter, how AI makes them more productive, and how to hire one quickly with C6.",
    intro: "A GTM associate is a versatile, commercially minded generalist who runs go-to-market work end to end: research, outreach, campaigns and data. They're ideal when you need execution across sales and marketing without hiring several specialists.",
    does: [
      "Researches markets, accounts and competitors",
      "Runs outbound and marketing campaigns from brief to report",
      "Keeps lists, CRM records and campaign data clean",
      "Supports founders and sales leaders on launches and projects",
      "Uses AI to produce first drafts of research, copy and reports",
    ],
    skills: ["Strong written English and clear communication", "Organisation and ownership across many tasks", "Comfort with CRM, spreadsheets and marketing tools", "AI fluency for research and content", "Curiosity about customers and markets"],
    aiEdge: ["More campaigns shipped each week", "Faster, deeper research on every account", "Reports and summaries ready without late nights"],
    signs: ["Good ideas stall because no one has time to execute", "Your sales and marketing work falls between roles", "You need capacity now but aren't ready for specialists"],
    faqs: [
      { q: "What is a GTM associate?", a: "A go-to-market associate is an all-round sales and marketing executor who handles research, outreach, campaigns and data so your leaders can focus on strategy." },
      { q: "How do I hire a GTM associate?", a: howToHire("GTM associate") },
    ],
  },
  {
    slug: "hire-an-sdr",
    role: "SDR",
    plain: "Sales development rep",
    title: "How to hire an SDR: AI-powered sales development reps",
    description: "What a sales development representative (SDR) does, the skills to look for, how AI-trained SDRs book more qualified meetings, and what they cost compared with a local hire.",
    intro: "A sales development rep (SDR) finds the right prospects and books qualified sales meetings for your team. It's one of the most direct ways to grow pipeline. With AI, a well-trained SDR can research more accounts and personalise more outreach, while keeping every conversation human.",
    does: [
      "Identifies and researches target accounts and decision-makers",
      "Writes and sends personalised outreach by email, phone and LinkedIn",
      "Qualifies interest and books meetings for account executives",
      "Keeps every activity recorded in your CRM",
      "Learns from replies to sharpen messaging over time",
    ],
    skills: ["Confident written and spoken English", "Resilience and consistency", "Curiosity about prospects' businesses", "CRM discipline", "AI-assisted research and writing, with judgement"],
    aiEdge: ["AI researches accounts and drafts first messages for review", "More personalised touches per day", "Better prioritisation of who to contact next"],
    signs: ["Your account executives prospect for themselves", "Pipeline is lumpy month to month", "You want more meetings without a large UK hiring cost"],
    faqs: [
      { q: "What does an SDR do?", a: "A sales development rep finds and contacts the right prospects, qualifies their interest and books sales meetings for your team." },
      { q: "How do I hire an SDR?", a: howToHire("SDR") },
      { q: "Can an offshore SDR work UK hours?", a: "Yes. C6 professionals are aligned to your working day, whether that's the UK, the US, Dubai or Australia, with coverage designed around your needs." },
    ],
  },
  {
    slug: "hire-a-revops-specialist",
    role: "RevOps",
    plain: "Revenue operations",
    title: "How to hire a RevOps specialist: clean data, clear reporting",
    description: "What revenue operations (RevOps) does, the skills to look for, how AI improves CRM and reporting, and how to hire an AI-trained RevOps specialist.",
    intro: "Revenue operations keeps the machinery of growth running: your CRM, sales data, reporting and processes. Good RevOps means leaders trust the numbers and sellers spend time selling, not fixing records.",
    does: ["Maintains and improves your CRM", "Builds pipeline and revenue reporting", "Cleans and enriches data", "Documents and improves sales processes", "Introduces approved automation and AI to remove manual work"],
    skills: ["CRM administration", "Reporting and spreadsheet skills", "Process thinking and documentation", "Attention to detail", "Data quality and security awareness"],
    aiEdge: ["Automated data enrichment and clean-up", "Faster reporting and forecasting prep", "AI summaries of pipeline changes for leaders"],
    signs: ["Nobody trusts the CRM numbers", "Reports take days to compile", "Processes live in people's heads"],
    faqs: [
      { q: "What is RevOps?", a: "Revenue operations (RevOps) looks after the systems, data and processes behind sales and marketing, so your revenue numbers are accurate and your team works efficiently." },
      { q: "How do I hire a RevOps specialist?", a: howToHire("RevOps") },
    ],
  },
  {
    slug: "hire-an-ai-operations-specialist",
    role: "AI operations",
    plain: "AI operations specialist",
    title: "How to hire an AI operations specialist to automate your business",
    description: "What an AI operations specialist does, the skills to look for, where they save time first, and how to hire one with C6, even if you're not a tech company.",
    intro: "An AI operations specialist puts AI to work across your day-to-day operations. They find repetitive tasks, build approved AI workflows and automations, and train your team to use them. It's one of the fastest ways for any business, technical or traditional, to adopt AI safely.",
    does: ["Maps recurring tasks and finds automation opportunities", "Builds AI workflows and agents across your tools", "Writes and improves SOPs", "Automates reporting, research and admin", "Helps your team adopt approved AI tools"],
    skills: ["Hands-on experience with AI assistants such as ChatGPT, Claude and Gemini", "Workflow automation and integration tools", "Process mapping and documentation", "Clear communication with non-technical colleagues", "Sound judgement on data and AI policy"],
    aiEdge: ["Manual processes turned into systems that run themselves", "Hours of admin reclaimed each week", "AI adoption that's practical, documented and safe"],
    signs: ["Your team repeats the same manual tasks every week", "You know AI could help but don't know where to start", "Tools don't talk to each other"],
    faqs: [
      { q: "What does an AI operations specialist do?", a: "They identify repetitive work in your business and use approved AI tools and automation to streamline it, then document the new processes and help your team adopt them." },
      { q: "How do I hire an AI operations specialist?", a: howToHire("AI operations") },
    ],
  },
  {
    slug: "hire-a-founders-associate",
    role: "Founders associate",
    plain: "Founders associate",
    title: "How to hire a founders associate: a right hand for leaders",
    description: "What a founders associate does, the skills to look for, and how an AI-trained founders associate gives founders and CEOs back their time.",
    intro: "A founders associate works alongside founders and CEOs on whatever matters most this quarter: projects, analysis, operations and follow-through. With AI skills, they move faster across research, planning and reporting.",
    does: ["Runs strategic and operational projects end to end", "Prepares research, analysis and board or investor materials", "Coordinates across teams and chases actions", "Sets up new processes and tools", "Handles special projects as priorities change"],
    skills: ["Strong analytical and written skills", "Ownership and discretion", "Comfort with ambiguity", "AI fluency for research, drafting and analysis", "Commercial awareness"],
    aiEdge: ["Faster research and first drafts", "Better-prepared meetings and decisions", "More projects moved forward each week"],
    signs: ["Founders are the bottleneck", "Important projects stall", "You need a generalist, not another specialist"],
    faqs: [
      { q: "What is a founders associate?", a: "A founders associate is a versatile right hand to founders and CEOs who drives projects, analysis and operations so leaders can focus on decisions." },
      { q: "How do I hire a founders associate?", a: howToHire("founders associate") },
    ],
  },
  {
    slug: "hire-a-chief-of-staff",
    role: "Chief of staff",
    plain: "Chief of staff",
    title: "How to hire a chief of staff with AI skills",
    description: "What a chief of staff does, the skills to look for, how AI multiplies their reach, and how to hire one with C6 to keep leadership focused on decisions.",
    intro: "A chief of staff runs the operating rhythm for a founder or leadership team. They turn priorities into plans, keep projects and people on track, and make sure decisions get followed through. With AI skills, they prepare faster, see more and chase less.",
    does: ["Runs the leadership operating rhythm: planning, OKRs and weekly reviews", "Prepares board, investor and leadership materials", "Drives cross-functional projects to completion", "Tracks decisions, owners and deadlines", "Represents leaders in meetings and filters what reaches them"],
    skills: ["Senior judgement and discretion", "Strong planning, analysis and writing", "Stakeholder management at leadership level", "AI fluency for research, reporting and drafting", "Commercial and operational awareness"],
    aiEdge: ["Leadership meetings that are prepared, not reactive", "Clear visibility of every priority and owner", "More decisions made and followed through each week"],
    signs: ["Leaders spend their week coordinating instead of deciding", "Priorities slip between teams", "You've outgrown a founders associate but aren't ready for a COO"],
    faqs: [
      { q: "What does a chief of staff do?", a: "A chief of staff runs the operating rhythm for a founder or leadership team: setting priorities, driving projects across teams and making sure decisions are followed through." },
      { q: "What's the difference between a chief of staff and a founders associate?", a: "A founders associate is a hands-on generalist who takes on projects. A chief of staff is more senior: they run how the leadership team operates and act on their behalf." },
      { q: "How do I hire a chief of staff?", a: howToHire("chief of staff") },
    ],
  },
  {
    slug: "hire-a-marketing-and-growth-specialist",
    role: "Marketing & growth",
    plain: "Marketing and growth specialist",
    title: "How to hire a marketing and growth specialist with AI skills",
    description: "What a marketing and growth specialist does, the skills to look for, how AI multiplies content and campaign output, and how to hire one with C6.",
    intro: "A marketing and growth specialist runs the campaigns, content and data that drive demand. With AI, they produce more, test more and learn faster, while keeping your brand voice and quality high.",
    does: ["Plans and runs campaigns across email, social and paid", "Creates and repurposes content with AI assistance", "Manages marketing data and reporting", "Optimises landing pages and funnels", "Supports SEO and AI search visibility"],
    skills: ["Strong writing and brand sense", "Marketing tools and analytics", "Experimentation mindset", "AI fluency for content and analysis", "Organisation across many channels"],
    aiEdge: ["More content and campaign variations", "Quicker insight from data", "SEO and AI-search content at pace"],
    signs: ["Marketing is one person doing everything", "Content is inconsistent", "You don't know which campaigns work"],
    faqs: [
      { q: "What does a marketing and growth specialist do?", a: "They plan and run campaigns, content and reporting to grow demand, using data to focus on what works." },
      { q: "How do I hire a marketing and growth specialist?", a: howToHire("marketing and growth") },
    ],
  },
  {
    slug: "hire-an-ai-executive-assistant",
    role: "AI-powered executive assistant",
    plain: "Executive assistant",
    title: "How to hire an AI-powered executive assistant",
    description: "What an AI-powered executive assistant does, the skills to look for, how AI copilots give leaders hours back each week, and how to hire one with C6.",
    intro: "An AI-powered executive assistant owns calendars, inboxes, travel and follow-through, with AI copilots doing the heavy lifting. Leaders get briefings, summaries and actions ready, so their time goes on decisions, not admin.",
    does: ["Manages calendars, inboxes and scheduling", "Prepares meeting briefs and summaries", "Tracks actions and follows up", "Organises travel and events", "Handles personal and business admin with discretion"],
    skills: ["Excellent written English and professionalism", "Organisation and anticipation", "Discretion with confidential information", "AI fluency for summaries and drafting", "Calm under pressure"],
    aiEdge: ["Inbox triage and draft replies ready for review", "Meeting notes and actions in minutes", "Briefings prepared before every call"],
    signs: ["You spend hours a week on email and scheduling", "Follow-ups slip", "You're the bottleneck for your own diary"],
    faqs: [
      { q: "What is an AI-powered executive assistant?", a: "An executive assistant trained to use AI tools for inbox, calendar, summaries and follow-ups, so they get more done for leaders in less time." },
      { q: "How do I hire a remote executive assistant?", a: howToHire("executive assistant") },
    ],
  },
  {
    slug: "hire-an-ai-engineer",
    role: "AI engineer",
    plain: "AI engineer",
    title: "How to hire an AI engineer to build AI into your business",
    description: "What an AI engineer does, the skills to look for, and how to hire one with C6 to design and ship agents, integrations and LLM-powered tools on your own systems.",
    intro: "An AI engineer designs and builds AI solutions on your systems and data. They choose the right models and tools, build agents and integrations, and make sure the result is secure, reliable and actually used.",
    does: ["Designs AI solutions around real business problems", "Builds agents, LLM-powered tools and integrations", "Connects AI to your CRM, data and internal systems", "Sets up evaluation, monitoring and guardrails", "Documents architecture and hands over cleanly"],
    skills: ["Strong software engineering in Python or TypeScript", "Hands-on experience with large language models, APIs and agent frameworks", "Retrieval, data pipelines and system integration", "Security and data-protection awareness", "Clear communication with non-technical stakeholders"],
    aiEdge: ["AI built into your workflows, not left as demos", "Faster from idea to working tool", "Solutions designed to be secure and maintainable"],
    signs: ["You have AI ideas but no one to design and build them", "Pilots never make it into production", "Your engineers are stretched"],
    faqs: [
      { q: "What does an AI engineer do?", a: "An AI engineer designs and builds AI solutions such as agents, integrations and LLM-powered tools, connected to your systems and data, and keeps them secure and reliable." },
      { q: "How is an AI engineer different from a forward deployed engineer?", a: "An AI engineer focuses on designing and building AI systems. A forward deployed engineer embeds with your team to deliver software and AI projects close to the business problem. Many projects benefit from both." },
      { q: "How do I hire an AI engineer?", a: `${howToHire("AI engineer")} Technical roles are subject to role-specific availability and assessment.` },
    ],
  },
  {
    slug: "hire-a-forward-deployed-engineer",
    role: "Forward deployed engineer",
    plain: "Forward deployed engineer",
    title: "How to hire a forward deployed engineer for AI projects",
    description: "What a forward deployed engineer does, the skills to look for, and how to hire one for ongoing AI and software work or project-based delivery.",
    intro: "A forward deployed engineer embeds with your team to build, integrate and ship AI and software solutions. They sit close to the business problem, often working project by project, and turn ideas into working tools.",
    does: ["Builds and integrates AI and software solutions", "Connects your systems and data", "Prototypes quickly and iterates with users", "Deploys and supports tools in production", "Documents and hands over cleanly"],
    skills: ["Strong software engineering", "APIs, integrations and data", "Experience building with large language models", "Communication with non-technical stakeholders", "Security awareness"],
    aiEdge: ["Faster from idea to working tool", "AI built into real workflows, not demos", "Flexible project-based capacity"],
    signs: ["You have AI ideas but no one to build them", "Your engineers are stretched", "You need delivery capacity for a defined project"],
    faqs: [
      { q: "What is a forward deployed engineer?", a: "An engineer who works directly with your team on real business problems, building and deploying AI and software solutions, often on a project basis." },
      { q: "How do I hire a forward deployed engineer?", a: `${howToHire("forward deployed engineer")} Technical roles are subject to role-specific availability and assessment.` },
    ],
  },
  {
    slug: "hire-a-soc-analyst",
    role: "SOC analysts",
    plain: "Security operations centre analyst",
    title: "How to hire SOC analysts to extend your security monitoring",
    description: "What a SOC analyst does, the skills to look for, how time-zone coverage helps security monitoring, and how to hire SOC analysts with C6.",
    intro: "Security operations centre (SOC) analysts monitor, triage and escalate security events. With a team in Sri Lanka, you can extend monitoring beyond your local working day through structured coverage, designed around your needs.",
    does: ["Monitors alerts across your security tools", "Triages and investigates events", "Escalates incidents with clear documentation", "Tunes detection rules to reduce noise", "Supports reporting and compliance evidence"],
    skills: ["Security fundamentals and SIEM experience", "Methodical investigation", "Clear written escalation", "Calm, careful judgement", "AI-assisted analysis within your policies"],
    aiEdge: ["Faster alert triage with AI assistance", "Better-written incident summaries", "Extended coverage across time zones, where agreed"],
    signs: ["Alerts go unreviewed out of hours", "Your security team is overloaded", "You need more monitoring capacity"],
    faqs: [
      { q: "What does a SOC analyst do?", a: "A SOC analyst monitors security alerts, investigates suspicious activity and escalates real incidents so they're dealt with quickly." },
      { q: "How do I hire SOC analysts?", a: `${howToHire("SOC analyst")} Technical roles are subject to role-specific availability and assessment.` },
    ],
  },
  {
    slug: "hire-a-cloud-security-engineer",
    role: "Cloud security engineers",
    plain: "Cloud security engineer",
    title: "How to hire a cloud security engineer",
    description: "What a cloud security engineer does, the skills to look for, and how to hire AI-trained cloud security engineers with C6.",
    intro: "Cloud security engineers secure your cloud infrastructure, identity and configuration. They reduce risk as you grow, and help you meet customer and compliance expectations.",
    does: ["Reviews and hardens cloud configuration", "Manages identity and access controls", "Automates security checks", "Responds to findings and misconfigurations", "Documents controls for audits"],
    skills: ["AWS, Azure or Google Cloud security", "Identity and access management", "Infrastructure as code", "Security automation", "Clear documentation"],
    aiEdge: ["Faster review of configurations and policies", "Automated checks and reporting", "More coverage for the same budget"],
    signs: ["Your cloud has grown faster than your controls", "Customers ask security questions you can't answer quickly", "Your engineers lack security time"],
    faqs: [
      { q: "What does a cloud security engineer do?", a: "They secure cloud infrastructure, identity and configuration, automate security checks and fix risks before they become incidents." },
      { q: "How do I hire a cloud security engineer?", a: `${howToHire("cloud security engineer")} Technical roles are subject to role-specific availability and assessment.` },
    ],
  },
  {
    slug: "hire-a-data-engineer",
    role: "Data engineers",
    plain: "Data engineer",
    title: "How to hire a data engineer to make your data AI-ready",
    description: "What a data engineer does, the skills to look for, why data engineering matters for AI adoption, and how to hire a data engineer with C6.",
    intro: "Data engineers build and maintain the pipelines that move and clean your data. Reliable data is the foundation of good reporting and of every useful AI tool, so this role often unlocks everything else.",
    does: ["Builds and maintains data pipelines", "Integrates data from your tools and systems", "Improves data quality and documentation", "Supports reporting and analytics", "Prepares data for AI use cases"],
    skills: ["SQL and Python", "Data warehouses and pipeline tools", "Data modelling", "Quality and security checks", "Clear documentation"],
    aiEdge: ["AI-ready data your tools can trust", "Faster pipeline development with AI assistance", "Better reporting for leaders"],
    signs: ["Reports disagree with each other", "Data sits in silos", "AI projects stall because the data isn't ready"],
    faqs: [
      { q: "What does a data engineer do?", a: "A data engineer builds the pipelines and systems that collect, clean and organise your data so it can be used for reporting and AI." },
      { q: "How do I hire a data engineer?", a: `${howToHire("data engineer")} Technical roles are subject to role-specific availability and assessment.` },
    ],
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);
