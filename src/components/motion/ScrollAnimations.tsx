"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
export const getLenis = () => lenis;

/**
 * Global motion layer. Server components opt in with data attributes:
 *  - data-reveal="up|fade|scale|left"  → batched reveal on scroll
 *  - data-split                         → line-by-line headline reveal (children .split-line > span)
 *  - data-parallax="0.15"               → scroll-linked vertical drift
 */
export function ScrollAnimations() {
  const pathname = usePathname();

  // Smooth scrolling, created once.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // Per-route scroll animations.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    lenis?.scrollTo(0, { immediate: true });
    if (reduce) return;

    let ctx: gsap.Context | undefined;
    let raf = 0;
    const started = performance.now();
    // GSAP writes inline styles; doing that before React has hydrated a node causes a mismatch.
    // Wait until every animated node carries React's fiber key (or 4s, as a safety net).
    const targets = () => Array.from(document.querySelectorAll("[data-reveal],[data-split],[data-parallax]"));
    const hydrated = (el: Element) => Object.keys(el).some((k) => k.startsWith("__reactFiber"));
    const waitForHydration = () => {
      if (targets().every(hydrated) || performance.now() - started > 4000) setup();
      else raf = requestAnimationFrame(waitForHydration);
    };
    const setup = () => {
    ctx = gsap.context(() => {
      const from: Record<string, gsap.TweenVars> = {
        up: { y: 48, opacity: 0 },
        fade: { opacity: 0 },
        scale: { scale: 0.94, opacity: 0, y: 24 },
        left: { x: -48, opacity: 0 },
      };

      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (els) => {
          els.forEach((el, i) => {
            const kind = (el as HTMLElement).dataset.reveal || "up";
            gsap.fromTo(el, from[kind] ?? from.up, {
              x: 0, y: 0, scale: 1, opacity: 1,
              duration: 1.1, ease: "expo.out", delay: i * 0.08 + Number((el as HTMLElement).dataset.delay || 0),
            });
          });
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        gsap.to(el.querySelectorAll(".split-line > span"), {
          y: 0, duration: 1.2, ease: "expo.out", stagger: 0.09,
          delay: Number(el.dataset.delay || 0),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = Number(el.dataset.parallax || 0.15);
        gsap.to(el, {
          yPercent: -100 * speed, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });
    ScrollTrigger.refresh();
    };
    raf = requestAnimationFrame(waitForHydration);

    return () => {
      cancelAnimationFrame(raf);
      ctx?.revert();
    };
  }, [pathname]);

  return null;
}
