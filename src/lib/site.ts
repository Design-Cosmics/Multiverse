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
  { label: "Case Studies", href: "/case-studies" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
] as const;
