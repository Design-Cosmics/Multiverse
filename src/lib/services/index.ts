import { ai } from "./ai";
import { saas } from "./saas";
import { web } from "./web";
import { mobile } from "./mobile";
import { seo } from "./seo";
import { marketing } from "./marketing";
import { creative } from "./creative";
import { operations } from "./operations";
import type { CategorySlug, Service, ServiceCategory } from "./types";

export type { CategorySlug, Service, ServiceCategory } from "./types";

export const categories: ServiceCategory[] = [ai, saas, web, mobile, seo, marketing, creative, operations];

/** Index code shown next to each category — the "universes" of Multiverse. */
export const categoryCode = (slug: CategorySlug) =>
  `U-${String(categories.findIndex((c) => c.slug === slug) + 1).padStart(2, "0")}`;

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getService(categorySlug: string, serviceSlug: string) {
  const category = getCategory(categorySlug);
  const service = category?.services.find((s) => s.slug === serviceSlug);
  return category && service ? { category, service } : undefined;
}

export function serviceHref(category: CategorySlug, service: string) {
  return `/services/${category}/${service}`;
}

export const allServices: { category: ServiceCategory; service: Service }[] = categories.flatMap((category) =>
  category.services.map((service) => ({ category, service })),
);
