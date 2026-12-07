import type { ServiceCategory } from "./types";

export const marketing: ServiceCategory = {
  slug: "digital-marketing",
  name: "Digital Marketing",
  tagline: "Paid and organic channels held to revenue",
  description:
    "We plan, run and measure marketing against pipeline and profit, not vanity metrics. Channel strategy, creative and analytics sit in one team, so budget moves to what actually performs.",
  services: [
    {
      slug: "social-media-marketing",
      name: "Social Media Marketing",
      short:
        "Build an audience and a pipeline on the platforms where your buyers already spend their attention.",
      headline: "Social that earns attention and revenue",
      intro:
        "Posting consistently is not a strategy. We define the role of each platform, build a content system around your audience's interests, and connect organic and paid social to measurable business outcomes.",
      problems: [
        {
          title: "Posting without a point of view",
          body: "Content fills a calendar but says nothing distinctive, so engagement stays flat and the audience never converts.",
        },
        {
          title: "Followers who never buy",
          body: "Audience numbers grow while enquiries, sign-ups and sales do not move, because content is not tied to a funnel.",
        },
        {
          title: "Every platform treated the same",
          body: "One asset is resized for LinkedIn, Instagram and TikTok, and it underperforms on all three.",
        },
        {
          title: "No way to prove impact",
          body: "Social influence shows up as direct and branded search, but reporting stops at likes and reach.",
        },
      ],
      capabilities: [
        "Platform and audience strategy",
        "Content systems and calendars",
        "Short-form video production",
        "Community management",
        "Influencer and creator partnerships",
        "Social analytics and attribution",
      ],
      features: [
        {
          title: "Platform-native creative",
          body: "We design for each feed's format, pace and culture instead of repurposing a single asset everywhere.",
        },
        {
          title: "Content pillars tied to funnel stages",
          body: "Awareness, consideration and conversion content each have a defined job and a measure of success.",
        },
        {
          title: "Organic and paid working together",
          body: "Top-performing organic posts are promoted, and paid insights feed back into the content plan.",
        },
        {
          title: "Reporting on business outcomes",
          body: "Dashboards connect social activity to leads, assisted conversions and branded demand.",
        },
      ],
      process: [
        {
          title: "Audience and competitor review",
          body: "We analyse who engages with your category, what formats win, and where competitors are weak.",
        },
        {
          title: "Set the platform roles",
          body: "Each channel gets a defined objective, audience and metric, and we drop the ones that do not earn their place.",
        },
        {
          title: "Build the content engine",
          body: "Pillars, formats, production workflows and approval paths are set so output stays consistent and on brand.",
        },
        {
          title: "Publish, engage and amplify",
          body: "We post, respond in community, and put paid budget behind posts that show early traction.",
        },
        {
          title: "Review and reallocate",
          body: "Monthly reviews shift effort toward formats and platforms that deliver pipeline.",
        },
      ],
      tech: [
        "Meta Business Suite",
        "LinkedIn Campaign Manager",
        "TikTok Ads Manager",
        "Sprout Social",
        "Hootsuite",
        "Canva",
        "CapCut",
        "GA4",
      ],
      stats: [
        { value: "3.8x", label: "Engagement rate versus category average" },
        { value: "-41%", label: "Cost per lead from social channels" },
        { value: "+120%", label: "Branded search lift after 6 months" },
      ],
      faqs: [
        {
          q: "Which platforms should we be on?",
          a: "Only the ones where your buyers are present and your team can sustain quality. For most B2B brands that means LinkedIn and one video channel, and for consumer brands it varies by audience age.",
        },
        {
          q: "Do you create the content or just schedule it?",
          a: "We handle strategy, copy, design and video editing end to end. Where you have internal experts, we run structured interviews to capture their knowledge.",
        },
        {
          q: "How do you handle negative comments?",
          a: "We agree response guidelines and escalation paths upfront. Most issues are answered within hours, and anything sensitive is routed to you before we reply.",
        },
        {
          q: "How long until we see results?",
          a: "Engagement signals improve within the first two months. Pipeline impact generally becomes measurable between months three and six.",
        },
      ],
    },
    {
      slug: "ppc-advertising",
      name: "PPC Advertising",
      short:
        "Search and display campaigns structured for intent, controlled spend and a cost per acquisition you can scale.",
      headline: "Paid search that pays for itself",
      intro:
        "Most PPC accounts waste a fifth of their budget on irrelevant queries and broad match drift. We rebuild structure around intent, tighten tracking, and manage bids and creative against margin so spend scales without eroding return.",
      problems: [
        {
          title: "Budget leaks into irrelevant queries",
          body: "Broad match and thin negative lists send clicks to searches that will never convert.",
        },
        {
          title: "Rising CPCs with flat conversions",
          body: "Auction pressure increases while landing pages and offers stay unchanged, so cost per acquisition climbs.",
        },
        {
          title: "Automation running unsupervised",
          body: "Smart bidding and Performance Max optimise toward cheap, low-quality conversions because signals are poor.",
        },
        {
          title: "Conversions are mis-measured",
          body: "Duplicate tags, missing offline data and unclear attribution mean the account optimises toward the wrong goal.",
        },
      ],
      capabilities: [
        "Google Ads search management",
        "Performance Max and Shopping",
        "Microsoft Advertising campaigns",
        "Landing page testing",
        "Conversion tracking setup",
        "Search term and negative audits",
      ],
      features: [
        {
          title: "Intent-based account structure",
          body: "Campaigns are split by commercial intent and margin, so budgets and bids reflect what each query is worth.",
        },
        {
          title: "Clean conversion signals",
          body: "Enhanced conversions and offline imports train bidding algorithms on real revenue, not form fills.",
        },
        {
          title: "Continuous creative testing",
          body: "Responsive ad assets and landing pages are tested on a fixed cadence with statistical thresholds.",
        },
        {
          title: "Weekly search term control",
          body: "We review queries every week, so wasted spend is stopped early rather than found in a quarterly audit.",
        },
      ],
      process: [
        {
          title: "Account and tracking audit",
          body: "We review structure, search terms, tag integrity and attribution to quantify current waste.",
        },
        {
          title: "Define targets and margins",
          body: "We set target CPA or ROAS from unit economics, then model the spend ceiling for each campaign.",
        },
        {
          title: "Rebuild campaigns",
          body: "New structure, keyword themes, negatives, ad copy and extensions launch alongside a landing page plan.",
        },
        {
          title: "Optimise bids and budgets",
          body: "Daily monitoring and weekly adjustments move spend toward high-return segments.",
        },
        {
          title: "Test and scale",
          body: "Winning campaigns expand into new keywords, geographies and networks, with pacing against targets.",
        },
      ],
      tech: [
        "Google Ads",
        "Microsoft Advertising",
        "Google Tag Manager",
        "GA4",
        "Optmyzr",
        "Unbounce",
        "Looker Studio",
        "Google Merchant Center",
      ],
      stats: [
        { value: "-33%", label: "Cost per acquisition within 90 days" },
        { value: "4.7x", label: "Blended return on ad spend" },
        { value: "22%", label: "Budget recovered from wasted queries" },
      ],
      faqs: [
        {
          q: "What ad spend do you recommend as a minimum?",
          a: "For search, we generally recommend at least 3,000 to 5,000 a month so the algorithms have enough conversion data. Below that, we focus on a tight set of high-intent campaigns.",
        },
        {
          q: "Do you charge a percentage of spend?",
          a: "We use a fixed monthly fee tied to scope, so our incentives are not linked to spending more of your budget.",
        },
        {
          q: "Will you take over our existing account?",
          a: "Yes. You keep ownership of the account and all historical data. We audit first, then restructure only where the evidence supports it.",
        },
        {
          q: "How do you feel about Performance Max?",
          a: "It works when fed strong signals and brand exclusions. We use it alongside search, not as a replacement, and monitor asset group and placement reports closely.",
        },
      ],
    },
    {
      slug: "performance-marketing",
      name: "Performance Marketing",
      short:
        "Run every paid channel against one revenue model, with spend shifting to wherever return is highest.",
      headline: "Every channel accountable to revenue",
      intro:
        "Performance marketing is a measurement discipline first and a media discipline second. We build the attribution and testing framework that tells you what is truly incremental, then manage spend across channels to that evidence.",
      problems: [
        {
          title: "Each channel claims the same sale",
          body: "Platform dashboards over-report conversions, so total attributed revenue exceeds actual revenue.",
        },
        {
          title: "Scaling breaks efficiency",
          body: "Budget increases push acquisition costs up faster than volume, and no one knows where the ceiling is.",
        },
        {
          title: "Creative fatigue goes unnoticed",
          body: "Ads run for months until frequency saturates the audience, and results decay without a clear cause.",
        },
        {
          title: "Growth and finance disagree",
          body: "Marketing reports ROAS while finance sees contribution margin, so budget conversations stall.",
        },
      ],
      capabilities: [
        "Multi-channel media planning",
        "Incrementality and lift testing",
        "Marketing mix modelling",
        "Creative testing frameworks",
        "Conversion rate optimisation",
        "Server-side tracking setup",
      ],
      features: [
        {
          title: "Incrementality over attribution",
          body: "Geo and holdout tests measure what each channel adds, independent of platform self-reporting.",
        },
        {
          title: "Unit-economics targets",
          body: "Budgets are set against LTV, payback period and contribution margin rather than headline ROAS.",
        },
        {
          title: "Structured creative testing",
          body: "A weekly test pipeline produces new hooks, formats and offers, with clear winners and kill criteria.",
        },
        {
          title: "One source of truth",
          body: "A warehouse-fed dashboard reconciles platform spend, analytics and revenue in a single view.",
        },
      ],
      process: [
        {
          title: "Build the measurement layer",
          body: "We fix tracking, set up server-side events and connect ad spend to revenue in a shared data model.",
        },
        {
          title: "Establish the baseline",
          body: "Current channel performance is reconciled to actual revenue, exposing overlap and true marginal cost.",
        },
        {
          title: "Design the test plan",
          body: "Hypotheses for audience, creative, offer and channel mix are prioritised by expected impact.",
        },
        {
          title: "Run and learn weekly",
          body: "Tests launch on a fixed cadence, and results feed straight into budget and creative decisions.",
        },
        {
          title: "Scale what is incremental",
          body: "Budget moves into channels and segments with proven lift, with guardrails on payback period.",
        },
      ],
      tech: [
        "Meta Ads",
        "Google Ads",
        "LinkedIn Ads",
        "TikTok Ads",
        "GA4",
        "BigQuery",
        "Triple Whale",
        "Looker Studio",
        "Northbeam",
      ],
      stats: [
        { value: "+58%", label: "Revenue at constant blended CAC" },
        { value: "-27%", label: "Payback period on paid acquisition" },
        { value: "12", label: "Creative tests shipped per month" },
      ],
      faqs: [
        {
          q: "How is this different from PPC management?",
          a: "PPC focuses on one channel's mechanics. Performance marketing coordinates all paid channels, the creative that feeds them, and the measurement that proves what is incremental.",
        },
        {
          q: "Do we need a data warehouse?",
          a: "Not on day one. We start with GA4 and platform exports, then move to BigQuery when volume or channel count justifies it.",
        },
        {
          q: "What kind of businesses suit this approach?",
          a: "Ecommerce, subscription and lead-generation businesses spending at least 20,000 a month across two or more paid channels tend to see the strongest return.",
        },
        {
          q: "How do you cope with iOS and cookie restrictions?",
          a: "We use server-side tracking, first-party data and modelled conversions, then validate them with lift tests rather than relying on any single signal.",
        },
      ],
    },
    {
      slug: "content-marketing",
      name: "Content Marketing",
      short:
        "Publish expert content that ranks, earns trust and shortens the sales cycle for considered purchases.",
      headline: "Content that does a sales job",
      intro:
        "Good content marketing starts with the questions your buyers ask before they speak to sales. We turn your team's expertise into articles, guides and assets that rank, get shared and give your pipeline something to work with.",
      problems: [
        {
          title: "Content is generic and interchangeable",
          body: "Articles restate what the top ten results already say, with no original data, opinion or experience.",
        },
        {
          title: "Production is irregular",
          body: "Subject experts are too busy to write, so publishing happens in bursts and momentum is lost.",
        },
        {
          title: "Content does not reach buyers",
          body: "Posts go live and sit unpromoted, with no distribution plan beyond a newsletter mention.",
        },
        {
          title: "Value is hard to prove",
          body: "Traffic grows, but nobody can show which assets influenced leads, deals or retention.",
        },
      ],
      capabilities: [
        "Editorial strategy and planning",
        "Long-form thought leadership",
        "Case studies and customer stories",
        "Gated assets and lead magnets",
        "Email and newsletter programmes",
        "Content distribution and repurposing",
      ],
      features: [
        {
          title: "Expert interviews, not guesswork",
          body: "We extract insight directly from your specialists and shape it into publishable, accurate pieces.",
        },
        {
          title: "Topic strategy from search and sales",
          body: "Themes come from keyword data, sales call transcripts and support tickets, not brainstorms.",
        },
        {
          title: "Built-in distribution",
          body: "Every asset ships with an email, social and outreach plan so it reaches the right readers.",
        },
        {
          title: "Pipeline attribution",
          body: "Content touchpoints are tracked in the CRM to show influence on opportunities and closed revenue.",
        },
      ],
      process: [
        {
          title: "Research the audience",
          body: "We interview customers and sales, then analyse search demand to define themes buyers care about.",
        },
        {
          title: "Plan the editorial roadmap",
          body: "A quarterly plan assigns topics to funnel stages, formats and owners, with clear success measures.",
        },
        {
          title: "Produce with experts",
          body: "Briefs, interviews, drafting and subject review are run as a repeatable weekly workflow.",
        },
        {
          title: "Distribute deliberately",
          body: "Each piece is promoted through email, social, partners and, where it fits, paid amplification.",
        },
        {
          title: "Measure and refresh",
          body: "Top performers are updated and expanded, and weak pieces are merged or retired.",
        },
      ],
      tech: [
        "WordPress",
        "Contentful",
        "HubSpot",
        "Ahrefs",
        "Clearscope",
        "Notion",
        "Mailchimp",
        "GA4",
      ],
      stats: [
        { value: "4x", label: "Organic traffic to content hub in 12 months" },
        { value: "+63%", label: "Marketing-qualified leads from content" },
        { value: "-22%", label: "Sales cycle length for engaged accounts" },
      ],
      faqs: [
        {
          q: "Who writes the content?",
          a: "Our editors and specialist writers draft everything after interviewing your experts. You review for accuracy and voice, and we handle the rest.",
        },
        {
          q: "How often should we publish?",
          a: "Consistency matters more than volume. Four to eight strong pieces a month typically outperforms daily thin posts, and we adjust to your capacity.",
        },
        {
          q: "Do you use AI to write?",
          a: "We use AI for research and outlining, but every piece is written and edited by a person and grounded in your real expertise and sourced data.",
        },
        {
          q: "How long does content take to pay back?",
          a: "Expect early ranking and engagement signals in three months, and meaningful pipeline impact between six and nine months as the library compounds.",
        },
      ],
    },
  ],
};
