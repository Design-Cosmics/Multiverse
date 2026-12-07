"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import clsx from "clsx";

export function FAQ({ items, light }: { items: { q: string; a: string }[]; light?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className={clsx("border-t", light ? "border-black/10" : "border-white/10")}>
      {items.map((f, i) => {
        const on = open === i;
        return (
          <li key={f.q} className={clsx("border-b", light ? "border-black/10" : "border-white/10")}>
            <button
              onClick={() => setOpen(on ? null : i)}
              aria-expanded={on}
              className="flex w-full items-center justify-between gap-6 py-6 text-left"
            >
              <span className="text-lg font-medium tracking-tight sm:text-xl">{f.q}</span>
              <span className={clsx("grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-500", on ? "btn-3d rotate-45 text-white" : light ? "border-black/15" : "border-white/15")}>
                <Plus className="h-4 w-4" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className={clsx("max-w-3xl pb-7 leading-relaxed", light ? "text-black/60" : "text-white/60")}>{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
