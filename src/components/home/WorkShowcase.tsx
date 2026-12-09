"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import { useNearViewport, useQuality, type Quality } from "@/components/three/core/quality";
import type { DeviceProject } from "@/components/three/portfolio/DeviceScene";

const DeviceScene = dynamic(() => import("@/components/three/portfolio/DeviceScene"), { ssr: false });

export type ShowcaseProject = DeviceProject & {
  client: string;
  title: string;
  industry: string;
  year: string;
  href: string;
  metric: { value: string; label: string };
};

const query = "(min-width: 1024px)";
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(query);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Interactive device mockup for featured projects (desktop with 3D). Choosing a project closes the laptop lid
 * and reopens it on the new screen; the device can be dragged to look around. Everyone else gets `fallback`.
 */
export function WorkShowcase({ projects, fallback }: { projects: ShowcaseProject[]; fallback: ReactNode }) {
  const quality = useQuality();
  const desktop = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
  if (!desktop || quality === "off") return <>{fallback}</>;
  return <DeviceShowcase projects={projects} quality={quality} />;
}

function DeviceShowcase({ projects, quality }: { projects: ShowcaseProject[]; quality: Quality }) {
  const ref = useRef<HTMLDivElement>(null);
  const { mounted, visible } = useNearViewport(ref);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Gentle auto-advance while on screen and not being explored.
  useEffect(() => {
    if (!visible || paused) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % projects.length), 6000);
    return () => window.clearInterval(id);
  }, [visible, paused, projects.length]);

  const p = projects[index];

  return (
    <div ref={ref} className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div>
        <ol className="border-t border-white/10">
          {projects.map((x, i) => (
            <li key={x.slug} className="border-b border-white/10">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-pressed={i === index}
                className="group flex w-full items-center gap-5 py-5 text-left"
              >
                <span className={clsx("font-mono text-xs transition-colors", i === index ? "text-red" : "text-white/35")}>{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1">
                  <span className={clsx("block text-xl font-semibold tracking-tight transition-colors", i === index ? "text-white" : "text-white/60 group-hover:text-white/80")}>{x.client}</span>
                  <span className="block text-sm text-white/55">{x.industry}</span>
                </span>
                <span className={clsx("h-px bg-red transition-all duration-700", i === index ? "w-12" : "w-0")} />
              </button>
            </li>
          ))}
        </ol>
        <AnimatePresence mode="wait">
          <motion.div
            key={p.slug}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease }}
            className="mt-8"
          >
            <p className="text-2xl font-medium leading-snug text-white/90">{p.title}</p>
            <div className="mt-6 flex items-center gap-6">
              <div className="glass glass-anim rounded-2xl px-4 py-3">
                <p className="text-2xl font-semibold tracking-tight">{p.metric.value}</p>
                <p className="text-xs text-white/70">{p.metric.label}</p>
              </div>
              <Link href={p.href} className="group inline-flex items-center gap-2 text-sm font-medium text-red hover:text-white">
                Read the case study <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="relative -mr-12 h-[600px]">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(142,15,26,0.28),transparent_62%)]" />
        {mounted ? <DeviceScene projects={projects} index={index} quality={quality} visible={visible} /> : null}
        <p className="pointer-events-none absolute bottom-4 right-14 font-mono text-[12px] uppercase tracking-[0.2em] text-white/35">Drag to rotate</p>
      </div>
    </div>
  );
}
