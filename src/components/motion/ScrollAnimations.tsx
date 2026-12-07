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
    // Wait until every animated node carries React's fiber key (or 3s, before the CSS failsafe in globals.css kicks in).
    const targets = () => Array.from(document.querySelectorAll("[data-reveal],[data-split],[data-parallax],[data-depth]"));
    const hydrated = (el: Element) => Object.keys(el).some((k) => k.startsWith("__reactFiber"));
    const waitForHydration = () => {
      if (targets().every(hydrated) || performance.now() - started > 3000) safeSetup();
      else raf = requestAnimationFrame(waitForHydration);
    };
    // If anything goes wrong, drop the hidden-until-animated state so no content stays invisible.
    const safeSetup = () => {
      try {
        setup();
      } catch (err) {
        document.documentElement.classList.remove("js");
        console.error(err);
      }
    };
    const setup = () => {
    // Tells the CSS failsafe that animations have taken over.
    document.documentElement.classList.add("motion-ready");
    // Phones: start reveals just before content reaches the screen, with shorter, smaller moves.
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const k = mobile ? 0.6 : 1;
    ctx = gsap.context(() => {
      const from: Record<string, gsap.TweenVars> = {
        up: { y: 48 * k, opacity: 0 },
        fade: { opacity: 0 },
        scale: { scale: 0.94, opacity: 0, y: 24 * k },
        left: { x: -48 * k, opacity: 0 },
        // Perspective entrance: the element swings up from below like a panel rising into place.
        tilt: { y: 90 * k, rotateX: 24 * k, opacity: 0, transformPerspective: 1200, transformOrigin: "50% 100%" },
      };

      ScrollTrigger.batch("[data-reveal]", {
        start: mobile ? "top 100%" : "top 88%",
        once: true,
        onEnter: (els) => {
          els.forEach((el, i) => {
            const kind = (el as HTMLElement).dataset.reveal || "up";
            gsap.fromTo(el, from[kind] ?? from.up, {
              x: 0, y: 0, scale: 1, rotateX: 0, opacity: 1,
              duration: mobile ? 0.7 : 1.1, ease: "expo.out", delay: i * (mobile ? 0.05 : 0.08) + Number((el as HTMLElement).dataset.delay || 0),
            });
          });
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        gsap.to(el.querySelectorAll(".split-line > span"), {
          y: 0, duration: mobile ? 0.85 : 1.2, ease: "expo.out", stagger: mobile ? 0.06 : 0.09,
          delay: Number(el.dataset.delay || 0),
          scrollTrigger: { trigger: el, start: mobile ? "top 100%" : "top 90%", once: true },
        });
      });

      // Scrubbed perspective: large panels lean back and grow into place as they enter the viewport.
      gsap.utils.toArray<HTMLElement>("[data-depth]").forEach((el) => {
        gsap.fromTo(
          el,
          { rotateX: 16, scale: 0.9, y: 60, transformPerspective: 1400, transformOrigin: "50% 0%" },
          { rotateX: 0, scale: 1, y: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 35%", scrub: true } },
        );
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
