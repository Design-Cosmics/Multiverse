"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Eye, Play, X } from "lucide-react";
import clsx from "clsx";
import { PhoneFrame, PhoneScreen } from "@/components/home/PhoneShowcase";
import { StatusBar } from "@/components/home/phone-screens";
import { getLenis } from "@/components/motion/ScrollAnimations";
import { reelCategories, reels, type Reel, type ReelCategory } from "./reels-data";

/** One reel in a phone; plays only while it is on screen. */
function ReelCard({ reel, onOpen, index }: { reel: Reel; onOpen: () => void; index: number }) {
  const ref = useRef<HTMLButtonElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduced = useReducedMotion();
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center"
    >
      <button
        ref={ref}
        type="button"
        onClick={onOpen}
        aria-label={`Play ${reel.title}`}
        className="group relative rounded-[2.75rem] outline-none transition-transform duration-500 hover:-translate-y-2 focus-visible:ring-2 focus-visible:ring-red"
      >
        <span className="pointer-events-none absolute inset-x-6 bottom-0 -z-10 h-1/2 rounded-full bg-red/30 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
        <PhoneFrame>
          <PhoneScreen screen={reel} playing={inView && !reduced} />
          <StatusBar dark={reel.lightStatus} />
          <span className="absolute inset-0 z-20 grid place-items-center bg-black/0 transition-colors duration-300 group-hover:bg-black/35">
            <span className="grid h-16 w-16 scale-75 place-items-center rounded-full bg-red/90 opacity-0 shadow-[0_10px_40px_rgba(212,32,46,0.7)] transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
              <Play className="ml-1 h-6 w-6 fill-white text-white" />
            </span>
          </span>
        </PhoneFrame>
      </button>
      <div className="mt-5 w-[240px]">
        <div className="flex items-center justify-between font-mono text-[12px] uppercase tracking-[0.16em]">
          <span className="text-red-soft">{reel.category}</span>
          <span className="flex items-center gap-1.5 text-white/55"><Eye className="h-3.5 w-3.5" /> {reel.views}</span>
        </div>
        <h3 className="mt-2 text-lg font-semibold tracking-tight">{reel.title}</h3>
        <p className="text-sm text-white/65">{reel.client}</p>
      </div>
    </motion.li>
  );
}

/** Phone size that fits the viewport, leaving room for the caption (below on small screens, beside on large). */
function fitScale() {
  const wide = window.innerWidth >= 1024;
  const byHeight = (window.innerHeight - (wide ? 120 : 260)) / 500;
  const byWidth = (window.innerWidth - (wide ? 600 : 48)) / 240;
  return Math.max(0.6, Math.min(wide ? 1.3 : 1.15, byHeight, byWidth));
}

