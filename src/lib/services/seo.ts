import type { ServiceCategory } from "./types";

export const seo: ServiceCategory = {
  slug: "seo-services",
  name: "SEO Services",
  tagline: "Organic growth built on engineering and authority",
  description:
    "We treat search as a product channel, not a keyword exercise. Technical rigour, intent-led content and earned authority work together to put you in front of buyers who are already looking.",
  services: [
    {
      slug: "technical-seo",
      name: "Technical SEO",
      short:
        "Fix the crawl, rendering and indexing issues that quietly cap your organic traffic and revenue.",
      headline: "A site search engines can actually read",
      intro:
        "Most ranking problems start below the content layer: wasted crawl budget, JavaScript that never renders, duplicate URLs competing with each other. We audit and fix the infrastructure so every page you publish gets a fair chance to rank.",
      problems: [
        {
          title: "Pages exist but are not indexed",
          body: "Google crawls thousands of low-value URLs while your revenue pages sit in the 'Discovered, not indexed' queue.",
        },
        {
          title: "Core Web Vitals are failing",
          body: "Heavy scripts and unoptimised images push LCP and INP past thresholds, costing rankings and conversions on mobile.",
        },
        {
          title: "JavaScript hides your content",
          body: "Client-side rendering means crawlers see an empty shell, so product and article copy never enters the index.",
        },
        {
          title: "Migrations destroy rankings",
          body: "Redirect gaps, changed URL structures and lost canonicals turn a redesign into a 40% traffic drop.",
        },
      ],
      capabilities: [
        "Full technical site audits",
        "Crawl budget and log analysis",
        "Core Web Vitals remediation",
        "Structured data implementation",
        "JavaScript rendering diagnostics",
        "Migration planning and QA",
      ],
      features: [
        {
          title: "Prioritised by revenue impact",
          body: "Every finding is scored by traffic at stake and engineering effort, so your developers fix what matters first.",
        },
        {
          title: "Developer-ready tickets",
          body: "We write specs with acceptance criteria and code references, not a 90-page PDF that sits in a drive.",
        },
        {
          title: "Log-file evidence",
          body: "Server logs show what Googlebot actually does on your site, replacing guesses with measured crawl behaviour.",
        },
        {
          title: "Regression monitoring",
          body: "Automated checks catch noindex tags, broken canonicals and slow templates before they reach rankings.",
        },
      ],
      process: [
        {
          title: "Crawl and baseline",
          body: "Full-site crawl, Search Console review and log sampling to establish indexation, speed and template health.",
        },
        {
          title: "Diagnose root causes",
          body: "We trace symptoms to templates, CMS settings or infrastructure rather than patching individual URLs.",
        },
        {
          title: "Prioritise the backlog",
          body: "Issues are ranked by traffic potential and effort, then agreed with your engineering lead.",
        },
        {
          title: "Implement with your team",
          body: "We ship fixes alongside your developers or into your repo, with QA on staging before release.",
        },
        {
          title: "Monitor and verify",
          body: "Post-release crawls and index coverage tracking confirm each fix worked and nothing regressed.",
        },
      ],
      tech: [
        "Google Search Console",
        "Screaming Frog",
        "Sitebulb",
        "Ahrefs",
        "PageSpeed Insights",
        "Chrome DevTools",
        "Lumar",
        "BigQuery",
      ],
      stats: [
        { value: "+62%", label: "Indexed revenue pages after remediation" },
        { value: "38%", label: "Average LCP improvement on mobile" },
        { value: "0", label: "Ranking losses on managed migrations" },
      ],
      faqs: [
        {
          q: "How long does a technical audit take?",
          a: "A typical audit takes two to three weeks, depending on site size and access to server logs. You receive a prioritised backlog, not just a list of errors.",
        },
        {
          q: "Do you work with our developers or replace them?",
          a: "We work alongside them. We write the tickets, review pull requests and test on staging, or implement directly if you do not have in-house engineering.",
        },
        {
          q: "Can you handle JavaScript frameworks like Next.js or React?",
          a: "Yes. We diagnose rendering, hydration and routing issues specific to those stacks and recommend SSR, static generation or dynamic rendering where needed.",
        },
        {
          q: "When will we see results from technical fixes?",
          a: "Indexation changes often appear within two to six weeks of release. Ranking gains follow as Google recrawls and reprocesses the affected templates.",
        },
      ],
    },
    {
      slug: "on-page-seo",
      name: "On-Page SEO",
      short:
        "Align page content, structure and intent so each URL earns its place for the queries that matter.",
      headline: "Pages built around what buyers search",
      intro:
        "Ranking is a matching problem between a query's intent and the page that answers it best. We map your keyword landscape to specific URLs, then restructure copy, headings, internal links and schema until each page is the obvious answer.",
      problems: [
        {
          title: "Pages compete with each other",
          body: "Several URLs target the same query, splitting authority so none of them breaks into the top five.",
        },
        {
          title: "Content misses search intent",
          body: "A product page ranks for a research query, or a blog post for a buying query, and neither converts.",
        },
        {
          title: "Strong pages are orphaned",
          body: "Valuable pages sit three or four clicks deep with few internal links, so they never inherit authority.",
        },
        {
          title: "Titles earn impressions, not clicks",
          body: "Rankings are decent but click-through is low because titles and snippets are generic or truncated.",
        },
      ],
      capabilities: [
        "Keyword-to-URL mapping",
        "Search intent analysis",
        "Content gap and refresh planning",
        "Internal linking architecture",
        "Title and snippet optimisation",
        "Schema markup for rich results",
      ],
      features: [
        {
          title: "One query, one best page",
          body: "A cannibalisation audit consolidates overlapping pages so authority concentrates where it can win.",
        },
        {
          title: "Briefs writers can use",
          body: "Each brief covers intent, entities, questions to answer and SERP format, so copy lands right the first time.",
        },
        {
          title: "Internal links with logic",
          body: "A hub-and-spoke link model moves authority from strong pages to commercial pages deliberately.",
        },
        {
          title: "Tested snippets",
          body: "We A/B test titles and meta descriptions against Search Console click-through data and keep what wins.",
        },
      ],
      process: [
        {
          title: "Map queries to pages",
          body: "We cluster keywords by intent and assign each cluster to one URL, flagging gaps and conflicts.",
        },
        {
          title: "Audit existing content",
          body: "Each page is rated against the current top results for depth, freshness, structure and entity coverage.",
        },
        {
          title: "Rewrite and restructure",
          body: "Headings, body copy, media and schema are revised in priority order, starting with pages closest to page one.",
        },
        {
          title: "Rebuild internal links",
          body: "Contextual links and navigation changes route authority toward the pages that earn revenue.",
        },
        {
          title: "Measure and iterate",
          body: "Position, click-through and conversion data guide a quarterly refresh cycle for every optimised page.",
        },
      ],
      tech: [
        "Ahrefs",
        "Semrush",
        "Google Search Console",
        "Surfer SEO",
        "Screaming Frog",
        "Clearscope",
        "GA4",
        "Looker Studio",
      ],
      stats: [
        { value: "+74%", label: "Organic clicks on optimised pages" },
        { value: "2.1x", label: "Keywords ranking in the top ten" },
        { value: "+31%", label: "Average click-through rate lift" },
      ],
      faqs: [
        {
          q: "Do you write the content or just optimise it?",
          a: "Both, depending on scope. We can deliver briefs for your writers, rewrite existing pages ourselves, or produce new content with subject-matter review.",
        },
        {
          q: "How many pages should we optimise first?",
          a: "Start with 15 to 30 pages that already rank between positions 4 and 20. They respond fastest and fund the rest of the programme.",
        },
        {
          q: "Will you change our URLs?",
          a: "Only when the evidence supports it. Where we merge or move pages we implement 301 redirects and monitor the transition closely.",
        },
        {
          q: "How do you handle AI-generated search results?",
          a: "We structure content with clear entities, sourced facts and schema so it is eligible for citation in AI overviews, while still ranking in classic results.",
        },
      ],
    },
    {
      slug: "off-page-seo",
      name: "Off-Page SEO",
      short:
        "Earn editorial links and brand mentions from publications that search engines and buyers both trust.",
      headline: "Authority earned, not bought",
      intro:
        "Links remain one of the strongest ranking signals, and the cheapest ones are the most expensive in the long run. We build authority through digital PR, original data and genuine relationships with publishers in your sector.",
      problems: [
        {
          title: "Competitors out-link you",
          body: "Rivals hold three times your referring domains, and content quality alone will not close that gap.",
        },
        {
          title: "Past link building left a liability",
          body: "Paid directories and spammy guest posts from earlier agencies now sit in your profile and risk a penalty.",
        },
        {
          title: "No assets worth linking to",
          body: "Journalists have no reason to cite a site that publishes nothing original, so outreach goes unanswered.",
        },
        {
          title: "Brand is invisible beyond your site",
          body: "Few publications, communities or AI-answer sources mention you, which weakens trust signals across search.",
        },
      ],
      capabilities: [
        "Digital PR campaigns",
        "Original research and data stories",
        "Editorial link acquisition",
        "Backlink profile audits",
        "Toxic link cleanup and disavow",
        "Brand mention and citation building",
      ],
      features: [
        {
          title: "Relevance over volume",
          body: "We target publications your buyers read, so a single placement carries authority and referral traffic.",
        },
        {
          title: "Linkable assets first",
          body: "Original studies, tools and expert commentary give outreach a story rather than a request.",
        },
        {
          title: "Transparent reporting",
          body: "Every link is reported with domain rating, relevance, placement and anchor, with nothing hidden in a total.",
        },
        {
          title: "Risk-aware profile hygiene",
          body: "We audit and clean legacy links before building new ones so progress is not offset by old damage.",
        },
      ],
      process: [
        {
          title: "Audit the link profile",
          body: "We assess referring domains, anchor distribution, toxicity and the gap against your top three competitors.",
        },
        {
          title: "Define the angles",
          body: "We identify newsworthy stories in your data, expertise and product that journalists would cover.",
        },
        {
          title: "Build the assets",
          body: "Research, visuals, tools or expert commentary are produced to a publishable standard before outreach begins.",
        },
        {
          title: "Pitch and place",
          body: "Personalised outreach targets named editors and writers, with follow-up tied to their publishing cycles.",
        },
        {
          title: "Report and compound",
          body: "We track rankings, referral traffic and domain growth, then reuse winning angles in the next campaign.",
        },
      ],
      tech: [
        "Ahrefs",
        "Semrush",
        "Majestic",
        "Muck Rack",
        "BuzzSumo",
        "Pitchbox",
        "Google Search Console",
        "Looker Studio",
      ],
      stats: [
        { value: "3.2x", label: "Growth in referring domains in 12 months" },
        { value: "DR 70+", label: "Average authority of placements" },
        { value: "+48%", label: "Non-brand organic traffic after campaigns" },
      ],
      faqs: [
        {
          q: "Do you buy links or use private blog networks?",
          a: "No. Every link we report was earned editorially or through genuine partnership. Paid and networked links put your domain at risk, and we will not touch them.",
        },
        {
          q: "How many links can we expect per month?",
          a: "It depends on the story and sector, but a focused campaign typically lands 8 to 20 high-authority placements. We commit to quality thresholds, not link counts.",
        },
        {
          q: "How long before rankings move?",
          a: "Links usually influence rankings within two to four months. Digital PR compounds, so the second and third campaigns tend to perform noticeably better.",
        },
        {
          q: "Can you work in a niche or regulated sector?",
          a: "Yes. We have placed work in finance, healthcare and B2B software, where we involve your subject experts and compliance reviewers early.",
        },
      ],
    },
    {
      slug: "local-seo",
      name: "Local SEO",
      short:
        "Win the map pack and local searches across every location, with listings and reviews that convert.",
      headline: "Be the obvious choice nearby",
      intro:
        "Local search is decided by proximity, prominence and relevance, and most businesses only manage one of the three. We align your Google Business Profiles, citations, reviews and location pages so each branch ranks where its customers are.",
      problems: [
        {
          title: "Inconsistent business data",
          body: "Different names, phone numbers and addresses across directories confuse search engines and suppress map rankings.",
        },
        {
          title: "Weak or thin location pages",
          body: "Branch pages are duplicated templates with a swapped city name, giving Google no reason to rank them.",
        },
        {
          title: "Few reviews and no replies",
          body: "Competitors show 200 reviews and active responses, while your profiles show a handful and silence.",
        },
        {
          title: "Calls and visits are not tracked",
          body: "You cannot tell which profile, keyword or listing drives phone calls, directions and walk-ins.",
        },
      ],
      capabilities: [
        "Google Business Profile optimisation",
        "Multi-location page strategy",
        "Citation cleanup and building",
        "Review generation and response",
        "Local rank tracking by grid",
        "Call and direction tracking",
      ],
      features: [
        {
          title: "Location pages with substance",
          body: "Each branch page carries unique content, staff, services, local proof and structured data.",
        },
        {
          title: "Review systems that run themselves",
          body: "Automated post-service requests and response templates grow review volume without breaching platform policy.",
        },
        {
          title: "Grid-based visibility",
          body: "Geo-grid rank tracking shows exactly where each location appears across its service area, not at one pin.",
        },
        {
          title: "Offline conversion tracking",
          body: "Call tracking and UTM-tagged profile links tie local visibility to enquiries and bookings.",
        },
      ],
      process: [
        {
          title: "Audit listings and data",
          body: "We reconcile name, address and phone data across Google, Apple, Bing and key directories.",
        },
        {
          title: "Optimise the profiles",
          body: "Categories, services, products, photos, attributes and posts are rebuilt for each location.",
        },
        {
          title: "Build location pages",
          body: "Each branch gets a dedicated page with unique copy, local schema, embedded maps and internal links.",
        },
        {
          title: "Grow reviews and citations",
          body: "We set up review requests, reply workflows and targeted local citations from relevant sources.",
        },
        {
          title: "Track and refine",
          body: "Monthly reporting covers grid rankings, calls, direction requests and bookings by location.",
        },
      ],
      tech: [
        "Google Business Profile",
        "BrightLocal",
        "Whitespark",
        "Local Falcon",
        "Semrush",
        "CallRail",
        "GA4",
        "Looker Studio",
      ],
      stats: [
        { value: "+85%", label: "Map pack impressions across locations" },
        { value: "+54%", label: "Calls and direction requests" },
        { value: "4.6", label: "Average review rating after programme" },
      ],
      faqs: [
        {
          q: "How many locations can you manage?",
          a: "We work with single-site businesses through to networks of several hundred branches. Larger rollouts use templated workflows with local content layered on top.",
        },
        {
          q: "Do you handle service-area businesses with no storefront?",
          a: "Yes. We configure service areas correctly, build city and region pages and avoid the address mistakes that get profiles suspended.",
        },
        {
          q: "Can you remove fake or unfair reviews?",
          a: "We flag and escalate reviews that violate platform policy, but removal is Google's decision. Our focus is building enough genuine reviews to outweigh the noise.",
        },
        {
          q: "How soon will we see map pack movement?",
          a: "Profile fixes can shift visibility within weeks. Sustained ranking improvements, especially in competitive cities, usually take three to six months.",
        },
      ],
    },
  ],
};
