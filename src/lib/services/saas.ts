import type { ServiceCategory } from "./types";

export const saas: ServiceCategory = {
  slug: "saas-products",
  name: "SaaS & Products",
  tagline: "Software products engineered to scale and sell",
  description:
    "We build multi-tenant platforms, internal systems, MVPs and APIs with the architecture a growing business needs. Product thinking and engineering discipline sit in the same team, from first sketch to paying customers.",
  services: [
    {
      slug: "saas-development",
      name: "SaaS Development",
      short:
        "Multi-tenant subscription platforms with billing, roles and analytics designed for growth rather than the first hundred users.",
      headline: "SaaS platforms built to scale",
      intro:
        "We architect and build subscription software end to end: tenancy, identity, billing, admin tooling and the infrastructure underneath. The decisions that are expensive to reverse, such as data isolation and pricing model, are made deliberately and early.",
      problems: [
        {
          title: "Tenancy decided by accident",
          body: "A shared schema built without isolation in mind becomes a security and migration problem the first time an enterprise buyer asks questions.",
        },
        {
          title: "Billing logic spread through the code",
          body: "Plans, trials, proration and usage limits are hard-coded in dozens of places. Every pricing experiment becomes a release.",
        },
        {
          title: "Founders waiting on engineering",
          body: "Support and finance need to refund, impersonate or change a plan, and each request becomes an engineering ticket.",
        },
        {
          title: "Infrastructure that cracks at first traction",
          body: "Background jobs time out, reports lock the database and deployments need a weekend. Growth exposes everything at once.",
        },
      ],
      capabilities: [
        "Multi-tenant architecture design",
        "Subscription and usage billing",
        "SSO, SAML and role permissions",
        "Admin and support tooling",
        "Product analytics and metering",
        "Zero-downtime deployment pipelines",
      ],
      features: [
        {
          title: "Isolation matched to your market",
          body: "We choose row-level security, schema-per-tenant or dedicated databases based on your buyers' compliance needs and your cost model.",
        },
        {
          title: "Billing as a clean domain",
          body: "Pricing lives in one module on top of Stripe Billing, so a new plan or a usage tier is a configuration change.",
        },
        {
          title: "Enterprise readiness built in",
          body: "SAML single sign-on, audit logs, SCIM provisioning and data export are designed in, not retrofitted before a big deal.",
        },
        {
          title: "Operable from day one",
          body: "Structured logging, tracing, alerting and runbooks mean your team can see and fix production without us.",
        },
      ],
      process: [
        {
          title: "Model the business",
          body: "We define tenants, roles, plans and the events that drive revenue, then draw the domain model before any code is written.",
        },
        {
          title: "Decide the hard parts",
          body: "Tenancy model, data residency, billing provider and auth approach are settled in a short architecture review with written trade-offs.",
        },
        {
          title: "Build the core vertical slice",
          body: "Sign-up, billing, one core workflow and the admin view go live end to end first, so risk surfaces early.",
        },
        {
          title: "Harden for paying customers",
          body: "We add rate limits, backups, security review, load testing and a staged rollout with real accounts.",
        },
        {
          title: "Grow with the roadmap",
          body: "We continue in two-week cycles on the features that move activation and retention, guided by product analytics.",
        },
      ],
      tech: [
        "Next.js",
        "TypeScript",
        "Node.js",
        "Postgres",
        "Stripe Billing",
        "Redis",
        "AWS",
        "Terraform",
        "WorkOS",
        "PostHog",
      ],
      stats: [
        { value: "12 weeks", label: "Typical idea to first paying customers" },
        { value: "99.95%", label: "Uptime across managed production platforms" },
        { value: "-40%", label: "Time to launch new pricing plans" },
      ],
      faqs: [
        {
          q: "Which tenancy model should we use?",
          a: "Most early products do well with a shared database and row-level security. If customers demand dedicated data or you sell to regulated sectors, we design the path to schema or database isolation from the start.",
        },
        {
          q: "Can you work with our in-house team?",
          a: "Yes. We frequently run mixed teams, with shared standards, code review and documentation. Many clients start with us building the core and then bring development in-house.",
        },
        {
          q: "Who owns the code and infrastructure?",
          a: "You do. Everything lives in your repositories and cloud accounts from the first commit, with no proprietary frameworks or licences from us.",
        },
        {
          q: "What does it cost to build a SaaS product?",
          a: "A focused first release usually lands between three and five months of a small senior team. We give a fixed range after a one to two week discovery, with scope trade-offs made explicit.",
        },
      ],
    },
    {
      slug: "custom-software-development",
      name: "Custom Software Development",
      short:
        "Bespoke internal systems that fit the way your business actually runs, replacing spreadsheets and brittle off-the-shelf workarounds.",
      headline: "Software shaped around your operations",
      intro:
        "When off-the-shelf tools force your process to bend, we build systems that fit it: scheduling, logistics, case management, pricing, reporting. We start from how the work is done on the floor, and design for the people who use the system daily.",
      problems: [
        {
          title: "Critical process living in spreadsheets",
          body: "One workbook holds the business, and one person understands it. Errors are invisible until they are expensive.",
        },
        {
          title: "Packaged software that does 70%",
          body: "Teams pay for licences and then maintain workarounds for the missing 30%, usually by hand and usually out of sight.",
        },
        {
          title: "Systems that do not talk",
          body: "Sales, operations and finance each hold a different version of the customer. Reconciliation is a weekly job.",
        },
        {
          title: "Legacy code nobody dares touch",
          body: "An old system works until it does not, and the original developers are gone. Every change risks an outage.",
        },
      ],
      capabilities: [
        "Workflow and approval systems",
        "Legacy system modernisation",
        "ERP and CRM integration",
        "Reporting and operational dashboards",
        "Role-based internal portals",
        "Data migration and cleanup",
      ],
      features: [
        {
          title: "Designed with the people who use it",
          body: "We observe real shifts and prototype with the operators, so the system matches the work rather than an org chart.",
        },
        {
          title: "Incremental replacement",
          body: "Using the strangler pattern, we replace legacy modules one at a time while the business keeps running.",
        },
        {
          title: "Integrations as first-class work",
          body: "Connections to your accounting, ERP and logistics tools are specified, tested and monitored, not left as an afterthought.",
        },
        {
          title: "Documented and maintainable",
          body: "Plain architecture, automated tests and written runbooks mean any competent team can take over the system.",
        },
      ],
      process: [
        {
          title: "Walk the process",
          body: "We spend time with operators, record how work really flows, and collect the exceptions people forget to mention.",
        },
        {
          title: "Define the thinnest useful release",
          body: "We pick the smallest slice that removes real pain and agree success measures such as hours saved or errors avoided.",
        },
        {
          title: "Build with weekly demos",
          body: "Users see working software every week, and their corrections shape the next one. No surprises at the end.",
        },
        {
          title: "Migrate and cut over",
          body: "We clean and migrate data in rehearsals, run old and new in parallel, and set a rollback plan before the switch.",
        },
        {
          title: "Train and support",
          body: "We train users in their own workflow, stay close through the first month and then agree a support rhythm.",
        },
      ],
      tech: [
        "TypeScript",
        "React",
        "Node.js",
        ".NET",
        "Python",
        "Postgres",
        "SQL Server",
        "Docker",
        "Azure",
        "Power BI",
      ],
      stats: [
        { value: "-65%", label: "Manual processing time after rollout" },
        { value: "11 hrs", label: "Saved per employee each week on average" },
        { value: "4.6/5", label: "User satisfaction with internal tools" },
      ],
      faqs: [
        {
          q: "When is custom software better than a SaaS tool?",
          a: "When the process is a source of advantage, when you pay for many seats yet use few features, or when integration costs exceed the licence. We tell you honestly when a configured product is the better choice.",
        },
        {
          q: "Can you modernise our existing system without stopping it?",
          a: "Yes. We wrap the legacy system with an API layer, move modules across one by one, and keep both running in parallel until each piece is proven.",
        },
        {
          q: "How do we keep control of cost?",
          a: "We scope in phases with a fixed budget per phase and a visible backlog. You can stop or redirect after any phase without losing the work done.",
        },
        {
          q: "What happens after launch?",
          a: "We offer a retainer for fixes, small features and monitoring, sized to your needs. The code and documentation are yours, so the arrangement is never a lock-in.",
        },
      ],
    },
    {
      slug: "mvp-development",
      name: "MVP Development",
      short:
        "A focused first version in 8 to 12 weeks, built to test demand and secure funding.",
      headline: "Your first version, in weeks",
      intro:
        "We help founders and corporate teams get a working product in front of real users fast. We cut scope aggressively around the one assumption that must be proven, and build it on a foundation you will not have to throw away.",
      problems: [
        {
          title: "Scope that grows until it never ships",
          body: "Every stakeholder adds a must-have. Nine months later there is still no user feedback and the budget is gone.",
        },
        {
          title: "Unclear what to test first",
          body: "The idea contains ten assumptions and no ranking. Building everything means learning nothing in particular.",
        },
        {
          title: "Prototype that cannot become the product",
          body: "A no-code mock or agency demo proves appeal but cannot take payments or handle real data, so the work starts over.",
        },
        {
          title: "Investors want traction, not slides",
          body: "A pre-seed round needs live usage, retention data and a founder who can explain the numbers.",
        },
      ],
      capabilities: [
        "Assumption mapping and scoping",
        "Rapid UX prototyping and testing",
        "Production-grade first release",
        "Payments and onboarding flows",
        "Analytics for validation metrics",
        "Investor demo and data readiness",
      ],
      features: [
        {
          title: "One hypothesis, one build",
          body: "We name the riskiest assumption and design the release to confirm or kill it with real behaviour, not opinions.",
        },
        {
          title: "Fixed timeline and price",
          body: "You receive a firm date and cost for the agreed scope. Changes trade scope in and out, never time silently.",
        },
        {
          title: "A foundation that scales",
          body: "Typed code, tests on critical paths and sensible infrastructure mean version two builds on version one.",
        },
        {
          title: "Senior team, small and fast",
          body: "A product lead, designer and two senior engineers work as one unit. There are no handoff layers to slow decisions.",
        },
      ],
      process: [
        {
          title: "Two-day discovery sprint",
          body: "We map assumptions, interview three to five target users and rank risk, leaving a one-page scope and a success threshold.",
        },
        {
          title: "Clickable prototype",
          body: "A tested Figma prototype validates the core flow with real users before a line of production code is written.",
        },
        {
          title: "Build in weekly releases",
          body: "We deploy to a live staging environment every week, so you can try the product and redirect priorities early.",
        },
        {
          title: "Launch to a controlled cohort",
          body: "We onboard the first 20 to 100 users personally, with analytics and session recording watching the key funnel.",
        },
        {
          title: "Decide: iterate, pivot or scale",
          body: "We review the numbers against the threshold set at the start and write the plan for the next phase.",
        },
      ],
      tech: [
        "Next.js",
        "TypeScript",
        "Supabase",
        "Postgres",
        "Stripe",
        "Vercel",
        "React Native",
        "Figma",
        "PostHog",
        "Resend",
      ],
      stats: [
        { value: "10 weeks", label: "Median brief to live product" },
        { value: "18 of 22", label: "MVPs that reached first paying users" },
        { value: "$4.2M", label: "Raised by founders in the 12 months after launch" },
      ],
      faqs: [
        {
          q: "What belongs in an MVP and what does not?",
          a: "Only what is needed to test the core assumption with real users: one primary flow, sign-up, and payment if willingness to pay is the question. Admin panels, settings and edge cases are deferred until usage justifies them.",
        },
        {
          q: "Will we have to rebuild after the MVP?",
          a: "Not from scratch. We use mainstream, well-supported stacks and keep modules clean, so the codebase grows into the product. Some pieces will be rewritten, which is normal and planned.",
        },
        {
          q: "Do you take equity or only fees?",
          a: "We work for fees on a fixed scope. This keeps incentives plain and leaves your cap table untouched.",
        },
        {
          q: "Can you help with the idea before building?",
          a: "Yes, the discovery sprint exists for this. If the evidence says the idea needs a different shape, we say so before you spend on development.",
        },
      ],
    },
    {
      slug: "api-development",
      name: "API Development",
      short:
        "Fast, documented, versioned APIs and integrations that partners and your own apps can depend on for years.",
      headline: "APIs other teams enjoy using",
      intro:
        "We design and build REST, GraphQL and event-driven interfaces that are consistent, secure and observable. The emphasis is on contracts: clear schemas, backwards compatibility and documentation that lets a developer succeed without calling you.",
      problems: [
        {
          title: "Inconsistent endpoints",
          body: "Naming, pagination and errors differ across services. Every consumer writes custom handling and bugs follow.",
        },
        {
          title: "Breaking changes without warning",
          body: "A field rename takes down a partner integration. Without versioning and contract tests, nobody knows what depends on what.",
        },
        {
          title: "Slow responses under load",
          body: "N+1 queries and missing caches turn a quick prototype into a bottleneck once real traffic arrives.",
        },
        {
          title: "Integrations held together by cron jobs",
          body: "Data syncs by polling, fails silently and drifts. Nobody is paged until a customer complains.",
        },
      ],
      capabilities: [
        "REST and GraphQL API design",
        "Webhook and event architecture",
        "OAuth2 and API key security",
        "Third-party integration builds",
        "OpenAPI documentation and SDKs",
        "Rate limiting and observability",
      ],
      features: [
        {
          title: "Contract-first design",
          body: "We write the OpenAPI or GraphQL schema first, review it with consumers, then generate types, mocks and tests from it.",
        },
        {
          title: "Safe evolution",
          body: "Versioning policy, deprecation windows and consumer-driven contract tests let you change the API without breaking partners.",
        },
        {
          title: "Reliable event delivery",
          body: "Webhooks and queues use signed payloads, retries with backoff and dead-letter handling, with a replay tool for support.",
        },
        {
          title: "Developer experience as a feature",
          body: "Interactive docs, a sandbox, typed SDKs and clear error messages shorten a partner's time to first call.",
        },
      ],
      process: [
        {
          title: "Inventory consumers and use cases",
          body: "We list who calls what today, from which systems, and which workflows break if a response changes.",
        },
        {
          title: "Write and review the contract",
          body: "The schema, auth model and error format are agreed with consumer teams before implementation begins.",
        },
        {
          title: "Implement with a mock first",
          body: "Consumers build against a generated mock while we implement the service, removing the blocking dependency between teams.",
        },
        {
          title: "Load test and secure",
          body: "We profile queries, add caching, run k6 load tests to your target throughput and complete an OWASP API review.",
        },
        {
          title: "Publish and support adoption",
          body: "We release docs, SDKs and a changelog, then watch usage dashboards and errors as partners onboard.",
        },
      ],
      tech: [
        "Node.js",
        "NestJS",
        "Go",
        "GraphQL",
        "OpenAPI",
        "Postgres",
        "Redis",
        "Kafka",
        "AWS API Gateway",
        "Kong",
      ],
      stats: [
        { value: "p95 < 120 ms", label: "Response time at target load" },
        { value: "99.99%", label: "Webhook delivery within retry window" },
        { value: "-70%", label: "Partner integration time with SDKs and docs" },
      ],
      faqs: [
        {
          q: "REST or GraphQL?",
          a: "REST suits public, cacheable resources and simple partner access. GraphQL pays off when many clients need flexible views of the same data. We often use both: REST outwards, GraphQL for your own front ends.",
        },
        {
          q: "Can you build against a messy legacy backend?",
          a: "Yes. We put a clean facade in front of it, normalise the data and hide the oddities, which also gives you room to replace the backend later without touching consumers.",
        },
        {
          q: "How do you secure the API?",
          a: "OAuth2 or scoped API keys, strict input validation, rate limiting, audit logs and secrets in a vault. We test against the OWASP API Security Top 10 before release.",
        },
        {
          q: "Do you provide client SDKs?",
          a: "We generate typed SDKs for the languages your consumers use, from the same schema as the docs. They stay in sync because the contract is the single source.",
        },
      ],
    },
  ],
};
