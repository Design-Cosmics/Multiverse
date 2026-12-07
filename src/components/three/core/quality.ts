"use client";

import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

/**
 * Rendering tier for this device.
 *  - "off":  no WebGL or the user prefers reduced motion → static fallback
 *  - "low":  touch devices, small screens, low memory/cores → fewer particles, no transmission or depth of field
 *  - "high": desktop with a capable GPU → everything
 */
export type Quality = "off" | "low" | "high";

let cached: Quality | undefined;
function compute(): Quality {
  if (cached) return cached;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let webgl = false;
  try {
    const c = document.createElement("canvas");
    webgl = Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    webgl = false;
  }
  if (reduce || !webgl) return (cached = "off");
  const nav = navigator as Navigator & { deviceMemory?: number };
  const weak =
    window.matchMedia("(pointer: coarse)").matches ||
    window.innerWidth < 1024 ||
    (nav.deviceMemory !== undefined && nav.deviceMemory <= 4) ||
    (navigator.hardwareConcurrency || 8) <= 4;
  return (cached = weak ? "low" : "high");
}
const subscribe = () => () => {};

export function useQuality(): Quality {
  return useSyncExternalStore(subscribe, compute, () => "off");
}

/** Mounts once the element comes near the viewport, then reports whether it is on screen (to pause rendering). */
export function useNearViewport(ref: RefObject<Element | null>, margin = "300px") {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const near = new IntersectionObserver(([e]) => e.isIntersecting && setMounted(true), { rootMargin: margin });
    const vis = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "50px" });
    near.observe(el);
    vis.observe(el);
    return () => {
      near.disconnect();
      vis.disconnect();
    };
  }, [ref, margin]);
  return { mounted, visible };
}
