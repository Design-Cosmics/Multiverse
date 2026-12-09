/**
 * Fixed-price packages. Edit prices, names and inclusions here; the home page cards and
 * the /pricing comparison page both read from this file.
 */
export type Tier = {
  name: string;
  price: string;
  blurb: string;
  features: string[];
  popular?: boolean;
};

export type PackageGroup = {
  slug: "websites" | "ecommerce" | "branding" | "marketing";
  name: string;
  /** Lowest price, shown as "from $X". */
  from: string;
  summary: string;
  /** Service to preselect on the contact form. */
  service: string;
  icon: "browser" | "bag" | "palette" | "chart";
  tiers: Tier[];
};

export const currency = "USD";

export const packages: PackageGroup[] = [
  {
    slug: "websites",
    name: "Websites",
    from: "$137",
    summary: "From a one-page site to a full multi-page business website.",
    service: "Business Websites",
    icon: "browser",
    tiers: [
      { name: "Beginners", price: "$137", blurb: "A sharp one-page presence.", features: ["1 page website design", "Contact / query form", "Mobile responsive", "3 revisions"] },
      { name: "Business", price: "$397", blurb: "Everything a growing business needs.", popular: true, features: ["Up to 5 pages", "Content management system", "Basic on-page SEO", "Speed optimised", "6 revisions"] },
      { name: "Professional", price: "$797", blurb: "A custom site built to convert.", features: ["Up to 12 pages", "Custom design system", "Blog and lead capture", "Analytics setup", "Unlimited revisions"] },
    ],
  },
  {
    slug: "ecommerce",
    name: "E-commerce websites",
    from: "$497",
    summary: "Online stores with cart, checkout and payment setup.",
    service: "E-commerce Development",
    icon: "bag",
    tiers: [
      { name: "E-commerce Beginners", price: "$497", blurb: "Start selling online.", features: ["Up to 10 products", "Content / inventory management system", "Payment gateway setup", "6 revisions"] },
      { name: "E-commerce Growth", price: "$997", blurb: "A full catalogue, ready to scale.", popular: true, features: ["Up to 100 products", "Shipping and tax rules", "Discount codes", "Abandoned-cart emails", "Unlimited revisions"] },
      { name: "E-commerce Enterprise", price: "$1,997", blurb: "Custom commerce for serious volume.", features: ["Unlimited products", "Multi-currency checkout", "Custom integrations (ERP, CRM)", "Performance and SEO audit", "Priority support"] },
    ],
  },
  {
    slug: "branding",
    name: "Branding",
    from: "$347",
    summary: "Brand identity packages from essentials to a complete system.",
    service: "Brand Identity",
    icon: "palette",
    tiers: [
      { name: "Basic", price: "$347", blurb: "The brand essentials.", features: ["Stationery, flyer and brochure design", "Free social media banners (any 3)", "Print-ready formats"] },
      { name: "Identity", price: "$697", blurb: "A brand people remember.", popular: true, features: ["Logo design (3 concepts)", "Colour and type system", "Stationery suite", "Social media kit", "Brand guidelines"] },
      { name: "Complete", price: "$1,297", blurb: "Every touchpoint, designed.", features: ["Everything in Identity", "Packaging or merchandise design", "Presentation template", "Motion logo", "Unlimited revisions"] },
    ],
  },
  {
    slug: "marketing",
    name: "Digital marketing",
    from: "$349.99",
    summary: "Monthly marketing plans: Startup, Scaling and Venture.",
    service: "Social Media Marketing",
    icon: "chart",
    tiers: [
      { name: "Startup Plan", price: "$349.99", blurb: "Per month. Show up consistently.", features: ["3 postings per week, per network", "Content creation", "Monthly progress report"] },
      { name: "Scaling Plan", price: "$699.99", blurb: "Per month. Grow your audience.", popular: true, features: ["5 postings per week, per network", "Content and short-form video", "Community management", "Paid ads management (1 network)", "Bi-weekly reporting"] },
      { name: "Venture Plan", price: "$1,299.99", blurb: "Per month. Full-funnel growth.", features: ["Daily postings across networks", "Paid ads on 3 networks", "Landing page and A/B tests", "Influencer outreach", "Weekly strategy calls"] },
    ],
  },
];

export const alsoAvailable = [
  { label: "Combo packages", from: "$297", service: "Custom Website Development" },
  { label: "SEO", from: "$599.99", service: "Technical SEO" },
  { label: "Content writing", from: "$129", service: "Content Marketing" },
  { label: "Video animation", from: "$399", service: "Creative Design" },
];

/** Link to the contact form with the service preselected and the package noted. */
export function packageHref(service: string, pkg: string) {
  return `/contact?${new URLSearchParams({ service, package: pkg }).toString()}`;
}

/** All-in-one bundle: website + mobile app + AI, built as one system. Featured above the other packages. */
export const combo = {
  slug: "combo",
  name: "Web + App + AI",
  tagline: "The complete digital launch",
  from: "$2,497",
  summary: "A website, a mobile app and an AI assistant, designed and built as one connected system, sharing one backend, one brand and one launch plan.",
  service: "Custom Website Development",
  /** Shown as "save X" versus buying the parts separately. */
  saving: "Save up to 30%",
  pillars: [
    { key: "web", label: "Website", note: "Fast, SEO-ready, built to convert" },
    { key: "app", label: "Mobile app", note: "iOS + Android from one codebase" },
    { key: "ai", label: "AI assistant", note: "Trained on your business, live 24/7" },
  ],
  tiers: [
    {
      name: "Launch",
      price: "$2,497",
      blurb: "Everything you need to go live.",
      features: ["5-page business website", "Cross-platform MVP app (up to 5 screens)", "AI chat assistant trained on your FAQs", "Shared admin panel", "1 month support"],
    },
    {
      name: "Growth",
      price: "$5,997",
      blurb: "A connected product, ready to scale.",
      popular: true,
      features: ["Up to 12-page website + blog", "iOS & Android app (up to 15 screens)", "AI assistant + lead capture & booking", "User accounts, push notifications", "Analytics dashboard", "3 months support"],
    },
    {
      name: "Scale",
      price: "$11,997",
      blurb: "Your whole business, automated.",
      features: ["Custom web platform or e-commerce", "Full-featured native-quality app", "AI agents + workflow automation", "CRM / ERP / payment integrations", "App Store & Play Store launch", "6 months priority support"],
    },
  ] satisfies Tier[],
};
