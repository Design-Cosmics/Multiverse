import type { CategorySlug } from "@/lib/services/types";

/** Categories that show live phone / laptop demos instead of a 3D model (see CategoryDevices). */
export const DEVICE_CATEGORIES: CategorySlug[] = ["mobile-app-development", "website-development", "saas-products"];

export const hasDevices = (slug: CategorySlug) => DEVICE_CATEGORIES.includes(slug);
