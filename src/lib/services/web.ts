import type { ServiceCategory } from "./types";

export const web: ServiceCategory = {
  slug: "website-development",
  name: "Website Development",
  tagline: "Fast, polished websites that earn their place",
  description:
    "We build websites and web applications that load quickly, rank well and convert, from brand sites to complex commerce. Design, engineering and performance are handled by one team accountable for the result.",
  services: [
    {
      slug: "custom-website-development",
      name: "Custom Website Development",
      short:
        "Hand-built, design-led websites with fast load times, clean code and full control over every interaction.",
      headline: "A website built entirely around you",
      intro:
        "We design and code sites from the ground up, without page-builder bloat or template limits. Performance, accessibility and search visibility are engineering requirements here, measured on every release.",
      problems: [
        {
          title: "Template sites that look like everyone else's",
          body: "A themed site gets live quickly but cannot express the brand or support a distinctive experience. Customisation turns into fighting the theme.",
        },
        {
          title: "Slow pages costing visitors",
          body: "Heavy plugins and unoptimised images push load time past four seconds. Mobile visitors leave before the page appears.",
        },
        {
          title: "Marketing blocked by developers",
          body: "Changing a headline or building a landing page needs a ticket. Campaigns launch late and momentum fades.",
        },
        {
          title: "Invisible to search",
          body: "Client-side rendering, poor structure and missing metadata leave good content unindexed or poorly ranked.",
        },
      ],
      capabilities: [
        "Bespoke UI and interaction design",
        "Next.js and React builds",
        "Core Web Vitals optimisation",
        "Accessible, WCAG-aligned markup",
        "Headless CMS integration",
        "Motion and animation craft",
      ],
      features: [
        {
          title: "Performance budgets enforced",
          body: "We set targets for LCP, CLS and bundle size up front and fail the build when a change breaks them.",
        },
        {
          title: "Editable without developers",
          body: "Structured content models and reusable blocks let your team publish pages and campaigns on their own.",
        },
        {
          title: "Search-ready foundations",
          body: "Server rendering, semantic HTML, schema markup, clean URLs and redirect maps are built in rather than patched later.",
        },
        {
          title: "Design and code in one team",
          body: "Designers and engineers work in the same sprint, so what is approved in Figma is what ships, down to the easing curve.",
        },
      ],
      process: [
        {
          title: "Strategy and content audit",
          body: "We review goals, audience, analytics and existing content, and define the sitemap and conversion paths before design.",
        },
        {
          title: "Design system and key pages",
          body: "We design type, colour, components and the main templates in Figma, reviewing with you at each stage.",
        },
        {
          title: "Build and connect the CMS",
          body: "Components are coded and wired to the content model, with staging links so your team can see progress daily.",
        },
        {
          title: "Quality and performance pass",
          body: "We test across devices and browsers, audit accessibility, tune Core Web Vitals and verify SEO and redirects.",
        },
        {
          title: "Launch and train",
          body: "We deploy with monitoring, train your editors and stay on watch for the first weeks for fixes and measurement.",
        },
      ],
      tech: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
        "Sanity",
        "Vercel",
        "Figma",
        "Playwright",
      ],
      stats: [
        { value: "98", label: "Typical mobile Lighthouse performance score" },
        { value: "+46%", label: "Average lift in enquiry conversion" },
        { value: "< 1.2 s", label: "Largest contentful paint on key pages" },
      ],
      faqs: [
        {
          q: "Why custom instead of WordPress or a theme?",
          a: "Custom code gives better performance, tighter security and no ceiling on design. If your needs are simple and the budget small, we will say a theme is the right call.",
        },
        {
          q: "Can we edit the content ourselves?",
          a: "Yes. We pair the front end with a headless CMS such as Sanity, designed around your content, with previews and roles. Editors never touch code.",
        },
        {
          q: "How long does a custom site take?",
          a: "A typical marketing site takes six to ten weeks from kickoff to launch. Timing depends mainly on how quickly content and feedback arrive.",
        },
        {
          q: "Will you handle SEO during the build?",
          a: "Yes. Technical SEO, redirects, metadata and structured data are part of the build, and we benchmark rankings before and after migration so nothing is lost.",
        },
      ],
    },
    {
      slug: "business-websites",
      name: "Business Websites",
      short:
        "Credible, quick-to-launch websites for service businesses that turn local and referral traffic into enquiries.",
      headline: "A website that wins you clients",
      intro:
        "For consultancies, clinics, firms and trades, we deliver professional sites that explain what you do, prove you are good at it and make contacting you effortless. The scope is focused and the timeline short, with no unnecessary complexity.",
      problems: [
        {
          title: "An outdated site undermining trust",
          body: "Prospects check your website before they call. A dated layout or broken mobile view costs you the enquiry you never see.",
        },
        {
          title: "No clear path to contact",
          body: "Visitors read the site but cannot tell what to do next. Forms are buried and phone numbers are not tappable.",
        },
        {
          title: "Not found when locals search",
          body: "Competitors appear in map results and local searches while your business is missing or listed inconsistently.",
        },
        {
          title: "Nobody owns the site",
          body: "The original developer is unreachable, the hosting is unclear and a plugin update broke the contact form last month.",
        },
      ],
      capabilities: [
        "Service and location pages",
        "Lead forms with CRM routing",
        "Local SEO setup",
        "Booking and calendar integration",
        "Testimonial and case study layouts",
        "Managed hosting and care plans",
      ],
      features: [
        {
          title: "Built to convert",
          body: "Every page has one clear action. Calls, forms and bookings are tracked so you know which pages produce enquiries.",
        },
        {
          title: "Local visibility included",
          body: "We set up Google Business Profile, local schema and consistent listings, so you appear where nearby customers look.",
        },
        {
          title: "Launch in weeks",
          body: "Proven page structures and a focused scope take you from brief to live in four to six weeks.",
        },
        {
          title: "One accountable partner",
          body: "Hosting, security updates, backups and small changes are covered under a care plan with a named contact.",
        },
      ],
      process: [
        {
          title: "Kickoff and positioning",
          body: "We clarify your services, ideal clients and what makes you the better choice, then write the page outline.",
        },
        {
          title: "Copy and imagery",
          body: "We write or edit the page copy and arrange photography, so the site speaks plainly and looks like your real business.",
        },
        {
          title: "Design and build",
          body: "You approve a design for the homepage and one inner page, then we build the rest on the same system.",
        },
        {
          title: "Connect and test",
          body: "Forms, bookings, analytics and call tracking are connected and tested end to end on real phones.",
        },
        {
          title: "Go live and monitor",
          body: "We launch, submit to search engines, and review the first month of enquiries with you.",
        },
      ],
      tech: [
        "Next.js",
        "WordPress",
        "Webflow",
        "Sanity",
        "Google Analytics 4",
        "Google Business Profile",
        "Calendly",
        "HubSpot",
        "Cloudflare",
      ],
      stats: [
        { value: "5 weeks", label: "Average brief to live site" },
        { value: "+62%", label: "Increase in qualified enquiries in six months" },
        { value: "100%", label: "Sites passing mobile usability checks" },
      ],
      faqs: [
        {
          q: "How many pages will my website have?",
          a: "Most business sites need five to twelve pages: home, services, about, proof, contact and a few supporting pages. We scope what your customers actually look for rather than padding the count.",
        },
        {
          q: "Can you write the copy?",
          a: "Yes. We write in plain, specific language based on a short interview with you, then revise it with your feedback. It is far more effective than generic filler.",
        },
        {
          q: "What does ongoing care involve?",
          a: "Hosting, uptime monitoring, security patches, backups and a monthly allowance of changes. You always know who to contact and what it costs.",
        },
        {
          q: "Will we be able to update it?",
          a: "Yes. You get a simple editor for text, images and posts, with a short training session and recorded guides.",
        },
      ],
    },
    {
      slug: "ecommerce-development",
      name: "E-commerce Development",
      short:
        "Online stores on Shopify or headless stacks, engineered for speed, margin and a checkout people finish.",
      headline: "Stores built to sell, not just list",
      intro:
        "We build and rebuild online stores where conversion rate, page speed and operational fit decide the result. Whether the answer is a tuned Shopify theme, Shopify Hydrogen or a custom headless build, we choose on your catalogue, team and growth plans.",
      problems: [
        {
          title: "Checkout abandonment",
          body: "Surprise shipping costs, forced accounts and slow payment steps send a large share of carts away before purchase.",
        },
        {
          title: "Catalogue and inventory chaos",
          body: "Stock levels differ between the store, marketplace and warehouse. Overselling creates refunds and unhappy customers.",
        },
        {
          title: "Platform fighting your business model",
          body: "Subscriptions, B2B pricing, bundles or made-to-order products need workarounds that apps and plugins only partly solve.",
        },
        {
          title: "Mobile experience lagging",
          body: "Most traffic is on phones, yet filters, galleries and payment are designed for desktop and tested last.",
        },
      ],
      capabilities: [
        "Shopify theme and app development",
        "Headless commerce storefronts",
        "Payment and checkout optimisation",
        "ERP and inventory integration",
        "Subscriptions and B2B pricing",
        "Product feed and marketplace sync",
      ],
      features: [
        {
          title: "Platform chosen on merit",
          body: "We compare Shopify, Shopify Plus, WooCommerce and headless options against your catalogue, team skills and total cost, and justify the pick.",
        },
        {
          title: "Checkout engineered for completion",
          body: "Express wallets, address autocomplete, clear delivery promises and tested error handling lift the share of carts that finish.",
        },
        {
          title: "Operations connected",
          body: "Orders, stock, shipping and accounting sync with your ERP, 3PL and finance tools without manual exports.",
        },
        {
          title: "Measured growth",
          body: "Server-side tracking and clean analytics show real revenue per visitor, so optimisation targets what matters.",
        },
      ],
      process: [
        {
          title: "Audit the funnel and catalogue",
          body: "We analyse analytics, session recordings and product data to find where revenue leaks and what the catalogue structure needs.",
        },
        {
          title: "Select the platform and architecture",
          body: "We recommend a stack with costs, trade-offs and a migration plan for products, customers and order history.",
        },
        {
          title: "Design key journeys",
          body: "Collection, product, cart and checkout are designed mobile-first, then tested with users before development.",
        },
        {
          title: "Build and integrate",
          body: "We develop the storefront and connect payments, tax, shipping, inventory and email with automated tests on the order flow.",
        },
        {
          title: "Launch and optimise",
          body: "We cut over with redirects and a rollback plan, then run structured A/B tests on the highest-traffic pages.",
        },
      ],
      tech: [
        "Shopify",
        "Shopify Hydrogen",
        "Shopify Plus",
        "Next.js",
        "Medusa",
        "Stripe",
        "Klaviyo",
        "Algolia",
        "WooCommerce",
        "Postgres",
      ],
      stats: [
        { value: "+29%", label: "Checkout completion after rebuild" },
        { value: "1.4 s", label: "Median product page load on mobile" },
        { value: "+38%", label: "Revenue per visitor in the first quarter" },
      ],
      faqs: [
        {
          q: "Shopify or a custom headless store?",
          a: "Shopify covers most stores well and costs less to run. We recommend headless when you need highly custom experiences, complex content or multiple storefronts, because it adds engineering overhead.",
        },
        {
          q: "Can you migrate our existing store without losing SEO?",
          a: "Yes. We map every URL, set up redirects, migrate products, customers and orders, and monitor rankings and crawl errors for weeks after cutover.",
        },
        {
          q: "Do you integrate with our ERP and warehouse?",
          a: "Yes. We build integrations with NetSuite, SAP, Brightpearl, ShipStation and most 3PLs, using webhooks and queues so orders and stock stay accurate.",
        },
        {
          q: "How do you handle payments and compliance?",
          a: "We use hosted, PCI-compliant providers such as Stripe, Adyen and Shopify Payments, so card data never touches your servers. Tax, consent and accessibility requirements are covered in the build.",
        },
      ],
    },
    {
      slug: "web-applications",
      name: "Web Applications",
      short:
        "Interactive browser-based applications with real-time features, complex state and the reliability of native software.",
      headline: "Serious software, delivered in the browser",
      intro:
        "We build dashboards, portals, editors and collaboration tools where the interface is the product. The engineering focus is on state management, performance with large datasets, real-time sync and security.",
      problems: [
        {
          title: "Interfaces that choke on real data",
          body: "Tables with ten thousand rows and heavy charts freeze the browser. Users lose trust in the tool quickly.",
        },
        {
          title: "State bugs nobody can reproduce",
          body: "Data goes stale, edits overwrite each other and the screen disagrees with the server. Fixes create new inconsistencies.",
        },
        {
          title: "Desktop software stuck on desktops",
          body: "An installed application limits access, complicates updates and cannot be shared with clients or partners.",
        },
        {
          title: "Access control bolted on late",
          body: "Roles, approvals and audit requirements arrive after launch, and each one means reworking the data model.",
        },
      ],
      capabilities: [
        "Real-time collaboration features",
        "Data-heavy dashboards and tables",
        "Progressive web app delivery",
        "Role-based access and audit",
        "Offline-first sync design",
        "Browser performance profiling",
      ],
      features: [
        {
          title: "Responsive with large data",
          body: "Virtualised rendering, server-side pagination and background workers keep the interface fluid at millions of records.",
        },
        {
          title: "Real-time without conflicts",
          body: "WebSockets and conflict-aware sync let several people work on the same record without overwriting each other.",
        },
        {
          title: "Typed end to end",
          body: "Shared TypeScript types and schema validation between server and client remove a whole class of integration bugs.",
        },
        {
          title: "Secure by construction",
          body: "Authentication, authorisation, input validation and audit logging are part of the architecture and covered by tests.",
        },
      ],
      process: [
        {
          title: "Define users and critical tasks",
          body: "We identify the roles, their top five tasks and the data volumes involved, which drive every later decision.",
        },
        {
          title: "Prototype the hard interaction",
          body: "We build a working spike of the most demanding screen, such as the editor or live board, to prove feasibility early.",
        },
        {
          title: "Architect data and state",
          body: "We design the schema, API, caching and client state model together, choosing real-time or request-response by need.",
        },
        {
          title: "Build in vertical slices",
          body: "Each increment delivers a complete user task across front end, API and database, with end-to-end tests.",
        },
        {
          title: "Harden and observe",
          body: "We load test, review security, add error tracking and session monitoring, then release in stages.",
        },
      ],
      tech: [
        "React",
        "Next.js",
        "TypeScript",
        "tRPC",
        "Node.js",
        "Postgres",
        "WebSockets",
        "Redis",
        "TanStack Query",
        "Playwright",
      ],
      stats: [
        { value: "60 fps", label: "Interaction smoothness on 100k-row views" },
        { value: "< 100 ms", label: "Real-time update latency between users" },
        { value: "-52%", label: "Support tickets after replacing legacy tooling" },
      ],
      faqs: [
        {
          q: "Why build a web app rather than a native one?",
          a: "A web application is reachable from any device, deploys instantly and costs less to maintain. We recommend native only when you need deep hardware access or offline capability that a PWA cannot provide.",
        },
        {
          q: "Can it work offline?",
          a: "Yes, for the workflows that need it. We use service workers and local storage with a defined sync and conflict strategy, and we are upfront about which features stay online-only.",
        },
        {
          q: "How do you structure a large front end?",
          a: "By feature, with a typed API layer, shared component library and strict module boundaries. This keeps teams from stepping on each other as the codebase grows.",
        },
        {
          q: "Can you take over an existing application?",
          a: "Yes. We begin with a code and architecture review, stabilise the critical issues, add tests around the risky parts and then continue development safely.",
        },
      ],
    },
    {
      slug: "cms-development",
      name: "CMS Development",
      short:
        "Content platforms your editors enjoy using, with structured models, previews and workflows that scale across teams and languages.",
      headline: "Content systems your team controls",
      intro:
        "We implement and customise headless and traditional CMS platforms so content can be written once and published anywhere. The work centres on content modelling, editor experience and clean delivery to websites and apps.",
      problems: [
        {
          title: "Editors afraid to touch the site",
          body: "A change to one page shifts the layout of another. Content staff depend on developers for routine edits.",
        },
        {
          title: "Content trapped in page layouts",
          body: "Copy stored as formatted blobs cannot be reused in the app, newsletter or search. Every channel keeps its own copy.",
        },
        {
          title: "Multi-language and multi-brand sprawl",
          body: "Separate sites for each region drift apart. Translations lag behind and nobody knows which version is current.",
        },
        {
          title: "Slow, fragile publishing",
          body: "Edits need a full rebuild, previews do not match production and approvals happen over email.",
        },
      ],
      capabilities: [
        "Headless CMS implementation",
        "Content modelling and migration",
        "Custom editor interfaces",
        "Localisation and translation workflows",
        "Preview and approval workflows",
        "WordPress and Drupal modernisation",
      ],
      features: [
        {
          title: "Structured content, not pages",
          body: "We model your content as typed, reusable entities, so one update reaches the website, app and email together.",
        },
        {
          title: "Live preview for editors",
          body: "Editors see exactly how a change will look in context before publishing, on desktop and mobile.",
        },
        {
          title: "Workflows that match your team",
          body: "Roles, drafts, scheduled releases and approvals mirror how your organisation actually works, with a history of every change.",
        },
        {
          title: "Instant, cached delivery",
          body: "On-demand revalidation and CDN caching publish updates in seconds while pages stay fast under traffic spikes.",
        },
      ],
      process: [
        {
          title: "Audit the content and the people",
          body: "We inventory existing content, interview editors and map who creates, reviews and publishes each content type.",
        },
        {
          title: "Model the content",
          body: "We define the content types, relationships and fields with your team, testing the model against real examples.",
        },
        {
          title: "Configure and customise the CMS",
          body: "We implement schemas, validation, roles and custom inputs, so the editing screen matches the way people think.",
        },
        {
          title: "Migrate content",
          body: "Scripts move and clean existing content, preserving URLs, media and metadata, with a review pass by editors.",
        },
        {
          title: "Train and document",
          body: "We run workshops with your editors, hand over a style and structure guide and remain available through the first release cycle.",
        },
      ],
      tech: [
        "Sanity",
        "Contentful",
        "Strapi",
        "Storyblok",
        "WordPress",
        "Drupal",
        "Next.js",
        "GraphQL",
        "Algolia",
        "Cloudinary",
      ],
      stats: [
        { value: "-75%", label: "Time to publish a new landing page" },
        { value: "9 languages", label: "Managed from a single content model" },
        { value: "0", label: "Developer tickets for routine content edits" },
      ],
      faqs: [
        {
          q: "Which CMS should we choose?",
          a: "It depends on editor needs, content complexity and budget. We shortlist two or three, prototype your content model in each and recommend one with the trade-offs written down.",
        },
        {
          q: "Can you migrate from WordPress to a headless CMS?",
          a: "Yes. We script the migration of posts, pages, media and taxonomies, map URLs to avoid losing search rankings, and run both systems in parallel until you are confident.",
        },
        {
          q: "How do you handle multiple languages and regions?",
          a: "Through field-level or document-level localisation, depending on how different your markets are. We add translation workflows and fallbacks so no page shows missing content.",
        },
        {
          q: "Will our marketing team still need developers?",
          a: "For day-to-day work, no. New page types or components need a developer, but we build a flexible block library so most campaigns are assembled by editors.",
        },
      ],
    },
  ],
};
