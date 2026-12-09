"use client";

/**
 * Looping website "screen recordings" for the website showcase: a page that scrolls, a cursor that
 * moves and clicks, and UI that reacts. Drawn in HTML/CSS at a fixed virtual size and animated with
 * Framer Motion (opacity/transform only).
 */
import { motion } from "framer-motion";
import clsx from "clsx";
import { ArrowRight, BarChart3, Check, CheckCircle2, Home, LayoutGrid, Search, Settings, ShoppingBag, Star, Truck, Users, Zap } from "lucide-react";

/** Size of the laptop screen content. */
export const SCREEN_W = 760;
export const SCREEN_H = 475;

/* ───────────── shared helpers ───────────── */

type Pt = [x: number, y: number, t: number];

/** Fake mouse pointer following a path of [x, y, time 0–1] points, with click ripples. */
function Cursor({ path, clicks, duration }: { path: Pt[]; clicks: number[]; duration: number }) {
  return (
    <>
      <motion.div
        className="pointer-events-none absolute left-0 top-0 z-50"
        animate={{ x: path.map((p) => p[0]), y: path.map((p) => p[1]) }}
        transition={{ duration, times: path.map((p) => p[2]), repeat: Infinity, ease: "easeInOut" }}
      >
        {clicks.map((t, i) => (
          <motion.span
            key={i}
            className="absolute -left-3 -top-3 h-6 w-6 rounded-full border-2 border-red bg-red/30"
            animate={{ scale: [0, 0, 1.6, 1.6], opacity: [0, 0, 0.9, 0] }}
            transition={{ duration, times: [0, t, t + 0.02, t + 0.06], repeat: Infinity }}
          />
        ))}
        <svg width="18" height="24" viewBox="0 0 13 19" className="drop-shadow-[0_2px_3px_rgba(0,0,0,0.6)]">
          <path d="M0 0 L0 16 L4.2 12.2 L7.2 18.6 L9.8 17.5 L6.8 11.2 L12.4 11.2 Z" fill="#fff" stroke="#111" strokeWidth="1" strokeLinejoin="round" />
        </svg>
      </motion.div>
    </>
  );
}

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

/** A press on a button at time t. */
function press(duration: number, t: number) {
  return { animate: { scale: [1, 1, 0.92, 1, 1] }, transition: { duration, times: [0, t - 0.01, t, t + 0.02, 1], repeat: Infinity } };
}

/* ───────────── Business website (Halden Logistics) ───────────── */

