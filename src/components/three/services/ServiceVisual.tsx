"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { CategoryDevices, hasDevices } from "@/components/home/CategoryDevices";
import type { PlatformMode } from "@/components/home/PhoneShowcase";
import type { CategorySlug } from "@/lib/services/types";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { useNearViewport, useQuality } from "../core/quality";

const ServiceStage = dynamic(() => import("./ServiceStage"), { ssr: false });

/** Lazy 3D stage for a category; static icon composition when 3D is off. */
export function ServiceVisual({ slug, className = "", platform }: { slug: CategorySlug; className?: string; platform?: PlatformMode }) {
  const ref = useRef<HTMLDivElement>(null);
  const quality = useQuality();
  const { mounted, visible } = useNearViewport(ref);
  const reduced = useReducedMotion();
  // Mobile and web categories show their live phone / laptop demos instead of a 3D model.
  if (hasDevices(slug)) {
    return (
      <div ref={ref} className={`relative px-6 py-4 ${className}`}>
        <CategoryDevices slug={slug} playing={visible && !reduced} platform={platform} labels className="h-full w-full" maxScale={1.05} />
      </div>
    );
  }
  return (
    <div ref={ref} className={`relative ${className}`}>
      {quality === "off" ? (
        <div aria-hidden className="absolute inset-0 grid place-items-center">
          <div className="absolute h-2/3 w-2/3 rounded-full bg-[radial-gradient(circle,rgba(212,32,46,0.35),transparent_65%)]" />
          <div className="glass relative grid h-32 w-32 place-items-center rounded-3xl">
            <CategoryIcon slug={slug} className="h-12 w-12 text-red-soft" />
          </div>
        </div>
      ) : mounted ? (
        <ServiceStage slug={slug} quality={quality} visible={visible} />
      ) : null}
    </div>
  );
}
