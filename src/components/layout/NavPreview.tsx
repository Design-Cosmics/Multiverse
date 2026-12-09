"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Briefcase, Clapperboard, FileText, Sparkles, Tag, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { caseStudies, projects } from "@/lib/work";
import { processSteps } from "@/lib/process";
import { combo, packages } from "@/lib/pricing";

type Preview = { icon: LucideIcon; title: string; text: string; meta: string; tags: string[] };

/** What each top-level page is about, shown in the morphing hover card. */
export const NAV_PREVIEWS: Record<string, Preview> = {
  "/work": {
    icon: Briefcase,
    title: "Selected work",
    text: "Products, platforms and campaigns we've shipped for startups and global brands.",
    meta: `${projects.length} projects`,
    tags: ["AI", "SaaS", "Web", "Mobile"],
  },
  "/reels": {
    icon: Clapperboard,
    title: "Reels",
    text: "Our work in motion: launches, apps and AI agents in short vertical videos.",
    meta: "New",
    tags: ["Marketing", "AI", "Apps"],
  },
  "/case-studies": {
    icon: FileText,
    title: "Case studies",
    text: "Deep dives into the problem, the build and the numbers that moved.",
    meta: `${caseStudies.length} stories`,
    tags: ["Results", "Process", "ROI"],
  },
  "/process": {
    icon: Workflow,
    title: "How we work",
    text: "From discovery call to launch and growth: one senior team, no hand-offs.",
    meta: `${processSteps.length} steps`,
    tags: processSteps.slice(0, 3).map((s) => s.title),
  },
  "/pricing": {
    icon: Tag,
    title: "Packages",
    text: `Fixed prices for websites, branding and marketing, plus the ${combo.name} combo.`,
    meta: `from ${packages[0].from}`,
    tags: packages.slice(0, 3).map((p) => p.name),
  },
  "/about": {
    icon: Sparkles,
    title: "About us",
    text: "Engineers, designers and marketers solving the same problem together.",
    meta: "Since 2014",
    tags: ["London", "Dubai", "Karachi"],
  },
};

/**
 * One card that slides between menu items and swaps its content, instead of a dropdown per item.
 * `x` is the hovered item's centre relative to the menu; `dir` is which way the pointer moved.
 */
export function NavPreview({ href, x, dir }: { href: string | null; x: number; dir: number }) {
  const p = href ? NAV_PREVIEWS[href] : undefined;
  return (
    <AnimatePresence>
      {p && (
        <motion.div
          initial={{ opacity: 0, y: -8, scale: 0.96, left: x }}
          animate={{ opacity: 1, y: 0, scale: 1, left: x }}
          exit={{ opacity: 0, y: -6, scale: 0.97 }}
          transition={{ type: "spring", stiffness: 340, damping: 30, mass: 0.8 }}
          className="absolute top-full z-10 w-[310px] -translate-x-1/2 pt-3"
        >
          <Link href={href!} tabIndex={-1} className="group/card relative block overflow-hidden rounded-[22px] border border-white/10 bg-[#120809] p-5 transition-colors hover:border-red/35 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.95),0_0_0_1px_rgba(212,32,46,0.12)]">
            <span className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-red/25 blur-3xl" />
            <AnimatePresence mode="popLayout" initial={false} custom={dir}>
              <motion.div
                key={href}
                custom={dir}
                initial={{ opacity: 0, x: dir * 28, filter: "blur(4px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: dir * -28, filter: "blur(4px)" }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <div className="flex items-center justify-between">
                  <span className="cta-glow grid h-10 w-10 place-items-center rounded-xl">
                    <p.icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-red-soft">{p.meta}</span>
                </div>
                <p className="mt-4 text-lg font-semibold tracking-tight">{p.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/60">{p.text}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] text-white/65">{t}</li>
                  ))}
                </ul>
                <p className="mt-4 flex items-center gap-1.5 text-sm font-medium text-red-soft">
                  Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/card:translate-x-1" />
                </p>
              </motion.div>
            </AnimatePresence>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
