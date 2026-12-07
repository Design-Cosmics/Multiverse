"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { useWebGL } from "@/lib/webgl";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button, Container } from "@/components/ui/primitives";
import type { Orb } from "@/components/three/HeroScene";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

export type HeroOrb = Orb & { code: string; name: string };

const ease = [0.16, 1, 0.3, 1] as const;


export function Hero({ orbs }: { orbs: HeroOrb[] }) {
  const router = useRouter();
  const [hovered, setHovered] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const webgl = useWebGL();
  const active = orbs.find((o) => o.slug === hovered);

  return (
    <section ref={sectionRef} className="noise relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink pt-28">
      {/* atmosphere */}
      <div className="grid-texture absolute inset-0 -z-20" />
      <div className="absolute left-1/2 top-[38%] -z-20 h-[70vmax] w-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(142,15,26,0.3),transparent_60%)]" />

      {/* 3D */}
      <div className="absolute inset-x-0 bottom-0 top-[42%] -z-10 opacity-70 lg:inset-y-0 lg:left-[38%] lg:right-0 lg:top-0 lg:opacity-100">
        {webgl ? (
          <HeroScene orbs={orbs} eventSource={sectionRef} onHover={setHovered} onSelect={(slug) => router.push(`/services/${slug}`)} />
        ) : (
          <div className="absolute right-[10%] top-1/3 h-72 w-72 rounded-full bg-red/40 blur-3xl" />
        )}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 left-0 -z-10 hidden w-[55%] bg-gradient-to-r from-ink via-ink/70 to-transparent lg:block" />

      <Container className="pointer-events-none relative flex flex-1 flex-col justify-center pb-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.2 }}
          className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-white/60"
        >
          <span className="h-1.5 w-1.5 animate-pulse-red rounded-full bg-red" />
          Technology &amp; digital solutions partner
        </motion.p>

        <h1 className="display mt-6 max-w-[14ch] text-[clamp(3rem,8.2vw,8.5rem)]">
          {[
            <>We engineer</>,
            <>the systems your</>,
            <><span className="serif-accent text-red">growth</span> runs on.</>,
          ].map((line, i) => (
            <span key={i} className="split-line">
              <motion.span
                className="inline-block"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, ease, delay: 0.35 + i * 0.1 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.85 }}
          className="pointer-events-auto mt-8 max-w-xl"
        >
          <p className="text-lg leading-relaxed text-white/65 sm:text-xl">
            AI products, SaaS platforms, websites, mobile apps and the marketing that scales them — designed, built
            and grown by one senior team.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/contact">Start your project</Button>
            <Button href="/work" variant="ghost">Explore our work</Button>
          </div>
        </motion.div>
      </Container>

      {/* HUD: reacts to the 3D tiles */}
      <div className="pointer-events-none absolute bottom-28 right-6 hidden w-72 lg:block xl:right-12">
        <AnimatePresence mode="wait">
          {active ? (
            <motion.div
              key={active.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="glass rounded-2xl p-5"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-red">{active.code}</p>
              <p className="mt-1 text-lg font-semibold">{active.name}</p>
              <p className="mt-2 flex items-center gap-1 text-sm text-white/60">Click to explore <ArrowUpRight className="h-4 w-4" /></p>
            </motion.div>
          ) : (
            <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-right font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
              Hover a tile · 8 disciplines
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <Container className="relative border-t border-white/10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="flex flex-col gap-6 py-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <dl className="grid grid-cols-3 gap-6 sm:flex sm:gap-12">
            {[
              ["240+", "Products shipped"],
              ["32", "Specialist services"],
              ["97%", "Client retention"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="text-2xl font-semibold tracking-tight sm:text-3xl">{v}</dd>
                <dd className="mt-1 text-xs text-white/45">{l}</dd>
              </div>
            ))}
          </dl>
          <a href="#services" className="pointer-events-auto hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white/50 hover:text-white sm:flex">
            Scroll to explore
            <span className="grid h-10 w-10 place-items-center rounded-full border border-white/15">
              <ArrowDown className="h-4 w-4 animate-bounce" />
            </span>
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
