"use client";

/**
 * Looping "behind the scenes" windows and the mobile site for the website showcase. Drawn in HTML/CSS at a fixed virtual size and animated with
 * Framer Motion (opacity/transform only).
 */
import { motion } from "framer-motion";
import clsx from "clsx";
import { Check, Truck } from "lucide-react";

/** Size of the laptop screen content. */
export const SCREEN_W = 760;
export const SCREEN_H = 475;

/* ───────────── shared helpers ───────────── */

/** Shows an element between `start` and `end` (0–1 of the loop). */
function shown(duration: number, start: number, end = 0.92, from: Record<string, number> = { y: 8 }) {
  const a = Math.max(0.001, start);
  const b = Math.min(a + 0.03, end - 0.01);
  const keys = Object.fromEntries(Object.entries(from).map(([k, v]) => [k, [v, v, 0, 0, 0, 0]]));
  return {
    animate: { opacity: [0, 0, 1, 1, 0, 0], ...keys },
    transition: { duration, times: [0, a, b, end, Math.min(end + 0.03, 0.999), 1], repeat: Infinity, ease: "easeOut" as const },
  };
}


/* ───────────── "Behind the scenes" browser windows ───────────── */

export const BACK_W = 460;
export const BACK_H = 290;

export function SpeedScores() {
  const d = 12;
  const scores = ["Performance", "Accessibility", "Best practices", "SEO"];
  return (
    <div className="absolute inset-0 bg-[#0e0809] p-5 text-white">
      <p className="text-[10px] uppercase tracking-[0.2em] text-white/45">Page speed report</p>
      <p className="mt-1 text-[14px] font-semibold">haldenlogistics.com</p>
      <div className="mt-6 grid grid-cols-4 gap-3">
        {scores.map((s, i) => (
          <div key={s} className="text-center">
            <svg viewBox="0 0 64 64" className="mx-auto h-16 w-16 -rotate-90">
              <circle cx="32" cy="32" r="27" fill="none" stroke="rgba(52,211,153,0.15)" strokeWidth="6" />
              <motion.circle
                cx="32" cy="32" r="27" fill="none" stroke="#34d399" strokeWidth="6" strokeLinecap="round"
                animate={{ pathLength: [0, 0, 1, 1, 0] }}
                transition={{ duration: d, times: [0, 0.05 + i * 0.05, 0.25 + i * 0.05, 0.9, 0.97], repeat: Infinity, ease: "easeOut" }}
              />
            </svg>
            <motion.p className="-mt-[42px] mb-[26px] text-[16px] font-semibold text-emerald-400" {...shown(d, 0.25 + i * 0.05, 0.9, { scale: 0.6 })}>100</motion.p>
            <p className="text-[10px] text-white/55">{s}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-3 gap-2 text-[10px]">
        {[["LCP", "0.8s"], ["CLS", "0.00"], ["INP", "42ms"]].map(([k, v]) => (
          <div key={k} className="rounded-lg border border-white/10 p-2"><p className="text-white/45">{k}</p><p className="text-[13px] font-semibold text-emerald-400">{v}</p></div>
        ))}
      </div>
    </div>
  );
}

export function OrdersFeed() {
  const d = 11;
  const orders = [
    ["#FW-10432", "Ridge Jacket", "$219", "Berlin"],
    ["#FW-10431", "Trail Pack 32L", "$149", "Oslo"],
    ["#FW-10430", "Summit Boot", "$189", "London"],
    ["#FW-10429", "Camp Mug ×2", "$58", "Dubai"],
  ];
  return (
    <div className="absolute inset-0 bg-[#0e0809] p-5 text-white">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/45">Store · live</p>
          <p className="mt-1 text-[22px] font-semibold tracking-tight">$12,480 <span className="text-[11px] font-medium text-emerald-400">today</span></p>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-red/15 px-2 py-1 text-[10px] text-red-soft">
          <motion.span className="h-1.5 w-1.5 rounded-full bg-red" animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 1.2, repeat: Infinity }} /> Live
        </span>
      </div>
      <div className="mt-4 space-y-2">
        {orders.map((o, i) => (
          <motion.div
            key={o[0]}
            className="grid grid-cols-[80px_1fr_50px_60px] items-center rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-[10px]"
            {...(i === 0 ? shown(d, 0.53, 0.9, { x: -20 }) : {})}
          >
            <span className="text-white/45">{o[0]}</span><span>{o[1]}</span><span className="font-semibold">{o[2]}</span><span className="text-right text-white/45">{o[3]}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function CodeDeploy() {
  const d = 11;
  const lines = [
    { t: "export async function settle(payment) {", c: "text-[#ff8a92]" },
    { t: "  const token = await vault.tokenize(payment.card);", c: "text-white/80" },
    { t: "  const risk = await fraud.score(payment);", c: "text-white/80" },
    { t: "  if (risk > 0.8) return review(payment);", c: "text-white/80" },
    { t: "  return ledger.commit({ token, amount });", c: "text-white/80" },
    { t: "}", c: "text-[#ff8a92]" },
  ];
  return (
    <div className="absolute inset-0 bg-[#0a0607] p-4 font-mono text-[11px] text-white">
      <div className="flex gap-3 border-b border-white/10 pb-2 text-[10px] text-white/45">
        <span className="text-white">settle.ts</span><span>fraud.ts</span><span>ledger.ts</span>
      </div>
      <div className="mt-3 space-y-1">
        {lines.map((l, i) => (
          <div key={i} className="flex gap-3">
            <span className="w-4 text-right text-white/25">{i + 1}</span>
            <motion.span
              className={clsx("block overflow-hidden whitespace-nowrap", l.c)}
              animate={{ clipPath: ["inset(0 100% 0 0)", "inset(0 100% 0 0)", "inset(0 0% 0 0)", "inset(0 0% 0 0)", "inset(0 100% 0 0)"] }}
              transition={{ duration: d, times: [0, 0.03 + i * 0.06, 0.08 + i * 0.06, 0.9, 0.96], repeat: Infinity, ease: "linear" }}
            >
              {l.t}
            </motion.span>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-4 bottom-4 rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-[10px]">
        <motion.p className="text-white/60" {...shown(d, 0.44, 0.58, { y: 4 })}>▸ Building… tests passed (128)</motion.p>
        <motion.p className="-mt-[15px] flex items-center gap-1.5 text-emerald-400" {...shown(d, 0.6, 0.9, { y: 4 })}>
          <Check className="h-3 w-3" /> Deployed to production · 41s
        </motion.p>
      </div>
    </div>
  );
}

/* ───────────── Mobile version of the business site ───────────── */

export function BusinessMobile() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0b0708] text-white">
      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between bg-[#0b0708] px-4 pb-2 pt-10">
        <span className="flex items-center gap-1.5 text-[12px] font-semibold"><span className="grid h-4 w-4 place-items-center rounded bg-red"><Truck className="h-2.5 w-2.5" /></span>Halden</span>
        <span className="space-y-1"><span className="block h-0.5 w-4 bg-white" /><span className="block h-0.5 w-4 bg-white" /></span>
      </div>
      <motion.div
        className="px-4 pt-[76px]"
        animate={{ y: [0, 0, -240, -240, 0] }}
        transition={{ duration: 12, times: [0, 0.25, 0.4, 0.85, 0.95], repeat: Infinity, ease: [0.65, 0, 0.35, 1] }}
      >
        <p className="text-[9px] uppercase tracking-[0.2em] text-red-soft">Freight, simplified</p>
        <p className="mt-2 text-[24px] font-semibold leading-[1.05] tracking-tight">Move freight across 38 countries.</p>
        <p className="mt-2 text-[11px] leading-relaxed text-white/60">Real-time tracking and instant quotes.</p>
        <span className="mt-4 inline-flex rounded-full bg-red px-4 py-2 text-[11px] font-semibold">Get started</span>
        <div className="mt-6 rounded-xl border border-white/10 bg-gradient-to-br from-[#2a0a10] to-[#0e0607] p-3">
          <p className="text-[9px] text-white/50">Shipment HX-2041</p>
          <p className="text-[12px] font-semibold">Rotterdam → Dubai</p>
          <div className="mt-3 h-1 rounded-full bg-white/10"><span className="block h-full w-2/3 rounded-full bg-red" /></div>
        </div>
        {["Ocean freight", "Air cargo", "Road & rail"].map((t) => (
          <div key={t} className="mt-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <p className="text-[12px] font-semibold">{t}</p>
            <p className="text-[10px] text-white/50">Learn more →</p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
