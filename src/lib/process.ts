export const processSteps = [
  {
    code: "01",
    title: "Discover",
    duration: "1–2 weeks",
    body: "Stakeholder interviews, user research and a technical audit. We define the metric that proves success before we define a single feature.",
    outputs: ["Success metrics", "Research synthesis", "Technical audit", "Risk register"],
  },
  {
    code: "02",
    title: "Define",
    duration: "1–2 weeks",
    body: "Scope, architecture and roadmap — sized honestly. You get a fixed plan for the first release and a clear view of what comes after.",
    outputs: ["Solution architecture", "Release roadmap", "Estimate & team plan", "Backlog"],
  },
  {
    code: "03",
    title: "Design",
    duration: "2–4 weeks",
    body: "Flows, interface and brand expression, prototyped and tested with real users. Design and engineering pair from day one, so nothing is unbuildable.",
    outputs: ["Clickable prototype", "Design system", "Usability findings", "Content model"],
  },
  {
    code: "04",
    title: "Build",
    duration: "Two-week sprints",
    body: "Production code from the first sprint, with CI, automated tests and preview environments. A working demo every other Friday — never a status deck.",
    outputs: ["Sprint demos", "CI/CD pipeline", "Test coverage", "Weekly reporting"],
  },
  {
    code: "05",
    title: "Launch",
    duration: "1–2 weeks",
    body: "Load tests, security review, analytics and a staged rollout plan. We launch with monitoring and rollback in place, not fingers crossed.",
    outputs: ["Security review", "Performance budget", "Analytics & tracking", "Go-live runbook"],
  },
  {
    code: "06",
    title: "Grow",
    duration: "Ongoing",
    body: "Experiments, SEO, campaigns and iteration on real usage data. The same team that built it keeps improving it — no hand-off cliff.",
    outputs: ["Growth experiments", "SLA support", "Quarterly roadmap", "Optimisation reports"],
  },
];

export const reasons = [
  { title: "Senior people only", body: "Every engagement is led by practitioners with 8+ years in the craft. No bait-and-switch to a junior bench after the pitch." },
  { title: "One team, eight disciplines", body: "Engineering, AI, design, SEO and growth sit in the same stand-up, so nothing is lost in hand-offs between agencies." },
  { title: "Outcomes over output", body: "We agree the business metric first and report against it every sprint. Features are a means, not the deliverable." },
  { title: "You own everything", body: "Code, designs, accounts and IP are yours from day one. Clean repositories, documentation and no lock-in." },
  { title: "Built to be maintained", body: "Typed code, automated tests, observability and architecture decision records — software your next hire will thank us for." },
  { title: "Transparent by default", body: "Shared boards, fortnightly demos and plain-English reporting. You always know what we're doing and why." },
];

export const techGroups = [
  { name: "AI & Data", items: ["OpenAI", "Anthropic Claude", "LangGraph", "pgvector", "Pinecone", "Python", "PyTorch"] },
  { name: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js", "GSAP"] },
  { name: "Backend", items: ["Node.js", "NestJS", "Go", "PostgreSQL", "Redis", "GraphQL"] },
  { name: "Mobile", items: ["Swift / SwiftUI", "Kotlin / Compose", "React Native", "Flutter", "Expo"] },
  { name: "Cloud & DevOps", items: ["AWS", "Google Cloud", "Vercel", "Docker", "Kubernetes", "Terraform"] },
  { name: "Growth & Commerce", items: ["Shopify", "Stripe", "Sanity", "HubSpot", "GA4", "Google Ads"] },
];
