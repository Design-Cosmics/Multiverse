"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button, Container } from "@/components/ui/primitives";
import { useNearViewport, useQuality } from "@/components/three/core/quality";

const HeroScene = dynamic(() => import("@/components/three/hero/HeroScene"), { ssr: false });

const ease = [0.16, 1, 0.3, 1] as const;

/** Shown when WebGL is unavailable or the visitor prefers reduced motion. */
function StaticVisual() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <div className="absolute right-[-8%] top-1/2 aspect-square w-[min(70vw,760px)] -translate-y-1/2 lg:right-[4%]">
        <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffd9dc_0%,#d4202e_18%,#5c0910_48%,#0b0506_72%)] shadow-[0_0_120px_rgba(212,32,46,0.35)]" />
        <div className="absolute inset-[6%] rounded-full border border-white/25 [transform:rotateX(70deg)]" />
        <div className="absolute inset-0 rounded-full border border-white/10 [transform:rotateY(65deg)_rotateX(20deg)]" />
        <div className="absolute inset-[12%] rounded-full border border-red/50 [transform:rotateX(60deg)_rotateY(30deg)]" />
      </div>
    </div>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const scroll = useRef(0);
  const quality = useQuality();
  const { mounted, visible } = useNearViewport(sectionRef, "0px");
  // Start the 3D only after the headline intro has played (or the browser is idle), so compiling
  // shaders never competes with the text animation. The canvas then fades in once it renders smoothly.
  const [start, setStart] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let idle = 0;
    const timer = window.setTimeout(() => {
      if (typeof window.requestIdleCallback === "function") {
        idle = window.requestIdleCallback(() => setStart(true), { timeout: 600 });
      } else {
        setStart(true);
      }
    }, 900);
    return () => {
      window.clearTimeout(timer);
      if (idle && typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle);
    };
  }, []);

  // Scroll progress through the hero drives the camera dolly and the scene transform.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom top",
      onUpdate: (self) => {
        scroll.current = self.progress;
      },
    });
    return () => st.kill();
  }, []);

  return (
    <section ref={sectionRef} className="noise relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink pt-28">
      {/* 3D stage: full bleed, the structure sits right of the copy on wide screens */}
      <div className="absolute inset-0 -z-10 opacity-40 lg:opacity-100">
        {quality === "off" ? (
          <StaticVisual />
        ) : mounted && start ? (
          <div className={`h-full w-full transition-opacity duration-[1400ms] ease-out ${ready ? "opacity-100" : "opacity-0"}`}>
            <HeroScene quality={quality} scroll={scroll} visible={visible} eventSource={sectionRef} onReady={() => setReady(true)} />
          </div>
        ) : null}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 left-0 -z-10 hidden w-[50%] bg-gradient-to-r from-ink/90 via-ink/40 to-transparent lg:block" />

      <Container className="pointer-events-none relative flex flex-1 flex-col justify-center pb-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.2 }}
          className="flex items-start gap-3 font-mono text-[13px] uppercase leading-relaxed tracking-[0.2em] text-white/65 sm:text-sm"
        >
          <span className="mt-[0.5em] h-2 w-2 shrink-0 animate-pulse-red rounded-full bg-red" />
          Technology &amp; digital solutions partner
        </motion.p>

        <h1 className="display mt-6 max-w-[16ch] text-[clamp(2.4rem,6vw,6.25rem)]">
          {[
            <span key="a" className="text-chrome">We engineer</span>,
            <span key="b" className="text-chrome" style={{ animationDelay: "0.25s" }}>the systems your</span>,
            <>
              <span className="relative inline-block">
                <span className="serif-accent text-ember">growth</span>
                {/* hand-drawn swoosh that draws in after the intro */}
                <svg aria-hidden viewBox="0 0 300 24" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-[0.06em] left-0 h-[0.2em] w-[96%] overflow-visible">
                  <motion.path
                    d="M4 16 C 70 6, 150 4, 296 10"
                    fill="none"
                    stroke="url(#hero-swoosh)"
                    strokeWidth="5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.1, ease, delay: 1.4 }}
                  />
                  <defs>
                    <linearGradient id="hero-swoosh" x1="0" x2="1" y1="0" y2="0">
                      <stop offset="0%" stopColor="#ff5a66" stopOpacity="0.2" />
                      <stop offset="45%" stopColor="#e8303d" />
                      <stop offset="100%" stopColor="#ff8a92" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>{" "}
              <span className="text-chrome" style={{ animationDelay: "0.5s" }}>runs on.</span>
            </>,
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

      {quality !== "off" ? (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          className="pointer-events-none absolute bottom-28 right-6 hidden text-right font-mono text-[11px] uppercase tracking-[0.2em] text-white/40 lg:block xl:right-12"
        >
          Move to steer · Click the core
        </motion.p>
      ) : null}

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
