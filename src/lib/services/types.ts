export type Item = { title: string; body: string };
export type FAQ = { q: string; a: string };
export type Stat = { value: string; label: string };

export type CategorySlug =
  | "ai-solutions"
  | "saas-products"
  | "website-development"
  | "mobile-app-development"
  | "seo-services"
  | "digital-marketing"
  | "creative-branding"
  | "operations";

export type Service = {
  slug: string;
  name: string;
  /** Card blurb, 12–18 words. */
  short: string;
  /** Hero headline for the service page, max ~8 words. */
  headline: string;
  /** 2–3 sentence introduction. */
  intro: string;
  /** Exactly 4 problems the client has. */
  problems: Item[];
  /** Exactly 6 short capability phrases (3–6 words each). */
  capabilities: string[];
  /** Exactly 4 key features / benefits. */
  features: Item[];
  /** Exactly 5 process steps specific to this service. */
  process: Item[];
  /** 6–10 real technologies / tools / platforms. */
  tech: string[];
  /** Exactly 3 outcome stats, e.g. { value: "3.4x", label: "Faster ticket resolution" }. */
  stats: Stat[];
  /** Exactly 4 FAQs. */
  faqs: FAQ[];
};

export type ServiceCategory = {
  slug: CategorySlug;
  name: string;
  /** Short line, max ~8 words. */
  tagline: string;
  /** 2 sentences. */
  description: string;
  services: Service[];
};
