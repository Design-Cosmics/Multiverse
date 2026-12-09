/** Single source of truth for brand + contact details. Change the name here to rebrand the whole site. */
export const site = {
  name: "Multiverse Digital",
  /** Used where the full name is too long, e.g. the oversized footer wordmark. */
  shortName: "Multiverse",
  legalName: "Multiverse Digital",
  tagline: "Software, AI and digital growth — engineered as one system.",
  description:
    "Multiverse Digital is a technology and digital solutions partner. We design, engineer and grow AI products, SaaS platforms, websites, mobile apps and the marketing that scales them.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://multiverse.example.com",
  email: "hello@multiverse.example.com",
  phone: "+1 (555) 010-2040",
  copyrightYear: 2026,
  address: "Remote-first · Studios in London, Dubai & Karachi",
  /** SMS signup popup. Set enabled: false to switch it off. */
  smsOffer: {
    enabled: true,
    eyebrow: "SMS updates",
    title: "Sign up today!",
    highlight: "to get 40% discount",
    body: "Stay updated with exclusive offers, important updates, and more.",
    /** Show after this long on the site, or once the visitor is halfway down a page. */
    delayMs: 15000,
    /** Days to wait before showing it again after it is closed. */
    snoozeDays: 7,
  },
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com" },
    { label: "Dribbble", href: "https://dribbble.com" },
    { label: "GitHub", href: "https://github.com" },
    { label: "X", href: "https://x.com" },
  ],
} as const;

export const mainNav = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Reels", href: "/reels" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Process", href: "/process" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
] as const;
