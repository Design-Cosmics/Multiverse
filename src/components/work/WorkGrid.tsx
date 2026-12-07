"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import type { ReactNode } from "react";

export type Filter = { slug: string; name: string };

/** Client-side filter around server-rendered project cards. */
export function WorkGrid({ filters, items }: { filters: Filter[]; items: { slug: string; categories: string[]; node: ReactNode }[] }) {
  const [active, setActive] = useState("all");
  const visible = items.filter((i) => active === "all" || i.categories.includes(active));
  return (
    <>
      <div className="mb-14 flex flex-wrap gap-2" role="toolbar" aria-label="Filter projects">
        {[{ slug: "all", name: "All work" }, ...filters].map((f) => (
          <button
            key={f.slug}
            onClick={() => setActive(f.slug)}
            aria-pressed={active === f.slug}
            className={clsx(
              "relative isolate rounded-full border px-4 py-2 text-sm transition-colors",
              active === f.slug ? "border-transparent text-white" : "border-white/10 text-white/55 hover:text-white",
            )}
          >
            {active === f.slug && <motion.span layoutId="work-filter" className="absolute inset-0 -z-10 btn-3d rounded-full" />}
            {f.name}
          </button>
        ))}
      </div>
      <motion.div layout className="grid gap-x-8 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((i) => (
            <motion.div key={i.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.4 }}>
              {i.node}
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {visible.length === 0 && <p className="text-white/50">No projects in this discipline yet — but we&apos;d love yours to be the first.</p>}
    </>
  );
}
