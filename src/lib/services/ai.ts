import type { ServiceCategory } from "./types";

export const ai: ServiceCategory = {
  slug: "ai-solutions",
  name: "AI Solutions",
  tagline: "AI that ships, scales and pays for itself",
  description:
    "We design and build language-model systems that run inside real products and real operations, not in demos. Every engagement is anchored to a measurable business metric and an evaluation suite we can defend.",
  services: [
    {
      slug: "ai-development",
      name: "AI Development",
      short:
        "Production LLM systems built around your data, with evaluation, guardrails and cost controls from the first sprint.",
      headline: "AI systems built to survive production",
      intro:
        "We build retrieval, agent and classification systems on top of frontier and open models, wired into your data and your stack. Prototypes are easy; we focus on the evaluation harness, latency budget and cost model that decide whether a system is still running a year later.",
      problems: [
        {
          title: "A demo that cannot be trusted",
          body: "The prototype impressed the board, but nobody can say how often it is wrong. Without a measured baseline, every release is a guess.",
        },
        {
          title: "Answers detached from your data",
          body: "Generic models hallucinate on internal documents, pricing and policy. Retrieval quality, not model choice, is usually what is broken.",
        },
        {
          title: "Inference costs that scale faster than revenue",
          body: "Token spend grows with usage while the unit economics stay unexamined. Routing, caching and smaller models are rarely in the first design.",
        },
        {
          title: "No path from notebook to service",
          body: "Data science output lives in notebooks with no deployment, monitoring or ownership. It never becomes something the business can depend on.",
        },
      ],
      capabilities: [
        "Retrieval-augmented generation pipelines",
        "Tool-using agent architectures",
        "Evaluation and regression harnesses",
        "Fine-tuning and distillation",
        "Model routing and cost control",
        "Observability and drift monitoring",
      ],
      features: [
        {
          title: "Evaluation before features",
          body: "We build a golden dataset and automated scoring in week one, so every change is measured against a number rather than an opinion.",
        },
        {
          title: "Model-agnostic by design",
          body: "Providers sit behind a thin interface. You can move between Claude, GPT and open-weight models as price and quality shift.",
        },
        {
          title: "Guardrails that are testable",
          body: "Input filtering, output validation and PII handling are implemented as code with tests, not as prompt wording alone.",
        },
        {
          title: "Handover that sticks",
          body: "You receive the repository, runbooks and dashboards, and your engineers are paired with ours throughout the build.",
        },
      ],
      process: [
        {
          title: "Frame the decision",
          body: "We define the task, the metric that matters and the cost of a wrong answer, then decide whether AI is the right tool at all.",
        },
        {
          title: "Audit the data",
          body: "We inventory sources, permissions and quality, and build the first ingestion and chunking pass to see what retrieval can realistically deliver.",
        },
        {
          title: "Build the eval set",
          body: "Domain experts label 200 to 500 representative cases. This becomes the benchmark every later decision is judged against.",
        },
        {
          title: "Iterate against the benchmark",
          body: "We compare models, prompts, retrieval strategies and fine-tuning options in short cycles, keeping only changes that move the score.",
        },
        {
          title: "Deploy and monitor",
          body: "We ship behind a feature flag with tracing, spend alerts and a feedback loop, then tune against live traffic.",
        },
      ],
      tech: [
        "OpenAI API",
        "Anthropic Claude API",
        "LangChain",
        "LlamaIndex",
        "pgvector",
        "Pinecone",
        "Python",
        "FastAPI",
        "LangSmith",
        "AWS Bedrock",
      ],
      stats: [
        { value: "92%", label: "Answer accuracy on client-labelled eval sets" },
        { value: "-58%", label: "Inference cost after routing and caching" },
        { value: "6 weeks", label: "Typical time to first production release" },
      ],
      faqs: [
        {
          q: "Should we fine-tune a model or use retrieval?",
          a: "Start with retrieval and good prompting; it is cheaper, auditable and easy to update. We recommend fine-tuning only when the eval set shows a style, format or latency gap that retrieval cannot close.",
        },
        {
          q: "Will our data be used to train third-party models?",
          a: "No. We use enterprise API terms with zero-retention settings, or deploy open-weight models inside your own cloud account when the data requires it.",
        },
        {
          q: "How do you measure whether the system works?",
          a: "Through a labelled evaluation set built with your domain experts, plus live metrics such as resolution rate, escalation rate and user feedback. We report these before and after every significant change.",
        },
        {
          q: "What does a first engagement cost?",
          a: "A scoped proof of value usually runs three to four weeks with a fixed price and a defined success metric. Production builds are scoped from what that proof shows.",
        },
      ],
    },
    {
      slug: "ai-chatbots",
      name: "AI Chatbots",
      short:
        "Conversational assistants for support and sales that answer from your knowledge base and hand off cleanly to people.",
      headline: "Chatbots customers do not abandon",
      intro:
        "We build assistants for web, WhatsApp and in-app use that resolve real requests: order status, policy questions, bookings, qualification. They answer only from approved sources, take actions through your systems and escalate with full context when they should.",
      problems: [
        {
          title: "Support queues full of repeat questions",
          body: "Agents spend most of their day answering the same twenty questions. Handling time rises while the hard cases wait.",
        },
        {
          title: "Bots that dead-end",
          body: "Rule-based flows fail on the first unexpected phrasing. Customers type \"agent\" within two messages and trust drops.",
        },
        {
          title: "Confident wrong answers",
          body: "A bot that invents a refund policy creates a legal and brand problem. Grounding and refusal behaviour need engineering, not hope.",
        },
        {
          title: "Out of hours, out of sales",
          body: "Leads arriving at night get a form and a promise to reply. By morning they have talked to a competitor.",
        },
      ],
      capabilities: [
        "Grounded answers from your content",
        "WhatsApp and web chat deployment",
        "Order and booking actions",
        "Human handoff with context",
        "Multilingual conversation support",
        "Conversation analytics dashboards",
      ],
      features: [
        {
          title: "Answers with citations",
          body: "Every reply links to the source passage. When no source exists, the bot says so and routes the customer onward.",
        },
        {
          title: "Real actions, not just text",
          body: "The assistant checks orders, reschedules appointments and creates tickets through authenticated calls to your systems.",
        },
        {
          title: "Clean escalation",
          body: "Handoff to Zendesk, Intercom or Freshdesk includes the transcript, intent and customer record, so nobody asks twice.",
        },
        {
          title: "Tone that fits the brand",
          body: "We define voice, boundaries and forbidden topics explicitly, and test them against adversarial conversations before launch.",
        },
      ],
      process: [
        {
          title: "Mine the ticket history",
          body: "We cluster six months of conversations to find the intents that make up most of the volume and are safe to automate.",
        },
        {
          title: "Prepare the knowledge base",
          body: "Stale and conflicting articles are the main cause of bad answers. We clean, structure and assign owners to the content.",
        },
        {
          title: "Design conversations and limits",
          body: "We script the happy paths, the refusal behaviour and the escalation triggers, and agree what the bot may never do.",
        },
        {
          title: "Red-team before launch",
          body: "We run prompt-injection, off-topic and abusive test suites, then a shadow period where the bot drafts and agents approve.",
        },
        {
          title: "Launch and tune weekly",
          body: "We review failed conversations each week, patch content and prompts, and widen automation as containment rises.",
        },
      ],
      tech: [
        "Anthropic Claude API",
        "OpenAI API",
        "LangChain",
        "pgvector",
        "WhatsApp Business API",
        "Twilio",
        "Zendesk",
        "Intercom",
        "Next.js",
        "Redis",
      ],
      stats: [
        { value: "64%", label: "Conversations resolved without an agent" },
        { value: "-41%", label: "Average first-response time" },
        { value: "24/7", label: "Coverage across languages and channels" },
      ],
      faqs: [
        {
          q: "How do you stop the bot making things up?",
          a: "Answers are generated only from retrieved passages, and a verification step checks the reply against them. If confidence is low or no source matches, the bot declines and offers a human.",
        },
        {
          q: "Can it work inside WhatsApp and our website at once?",
          a: "Yes. One conversation engine serves multiple channels, with channel-specific formatting and consent handling. History follows the customer across them.",
        },
        {
          q: "What happens when it cannot help?",
          a: "It hands over to your support tool with a summary, the customer details and the steps already tried. Agents see why the escalation happened.",
        },
        {
          q: "How long until it is live?",
          a: "A focused deployment on one channel typically reaches production in four to six weeks. Most of that time goes into content cleanup and testing, not code.",
        },
      ],
    },
    {
      slug: "ai-automation",
      name: "AI Automation",
      short:
        "Document processing, triage and back-office workflows automated end to end, with humans reviewing only the exceptions.",
      headline: "Automate the work nobody wants to own",
      intro:
        "We replace manual data entry, document review and routing with pipelines that read unstructured input, decide, and act. Each pipeline is built with a confidence threshold and a review queue, so automation grows only as far as accuracy allows.",
      problems: [
        {
          title: "Staff re-keying data between systems",
          body: "Invoices, orders and forms arrive as PDFs and emails, then get typed into an ERP by hand. It is slow and a steady source of errors.",
        },
        {
          title: "Rules that break on real documents",
          body: "Template-based OCR fails when a supplier changes a layout. Maintenance of the rules costs more than the manual work it replaced.",
        },
        {
          title: "Work that waits in shared inboxes",
          body: "Requests sit unrouted because someone has to read them first. Response time depends on who happens to be online.",
        },
        {
          title: "Automation nobody dares to switch on",
          body: "Without confidence scores and an audit trail, finance and compliance teams refuse to let a system act unattended.",
        },
      ],
      capabilities: [
        "Invoice and contract extraction",
        "Email classification and routing",
        "Human-in-the-loop review queues",
        "ERP and CRM write-back",
        "Scheduled agent workflows",
        "Audit trails and rollback",
      ],
      features: [
        {
          title: "Confidence-gated automation",
          body: "High-confidence items flow straight through; uncertain ones land in a review queue. The threshold moves as measured accuracy improves.",
        },
        {
          title: "Layout-independent extraction",
          body: "Vision-language models read documents the way a person does, so a new supplier format does not require new rules.",
        },
        {
          title: "Full audit trail",
          body: "Each decision stores the input, the output, the model version and the reviewer. Auditors can reconstruct any action.",
        },
        {
          title: "Fits existing systems",
          body: "We write back to SAP, NetSuite, Xero, HubSpot or your own database through official APIs, with idempotent retries.",
        },
      ],
      process: [
        {
          title: "Shadow the manual process",
          body: "We sit with the team, time each step and sample 500 real cases to understand exceptions before designing anything.",
        },
        {
          title: "Prove extraction accuracy",
          body: "We measure field-level accuracy on your documents across models and pick the cheapest option that clears the bar.",
        },
        {
          title: "Build the pipeline and queue",
          body: "Ingestion, extraction, validation rules, review interface and system write-back are built as one tested workflow.",
        },
        {
          title: "Run in parallel",
          body: "The automation runs alongside the manual process for two to four weeks, and we compare outputs line by line.",
        },
        {
          title: "Raise the threshold gradually",
          body: "Autonomy increases in steps as error rates stay below the limit you set, with alerts when drift appears.",
        },
      ],
      tech: [
        "Anthropic Claude API",
        "OpenAI API",
        "AWS Textract",
        "Azure Document Intelligence",
        "Temporal",
        "n8n",
        "Python",
        "Postgres",
        "AWS Lambda",
        "Zapier",
      ],
      stats: [
        { value: "87%", label: "Documents processed with no human touch" },
        { value: "-73%", label: "Cost per processed document" },
        { value: "99.2%", label: "Field accuracy after review sampling" },
      ],
      faqs: [
        {
          q: "Which processes are good candidates?",
          a: "High-volume, rule-bound work with a clear right answer, such as invoice capture, claims intake or lead routing. We avoid processes where judgement carries legal weight and no one can review the output.",
        },
        {
          q: "What if the model gets it wrong?",
          a: "Validation rules and confidence thresholds catch most errors before they reach your systems, and a sampled human review catches the rest. Every write is logged and reversible.",
        },
        {
          q: "Do we need to replace our existing software?",
          a: "No. The automation layer sits between your inbox, document stores and current systems, using their APIs or, where none exist, a controlled RPA fallback.",
        },
        {
          q: "How is the return calculated?",
          a: "We baseline hours spent, error rework and cycle time before the build, then report the same figures monthly after launch. Most clients see payback within two quarters.",
        },
      ],
    },
    {
      slug: "ai-integration",
      name: "AI Integration",
      short:
        "Add language models, search and recommendations to your existing product without a rewrite or a reliability hit.",
      headline: "Put AI inside the product you already have",
      intro:
        "We embed AI features into live applications: semantic search, drafting, summarisation, recommendations and copilots. The work focuses on the unglamorous parts: streaming, fallbacks, permissions, rate limits and a cost ceiling per user.",
      problems: [
        {
          title: "AI features bolted on awkwardly",
          body: "A chat widget in the corner does not change how people work. The value is in the moment inside the workflow, which takes real product work.",
        },
        {
          title: "Search that misses what users mean",
          body: "Keyword search fails on synonyms and long questions. Users give up and email support instead.",
        },
        {
          title: "Provider outages become your outages",
          body: "A single model API with no timeout or fallback turns a third-party incident into downtime for your customers.",
        },
        {
          title: "Data leaking across tenants",
          body: "Naive retrieval can surface one customer's documents to another. Permissions must be enforced at query time, not assumed.",
        },
      ],
      capabilities: [
        "Semantic and hybrid search",
        "In-app copilots and drafting",
        "Permission-aware retrieval",
        "Streaming UI and fallbacks",
        "Recommendation and ranking models",
        "Usage metering and quotas",
      ],
      features: [
        {
          title: "Tenant-safe retrieval",
          body: "Row-level security and metadata filters apply inside the vector query, so users only ever retrieve what they may see.",
        },
        {
          title: "Resilient by default",
          body: "Timeouts, retries, circuit breakers and provider failover keep the feature degrading gracefully when an API does not.",
        },
        {
          title: "Cost per user, capped",
          body: "Metering and quotas tie AI spend to plans, so a heavy user cannot erase the margin on a subscription.",
        },
        {
          title: "Built into your codebase",
          body: "We work in your repository, follow your conventions and ship through your CI, leaving nothing parallel to maintain.",
        },
      ],
      process: [
        {
          title: "Map the workflow moments",
          body: "We study where users stall, repeat work or leave, and shortlist the two or three places where AI changes the outcome.",
        },
        {
          title: "Design the contract",
          body: "We define the API between your app and the AI layer: inputs, outputs, permissions, latency budget and failure behaviour.",
        },
        {
          title: "Index and secure the data",
          body: "We build the embedding pipeline with incremental updates and enforce access control on every query.",
        },
        {
          title: "Ship behind a flag",
          body: "We release to an internal group, then a percentage of users, measuring task completion and satisfaction against control.",
        },
        {
          title: "Instrument and optimise",
          body: "We review traces, spend and complaints, then tune prompts, caching and model choice against real usage.",
        },
      ],
      tech: [
        "Postgres with pgvector",
        "Elasticsearch",
        "OpenAI Embeddings",
        "Anthropic Claude API",
        "Vercel AI SDK",
        "Next.js",
        "TypeScript",
        "Redis",
        "Langfuse",
        "AWS",
      ],
      stats: [
        { value: "+31%", label: "Search-to-result success rate" },
        { value: "280 ms", label: "Median time to first streamed token" },
        { value: "0", label: "Cross-tenant data exposures in testing" },
      ],
      faqs: [
        {
          q: "Do we have to rewrite our application?",
          a: "No. The AI layer is added as a service or module behind a clear interface, and your existing code calls it. We work with monoliths and microservices alike.",
        },
        {
          q: "Which model provider should we use?",
          a: "We benchmark two or three on your own tasks and choose on quality, latency and price. The integration is built so switching later is a configuration change, not a project.",
        },
        {
          q: "How do you handle user permissions?",
          a: "Access rules are applied as filters during retrieval and again before generation, using the same identity your app already trusts. We test this explicitly with cross-account probes.",
        },
        {
          q: "What will it cost to run?",
          a: "We model cost per active user before building, using real prompt sizes from your data. Caching, smaller models for simple tasks and quotas keep it predictable.",
        },
      ],
    },
  ],
};
