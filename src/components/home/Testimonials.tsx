"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import clsx from "clsx";

type T = { text: string; name: string; role: string; company: string };

export function Testimonials({ items }: { items: T[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (d: number) => setI((v) => (v + d + items.length) % items.length);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(1), 7000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, paused]);

  const t = items[i];
  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
      <div className="min-h-[18rem] sm:min-h-[15rem]" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.figure
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <blockquote className="max-w-5xl text-[clamp(1.6rem,3.4vw,3rem)] font-medium leading-[1.12] tracking-[-0.03em] text-white/90">
              <span className="serif-accent text-red">“</span>
              {t.text}
              <span className="serif-accent text-red">”</span>
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-full border border-red/40 bg-red-deep/40 text-sm font-semibold text-white">
                {t.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
              </span>
              <span>
                <span className="block font-semibold text-white">{t.name}</span>
                <span className="block text-sm text-white/50">{t.role}, {t.company}</span>
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex gap-1.5">
          {items.map((_, k) => (
            <button key={k} onClick={() => setI(k)} aria-label={`Testimonial ${k + 1}`} className={clsx("h-1.5 rounded-full transition-all duration-500", k === i ? "w-8 bg-red" : "w-1.5 bg-white/20")} />
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={() => go(-1)} aria-label="Previous testimonial" className="grid h-12 w-12 place-items-center rounded-full border border-white/15 text-white transition hover:border-red hover:bg-red/10">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button onClick={() => go(1)} aria-label="Next testimonial" className="grid h-12 w-12 place-items-center btn-3d rounded-full text-white">
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
