"use client";

import { useRef, useSyncExternalStore } from "react";
import { ArrowUp } from "lucide-react";
import { getLenis } from "@/components/motion/ScrollAnimations";

/* ---------------- Live studio clocks ---------------- */

const subscribeMinute = (cb: () => void) => {
  const id = window.setInterval(cb, 15_000);
  return () => window.clearInterval(id);
};
// Snapshot changes once a minute, so React re-renders only when the clocks actually change.
const minuteNow = () => Math.floor(Date.now() / 60_000);

export function StudioClocks({ studios }: { studios: { city: string; tz: string }[] }) {
  const minute = useSyncExternalStore(subscribeMinute, minuteNow, () => null);
  return (
    <ul className="grid grid-cols-3 gap-3">
      {studios.map((s) => {
        const date = minute === null ? null : new Date(minute * 60_000);
        const time = date ? new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: s.tz }).format(date) : "--:--";
        const hour = date ? Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone: s.tz }).format(date)) : 12;
        const open = hour >= 9 && hour < 19;
        return (
          <li key={s.city} className="glass rounded-2xl px-4 py-3.5">
            <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
              <span className={open ? "h-1.5 w-1.5 animate-pulse-red rounded-full bg-red" : "h-1.5 w-1.5 rounded-full bg-white/25"} />
              {s.city}
            </p>
            <p className="mt-1.5 text-xl font-semibold tabular-nums tracking-tight sm:text-2xl" suppressHydrationWarning>
              {time}
            </p>
          </li>
        );
      })}
    </ul>
  );
}

/* ---------------- Giant wordmark with a cursor spotlight ---------------- */

export function SpotlightWordmark({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
    el.style.setProperty("--o", "1");
  };
  const shared = "select-none whitespace-nowrap text-center text-[17.5vw] font-semibold uppercase leading-[0.78] tracking-[-0.06em]";
  return (
    <div
      ref={ref}
      aria-hidden
      onPointerMove={move}
      onPointerLeave={() => ref.current?.style.setProperty("--o", "0")}
      className="relative overflow-hidden pb-[1.5vw] [--o:0] [--x:50%] [--y:50%]"
    >
      {/* base: faint outline */}
      <div className={`${shared} text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.09)]`}>{text}</div>
      {/* lit layer: red fill revealed around the cursor */}
      <div
        className={`${shared} absolute inset-0 bg-clip-text text-transparent transition-opacity duration-500`}
        style={{
          opacity: "var(--o)",
          backgroundImage: "radial-gradient(circle 22vw at var(--x) var(--y), #ff4a55 0%, #a3141f 35%, transparent 70%)",
        }}
      >
        {text}
      </div>
      {/* fade into the bottom bar */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
    </div>
  );
}

/* ---------------- Back to top ---------------- */

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(0, { duration: 1.6 });
        else window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      className="group inline-flex items-center gap-3 text-xs text-white/50 transition-colors hover:text-white"
    >
      Back to top
      <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 transition-all duration-500 group-hover:btn-3d group-hover:border-transparent">
        <ArrowUp className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5" />
      </span>
    </button>
  );
}
