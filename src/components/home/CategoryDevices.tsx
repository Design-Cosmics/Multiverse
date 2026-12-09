"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import type { CategorySlug } from "@/lib/services/types";
import { PHONE_SETS, PHONE_STAGE, PhoneCluster, type PhoneSet, type PlatformMode } from "./PhoneShowcase";
import { WEB_SETS, WEB_STAGE, WebCluster, type WebSet } from "./WebShowcase";

type DeviceSpec = { kind: "phones"; sets: PhoneSet[] } | { kind: "web"; sets: WebSet[] };

/** Service categories that show live device mockups instead of their 3D model. */
export const CATEGORY_DEVICES: Partial<Record<CategorySlug, DeviceSpec>> = {
  // Every phone demo plays in Mobile App Development, every website demo in Website Development.
  "mobile-app-development": { kind: "phones", sets: [PHONE_SETS.apps, PHONE_SETS.ai, PHONE_SETS.social] },
  "website-development": { kind: "web", sets: [WEB_SETS.business, WEB_SETS.store, WEB_SETS.app] },
};

export { hasDevices } from "@/lib/devices";

const ROTATE_MS = 11000;

/**
 * The device mockups for a category, scaled to fit whatever box it is given.
 * Categories with more than one demo (e.g. websites) cycle through them.
 */
export function CategoryDevices({
  slug,
  playing,
  className,
  maxScale = 1,
  active,
  platform = "both",
  labels = false,
}: {
  slug: CategorySlug;
  playing: boolean;
  className?: string;
  maxScale?: number;
  /** Show this demo; when set, the parent controls switching and there is no auto-rotation. */
  active?: number;
  /** Phones only: iPhones, Android phones, or both side by side. */
  platform?: PlatformMode;
  /** Phones only: show an iOS / Android tag under each phone. */
  labels?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [index, setIndex] = useState(0);
  const spec = CATEGORY_DEVICES[slug];
  const stage = spec?.kind === "web" ? WEB_STAGE : PHONE_STAGE;
  const count = spec?.sets.length ?? 0;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setScale(Math.min(width / stage.w, height / stage.h, maxScale));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [stage.w, stage.h, maxScale]);

  useEffect(() => {
    if (!playing || count < 2 || active !== undefined) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), ROTATE_MS);
    return () => window.clearInterval(id);
  }, [playing, count, active]);

  if (!spec) return null;
  const i = (active ?? index) % count;

  return (
    <div ref={box} className={clsx("relative", className)}>
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red/20 blur-[90px]" />
      <div
        className="absolute left-1/2 top-1/2"
        style={{ width: stage.w, height: stage.h, transform: `translate(-50%, -50%) scale(${scale})`, opacity: scale ? 1 : 0 }}
      >
        {spec.kind === "phones" ? (
          <PhoneCluster set={spec.sets[i]} playing={playing} platform={platform} labels={labels} />
        ) : (
          <WebCluster set={spec.sets[i]} playing={playing} />
        )}
      </div>
    </div>
  );
}
