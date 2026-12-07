import type { ServiceCategory } from "./types";

export const operations: ServiceCategory = {
  slug: "operations",
  name: "Operations",
  tagline: "Systems and support that keep the business moving",
  description:
    "We remove manual work, clarify how work flows, and give your teams dependable support. The aim is an operation that runs on defined processes instead of heroics and inbox threads.",
  services: [
    {
      slug: "business-process-automation",
      name: "Business Process Automation",
      short:
        "Replace repetitive manual tasks with reliable automations that connect your tools and cut error rates.",
      headline: "Automate the work nobody should do",
      intro:
        "Every business has hours lost to copying data between systems, chasing approvals and reconciling spreadsheets. We map those processes, automate the right ones, and build with error handling and monitoring so they keep running.",
      problems: [
        {
          title: "Data is re-keyed between systems",
          body: "Staff copy details from CRM to billing to spreadsheets, and every transfer introduces errors.",
        },
        {
          title: "Approvals stall in inboxes",
          body: "Purchase, leave and contract approvals wait on individuals, and nobody can see where a request is stuck.",
        },
        {
          title: "Quick fixes became critical",
          body: "One-off scripts and macros built by former staff now run key processes, with no owner or documentation.",
        },
        {
          title: "Automation fails silently",
          body: "Integrations break after an API change, and the first sign is a customer complaint.",
        },
      ],
      capabilities: [
        "Process mapping and opportunity scoring",
        "Cross-system integration builds",
        "Document and invoice processing",
        "Approval and notification flows",
        "Robotic process automation",
        "Monitoring and alerting",
      ],
      features: [
        {
          title: "Automate by return, not by habit",
          body: "We score each process on hours saved, error cost and complexity, so build effort goes where it pays back.",
        },
        {
          title: "Built to fail safely",
          body: "Retries, validation and alerts mean a broken step is caught and routed to a person, not lost.",
        },
        {
          title: "Right tool for the job",
          body: "We choose between no-code platforms and custom code based on volume, security and long-term maintenance.",
        },
        {
          title: "Documented and handed over",
          body: "Every automation has a runbook, named owner and change log, so your team can maintain it.",
        },
      ],
      process: [
        {
          title: "Map the current process",
          body: "We observe how work actually happens, capturing steps, handoffs, exceptions and time per task.",
        },
        {
          title: "Score and prioritise",
          body: "Candidates are ranked by hours saved, risk reduced and build effort, then agreed with process owners.",
        },
        {
          title: "Design the automated flow",
          body: "We define triggers, data rules, exception paths and where humans stay in the loop.",
        },
        {
          title: "Build and test",
          body: "Automations are developed in a sandbox and tested against real edge cases before going live.",
        },
        {
          title: "Monitor and improve",
          body: "Dashboards track run success, volume and time saved, and we tune flows as processes change.",
        },
      ],
      tech: [
        "Zapier",
        "Make",
        "n8n",
        "Power Automate",
        "UiPath",
        "Airtable",
        "Google Apps Script",
        "Postman",
        "Slack",
      ],
      stats: [
        { value: "35h", label: "Manual hours saved per team each week" },
        { value: "-88%", label: "Data entry errors on automated flows" },
        { value: "<6 mo", label: "Typical payback on automation spend" },
      ],
      faqs: [
        {
          q: "Which processes are best to automate first?",
          a: "Start with high-volume, rule-based tasks that cross systems, such as lead routing, invoice handling or onboarding. They deliver measurable savings quickly and carry little risk.",
        },
        {
          q: "Do we need to replace our existing software?",
          a: "Rarely. We connect the tools you already use through APIs and webhooks, and only recommend replacement when a system cannot be integrated reliably.",
        },
        {
          q: "How do you keep automations secure?",
          a: "We use scoped credentials, least-privilege access, encrypted secrets and audit logs, and we review data handling against your compliance requirements.",
        },
        {
          q: "What happens when an integration breaks?",
          a: "Monitoring alerts us and your owner immediately, failed items are queued for retry or manual handling, and we fix the root cause under our support plan.",
        },
      ],
    },
    {
      slug: "workflow-management",
      name: "Workflow Management",
      short:
        "Design, document and run the workflows that move work between teams with clear owners and visible status.",
      headline: "Work that moves without chasing",
      intro:
        "Automation cannot fix a workflow nobody has defined. We clarify stages, owners and handoffs, implement them in a work management platform, and give leadership real-time visibility into capacity and bottlenecks.",
      problems: [
        {
          title: "Nobody knows who owns what",
          body: "Tasks bounce between teams with unclear accountability, and deadlines slip without an obvious cause.",
        },
        {
          title: "Status lives in meetings",
          body: "Managers hold weekly status calls because no system shows the real state of projects and requests.",
        },
        {
          title: "Teams use different tools",
          body: "Marketing uses one board, engineering another, and operations a spreadsheet, so cross-team work is invisible.",
        },
        {
          title: "Capacity is guesswork",
          body: "Work is assigned by availability of the loudest requester, and overloaded teams discover it too late.",
        },
      ],
      capabilities: [
        "Workflow design and documentation",
        "RACI and ownership models",
        "Platform selection and configuration",
        "Intake and request management",
        "Capacity and resource planning",
        "Reporting and bottleneck analysis",
      ],
      features: [
        {
          title: "Single intake path",
          body: "Structured request forms with required fields replace ad hoc messages and make triage consistent.",
        },
        {
          title: "Defined stages and SLAs",
          body: "Each workflow has explicit statuses, owners and target times, so delays are visible as they happen.",
        },
        {
          title: "Cross-team visibility",
          body: "Shared dashboards show workload, blockers and throughput without asking anyone for an update.",
        },
        {
          title: "Adoption support",
          body: "Training, templates and champion programmes make sure teams use the new system after launch.",
        },
      ],
      process: [
        {
          title: "Interview and observe",
          body: "We talk with each team and trace a sample of real requests from intake to completion.",
        },
        {
          title: "Redesign the workflow",
          body: "We remove redundant steps, define owners, and agree stages, SLAs and escalation paths.",
        },
        {
          title: "Configure the platform",
          body: "Boards, forms, automations and permissions are set up in your chosen tool, or the one we recommend.",
        },
        {
          title: "Pilot with one team",
          body: "A single team runs the new workflow for two to four weeks, and we refine based on real use.",
        },
        {
          title: "Roll out and measure",
          body: "Remaining teams migrate in waves, with cycle time and throughput tracked against the baseline.",
        },
      ],
      tech: [
        "Jira",
        "Asana",
        "Monday.com",
        "ClickUp",
        "Notion",
        "Airtable",
        "Smartsheet",
        "Miro",
        "Slack",
      ],
      stats: [
        { value: "-34%", label: "Average request cycle time" },
        { value: "-50%", label: "Time spent in status meetings" },
        { value: "95%", label: "Team adoption within 90 days" },
      ],
      faqs: [
        {
          q: "Which work management tool should we choose?",
          a: "It depends on team size, technical depth and integrations. We compare options against your workflows and recommend one, and we will configure the tool you already own if it fits.",
        },
        {
          q: "How is this different from automation?",
          a: "Workflow management defines how work should move and who owns it. Automation then removes manual steps within that defined flow, so the order matters.",
        },
        {
          q: "How long does an implementation take?",
          a: "A single-department workflow can go live in four to six weeks. Multi-team rollouts generally take three to four months, including pilot and training.",
        },
        {
          q: "What if teams resist the change?",
          a: "We involve team leads in design, keep the process as light as the work allows, and use champions and short training sessions to build habits.",
        },
      ],
    },
    {
      slug: "technical-support",
      name: "Technical Support",
      short:
        "Responsive, structured IT and product support that resolves issues fast and prevents them from recurring.",
      headline: "Support that fixes the root cause",
      intro:
        "Slow, inconsistent support costs you customer trust and staff time. We run tiered support with clear SLAs, a maintained knowledge base and root-cause reporting, so recurring problems are eliminated rather than repeatedly patched.",
      problems: [
        {
          title: "Tickets bounce between people",
          body: "Issues are reassigned several times before reaching someone who can solve them, and customers repeat themselves.",
        },
        {
          title: "The same issues keep recurring",
          body: "Teams close tickets but never analyse patterns, so identical faults return every month.",
        },
        {
          title: "Out-of-hours gaps",
          body: "Incidents outside office hours wait until morning, and customers on other time zones go unserved.",
        },
        {
          title: "Knowledge sits in people's heads",
          body: "Resolutions are not documented, so onboarding new agents is slow and quality depends on who answers.",
        },
      ],
      capabilities: [
        "Tiered L1 to L3 support",
        "Incident and problem management",
        "Knowledge base creation",
        "24/7 monitoring and on-call cover",
        "Customer and internal helpdesk",
        "Support analytics and reporting",
      ],
      features: [
        {
          title: "Clear SLAs by severity",
          body: "Response and resolution targets are defined per priority level and reported every month.",
        },
        {
          title: "Root-cause analysis",
          body: "Recurring incidents trigger a problem record, a fix and a prevention step, not another quick workaround.",
        },
        {
          title: "Self-service that deflects tickets",
          body: "A searchable knowledge base and guided flows resolve common questions without agent time.",
        },
        {
          title: "Engineers behind the desk",
          body: "Escalations reach engineers who understand your stack, so serious issues are resolved without handoff delay.",
        },
      ],
      process: [
        {
          title: "Assess current support",
          body: "We review ticket volume, categories, resolution times and customer feedback to identify the biggest drains.",
        },
        {
          title: "Design the support model",
          body: "Tiers, SLAs, escalation paths, on-call rotas and communication templates are agreed with your team.",
        },
        {
          title: "Configure tooling",
          body: "The helpdesk, routing rules, macros and monitoring alerts are set up and integrated with your systems.",
        },
        {
          title: "Build the knowledge base",
          body: "We document known fixes and common questions, then publish them for agents and customers.",
        },
        {
          title: "Operate and improve",
          body: "We run the desk, hold monthly service reviews and retire repeat issues through root-cause fixes.",
        },
      ],
      tech: [
        "Zendesk",
        "Freshdesk",
        "Jira Service Management",
        "Intercom",
        "PagerDuty",
        "Datadog",
        "Confluence",
        "Slack",
      ],
      stats: [
        { value: "-45%", label: "Mean time to resolution" },
        { value: "96%", label: "SLA compliance across priorities" },
        { value: "+28pts", label: "Customer satisfaction after 6 months" },
      ],
      faqs: [
        {
          q: "Do you support our customers or our internal staff?",
          a: "Both. We run external customer support desks and internal IT helpdesks, with separate queues, SLAs and reporting for each.",
        },
        {
          q: "Can you provide 24/7 coverage?",
          a: "Yes. We use follow-the-sun staffing and on-call engineers, with severity-based escalation so critical incidents are answered within minutes at any hour.",
        },
        {
          q: "Will you work inside our existing helpdesk?",
          a: "Yes. We can operate in your Zendesk, Jira Service Management or similar platform, or migrate you to a better-fitting one if needed.",
        },
        {
          q: "How do you handle sensitive data?",
          a: "Access is role-based, activity is logged, and agents are trained and vetted. We work within your data protection and compliance requirements, including GDPR.",
        },
      ],
    },
    {
      slug: "business-operations-solutions",
      name: "Business Operations Solutions",
      short:
        "Connect finance, sales, delivery and reporting into one operating model leadership can steer by.",
      headline: "An operating model that scales cleanly",
      intro:
        "As companies grow, the gaps between departments widen: separate systems, conflicting numbers and decisions made from stale reports. We design the systems, data flows and operating rhythm that give leadership one version of the truth.",
      problems: [
        {
          title: "Teams report different numbers",
          body: "Sales, finance and delivery each hold their own revenue and pipeline figures, and board packs take days to reconcile.",
        },
        {
          title: "Systems do not talk to each other",
          body: "CRM, billing, project and HR tools run in isolation, so every handoff relies on manual exports.",
        },
        {
          title: "Growth outpaces the process",
          body: "Practices that worked for 20 people now cause delays and mistakes at 80.",
        },
        {
          title: "Leadership lacks operational visibility",
          body: "Executives learn about delivery risk and margin leakage after the quarter closes, not while it is fixable.",
        },
      ],
      capabilities: [
        "Operating model design",
        "CRM and ERP implementation",
        "Revenue operations alignment",
        "KPI frameworks and dashboards",
        "Data integration and governance",
        "Vendor and tool rationalisation",
      ],
      features: [
        {
          title: "One source of truth",
          body: "Core metrics are defined once and fed from connected systems, so every team sees the same numbers.",
        },
        {
          title: "Process aligned to strategy",
          body: "Operating cadences, ownership and targets are tied to company goals rather than inherited habit.",
        },
        {
          title: "Pragmatic tooling",
          body: "We consolidate overlapping tools and implement only what the business will use and maintain.",
        },
        {
          title: "Leadership dashboards",
          body: "Live reporting on pipeline, utilisation, margin and cash gives executives time to act on risk.",
        },
      ],
      process: [
        {
          title: "Diagnose the operation",
          body: "We review systems, data flows, roles and reporting to locate where time and information are lost.",
        },
        {
          title: "Define the target model",
          body: "Metrics, owners, processes and system landscape are designed and agreed with the leadership team.",
        },
        {
          title: "Sequence the roadmap",
          body: "Changes are phased by impact and dependency, so the business keeps running through the transition.",
        },
        {
          title: "Implement and integrate",
          body: "We configure and connect platforms, migrate data cleanly and train the teams who will own them.",
        },
        {
          title: "Embed the rhythm",
          body: "Weekly and monthly operating reviews, with dashboards, make the new model part of how you run.",
        },
      ],
      tech: [
        "HubSpot",
        "Salesforce",
        "NetSuite",
        "Xero",
        "Looker Studio",
        "Power BI",
        "Airtable",
        "Zapier",
        "Snowflake",
      ],
      stats: [
        { value: "-60%", label: "Time to produce monthly leadership reports" },
        { value: "+19%", label: "Delivery margin through better utilisation" },
        { value: "1", label: "Shared source of truth across departments" },
      ],
      faqs: [
        {
          q: "What size of company is this designed for?",
          a: "It suits growing businesses between 30 and 500 people, where informal processes have started to fail but a full transformation programme would be excessive.",
        },
        {
          q: "Do you implement the software as well as advise?",
          a: "Yes. We design the model and then configure, integrate and migrate data into the platforms, so strategy and delivery stay with one team.",
        },
        {
          q: "How do you avoid disrupting day-to-day work?",
          a: "Changes are phased, piloted with one team and cut over at low-risk points, with training provided before each team moves to the new process.",
        },
        {
          q: "Can you work with our finance and legal teams?",
          a: "We work closely with both. Finance owns the definitions behind reporting and legal reviews data handling, and we build those requirements into the design.",
        },
      ],
    },
  ],
};
