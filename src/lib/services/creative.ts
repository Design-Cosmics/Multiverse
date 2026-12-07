import type { ServiceCategory } from "./types";

export const creative: ServiceCategory = {
  slug: "creative-branding",
  name: "Creative & Branding",
  tagline: "Identity and design with strategy underneath",
  description:
    "We build brands and interfaces that are distinctive, consistent and usable. Strategy, craft and systems thinking sit together, so what we design holds up across every touchpoint.",
  services: [
    {
      slug: "brand-identity",
      name: "Brand Identity",
      short:
        "Positioning, naming, visual identity and guidelines that make your company recognisable and hard to confuse.",
      headline: "An identity built to be remembered",
      intro:
        "A brand is a set of decisions made consistently. We start with positioning and audience truth, then design the name, voice, logo and visual system that express it, and document everything so your teams can apply it without us.",
      problems: [
        {
          title: "You look like your competitors",
          body: "Category conventions have flattened every logo, palette and tagline, and buyers cannot tell you apart.",
        },
        {
          title: "The brand outgrew its identity",
          body: "A logo made for a startup now fronts an enterprise offer, and it undermines trust in proposals and pitches.",
        },
        {
          title: "Inconsistent execution",
          body: "Teams and agencies interpret the brand differently, so decks, ads and product screens feel like separate companies.",
        },
        {
          title: "No clear story",
          body: "Sales, marketing and leadership describe the company in different ways, and none of them is memorable.",
        },
      ],
      capabilities: [
        "Brand strategy and positioning",
        "Naming and verbal identity",
        "Logo and visual systems",
        "Brand guidelines and toolkits",
        "Rebrand rollout planning",
        "Motion and sonic branding",
      ],
      features: [
        {
          title: "Strategy before aesthetics",
          body: "Positioning is agreed with leadership first, so design choices have a reason you can defend.",
        },
        {
          title: "A system, not a logo",
          body: "Type, colour, grid, imagery and motion rules are designed to work together at every scale.",
        },
        {
          title: "Voice that sounds like you",
          body: "Tone principles and example copy give writers a clear standard for headlines, emails and product text.",
        },
        {
          title: "Guidelines people actually use",
          body: "A living brand site with downloadable assets and templates replaces the unread PDF.",
        },
      ],
      process: [
        {
          title: "Discover and diagnose",
          body: "Stakeholder interviews, customer research and competitor audits establish where the brand stands today.",
        },
        {
          title: "Define the positioning",
          body: "We agree audience, promise, proof and personality, and test the narrative with real customers.",
        },
        {
          title: "Explore identity routes",
          body: "Two or three distinct design directions are presented against the strategy, then refined into one.",
        },
        {
          title: "Build the system",
          body: "Logo, typography, colour, imagery, motion and voice are developed and stress-tested across real applications.",
        },
        {
          title: "Launch and equip",
          body: "We deliver guidelines, templates and asset libraries, plus a rollout plan for web, product and print.",
        },
      ],
      tech: [
        "Adobe Illustrator",
        "Adobe Photoshop",
        "Adobe After Effects",
        "Figma",
        "Frontify",
        "Miro",
        "Notion",
        "Lottie",
      ],
      stats: [
        { value: "+46%", label: "Unaided brand recall after launch" },
        { value: "3x", label: "Faster creation of branded assets" },
        { value: "92%", label: "Stakeholder alignment on positioning" },
      ],
      faqs: [
        {
          q: "How long does a brand identity project take?",
          a: "Most projects run 8 to 12 weeks from discovery to guidelines. Naming or a full rebrand across multiple business units can extend this.",
        },
        {
          q: "Do we need a rebrand or a refresh?",
          a: "If positioning still holds and the problem is execution, a refresh is enough. If strategy, audience or offer has shifted, we recommend a full rebrand and explain why.",
        },
        {
          q: "Who owns the final files and rights?",
          a: "You do. On final payment we hand over all source files, fonts licensed to you, and full intellectual property rights to the identity.",
        },
        {
          q: "Can you implement the brand on our website and product?",
          a: "Yes. Our design and engineering teams carry the identity into your site, product UI and marketing templates so it launches consistently.",
        },
      ],
    },
    {
      slug: "ui-ux-design",
      name: "UI/UX Design",
      short:
        "Research-led interface design that reduces friction, improves conversion and gives product teams a scalable system.",
      headline: "Interfaces people understand at a glance",
      intro:
        "Good interface design removes decisions users should not have to make. We combine user research, flow design and a maintainable component system, then test with real users before a line of code is written.",
      problems: [
        {
          title: "Users drop off mid-flow",
          body: "Analytics show sign-up and checkout abandonment at specific steps, but the cause is unclear.",
        },
        {
          title: "Features pile up without structure",
          body: "Each release bolts on new navigation and screens, and the product becomes harder to learn.",
        },
        {
          title: "Design and engineering drift apart",
          body: "Components are rebuilt differently on each screen, so the product feels inconsistent and releases slow down.",
        },
        {
          title: "Decisions rest on opinion",
          body: "Stakeholders debate layouts without evidence from user behaviour, so the loudest voice wins.",
        },
      ],
      capabilities: [
        "User research and usability testing",
        "Information architecture and flows",
        "Wireframing and prototyping",
        "Design systems and component libraries",
        "Accessibility to WCAG 2.2",
        "Developer handoff and QA",
      ],
      features: [
        {
          title: "Evidence from real users",
          body: "Moderated tests and session recordings identify friction points before and after redesign.",
        },
        {
          title: "Prototypes that behave like product",
          body: "High-fidelity interactive prototypes let stakeholders and users validate flows before development begins.",
        },
        {
          title: "A design system that scales",
          body: "Tokens, components and usage rules keep design and code in sync as the team grows.",
        },
        {
          title: "Accessibility built in",
          body: "Contrast, focus states, keyboard paths and screen reader behaviour are designed from the first wireframe.",
        },
      ],
      process: [
        {
          title: "Understand users and goals",
          body: "We review analytics, interview users and map the journeys that matter most to the business.",
        },
        {
          title: "Structure the experience",
          body: "Information architecture, task flows and wireframes settle navigation and content hierarchy.",
        },
        {
          title: "Design and prototype",
          body: "Visual design, interaction states and responsive layouts are built in Figma as clickable prototypes.",
        },
        {
          title: "Test and refine",
          body: "Usability sessions with 5 to 8 target users expose confusion, and we iterate before handoff.",
        },
        {
          title: "Hand off and support",
          body: "Specs, tokens and annotated components go to engineering, and we review builds against design.",
        },
      ],
      tech: [
        "Figma",
        "FigJam",
        "Maze",
        "Hotjar",
        "UserTesting",
        "Storybook",
        "Adobe XD",
        "Lottie",
        "Zeroheight",
      ],
      stats: [
        { value: "+37%", label: "Conversion on redesigned key flows" },
        { value: "-52%", label: "Support tickets on redesigned features" },
        { value: "2x", label: "Faster design-to-build handoff" },
      ],
      faqs: [
        {
          q: "Do you work on existing products or only new builds?",
          a: "Both. For live products we start with analytics and usability findings, then redesign the highest-impact flows first without a risky full rewrite.",
        },
        {
          q: "How do you work with our developers?",
          a: "We join your planning cycle, use shared tokens and component names, and review implementation in staging so the shipped product matches the design.",
        },
        {
          q: "Can you build a design system from scratch?",
          a: "Yes. We audit your current interface, define tokens and core components in Figma, and document usage so teams can extend it consistently.",
        },
        {
          q: "How much user research is enough?",
          a: "For most products, five to eight participants per round reveal the major usability problems. We run lighter research on small projects and deeper studies where risk is higher.",
        },
      ],
    },
    {
      slug: "graphic-design",
      name: "Graphic Design",
      short:
        "Presentations, campaign assets, packaging and print produced to a consistent, polished standard on every deadline.",
      headline: "Design that holds up in every format",
      intro:
        "Once the identity is set, quality depends on execution at volume. We produce marketing collateral, sales decks, social assets and print work to a single standard, with templates that let your team move quickly without drifting off-brand.",
      problems: [
        {
          title: "Sales decks look improvised",
          body: "Every team member builds slides differently, and proposals undermine the credibility of the product.",
        },
        {
          title: "Design requests bottleneck",
          body: "A single in-house designer handles every ask, so campaign launches wait weeks for assets.",
        },
        {
          title: "Assets are scattered and outdated",
          body: "Old logos and expired offers circulate because nobody knows where current files live.",
        },
        {
          title: "Print and digital do not match",
          body: "Colours, typography and imagery shift between brochures, banners and the website.",
        },
      ],
      capabilities: [
        "Sales and investor presentations",
        "Campaign and ad creative",
        "Packaging and print design",
        "Infographics and data visuals",
        "Social media asset libraries",
        "Editable brand templates",
      ],
      features: [
        {
          title: "Fast, predictable turnaround",
          body: "A dedicated queue with agreed turnaround times keeps launches on schedule without rush fees.",
        },
        {
          title: "Templates your team can edit",
          body: "Locked-down Canva and PowerPoint templates let non-designers produce on-brand work in minutes.",
        },
        {
          title: "Print-ready production",
          body: "Files are prepared with correct bleed, colour profiles and finishes, and checked with printers.",
        },
        {
          title: "Clear visual data",
          body: "Charts and infographics are designed to make one point cleanly rather than decorate a slide.",
        },
      ],
      process: [
        {
          title: "Brief and scope",
          body: "We capture audience, format, message and deadline, and agree what a finished asset looks like.",
        },
        {
          title: "Concept and layout",
          body: "Initial layouts are shared early, so direction is confirmed before detailed production begins.",
        },
        {
          title: "Produce and refine",
          body: "Artwork is built to the brand system, with up to two structured feedback rounds.",
        },
        {
          title: "Prepare and deliver",
          body: "Final files are exported for web, social and print, with source files organised and named.",
        },
        {
          title: "Systemise",
          body: "Recurring needs are converted into templates and added to your shared asset library.",
        },
      ],
      tech: [
        "Adobe Illustrator",
        "Adobe InDesign",
        "Adobe Photoshop",
        "Figma",
        "Canva",
        "PowerPoint",
        "Pitch",
        "Frontify",
      ],
      stats: [
        { value: "48h", label: "Typical turnaround on standard assets" },
        { value: "-60%", label: "Time spent building sales decks" },
        { value: "100%", label: "Brand-compliant output across teams" },
      ],
      faqs: [
        {
          q: "Can you work from our existing brand guidelines?",
          a: "Yes. We build to your current guidelines and flag gaps or inconsistencies we find, so they can be resolved at the source.",
        },
        {
          q: "Do you offer retainers for ongoing design?",
          a: "Yes. A monthly retainer gives you a reserved design capacity and a shared request queue, which suits teams with steady campaign and sales demands.",
        },
        {
          q: "How many revisions are included?",
          a: "Two structured rounds are included for each asset. A clear brief and early layout approval usually mean one round is enough.",
        },
        {
          q: "Do you handle printing and fulfilment?",
          a: "We prepare print-ready files and manage proofs with your printer, or arrange production through our vetted print partners.",
        },
      ],
    },
    {
      slug: "creative-design",
      name: "Creative Design",
      short:
        "Campaign concepts, motion, illustration and art direction that give your marketing a point of view.",
      headline: "Campaign ideas worth stopping for",
      intro:
        "Most marketing looks like marketing. We develop campaign concepts, art direction and motion work that earn attention in crowded feeds, and we ship them in the formats your channels need.",
      problems: [
        {
          title: "Campaigns blend into the feed",
          body: "Stock imagery and templated layouts mean your ads read as the same message every competitor is running.",
        },
        {
          title: "No central idea",
          body: "Individual assets are well made, but nothing ties them together into a campaign people recall.",
        },
        {
          title: "Static work in a moving medium",
          body: "Social and video channels reward motion, but your assets are still flat images and PDFs.",
        },
        {
          title: "Creative is disconnected from performance",
          body: "Design teams never see ad results, so the next round repeats what failed.",
        },
      ],
      capabilities: [
        "Campaign concept development",
        "Art direction and moodboarding",
        "Motion graphics and animation",
        "Custom illustration and iconography",
        "Photography and video direction",
        "Ad creative variant production",
      ],
      features: [
        {
          title: "One idea, many executions",
          body: "A single campaign concept flows into ads, landing pages, video, email and event materials.",
        },
        {
          title: "Motion as standard",
          body: "Animated variants for social, display and web are produced alongside static assets.",
        },
        {
          title: "Custom visual assets",
          body: "Illustration and direction produce original imagery that stock libraries cannot match.",
        },
        {
          title: "Creative informed by data",
          body: "Performance reports feed back into design, so winning hooks and visuals are repeated and refined.",
        },
      ],
      process: [
        {
          title: "Define the creative brief",
          body: "We align on objective, audience, tone and the single message the campaign must deliver.",
        },
        {
          title: "Develop concepts",
          body: "Two or three campaign routes are presented as moodboards, key visuals and sample copy.",
        },
        {
          title: "Direct and produce",
          body: "The chosen route is developed through illustration, photography, video or animation as needed.",
        },
        {
          title: "Adapt across channels",
          body: "Assets are sized and edited for each placement, with variants prepared for testing.",
        },
        {
          title: "Review performance",
          body: "We analyse results with your media team and carry insights into the next creative round.",
        },
      ],
      tech: [
        "Adobe Photoshop",
        "Adobe After Effects",
        "Adobe Premiere Pro",
        "Adobe Illustrator",
        "Figma",
        "Cinema 4D",
        "Blender",
        "DaVinci Resolve",
      ],
      stats: [
        { value: "+64%", label: "Click-through on concept-led ad creative" },
        { value: "2.4x", label: "Video completion rate with motion assets" },
        { value: "-29%", label: "Cost per result after creative refresh" },
      ],
      faqs: [
        {
          q: "What is the difference between graphic and creative design?",
          a: "Graphic design applies an existing identity across assets at volume. Creative design originates the campaign idea, art direction and motion that make the work distinctive.",
        },
        {
          q: "Can you produce video and photography?",
          a: "We direct and edit video and photography, and bring in vetted crews for larger shoots. Smaller product and social work is often handled in-house.",
        },
        {
          q: "How do you measure creative success?",
          a: "We agree metrics at the brief stage, such as click-through, completion rate, cost per result or recall, and review them with your media team after launch.",
        },
        {
          q: "Will you work with our existing agency?",
          a: "Yes. We regularly supply creative to media agencies and in-house teams, and we follow their specifications and approval processes.",
        },
      ],
    },
  ],
};
