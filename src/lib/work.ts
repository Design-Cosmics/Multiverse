import type { CategorySlug } from "./services";

export type Project = {
  slug: string;
  client: string;
  title: string;
  summary: string;
  industry: string;
  year: string;
  categories: CategorySlug[];
  services: string[];
  /** Hue used to generate the project's cover art. */
  hue: number;
  cover: "dashboard" | "mobile" | "commerce" | "chat" | "brand" | "chart";
  metric: { value: string; label: string };
  caseStudy?: CaseStudy;
};

export type CaseStudy = {
  duration: string;
  team: string;
  challenge: string;
  approach: { title: string; body: string }[];
  solution: string[];
  results: { value: string; label: string }[];
  stack: string[];
  quote?: { text: string; name: string; role: string };
};

export const projects: Project[] = [
  {
    slug: "halden-freight-copilot",
    client: "Halden Logistics",
    title: "An AI dispatch copilot that plans 14,000 loads a week",
    summary: "Retrieval-augmented assistant that reads rate sheets, emails and TMS data to propose dispatch plans in seconds.",
    industry: "Logistics",
    year: "2026",
    categories: ["ai-solutions", "operations"],
    services: ["AI Development", "AI Integration", "Business Process Automation"],
    hue: 2,
    cover: "chat",
    metric: { value: "71%", label: "less manual dispatch time" },
    caseStudy: {
      duration: "16 weeks",
      team: "6 engineers · 1 designer · 1 PM",
      challenge:
        "Halden's 40 dispatchers were re-keying data across a legacy TMS, carrier emails and spreadsheets. Every load took around 11 minutes to plan, and margin leaked whenever a planner missed a cheaper lane in a rate sheet buried in an inbox.",
      approach: [
        { title: "Shadowing the floor", body: "We spent the first two weeks sitting with dispatchers and logged 600 real planning decisions to find where time actually went." },
        { title: "Grounded retrieval", body: "Rate sheets, contracts and carrier history were chunked into pgvector with strict source citations, so every suggestion could be traced." },
        { title: "Human-in-the-loop by design", body: "The copilot proposes; dispatchers approve with one keystroke. Every override is captured as training signal." },
      ],
      solution: [
        "Email + PDF ingestion pipeline that normalises 30+ carrier rate-sheet formats",
        "Claude-powered planning agent with tool calls into the TMS API",
        "Dispatcher console with explainable suggestions and one-key approval",
        "Evaluation harness replaying 10k historical loads before each release",
      ],
      results: [
        { value: "71%", label: "reduction in planning time per load" },
        { value: "$2.3M", label: "annualised freight cost saved" },
        { value: "96.4%", label: "suggestions accepted without edits" },
      ],
      stack: ["Anthropic Claude", "LangGraph", "Python", "pgvector", "Next.js", "AWS ECS", "Temporal"],
      quote: {
        text: "They didn't sell us AI. They sat with our dispatchers, understood the work, and built something the floor now refuses to work without.",
        name: "Maya Okafor",
        role: "VP Operations, Halden Logistics",
      },
    },
  },
  {
    slug: "lumio-pay-platform",
    client: "Lumio Pay",
    title: "A multi-tenant payouts SaaS, from MVP to Series A",
    summary: "Designed and engineered a B2B payouts platform with ledgering, KYB onboarding and a partner API.",
    industry: "Fintech",
    year: "2025",
    categories: ["saas-products", "creative-branding"],
    services: ["SaaS Development", "API Development", "UI/UX Design"],
    hue: 350,
    cover: "dashboard",
    metric: { value: "$180M", label: "processed in year one" },
    caseStudy: {
      duration: "9 months",
      team: "8 engineers · 2 designers · 1 PM",
      challenge:
        "Lumio had a signed pilot with a marketplace and a slide deck. They needed a compliant, auditable payouts product live in under four months — and an architecture that would survive the jump from one customer to fifty.",
      approach: [
        { title: "Ledger first", body: "We modelled money movement as an immutable double-entry ledger before writing a single screen, so reconciliation was never an afterthought." },
        { title: "Thin MVP, thick foundations", body: "The first release shipped with three payout rails, but tenancy, audit logging and idempotency were production-grade from day one." },
        { title: "API as the product", body: "The partner API was designed contract-first with OpenAPI, generated SDKs and a sandbox that mirrored production." },
      ],
      solution: [
        "Double-entry ledger service with daily automated reconciliation",
        "KYB onboarding flow with document capture and risk scoring",
        "Partner REST API, webhooks and TypeScript / Python SDKs",
        "Operator console with role-based access and full audit trail",
      ],
      results: [
        { value: "15 wks", label: "from kickoff to first live payout" },
        { value: "$180M", label: "processed in the first 12 months" },
        { value: "99.98%", label: "API uptime since launch" },
      ],
      stack: ["TypeScript", "NestJS", "PostgreSQL", "Stripe Connect", "Next.js", "Terraform", "AWS"],
      quote: {
        text: "Our investors asked who built the platform before they asked about revenue. That tells you everything.",
        name: "Daniel Reyes",
        role: "Co-founder & CEO, Lumio Pay",
      },
    },
  },
  {
    slug: "fernway-commerce",
    client: "Fernway Outdoor",
    title: "Headless commerce that doubled mobile conversion",
    summary: "Replatformed a 9,000-SKU outdoor retailer onto headless Shopify with a sub-second storefront.",
    industry: "Retail",
    year: "2025",
    categories: ["website-development", "seo-services", "digital-marketing"],
    services: ["E-commerce Development", "Technical SEO", "Performance Marketing"],
    hue: 18,
    cover: "commerce",
    metric: { value: "2.1x", label: "mobile conversion rate" },
    caseStudy: {
      duration: "5 months",
      team: "5 engineers · 1 designer · 1 SEO lead",
      challenge:
        "Fernway's theme-based store took 6.8 seconds to load on mobile, faceted search was broken and organic traffic had fallen 30% after a botched migration two years earlier.",
      approach: [
        { title: "Measure before moving", body: "We baselined Core Web Vitals, crawl data and revenue by template so every decision could be tied to money." },
        { title: "Migration without loss", body: "A 14,000-row redirect map, preserved structured data and staged rollouts protected every ranking URL." },
        { title: "Speed as a feature", body: "Edge-rendered product pages, image CDN and a 70KB JS budget per route." },
      ],
      solution: [
        "Next.js storefront on Shopify Hydrogen APIs with edge caching",
        "Algolia-powered faceted search and merchandising rules",
        "Schema-rich product templates and automated internal linking",
        "Server-side tracking feeding Google Ads and Meta conversion APIs",
      ],
      results: [
        { value: "2.1x", label: "mobile conversion rate" },
        { value: "0.9s", label: "median LCP, down from 6.8s" },
        { value: "+64%", label: "organic revenue in 6 months" },
      ],
      stack: ["Next.js", "Shopify Storefront API", "Algolia", "Vercel", "Sanity", "GA4", "Google Ads"],
    },
  },
  {
    slug: "verra-health-app",
    client: "Verra Health",
    title: "A patient companion app rated 4.8 on both stores",
    summary: "Cross-platform care app with medication tracking, secure messaging and wearable sync.",
    industry: "Healthcare",
    year: "2026",
    categories: ["mobile-app-development", "creative-branding"],
    services: ["Cross-Platform App Development", "UI/UX Design"],
    hue: 340,
    cover: "mobile",
    metric: { value: "4.8★", label: "average store rating" },
    caseStudy: {
      duration: "7 months",
      team: "5 engineers · 2 designers · 1 QA",
      challenge:
        "Verra's clinics were losing patients between appointments. Their existing app was a web wrapper with a 2.1-star rating, no offline support and no way to message a care team securely.",
      approach: [
        { title: "Design with patients", body: "Twenty usability sessions with patients aged 24–81 shaped type sizes, flows and the tone of every reminder." },
        { title: "Offline and private", body: "An encrypted local store syncs when connectivity returns; no PHI ever sits in push payloads." },
        { title: "One codebase, native feel", body: "React Native with native modules for HealthKit and Health Connect." },
      ],
      solution: [
        "Medication schedules with adaptive reminders and adherence streaks",
        "End-to-end encrypted messaging with care teams",
        "Apple Health and Health Connect sync for vitals",
        "Clinician dashboard flagging patients at risk of drop-off",
      ],
      results: [
        { value: "4.8★", label: "rating across App Store & Google Play" },
        { value: "+38%", label: "medication adherence" },
        { value: "-22%", label: "missed appointments" },
      ],
      stack: ["React Native", "Expo", "TypeScript", "HealthKit", "Health Connect", "Supabase", "Sentry"],
      quote: {
        text: "Our oldest patients use it daily. That was the bar we set, and they cleared it.",
        name: "Dr. Priya Raman",
        role: "Chief Medical Officer, Verra Health",
      },
    },
  },
  {
    slug: "atlas-grid-identity",
    client: "Atlas Grid Energy",
    title: "Brand identity for a grid-scale battery company",
    summary: "Naming architecture, visual identity and a motion system for a climate infrastructure startup.",
    industry: "Energy",
    year: "2025",
    categories: ["creative-branding", "website-development"],
    services: ["Brand Identity", "Creative Design", "Business Websites"],
    hue: 8,
    cover: "brand",
    metric: { value: "3 wks", label: "from brief to identity system" },
  },
  {
    slug: "orbit-legal-automation",
    client: "Orbit Legal",
    title: "Contract intake automated end to end",
    summary: "Document AI and workflow automation that routes, extracts and drafts first-pass contract reviews.",
    industry: "Legal",
    year: "2026",
    categories: ["ai-solutions", "operations"],
    services: ["AI Automation", "Workflow Management"],
    hue: 355,
    cover: "chart",
    metric: { value: "8 hrs", label: "saved per lawyer, per week" },
  },
  {
    slug: "kora-living-growth",
    client: "Kora Living",
    title: "Performance marketing engine for a D2C furniture brand",
    summary: "Full-funnel paid social, search and creative testing system with a weekly experiment cadence.",
    industry: "D2C",
    year: "2025",
    categories: ["digital-marketing", "creative-branding"],
    services: ["Performance Marketing", "PPC Advertising", "Social Media Marketing"],
    hue: 20,
    cover: "chart",
    metric: { value: "4.6x", label: "blended ROAS" },
  },
  {
    slug: "tidal-fitness-app",
    client: "Tidal Fitness",
    title: "Native iOS training app with on-device coaching",
    summary: "SwiftUI app using on-device ML to count reps and correct form in real time.",
    industry: "Health & Fitness",
    year: "2026",
    categories: ["mobile-app-development", "ai-solutions"],
    services: ["iOS App Development", "AI Development"],
    hue: 0,
    cover: "mobile",
    metric: { value: "120k", label: "downloads in launch quarter" },
  },
  {
    slug: "nordvik-local-seo",
    client: "Nordvik Dental Group",
    title: "Local SEO across 42 clinic locations",
    summary: "Location pages, GBP management and review strategy for a multi-site dental group.",
    industry: "Healthcare",
    year: "2025",
    categories: ["seo-services", "website-development"],
    services: ["Local SEO", "On-Page SEO", "CMS Development"],
    hue: 12,
    cover: "dashboard",
    metric: { value: "+212%", label: "map-pack impressions" },
  },
];