export function BusinessSite() {
  const d = 12;
  const page = SCREEN_H - 44;
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0b0708] text-white">
      {/* nav */}
      <div className="absolute inset-x-0 top-0 z-20 flex h-11 items-center justify-between border-b border-white/10 bg-[#0b0708]/90 px-6 backdrop-blur">
        <span className="flex items-center gap-2 text-[13px] font-semibold">
          <span className="grid h-5 w-5 place-items-center rounded-md bg-red"><Truck className="h-3 w-3" /></span>
          Halden
        </span>
        <span className="flex gap-5 text-[11px] text-white/60">
          <span>Solutions</span><span>Network</span><span>Pricing</span><span>Company</span>
        </span>
        <span className="rounded-full bg-white px-3 py-1 text-[10px] font-semibold text-black">Get a quote</span>
      </div>

      {/* page scrolling */}
      <motion.div
        className="absolute inset-x-0 top-11"
        animate={{ y: [0, 0, -page, -page, -page * 2, -page * 2, 0] }}
        transition={{ duration: d, times: [0, 0.22, 0.3, 0.5, 0.58, 0.88, 0.96], repeat: Infinity, ease: [0.65, 0, 0.35, 1] }}
      >
        {/* hero */}
        <section className="relative flex items-center gap-6 px-10" style={{ height: page }}>
          <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_60%_45%,rgba(212,32,46,0.35),transparent_65%)]" />
          <div className="relative w-[55%]">
            <motion.p className="text-[10px] uppercase tracking-[0.2em] text-red-soft" {...shown(d, 0.01, 0.96)}>Freight, simplified</motion.p>
            <h3 className="mt-3 text-[34px] font-semibold leading-[1.05] tracking-tight">
              {["Move", "freight", "across", "38", "countries."].map((w, i) => (
                <motion.span key={i} className="mr-2 inline-block" {...shown(d, 0.02 + i * 0.015, 0.96, { y: 18 })}>
                  {w}
                </motion.span>
              ))}
            </h3>
            <motion.p className="mt-3 max-w-xs text-[12px] leading-relaxed text-white/60" {...shown(d, 0.1, 0.96)}>
              Real-time tracking, instant quotes and one dashboard for every shipment.
            </motion.p>
            <motion.div className="mt-5 flex gap-2" {...shown(d, 0.12, 0.96)}>
              <motion.span className="flex items-center gap-1.5 rounded-full bg-red px-4 py-2 text-[11px] font-semibold" {...press(d, 0.2)}>
                Get started <ArrowRight className="h-3 w-3" />
              </motion.span>
              <span className="rounded-full border border-white/20 px-4 py-2 text-[11px]">Track a shipment</span>
            </motion.div>
          </div>
          <motion.div className="relative h-[260px] flex-1" {...shown(d, 0.08, 0.96, { y: 24 })}>
            <div className="absolute inset-0 rounded-2xl border border-white/10 bg-gradient-to-br from-[#2a0a10] to-[#0e0607] p-4">
              <p className="text-[10px] text-white/50">Shipment HX-2041</p>
              <p className="text-[14px] font-semibold">Rotterdam → Dubai</p>
              <div className="relative mt-6 h-1 rounded-full bg-white/10">
                <motion.span
                  className="absolute left-0 top-0 h-full origin-left rounded-full bg-red"
                  style={{ width: "100%" }}
                  animate={{ scaleX: [0.1, 0.72] }}
                  transition={{ duration: d * 0.25, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                />
              </div>
              <div className="mt-2 flex justify-between text-[9px] text-white/40"><span>Departed</span><span>In transit</span><span>Arrived</span></div>
              <div className="mt-6 grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-white/5 p-2"><p className="text-[9px] text-white/45">ETA</p><p className="text-[13px] font-semibold">2d 4h</p></div>
                <div className="rounded-lg bg-white/5 p-2"><p className="text-[9px] text-white/45">On time</p><p className="text-[13px] font-semibold text-emerald-400">99.2%</p></div>
              </div>
            </div>
            <motion.div
              className="absolute -bottom-3 -left-6 flex items-center gap-2 rounded-xl border border-white/10 bg-[#140a0c] px-3 py-2 text-[10px] shadow-xl"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Delivered · Berlin
            </motion.div>
          </motion.div>
        </section>

        {/* services */}
        <section className="px-10 pt-10" style={{ height: page }}>
          <p className="text-[10px] uppercase tracking-[0.2em] text-red-soft">What we do</p>
          <h4 className="mt-2 text-[24px] font-semibold tracking-tight">One network. Every mode.</h4>
          <div className="mt-6 grid grid-cols-3 gap-3">
            {[
              { t: "Ocean freight", s: "Full & shared containers on 120 lanes." },
              { t: "Air cargo", s: "Next-flight-out for urgent shipments." },
              { t: "Road & rail", s: "Door-to-door across Europe and the Gulf." },
            ].map((c, i) => (
              <motion.div
                key={c.t}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                animate={i === 1 ? { y: [0, 0, -6, -6, 0, 0], borderColor: ["rgba(255,255,255,0.1)", "rgba(255,255,255,0.1)", "rgba(212,32,46,0.6)", "rgba(212,32,46,0.6)", "rgba(255,255,255,0.1)", "rgba(255,255,255,0.1)"] } : undefined}
                transition={i === 1 ? { duration: d, times: [0, 0.35, 0.37, 0.47, 0.49, 1], repeat: Infinity } : undefined}
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-red/15 text-red"><Zap className="h-4 w-4" /></span>
                <p className="mt-4 text-[13px] font-semibold">{c.t}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-white/55">{c.s}</p>
                <p className="mt-4 flex items-center gap-1 text-[10px] text-red-soft">Learn more <ArrowRight className="h-3 w-3" /></p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* proof */}
        <section className="px-10 pt-10" style={{ height: page }}>
          <div className="grid grid-cols-4 gap-3">
            {[
              ["38", "countries"],
              ["2.1M", "shipments / yr"],
              ["99.2%", "on-time"],
              ["4.9", "client rating"],
            ].map(([v, k]) => (
              <div key={k} className="rounded-xl border border-white/10 p-4">
                <p className="text-[24px] font-semibold tracking-tight">{v}</p>
                <p className="text-[10px] text-white/50">{k}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-2xl border border-white/10 bg-gradient-to-br from-[#1e080c] to-transparent p-6">
            <div className="flex gap-0.5 text-red">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-3.5 w-3.5" fill="currentColor" />)}</div>
            <p className="mt-3 max-w-lg text-[15px] leading-snug">&ldquo;Quotes went from two days to two minutes. Our team finally has one view of every shipment.&rdquo;</p>
            <p className="mt-3 text-[11px] text-white/50">Operations Director · Verra Health</p>
          </div>
        </section>
      </motion.div>

      <Cursor
        duration={d}
        clicks={[0.2]}
        path={[
          [560, 380, 0],
          [560, 380, 0.08],
          [95, 344, 0.19],
          [95, 344, 0.24],
          [380, 230, 0.36],
          [390, 240, 0.48],
          [520, 300, 0.62],
          [600, 330, 0.9],
          [560, 380, 1],
        ]}
      />
    </div>
  );
}

/* ───────────── E-commerce (Fernway Outdoor) ───────────── */

export function StoreSite() {
  const d = 11;
  const products = [
    { n: "Trail Pack 32L", p: "$149", g: "from-[#d4202e] to-[#5c0910]" },
    { n: "Ridge Jacket", p: "$219", g: "from-[#ff7a45] to-[#8e0f1a]" },
    { n: "Summit Boot", p: "$189", g: "from-[#6d0a14] to-[#1a0508]" },
    { n: "Camp Mug", p: "$29", g: "from-[#ff4a8a] to-[#6d0a14]" },
  ];
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#f6f1f0] text-black">
      <div className="flex h-11 items-center justify-between border-b border-black/10 bg-white px-6">
        <span className="text-[14px] font-bold tracking-tight">FERNWAY</span>
        <span className="flex gap-5 text-[11px] text-black/60"><span>New</span><span>Men</span><span>Women</span><span>Gear</span></span>
        <span className="flex items-center gap-3">
          <Search className="h-4 w-4 text-black/60" />
          <motion.span className="relative" {...press(d, 0.32)}>
            <ShoppingBag className="h-4 w-4" />
            <motion.span
              className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-red text-[9px] font-bold text-white"
              animate={{ scale: [0, 0, 1.3, 1, 1, 0], opacity: [0, 0, 1, 1, 1, 0] }}
              transition={{ duration: d, times: [0, 0.17, 0.19, 0.21, 0.92, 0.95], repeat: Infinity }}
            >
              1
            </motion.span>
          </motion.span>
        </span>
      </div>
      <div className="relative mx-6 mt-4 flex h-[110px] items-center overflow-hidden rounded-2xl bg-gradient-to-r from-[#1a0508] to-[#8e0f1a] px-6 text-white">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/60">Autumn drop</p>
          <p className="text-[22px] font-semibold tracking-tight">Built for the long way round.</p>
        </div>
        <span className="ml-auto rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold text-black">Shop now</span>
      </div>
      <div className="mx-6 mt-4 grid grid-cols-4 gap-3">
        {products.map((p, i) => (
          <motion.div
            key={p.n}
            className="overflow-hidden rounded-xl bg-white shadow-sm"
            animate={i === 1 ? { y: [0, 0, -6, -6, 0, 0] } : undefined}
            transition={i === 1 ? { duration: d, times: [0, 0.1, 0.13, 0.22, 0.25, 1], repeat: Infinity } : undefined}
          >
            <div className={clsx("relative grid h-[130px] place-items-center bg-gradient-to-br", p.g)}>
              <span className="h-14 w-20 rounded-[40%_60%_45%_55%] bg-white/25 shadow-inner" />
            </div>
            <div className="p-2.5">
              <p className="text-[11px] font-semibold">{p.n}</p>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-[11px] text-black/60">{p.p}</span>
                <motion.span className="rounded-full bg-black px-2 py-0.5 text-[9px] font-semibold text-white" {...(i === 1 ? press(d, 0.17) : {})}>
                  Add
                </motion.span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* cart drawer */}
      <motion.div
        className="absolute bottom-0 right-0 top-0 z-30 w-[260px] border-l border-black/10 bg-white p-5 shadow-2xl"
        animate={{ x: [280, 280, 0, 0, 280] }}
        transition={{ duration: d, times: [0, 0.33, 0.37, 0.88, 0.93], repeat: Infinity, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="text-[14px] font-semibold">Your cart</p>
        <div className="mt-4 flex gap-3 rounded-xl border border-black/10 p-2.5">
          <span className="h-14 w-14 shrink-0 rounded-lg bg-gradient-to-br from-[#ff7a45] to-[#8e0f1a]" />
          <div className="text-[11px]">
            <p className="font-semibold">Ridge Jacket</p>
            <p className="text-black/50">Size M · Ember</p>
            <p className="mt-1 font-semibold">$219</p>
          </div>
        </div>
        <div className="mt-4 space-y-1.5 text-[11px]">
          <p className="flex justify-between text-black/60"><span>Shipping</span><span>Free</span></p>
          <p className="flex justify-between font-semibold"><span>Total</span><span>$219</span></p>
        </div>
        <motion.span className="mt-5 grid h-9 place-items-center rounded-full bg-red text-[11px] font-semibold text-white" {...press(d, 0.5)}>
          Checkout
        </motion.span>
        <motion.div
          className="absolute inset-0 grid place-items-center bg-white"
          {...shown(d, 0.52, 0.88, { scale: 0.9 })}
        >
          <div className="text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald-500 text-white"><Check className="h-6 w-6" /></span>
            <p className="mt-3 text-[15px] font-semibold">Order confirmed</p>
            <p className="text-[11px] text-black/50">#FW-10432 · arrives Thursday</p>
          </div>
        </motion.div>
      </motion.div>

      <Cursor
        duration={d}
        clicks={[0.17, 0.32, 0.5]}
        path={[
          [620, 120, 0],
          [620, 120, 0.04],
          [347, 355, 0.15],
          [347, 355, 0.2],
          [722, 22, 0.3],
          [722, 22, 0.35],
          [631, 228, 0.48],
          [631, 228, 0.56],
          [640, 300, 0.88],
          [620, 120, 1],
        ]}
      />
    </div>
  );
}

/* ───────────── Web app (Lumio Pay dashboard) ───────────── */

export function AppSite() {
  const d = 11;
  const from = 204;
  const to = 400;
  return (
    <div className="absolute inset-0 flex overflow-hidden bg-[#0d0809] text-white">
      <aside className="flex w-[150px] shrink-0 flex-col gap-1 border-r border-white/10 p-3">
        <p className="mb-3 flex items-center gap-2 text-[13px] font-semibold">
          <span className="grid h-5 w-5 place-items-center rounded-md bg-red text-[10px]">L</span> Lumio
        </p>
        {[
          [Home, "Overview"],
          [LayoutGrid, "Projects"],
          [BarChart3, "Analytics"],
          [Users, "Team"],
          [Settings, "Settings"],
        ].map(([Icon, label], i) => {
          const I = Icon as typeof Home;
          return (
            <span key={label as string} className={clsx("flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px]", i === 1 ? "bg-white/10 text-white" : "text-white/50")}>
              <I className="h-3.5 w-3.5" /> {label as string}
            </span>
          );
        })}
      </aside>
      <div className="relative flex-1 p-4">
        <div className="flex items-center justify-between">
          <p className="text-[15px] font-semibold">Q4 launch</p>
          <span className="flex -space-x-1.5">
            {["#d4202e", "#ff7a45", "#8e0f1a", "#ff4a8a"].map((c) => (
              <span key={c} className="h-6 w-6 rounded-full border-2 border-[#0d0809]" style={{ background: c }} />
            ))}
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5"><p className="text-[9px] text-white/45">Open</p><p className="text-[16px] font-semibold">8</p></div>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5"><p className="text-[9px] text-white/45">In progress</p><p className="text-[16px] font-semibold">5</p></div>
          <div className="relative rounded-xl border border-red/30 bg-red/10 p-2.5">
            <p className="text-[9px] text-white/45">Done</p>
            <div className="relative h-6">
              <motion.p className="absolute text-[16px] font-semibold" animate={{ opacity: [1, 1, 0, 0, 1] }} transition={{ duration: d, times: [0, 0.42, 0.44, 0.93, 0.95], repeat: Infinity }}>12</motion.p>
              <motion.p className="absolute text-[16px] font-semibold text-red-soft" animate={{ opacity: [0, 0, 1, 1, 0], y: [6, 6, 0, 0, 0] }} transition={{ duration: d, times: [0, 0.42, 0.45, 0.93, 0.95], repeat: Infinity }}>13</motion.p>
            </div>
          </div>
        </div>
        <div className="relative mt-3 grid grid-cols-3 gap-2">
          {[
            { t: "To do", cards: ["Pricing page copy", "Onboarding emails"] },
            { t: "In progress", cards: ["", "Payment webhooks"] },
            { t: "Done", cards: ["", "Mobile checkout", "Fraud rules v2"] },
          ].map((c) => (
            <div key={c.t} className="h-[268px] rounded-xl border border-white/10 bg-white/[0.02] p-2">
              <p className="mb-2 px-1 text-[10px] uppercase tracking-wider text-white/45">{c.t}</p>
              <div className="space-y-2">
                {c.cards.map((card, i) =>
                  card ? (
                    <div key={i} className="rounded-lg border border-white/10 bg-[#1a1012] p-2.5">
                      <p className="text-[11px]">{card}</p>
                      <p className="mt-1.5 h-1 w-1/2 rounded-full bg-white/10" />
                    </div>
                  ) : (
                    // empty slot the dragged card leaves / lands in
                    <motion.div
                      key={i}
                      className="h-[50px] rounded-lg border border-dashed border-red/50"
                      animate={{ opacity: [0, 0, 1, 1, 0, 0] }}
                      transition={{ duration: d, times: c.t === "Done" ? [0, 0.24, 0.26, 0.4, 0.42, 1] : [0, 0.19, 0.2, 0.93, 0.95, 1], repeat: Infinity }}
                    />
                  ),
                )}
              </div>
            </div>
          ))}
          {/* the dragged card */}
          <motion.div
            className="absolute left-0 top-[32px] z-10 h-[50px] w-[169px] rounded-lg border border-red/50 bg-[#24141a] p-2.5 shadow-2xl"
            animate={{
              x: [from, from, from + 4, to + 4, to, to, from],
              rotate: [0, 0, 3, 3, 0, 0, 0],
              scale: [1, 1, 1.04, 1.04, 1, 1, 1],
            }}
            transition={{ duration: d, times: [0, 0.18, 0.2, 0.4, 0.42, 0.93, 0.96], repeat: Infinity, ease: "easeInOut" }}
          >
            <p className="flex items-center gap-1.5 text-[11px]"><span className="h-1.5 w-1.5 rounded-full bg-red" /> Card tokenization</p>
            <p className="mt-1.5 h-1 w-2/3 rounded-full bg-red/40" />
          </motion.div>
        </div>
        <motion.div
          className="absolute bottom-4 right-4 flex items-center gap-2 rounded-xl border border-white/10 bg-[#1a1012] px-3 py-2 text-[11px] shadow-2xl"
          {...shown(d, 0.45, 0.82, { y: 14 })}
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Task completed · synced to 4 teammates
        </motion.div>
      </div>
      <Cursor
        duration={d}
        clicks={[0.18]}
        path={[
          [600, 120, 0],
          [600, 120, 0.05],
          [455, 181, 0.16],
          [455, 181, 0.2],
          [655, 181, 0.4],
          [651, 181, 0.48],
          [650, 260, 0.9],
          [600, 120, 1],
        ]}
      />
    </div>
  );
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
