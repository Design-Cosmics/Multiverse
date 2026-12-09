"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, ArrowUpRight, Bot, Code2, Globe, Megaphone, Palette, Smartphone, X } from "lucide-react";
import { site } from "@/lib/site";

/** Quick-start choices; each opens the brief form with that service already picked. */
const OPTIONS = [
  { label: "Website", icon: Globe, service: "Business Websites" },
  { label: "Mobile app", icon: Smartphone, service: "Cross-Platform App Development" },
  { label: "AI & automation", icon: Bot, service: "AI Development" },
  { label: "SaaS / software", icon: Code2, service: "SaaS Development" },
  { label: "Branding", icon: Palette, service: "Brand Identity" },
  { label: "Marketing", icon: Megaphone, service: "Social Media Marketing" },
];

const RING = "START A PROJECT ✦ START A PROJECT ✦ ";

/**
 * Floating "launch orb": a spinning text ring around a magnetic red core. Appears once the visitor
 * scrolls past the hero and opens a quick-start panel. Hidden on the contact page.
 */
export function LaunchOrb() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState(false);
  const [openedOn, setOpenedOn] = useState(pathname);
  const box = useRef<HTMLDivElement>(null);

  // Close when navigating away (adjusting state during render, not in an effect).
  if (openedOn !== pathname) {
    setOpenedOn(pathname);
    setOpen(false);
  }

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setShown(y > 500));

  // Magnetic core: follows the pointer a little while it is over the orb.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 15, mass: 0.4 });
  const y = useSpring(my, { stiffness: 220, damping: 15, mass: 0.4 });
  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.35);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  if (pathname === "/contact") return null;
  const visible = shown || open;

  return (
    <div ref={box} className="fixed bottom-4 right-4 z-[60] flex flex-col items-end sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.div
            id="launch-panel"
            role="dialog"
            aria-label="Start a project"
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 16 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="mb-4 w-[min(360px,calc(100vw-2rem))] origin-bottom-right overflow-hidden rounded-[26px] border border-white/10 bg-[#120809]/95 p-5 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.9),0_0_0_1px_rgba(212,32,46,0.15)] backdrop-blur-xl sm:p-6"
          >
            <span className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-red/25 blur-3xl" />
            <p className="relative flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-red-soft">
              <span className="h-1.5 w-1.5 animate-pulse-red rounded-full bg-red" /> Accepting new projects
            </p>
            <h2 className="relative mt-3 text-2xl font-semibold leading-tight tracking-tight">
              What are you <span className="serif-accent text-ember">building?</span>
            </h2>
            <p className="relative mt-1.5 text-sm text-white/55">Pick one. A senior lead replies within one business day.</p>

            <ul className="relative mt-5 grid grid-cols-2 gap-2">
              {OPTIONS.map((o, i) => (
                <motion.li
                  key={o.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.04 }}
                >
                  <Link
                    href={`/contact?service=${encodeURIComponent(o.service)}`}
                    className="group flex h-full items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-3 text-sm font-medium text-white/85 transition-all duration-300 hover:-translate-y-0.5 hover:border-red/50 hover:bg-red/[0.1] hover:text-white"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-red-soft transition-colors group-hover:bg-red group-hover:text-white">
                      <o.icon className="h-4 w-4" />
                    </span>
                    {o.label}
                  </Link>
                </motion.li>
              ))}
            </ul>

            <Link href="/contact" className="cta-glow group relative mt-4 flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold">
              Something else? Tell us <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <p className="relative mt-3 text-center text-xs text-white/40">
              or email <a href={`mailto:${site.email}`} className="text-white/70 hover:text-white">{site.email}</a>
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {visible && (
          <motion.button
            type="button"
            aria-expanded={open}
            aria-controls="launch-panel"
            aria-label={open ? "Close" : "Start a project"}
            onClick={() => setOpen((v) => !v)}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            initial={{ opacity: 0, scale: 0, rotate: -90 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0, rotate: 90 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="group relative grid h-[92px] w-[92px] place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-red sm:h-[112px] sm:w-[112px]"
          >
            {/* dark disc behind the ring so the text reads over any section */}
            <span className="absolute inset-0 rounded-full bg-[#0b0506]/85 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.9)] ring-1 ring-white/10 backdrop-blur-md" />
            {/* spinning text ring */}
            <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 h-full w-full animate-[spin_14s_linear_infinite] group-hover:[animation-duration:5s] motion-reduce:animate-none">
              <defs>
                <path id="orb-ring" d="M50,50 m-39,0 a39,39 0 1,1 78,0 a39,39 0 1,1 -78,0" />
              </defs>
              <text className="fill-white/80 font-mono text-[8.4px] font-semibold uppercase" letterSpacing="1.1">
                <textPath href="#orb-ring" textLength="243" lengthAdjust="spacing">{RING}</textPath>
              </text>
            </svg>
            {/* magnetic glowing core */}
            <motion.span style={{ x, y }} className="relative grid h-[46px] w-[46px] place-items-center sm:h-[54px] sm:w-[54px]">
              <span className="absolute inset-0 animate-ping rounded-full bg-red/40 [animation-duration:2.4s] motion-reduce:animate-none" />
              <span className="cta-glow relative grid h-full w-full place-items-center rounded-full">
                <motion.span animate={{ rotate: open ? 135 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 18 }}>
                  {open ? <X className="h-5 w-5 -rotate-[135deg]" strokeWidth={2.5} /> : <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" strokeWidth={2.5} />}
                </motion.span>
              </span>
            </motion.span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
