"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import type { CategorySlug } from "@/lib/services/types";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { useNearViewport, useQuality } from "../core/quality";

const ServiceStage = dynamic(() => import("./ServiceStage"), { ssr: false });

/** Lazy 3D stage for a category; static icon composition when 3D is off. */
export function ServiceVisual({ slug, className = "" }: { slug: CategorySlug; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const quality = useQuality();
  const { mounted, visible } = useNearViewport(ref);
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
