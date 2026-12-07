"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { site } from "@/lib/site";

const STATIC_SRC = "/brand/logo-animated-static.png"; // first frame, 14 KB
const ANIMATED_SRC = "/brand/logo-animated.webp"; // 8 s loop: the V becomes a red "AI", ~400 KB

/**
 * The animated logo. Paints the still first frame immediately, then swaps in the animation once the page has
 * loaded and the file is in cache — so it never delays first paint. Reduced-motion visitors keep the still frame.
 */
export function AnimatedWordmark({ className, priority }: { className?: string; priority?: boolean }) {
  const [src, setSrc] = useState(STATIC_SRC);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    const load = () => {
      const img = new window.Image();
      img.onload = () => !cancelled && setSrc(ANIMATED_SRC);
      img.src = ANIMATED_SRC;
    };
    const start = () => {
      if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(load, { timeout: 2500 });
      else setTimeout(load, 600);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", start);
    };
  }, []);

  return (
    // eslint-disable-next-line @next/next/no-img-element -- animated WebP must be served as-is, not re-encoded by the optimizer
    <img
      src={src}
      alt={site.name}
      width={420}
      height={139}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      draggable={false}
      className={clsx("h-auto w-auto select-none", className)}
    />
  );
}
