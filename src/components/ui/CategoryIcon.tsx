import { Brain, Layers, Globe, Smartphone, Search, Megaphone, PenTool, Workflow, type LucideProps } from "lucide-react";
import type { CategorySlug } from "@/lib/services/types";

const map = {
  "ai-solutions": Brain,
  "saas-products": Layers,
  "website-development": Globe,
  "mobile-app-development": Smartphone,
  "seo-services": Search,
  "digital-marketing": Megaphone,
  "creative-branding": PenTool,
  operations: Workflow,
} satisfies Record<CategorySlug, unknown>;

export function CategoryIcon({ slug, ...props }: { slug: CategorySlug } & LucideProps) {
  const Icon = map[slug];
  return <Icon {...props} />;
}