/** Full-screen player with previous / next, keyboard and swipe-free arrow controls. */
function Viewer({ list, index, setIndex }: { list: Reel[]; index: number; setIndex: (i: number | null) => void }) {
  const reel = list[index];
  const [scale, setScale] = useState(fitScale);
  const close = useCallback(() => setIndex(null), [setIndex]);
  const step = useCallback((d: number) => setIndex((index + d + list.length) % list.length), [index, list.length, setIndex]);

  useEffect(() => {
    const lenis = getLenis();
    lenis?.stop();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onResize = () => setScale(fitScale());
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.documentElement.style.overflow = prev;
      lenis?.start();
    };
  }, [close, step]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={reel.title}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      data-lenis-prevent
    >
      <button type="button" aria-label="Close" tabIndex={-1} onClick={close} className="absolute inset-0 cursor-default" />
      <button type="button" onClick={close} aria-label="Close" autoFocus className="btn-glass absolute right-4 top-4 z-10 grid h-12 w-12 place-items-center rounded-full border sm:right-8 sm:top-8">
        <X className="h-5 w-5" />
      </button>

      <div className="relative flex w-full max-w-5xl items-center justify-center gap-4 sm:gap-10">
        <button type="button" onClick={() => step(-1)} aria-label="Previous reel" className="btn-glass z-10 hidden h-14 w-14 shrink-0 place-items-center rounded-full border sm:grid">
          <ChevronLeft className="h-6 w-6" />
        </button>

        <div className="relative flex flex-col items-center gap-8 lg:flex-row lg:items-center lg:gap-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={reel.id}
              initial={{ opacity: 0, scale: 0.92, rotateY: -12 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.92, rotateY: 12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              style={{ width: 240 * scale, height: 500 * scale }}
            >
              <div className="origin-top-left" style={{ transform: `scale(${scale})` }}>
                <PhoneFrame className="shadow-[0_60px_140px_-30px_rgba(212,32,46,0.55)]">
                  <PhoneScreen screen={reel} playing />
                  <StatusBar dark={reel.lightStatus} />
                </PhoneFrame>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="relative w-[300px] text-center lg:text-left">
            <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-red-soft">
              {reel.category} · {String(index + 1).padStart(2, "0")}/{String(list.length).padStart(2, "0")}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">{reel.title}</h2>
            <p className="mt-1 text-white/65">{reel.client}</p>
            <p className="mt-4 hidden leading-relaxed text-white/80 sm:block">{reel.description}</p>
            <div className="mt-6 flex justify-center gap-3 sm:hidden">
              <button type="button" onClick={() => step(-1)} aria-label="Previous reel" className="btn-glass grid h-12 w-12 place-items-center rounded-full border"><ChevronLeft className="h-5 w-5" /></button>
              <button type="button" onClick={() => step(1)} aria-label="Next reel" className="btn-glass grid h-12 w-12 place-items-center rounded-full border"><ChevronRight className="h-5 w-5" /></button>
            </div>
          </div>
        </div>

        <button type="button" onClick={() => step(1)} aria-label="Next reel" className="btn-glass z-10 hidden h-14 w-14 shrink-0 place-items-center rounded-full border sm:grid">
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
    </motion.div>
  );
}

export function ReelsGallery() {
  const [filter, setFilter] = useState<ReelCategory | "All">("All");
  const [open, setOpen] = useState<number | null>(null);
  // The portal is created on first open, so server and client render the same markup.
  const [viewerUsed, setViewerUsed] = useState(false);
  const list = filter === "All" ? reels : reels.filter((r) => r.category === filter);

  return (
    <>
      <div role="tablist" aria-label="Filter reels" className="mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-white/10 bg-white/[0.03] p-1.5 [scrollbar-width:none] sm:gap-2">
        {(["All", ...reelCategories] as const).map((c) => {
          const count = c === "All" ? reels.length : reels.filter((r) => r.category === c).length;
          const active = filter === c;
          return (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(c)}
              className={clsx(
                "relative isolate shrink-0 rounded-full px-4 py-2.5 text-sm font-medium transition-colors sm:px-5",
                active ? "text-white" : "text-white/70 hover:text-white",
              )}
            >
              {active && <motion.span layoutId="reel-filter" className="btn-3d absolute inset-0 -z-10 rounded-full" />}
              {c} <span className={clsx("ml-1 text-xs", active ? "text-white/80" : "text-white/30")}>{count}</span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="mt-16 grid justify-center gap-x-8 gap-y-16 [grid-template-columns:repeat(auto-fill,240px)]">
        <AnimatePresence mode="popLayout">
          {list.map((r, i) => (
            <ReelCard key={r.id} reel={r} index={i} onOpen={() => {
                setViewerUsed(true);
                setOpen(i);
              }} />
          ))}
        </AnimatePresence>
      </motion.ul>

      {/* Portal: ancestors use transforms (scroll reveals), which would trap a fixed overlay. */}
      {viewerUsed &&
        createPortal(<AnimatePresence>{open !== null && <Viewer list={list} index={open} setIndex={setOpen} />}</AnimatePresence>, document.body)}
    </>
  );
}
