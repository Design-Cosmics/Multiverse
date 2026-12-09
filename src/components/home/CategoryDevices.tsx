"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import type { CategorySlug } from "@/lib/services/types";
import {
  PHONE_SETS,
  PHONE_STAGE,
  PhoneCluster,
  type PhoneSet,
  type PlatformMode,
} from "./PhoneShowcase";
import { WEB_SETS, WEB_STAGE, WebCluster, type WebSet } from "./WebShowcase";
import { DemoHold } from "./web-sites";
import {
  SAAS_SETS,
  SAAS_STAGE,
  SaasCluster,
  type SaasSet,
} from "./SaasShowcase";

type DeviceSpec =
  | { kind: "phones"; sets: PhoneSet[] }
  | { kind: "web"; sets: WebSet[] }
  | { kind: "saas"; sets: SaasSet[] };

/** Service categories that show live device mockups instead of their 3D model. */
export const CATEGORY_DEVICES: Partial<Record<CategorySlug, DeviceSpec>> = {
  // Every phone demo plays in Mobile App Development, every website demo in Website Development.
  "mobile-app-development": {
    kind: "phones",
    sets: [PHONE_SETS.apps, PHONE_SETS.ai, PHONE_SETS.social],
  },
  "website-development": {
    kind: "web",
    sets: [WEB_SETS.business, WEB_SETS.store, WEB_SETS.app],
  },
  "saas-products": {
    kind: "saas",
    sets: [SAAS_SETS.analytics, SAAS_SETS.billing, SAAS_SETS.api],
  },
};

export { hasDevices } from "@/lib/devices";

/** How long each demo plays before the next; the interactive websites need longer to finish their story. */
export const rotateMs = (slug: CategorySlug) => (CATEGORY_DEVICES[slug]?.kind === "web" ? 17000 : 11000);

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
  onHold,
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
  /** Called when a visitor starts / stops using an interactive demo. */
  onHold?: (held: boolean) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const hold = useCallback(
    (h: boolean) => {
      setHeld(h);
      onHold?.(h);
    },
    [onHold],
  );
  const spec = CATEGORY_DEVICES[slug];
  const stage =
    spec?.kind === "web"
      ? WEB_STAGE
      : spec?.kind === "saas"
        ? SAAS_STAGE
        : PHONE_STAGE;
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
    if (!playing || held || count < 2 || active !== undefined) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % count),
      rotateMs(slug),
    );
    return () => window.clearInterval(id);
  }, [playing, held, count, active, slug]);

  if (!spec) return null;
  const i = (active ?? index) % count;

  return (
    <DemoHold.Provider value={hold}>
      <div ref={box} className={clsx("relative", className)}>
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red/20 blur-[90px]" />
        <div
          className="absolute left-1/2 top-1/2"
          style={{
            width: stage.w,
            height: stage.h,
            transform: `translate(-50%, -50%) scale(${scale})`,
            opacity: scale ? 1 : 0,
          }}
        >
          {spec.kind === "phones" ? (
            <PhoneCluster
              set={spec.sets[i]}
              playing={playing}
              platform={platform}
              labels={labels}
            />
          ) : spec.kind === "web" ? (
            <WebCluster set={spec.sets[i]} playing={playing} />
          ) : (
            <SaasCluster set={spec.sets[i]} playing={playing} />
          )}
        </div>
      </div>
    </DemoHold.Provider>
  );
}
