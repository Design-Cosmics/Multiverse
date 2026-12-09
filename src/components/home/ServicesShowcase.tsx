"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import clsx from "clsx";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import type { CategorySlug } from "@/lib/services/types";
import { CategoryDevices, hasDevices } from "./CategoryDevices";

export type ShowcaseCategory = {
  slug: CategorySlug;
  code: string;
  name: string;
  tagline: string;
  description: string;
  services: { slug: string; name: string; short: string }[];
};

export function ServicesShowcase({ categories }: { categories: ShowcaseCategory[] }) {
  const [active, setActive] = useState(0);
  const cat = categories[active];

  return (
    <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
      <ul className="border-t border-white/10" role="tablist" aria-label="Service categories">
        {categories.map((c, i) => {
          const on = i === active;
          return (
            <li key={c.slug} className="border-b border-white/10">
              <button
                role="tab"
                aria-selected={on}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className="group relative flex w-full items-center gap-5 py-5 pl-4 text-left sm:py-6"
              >
                <span className={clsx("shrink-0 whitespace-nowrap font-mono text-xs transition-colors", on ? "text-red" : "text-white/30")}>{c.code}</span>
                <span
                  className={clsx(
                    "text-[clamp(1.5rem,3.2vw,2.75rem)] font-semibold tracking-[-0.04em] transition-all duration-500",
                    on ? "translate-x-2 text-white" : "text-white/35 group-hover:text-white/70",
                  )}
                >
                  {c.name}
                </span>
                <Plus className={clsx("ml-auto h-5 w-5 transition-all duration-500 lg:hidden", on ? "rotate-45 text-red" : "text-white/40")} />
                <ArrowUpRight className={clsx("ml-auto hidden h-6 w-6 transition-all duration-500 lg:block", on ? "text-red opacity-100" : "opacity-0")} />
                {on && <motion.span layoutId="svc-bar" className="absolute -left-px bottom-0 top-0 w-[2px] bg-red" />}
              </button>
              {/* Mobile: inline panel */}
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden lg:hidden"
                  >
                    <Panel cat={c} compact />
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      <div className="hidden lg:block">
        <div className="sticky top-28">
          <AnimatePresence mode="wait">
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <Panel cat={cat} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/** Live device mockups for categories that have them; only animates while on screen. */
function PanelDevices({ slug, compact }: { slug: CategorySlug; compact?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "100px 0px" });
  const reduced = useReducedMotion();
  if (!hasDevices(slug) || reduced) return null;
  return (
    <div ref={ref} className={clsx("-mx-2", compact ? "mb-5 h-[260px] min-[420px]:h-[300px] sm:h-[380px]" : "mb-8 h-[340px]")}>
      <CategoryDevices slug={slug} playing={inView} className="h-full w-full" />
    </div>
  );
}

function Panel({ cat, compact }: { cat: ShowcaseCategory; compact?: boolean }) {
  return (
    <div className={clsx("relative overflow-hidden rounded-3xl border border-white/10 bg-ink-2", compact ? "mb-6 p-5" : "p-8 xl:p-10")}>
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-red/20 blur-3xl" />
      <div className="relative">
        <PanelDevices slug={cat.slug} compact={compact} />
        {!compact && (
          <div className="flex items-start justify-between">
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-red to-red-deep shadow-[0_20px_60px_-15px_rgba(212,32,46,0.8)]">
              <CategoryIcon slug={cat.slug} className="h-7 w-7" strokeWidth={1.6} />
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">{cat.services.length} services</span>
          </div>
        )}
        {!compact && <p className="mt-8 text-2xl font-semibold tracking-tight">{cat.tagline}</p>}
        <p className={clsx("text-white/60", compact ? "text-sm" : "mt-3")}>{cat.description}</p>
        <ul className={clsx("grid gap-2", compact ? "mt-4" : "mt-8")}>
          {cat.services.map((s, i) => (
            <motion.li key={s.slug} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + i * 0.05 }}>
              <Link
                href={`/services/${cat.slug}/${s.slug}`}
                className="group flex items-center justify-between gap-4 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3.5 transition-colors hover:border-red/50 hover:bg-red/[0.06]"
              >
                <span>
                  <span className="block font-medium">{s.name}</span>
                  {!compact && <span className="mt-0.5 block text-sm text-white/45">{s.short}</span>}
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-white/40 transition-all group-hover:rotate-45 group-hover:text-red" />
              </Link>
            </motion.li>
          ))}
        </ul>
        <Link href={`/services/${cat.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-red hover:text-white">
          Explore {cat.name} <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