export const caseStudies = projects.filter((p): p is Project & { caseStudy: CaseStudy } => Boolean(p.caseStudy));

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const projectsForCategory = (slug: CategorySlug) => projects.filter((p) => p.categories.includes(slug));

export const projectHref = (p: Project) => (p.caseStudy ? `/case-studies/${p.slug}` : `/work#${p.slug}`);

export const testimonials = [
  {
    text: "They didn't sell us AI. They sat with our dispatchers, understood the work, and built something the floor now refuses to work without.",
    name: "Maya Okafor",
    role: "VP Operations",
    company: "Halden Logistics",
  },
  {
    text: "Our investors asked who built the platform before they asked about revenue. That tells you everything.",
    name: "Daniel Reyes",
    role: "Co-founder & CEO",
    company: "Lumio Pay",
  },
  {
    text: "One partner for the storefront, the SEO migration and the paid media. For the first time, nobody was pointing fingers between agencies.",
    name: "Hannah Lindqvist",
    role: "Head of E-commerce",
    company: "Fernway Outdoor",
  },
  {
    text: "Our oldest patients use it daily. That was the bar we set, and they cleared it.",
    name: "Dr. Priya Raman",
    role: "Chief Medical Officer",
    company: "Verra Health",
  },
  {
    text: "Weekly experiments, honest reporting, and creative that actually sounded like us. ROAS followed.",
    name: "Omar Haddad",
    role: "Growth Director",
    company: "Kora Living",
  },
];
