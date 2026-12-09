"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import clsx from "clsx";
import { Button, Container } from "@/components/ui/primitives";
import { getLenis } from "@/components/motion/ScrollAnimations";
import { useNearViewport, type Quality } from "@/components/three/core/quality";
import type { ShowcaseCategory } from "./ServicesShowcase";
import { CategoryDevices, hasDevices } from "./CategoryDevices";

const JourneyScene = dynamic(() => import("@/components/three/journey/JourneyScene"), { ssr: false });

const ease = [0.16, 1, 0.3, 1] as const;

/** Holds on each station for the middle half of its scroll segment, then travels to the next. */
function plateau(x: number) {
  const i = Math.floor(x);
  const f = x - i;
  const t = Math.min(1, Math.max(0, (f - 0.3) / 0.4));
  return i + t * t * (3 - 2 * t);
}

/**
 * Pinned scroll journey: the camera flies through one 3D scene per service category
 * while the copy for the category in focus swaps alongside.
 */
export function ServicesJourney({ categories, quality }: { categories: ShowcaseCategory[]; quality: Quality }) {
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [active, setActive] = useState(0);
  const { mounted, visible } = useNearViewport(wrap, "800px");
  const n = categories.length;

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const raw = self.progress * (n - 1);
        progress.current = plateau(raw);
        const i = Math.round(raw);
        setActive((prev) => (prev === i ? prev : i));
      },
    });
    // The section just grew to its pinned height: re-measure every trigger below it.
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(id);
      st.kill();
    };
  }, [n]);

  const goTo = (i: number) => {
    const el = wrap.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    const y = top + (span * i) / (n - 1);
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { duration: 1.4 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  const c = categories[active];

  return (
    <div ref={wrap} className="relative" style={{ height: `${n * 100}vh` }}>
      <div ref={stage} className="sticky top-0 h-screen overflow-hidden">
        <div className="absolute inset-0">
          {mounted ? (
            <JourneyScene
              slugs={categories.map((x) => x.slug)}
              hideModels={categories.map((x) => x.slug).filter(hasDevices)}
              progress={progress}
              quality={quality}
              visible={visible}
              eventSource={stage}
            />
          ) : null}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[55%] bg-gradient-to-r from-ink via-ink/70 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent" />

        {/* Live device mockups for app/web/AI/marketing categories, framed by the station's gate */}
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[56%]">
          <AnimatePresence mode="wait">
            {hasDevices(c.slug) && (
              <motion.div
                key={c.slug}
                className="absolute inset-0 py-[12vh] pl-6 pr-[230px]"
                initial={{ opacity: 0, scale: 0.85, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.08, y: -30 }}
                transition={{ duration: 0.7, ease }}
              >
                <CategoryDevices slug={c.slug} playing={visible} className="h-full w-full" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <Container className="pointer-events-none relative flex h-full items-center">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/45">
              <span className="text-red">{String(active + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")} · Scroll to travel
            </p>
            <AnimatePresence mode="wait">
              <motion.div
                key={c.slug}
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -24, filter: "blur(6px)" }}
                transition={{ duration: 0.6, ease }}
              >
                <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-red-soft">{c.code}</p>
                <h3 className="display mt-3 text-[clamp(2.6rem,5vw,5rem)]">{c.name}</h3>
                <p className="mt-5 text-xl font-medium text-white/85">{c.tagline}.</p>
                <p className="mt-4 max-w-lg leading-relaxed text-white/55">{c.description}</p>
                <ul className="pointer-events-auto mt-8 grid grid-cols-2 gap-x-6 border-t border-white/10">
                  {c.services.slice(0, 4).map((s) => (
                    <li key={s.slug} className="border-b border-white/10">
                      <Link href={`/services/${c.slug}/${s.slug}`} className="group flex items-center justify-between gap-3 py-3 text-sm text-white/70 transition-colors hover:text-white">
                        {s.name}
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-white/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="pointer-events-auto mt-8">
                  <Button href={`/services/${c.slug}`}>Explore {c.name}</Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Container>

        {/* Progress rail */}
        <nav aria-label="Service categories" className="absolute right-6 top-1/2 flex -translate-y-1/2 flex-col gap-3 xl:right-10">
          {categories.map((x, i) => (
            <button
              key={x.slug}
              type="button"
              onClick={() => goTo(i)}
              className="group flex items-center justify-end gap-3"
              aria-current={i === active ? "step" : undefined}
            >
              <span className={clsx("font-mono text-[10px] uppercase tracking-[0.18em] transition-opacity", i === active ? "text-white opacity-100" : "text-white/50 opacity-0 group-hover:opacity-100")}>
                {x.name}
              </span>
              <span className={clsx("block h-2 rounded-full transition-all duration-500", i === active ? "w-8 bg-red" : "w-2 bg-white/25 group-hover:bg-white/60")} />
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
