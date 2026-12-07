"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { processSteps } from "@/lib/process";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Desktop: pinned horizontal scroll through the six phases. Mobile: vertical stack. */
export function ProcessScroller() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth + 96;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: wrap.current,
            pin: true,
            scrub: 0.8,
            start: "top top",
            end: () => `+=${distance()}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => gsap.set(bar.current, { scaleX: self.progress }),
          },
        });
        gsap.utils.toArray<HTMLElement>(".process-card").forEach((card) => {
          gsap.from(card.querySelectorAll(".pc-anim"), {
            y: 40, opacity: 0, stagger: 0.06, ease: "expo.out", duration: 1,
            scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 85%" },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: wrap },
  );

  return (
    <div ref={wrap} className="relative overflow-hidden lg:flex lg:h-screen lg:flex-col lg:justify-center">
      <div className="mb-8 hidden px-12 lg:block">
        <div className="h-px w-full bg-white/10">
          <div ref={bar} className="h-px origin-left scale-x-0 bg-red" />
        </div>
      </div>
      <div ref={track} className="flex flex-col gap-5 px-5 sm:px-8 lg:w-max lg:flex-row lg:gap-6 lg:px-12">
        {processSteps.map((s) => (
          <article
            key={s.code}
            className="process-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-ink-2 p-7 lg:h-[62vh] lg:w-[min(30rem,38vw)] lg:p-10"
          >
            <span className="pointer-events-none absolute -right-6 -top-10 select-none text-[11rem] font-semibold leading-none tracking-[-0.08em] text-white/[0.035] transition-colors duration-700 group-hover:text-red/15">
              {s.code}
            </span>
            <div>
              <p className="pc-anim font-mono text-[11px] uppercase tracking-[0.2em] text-red">Phase {s.code} · {s.duration}</p>
              <h3 className="pc-anim mt-4 text-4xl font-semibold tracking-[-0.04em] lg:text-5xl">{s.title}</h3>
              <p className="pc-anim mt-5 leading-relaxed text-white/60">{s.body}</p>
            </div>
            <ul className="mt-8 grid grid-cols-2 gap-2">
              {s.outputs.map((o) => (
                <li key={o} className="pc-anim rounded-xl border border-white/[0.07] bg-white/[0.02] px-3 py-2.5 text-sm text-white/70">{o}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
