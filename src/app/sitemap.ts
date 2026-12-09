import type { MetadataRoute } from "next";
import { allServices, categories } from "@/lib/services";
import { caseStudies } from "@/lib/work";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/about", "/services", "/work", "/case-studies", "/process", "/reels", "/pricing", "/contact", "/privacy", "/terms",
    ...categories.map((c) => `/services/${c.slug}`),
    ...allServices.map(({ category, service }) => `/services/${category.slug}/${service.slug}`),
    ...caseStudies.map((p) => `/case-studies/${p.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, priority: p === "" ? 1 : p.split("/").length > 2 ? 0.7 : 0.8 }));
}
