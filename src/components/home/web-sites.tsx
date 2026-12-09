"use client";

/**
 * Interactive mini-websites shown on the laptop in the website demos. Each one is a small working site
 * (real state, scrolling, buttons, forms, drag and drop). An autopilot drives it with a fake cursor
 * until the visitor moves into the screen; then they are in control. After they leave, the demo resets
 * and the autopilot takes over again.
 */
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { AnimatePresence, animate, motion } from "framer-motion";
import clsx from "clsx";
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  Heart,
  Home,
  LayoutGrid,
  Loader2,
  Minus,
  MousePointer2,
  Plane,
  Plus,
  Search,
  Settings,
  Ship,
  ShoppingBag,
  Star,
  Truck,
  Users,
  X,
} from "lucide-react";
import { SCREEN_W } from "./web-screens";

/** Lets a site tell the surrounding showcase that someone is using it (so it stops rotating demos). */
export const DemoHold = createContext<((held: boolean) => void) | null>(null);

/* ───────────── autopilot ───────────── */

type Step = { at: number; go?: string; click?: boolean; run?: () => void };
type CursorState = { x: number; y: number; clicks: number };
type Located = { x: number; y: number; k: number; rect: DOMRect; root: DOMRect };
type Pilot = { locate: (key: string) => Located | null; pointAt: (x: number, y: number) => void; root: HTMLDivElement | null };

function useDemo(length: number, script: (pilot: Pilot) => Step[], reset: () => void) {
  const root = useRef<HTMLDivElement>(null);
  const hold = useContext(DemoHold);
  const [auto, setAuto] = useState(true);
  const [cursor, setCursor] = useState<CursorState>({ x: 620, y: 400, clicks: 0 });
  const latest = useRef({ script, reset });
  const idle = useRef(0);

  useEffect(() => {
    latest.current = { script, reset };
  });

  /** Local (unscaled) position of an element's centre inside the site. */
  const locate = useCallback((key: string): Located | null => {
    const el = root.current?.querySelector<HTMLElement>(`[data-demo="${key}"]`);
    const r = root.current?.getBoundingClientRect();
    if (!el || !r || !r.width) return null;
    const k = r.width / SCREEN_W;
    const b = el.getBoundingClientRect();
    return { x: (b.left + b.width / 2 - r.left) / k, y: (b.top + b.height / 2 - r.top) / k, k, rect: b, root: r };
  }, []);

  const pointAt = useCallback((x: number, y: number) => setCursor((c) => ({ ...c, x, y })), []);

  useEffect(() => {
    if (!auto) return;
    const timers: number[] = [];
    const loop = () => {
      latest.current.reset();
      for (const s of latest.current.script({ locate, pointAt, root: root.current })) {
        timers.push(
          window.setTimeout(() => {
            if (s.go) {
              const p = locate(s.go);
              if (p) pointAt(p.x, p.y);
            }
            if (s.click) setCursor((c) => ({ ...c, clicks: c.clicks + 1 }));
            s.run?.();
          }, s.at),
        );
      }
      timers.push(window.setTimeout(loop, length));
    };
    loop();
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [auto, length, locate, pointAt]);

  const inside = useRef(false);
  /** Visitor takes control; the autopilot returns `ms` after the last touch (never while a mouse is over it). */
  const takeOver = useCallback(
    (ms?: number) => {
      setAuto(false);
      hold?.(true);
      window.clearTimeout(idle.current);
      if (ms === undefined) return;
      idle.current = window.setTimeout(() => {
        setAuto(true);
        hold?.(false);
      }, ms);
    },
    [hold],
  );

  useEffect(
    () => () => {
      window.clearTimeout(idle.current);
      hold?.(false);
    },
    [hold],
  );

  const bind = {
    ref: root,
    onPointerMove: (e: ReactPointerEvent) => {
      if (e.pointerType !== "mouse" || inside.current) return;
      inside.current = true;
      takeOver();
    },
    onPointerDown: (e: ReactPointerEvent) => takeOver(e.pointerType === "mouse" ? undefined : 9000),
    onWheel: () => takeOver(inside.current ? undefined : 6000),
    onPointerLeave: (e: ReactPointerEvent) => {
      if (e.pointerType !== "mouse") return;
      inside.current = false;
      if (!auto) takeOver(2000);
    },
  };

  return { auto, cursor, bind, locate, pointAt };
}

/** Fake cursor (autopilot only) and the "try it" hint. */
function DemoLayer({ auto, cursor }: { auto: boolean; cursor: CursorState }) {
  const move = { duration: 0.8, ease: [0.65, 0, 0.35, 1] as const };
  return (
    <>
      <AnimatePresence>
        {auto && (
          <motion.div
            key="cursor"
            className="pointer-events-none absolute left-0 top-0 z-[70]"
            initial={{ opacity: 0, x: cursor.x, y: cursor.y }}
            animate={{ opacity: 1, x: cursor.x, y: cursor.y }}
            exit={{ opacity: 0 }}
            transition={{ x: move, y: move, opacity: { duration: 0.3 } }}
          >
            {cursor.clicks > 0 && (
              <motion.span
                key={cursor.clicks}
                className="absolute -left-3 -top-3 h-6 w-6 rounded-full border-2 border-red bg-red/30"
                initial={{ scale: 0, opacity: 0.9 }}
                animate={{ scale: 1.8, opacity: 0 }}
                transition={{ duration: 0.5 }}
              />
            )}
            <svg width="18" height="24" viewBox="0 0 13 19" className="drop-shadow-[0_2px_3px_rgba(0,0,0,0.6)]">
              <path d="M0 0 L0 16 L4.2 12.2 L7.2 18.6 L9.8 17.5 L6.8 11.2 L12.4 11.2 Z" fill="#fff" stroke="#111" strokeWidth="1" strokeLinejoin="round" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="pointer-events-none absolute bottom-3 left-3 z-[65]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={auto ? "auto" : "live"}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/80 px-2.5 py-1 text-[10px] font-medium text-white shadow-lg backdrop-blur"
          >
            {auto ? (
              <>
                <MousePointer2 className="h-3 w-3 text-red-soft" /> Live site · hover to try it
              </>
            ) : (
              <>
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> You&apos;re in control
              </>
            )}
          </motion.span>
        </AnimatePresence>
      </div>
    </>
  );
}

const noScrollbar = "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden";
const later = (fn: () => void, ms: number) => window.setTimeout(fn, ms);

/* ───────────── 1. Business website (Halden Logistics) ───────────── */

const SHIPMENTS = [
  { id: "HX-2041", from: "Rotterdam", to: "Dubai", p: 0.72, eta: "2d 4h", stage: "In transit" },
  { id: "SH-7730", from: "Shanghai", to: "Hamburg", p: 0.38, eta: "9d 2h", stage: "At sea" },
  { id: "DX-1186", from: "Dubai", to: "Berlin", p: 1, eta: "Delivered", stage: "Arrived" },
];
const CITIES = ["Rotterdam", "Shanghai", "Dubai", "New York"];
const MODES = [
  { id: "ocean", label: "Ocean", icon: Ship, rate: 0.9, days: "18–24 days" },
  { id: "air", label: "Air", icon: Plane, rate: 4.2, days: "2–3 days" },
  { id: "road", label: "Road", icon: Truck, rate: 1.6, days: "5–7 days" },
] as const;
const SERVICES = [
  { t: "Ocean freight", s: "Full & shared containers on 120 lanes.", more: "Weekly sailings · customs included" },
  { t: "Air cargo", s: "Next-flight-out for urgent shipments.", more: "Door to door in 48 hours" },
  { t: "Road & rail", s: "Door-to-door across Europe and the Gulf.", more: "Live GPS on every truck" },
];
const NAV = [
  ["Solutions", "services"],
  ["Quote", "quote"],
  ["Network", "network"],
  ["Company", "company"],
] as const;

export function BusinessSite() {
  const scroller = useRef<HTMLDivElement>(null);
  const [ship, setShip] = useState(0);
  const [tracking, setTracking] = useState(false);
  const [hot, setHot] = useState<number | null>(null);
  const [from, setFrom] = useState(0);
  const [to, setTo] = useState(2);
  const [mode, setMode] = useState(0);
  const [weight, setWeight] = useState(800);
  const [quote, setQuote] = useState<null | "loading" | number>(null);
  const [section, setSection] = useState("top");

  const go = (id: string) => {
    const s = scroller.current;
    const el = s?.querySelector<HTMLElement>(`#halden-${id}`);
    s?.scrollTo({ top: el ? el.offsetTop : 0, behavior: "smooth" });
  };
  const track = (i: number) => {
    setShip(i);
    setTracking(true);
    later(() => setTracking(false), 700);
  };
  const getQuote = () => {
    setQuote("loading");
    const distance = 600 + Math.abs(from - to) * 420;
    later(() => setQuote(Math.round(distance * 0.6 + weight * MODES[mode].rate)), 900);
  };
  const changed = <T,>(set: (v: T) => void) => (v: T) => {
    set(v);
    setQuote(null);
  };

  const demo = useDemo(
    17000,
    () => [
      { at: 700, go: "track-1" },
      { at: 1500, click: true, run: () => track(1) },
      { at: 2600, go: "track-2" },
      { at: 3300, click: true, run: () => track(2) },
      { at: 4300, go: "nav-services" },
      { at: 4900, click: true, run: () => go("services") },
      { at: 5900, go: "service-0", run: () => setHot(0) },
      { at: 6700, go: "service-1", run: () => setHot(1) },
      { at: 7600, go: "nav-quote", run: () => setHot(null) },
      { at: 8200, click: true, run: () => go("quote") },
      { at: 9200, go: "to-3" },
      { at: 9800, click: true, run: () => changed(setTo)(3) },
      { at: 10400, go: "mode-1" },
      { at: 11000, click: true, run: () => changed(setMode)(1) },
      { at: 11600, go: "weight", run: () => changed(setWeight)(1400) },
      { at: 12400, go: "quote-btn" },
      { at: 13000, click: true, run: getQuote },
      { at: 15200, go: "nav-company" },
      { at: 15700, click: true, run: () => go("company") },
    ],
    () => {
      scroller.current?.scrollTo({ top: 0 });
      setShip(0);
      setTracking(false);
      setHot(null);
      setFrom(0);
      setTo(2);
      setMode(0);
      setWeight(800);
      setQuote(null);
    },
  );

  const onScroll = () => {
    const s = scroller.current;
    if (!s) return;
    let current = "top";
    for (const [, id] of NAV) {
      const el = s.querySelector<HTMLElement>(`#halden-${id}`);
      if (el && el.offsetTop <= s.scrollTop + 80) current = id;
    }
    setSection(current);
  };

  const sh = SHIPMENTS[ship];
  const viewH = 431;

  return (
    <div {...demo.bind} className="absolute inset-0 overflow-hidden bg-[#0b0708] text-white">
      {/* nav */}
      <div className="absolute inset-x-0 top-0 z-20 flex h-11 items-center justify-between border-b border-white/10 bg-[#0b0708]/90 px-6 backdrop-blur">
        <button type="button" onClick={() => go("top")} className="flex items-center gap-2 text-[13px] font-semibold">
          <span className="grid h-5 w-5 place-items-center rounded-md bg-red"><Truck className="h-3 w-3" /></span>
          Halden
        </button>
        <span className="flex gap-1 text-[11px]">
          {NAV.map(([label, id]) => (
            <button
              key={id}
              type="button"
              data-demo={`nav-${id}`}
              onClick={() => go(id)}
              className={clsx("relative rounded-full px-2.5 py-1 transition-colors", section === id ? "text-white" : "text-white/55 hover:text-white")}
            >
              {section === id && <motion.span layoutId="halden-nav" className="absolute inset-0 -z-10 rounded-full bg-white/10" />}
              {label}
            </button>
          ))}
        </span>
        <button type="button" onClick={() => go("quote")} className="rounded-full bg-white px-3 py-1 text-[10px] font-semibold text-black transition-transform hover:scale-105">
          Get a quote
        </button>
      </div>

      <div ref={scroller} onScroll={onScroll} data-lenis-prevent className={clsx("absolute inset-x-0 bottom-0 top-11 overflow-y-auto", noScrollbar)}>
        <div className="relative">
          {/* hero */}
          <section id="halden-top" className="relative flex items-center gap-6 px-10" style={{ height: viewH }}>
            <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_60%_45%,rgba(212,32,46,0.35),transparent_65%)]" />
            <div className="relative w-[52%]">
              <p className="text-[10px] uppercase tracking-[0.2em] text-red-soft">Freight, simplified</p>
              <h3 className="mt-3 text-[34px] font-semibold leading-[1.05] tracking-tight">Move freight across 38 countries.</h3>
              <p className="mt-3 max-w-xs text-[12px] leading-relaxed text-white/60">Real-time tracking, instant quotes and one dashboard for every shipment.</p>
              <div className="mt-5 flex gap-2">
                <button type="button" onClick={() => go("quote")} className="flex items-center gap-1.5 rounded-full bg-red px-4 py-2 text-[11px] font-semibold transition-transform hover:scale-105 active:scale-95">
                  Get started <ArrowRight className="h-3 w-3" />
                </button>
                <button type="button" onClick={() => go("services")} className="rounded-full border border-white/20 px-4 py-2 text-[11px] transition-colors hover:bg-white/10">
                  Our services
                </button>
              </div>
            </div>
            <div className="relative flex-1">
              <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#2a0a10] to-[#0e0607] p-4">
                <p className="text-[10px] uppercase tracking-wider text-white/45">Track a shipment</p>
                <div className="mt-2 flex gap-1.5">
                  {SHIPMENTS.map((s, i) => (
                    <button
                      key={s.id}
                      type="button"
                      data-demo={`track-${i}`}
                      onClick={() => track(i)}
                      className={clsx("rounded-full border px-2 py-1 font-mono text-[9.5px] transition-colors", i === ship ? "border-red bg-red/20 text-white" : "border-white/15 text-white/55 hover:border-white/40")}
                    >
                      {s.id}
                    </button>
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  <motion.div key={tracking ? "load" : sh.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="h-[150px]">
                    {tracking ? (
                      <p className="flex h-full items-center justify-center gap-2 text-[11px] text-white/55">
                        <Loader2 className="h-4 w-4 animate-spin text-red-soft" /> Locating {sh.id}…
                      </p>
                    ) : (
                      <>
                        <p className="mt-4 text-[14px] font-semibold">{sh.from} → {sh.to}</p>
                        <div className="relative mt-4 h-1 rounded-full bg-white/10">
                          <motion.span className="absolute left-0 top-0 h-full rounded-full bg-red" initial={{ width: 0 }} animate={{ width: `${sh.p * 100}%` }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} />
                          <motion.span className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-red" initial={{ left: 0 }} animate={{ left: `${sh.p * 100}%` }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} />
                        </div>
                        <div className="mt-2 flex justify-between text-[9px] text-white/40"><span>Departed</span><span>In transit</span><span>Arrived</span></div>
                        <div className="mt-4 grid grid-cols-2 gap-2">
                          <div className="rounded-lg bg-white/5 p-2"><p className="text-[9px] text-white/45">ETA</p><p className="text-[13px] font-semibold">{sh.eta}</p></div>
                          <div className="rounded-lg bg-white/5 p-2"><p className="text-[9px] text-white/45">Status</p><p className={clsx("text-[13px] font-semibold", sh.p === 1 ? "text-emerald-400" : "text-white")}>{sh.stage}</p></div>
                        </div>
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
              <motion.div className="absolute -bottom-4 -left-6 flex items-center gap-2 rounded-xl border border-white/10 bg-[#140a0c] px-3 py-2 text-[10px] shadow-xl" animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}>
                <CheckCircle2 className="h-4 w-4 text-emerald-400" /> 1,240 deliveries today
              </motion.div>
            </div>
          </section>

          {/* services */}
          <section id="halden-services" className="px-10 pb-10 pt-8">
            <p className="text-[10px] uppercase tracking-[0.2em] text-red-soft">What we do</p>
            <h4 className="mt-2 text-[24px] font-semibold tracking-tight">One network. Every mode.</h4>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {SERVICES.map((c, i) => (
                <div
                  key={c.t}
                  data-demo={`service-${i}`}
                  onMouseEnter={() => setHot(i)}
                  onMouseLeave={() => setHot(null)}
                  className={clsx("cursor-pointer rounded-xl border p-4 transition-all duration-300", hot === i ? "-translate-y-1.5 border-red/60 bg-red/[0.08]" : "border-white/10 bg-white/[0.03]")}
                >
                  <span className={clsx("grid h-8 w-8 place-items-center rounded-lg transition-colors", hot === i ? "bg-red text-white" : "bg-red/15 text-red")}>
                    {[<Ship key="s" className="h-4 w-4" />, <Plane key="p" className="h-4 w-4" />, <Truck key="t" className="h-4 w-4" />][i]}
                  </span>
                  <p className="mt-4 text-[13px] font-semibold">{c.t}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-white/55">{c.s}</p>
                  <p className={clsx("mt-3 text-[10px] transition-colors", hot === i ? "text-white" : "text-white/35")}>{c.more}</p>
                  <button type="button" onClick={() => go("quote")} className="mt-3 flex items-center gap-1 text-[10px] text-red-soft">
                    Get a price <ArrowRight className={clsx("h-3 w-3 transition-transform", hot === i && "translate-x-1")} />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* quote calculator */}
          <section id="halden-quote" className="px-10 pb-10 pt-8">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#1e080c] to-[#0e0607] p-5">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-red-soft">Instant quote</p>
                  <h4 className="mt-1 text-[20px] font-semibold tracking-tight">Price it in seconds.</h4>
                </div>
                <p className="text-[10px] text-white/40">No sign-up needed</p>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                {([["From", from, setFrom, "from"], ["To", to, setTo, "to"]] as const).map(([label, value, set, key]) => (
                  <div key={label}>
                    <p className="text-[10px] text-white/45">{label}</p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {CITIES.map((city, ci) => (
                        <button
                          key={city}
                          type="button"
                          data-demo={`${key}-${ci}`}
                          onClick={() => changed(set)(ci)}
                          className={clsx("rounded-md border px-2 py-1 text-[10px] transition-colors", value === ci ? "border-red bg-red/20" : "border-white/10 text-white/60 hover:border-white/30")}
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] text-white/45">Mode</p>
                  <div className="mt-1.5 flex rounded-lg bg-white/5 p-0.5">
                    {MODES.map((m, mi) => (
                      <button
                        key={m.id}
                        type="button"
                        data-demo={`mode-${mi}`}
                        onClick={() => changed(setMode)(mi)}
                        className={clsx("relative flex flex-1 items-center justify-center gap-1 rounded-md py-1.5 text-[10px]", mode === mi ? "text-white" : "text-white/50")}
                      >
                        {mode === mi && <motion.span layoutId="halden-mode" className="absolute inset-0 -z-10 rounded-md bg-red" />}
                        <m.icon className="h-3 w-3" /> {m.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="flex justify-between text-[10px] text-white/45">
                    <span>Weight</span>
                    <span className="font-semibold text-white">{weight.toLocaleString("en-US")} kg</span>
                  </p>
                  <input
                    type="range"
                    min={100}
                    max={3000}
                    step={50}
                    value={weight}
                    data-demo="weight"
                    onChange={(e) => changed(setWeight)(Number(e.target.value))}
                    className="mt-3 w-full accent-[#e8303d]"
                  />
                </div>
              </div>
              <div className="mt-5 flex items-center gap-4">
                <button
                  type="button"
                  data-demo="quote-btn"
                  onClick={getQuote}
                  className="flex items-center gap-1.5 rounded-full bg-red px-4 py-2 text-[11px] font-semibold transition-transform hover:scale-105 active:scale-95"
                >
                  {quote === "loading" ? <Loader2 className="h-3 w-3 animate-spin" /> : null} Get instant quote
                </button>
                <AnimatePresence mode="wait">
                  {typeof quote === "number" && (
                    <motion.p key={quote} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="text-[11px] text-white/60">
                      <span className="text-[20px] font-semibold text-white">${quote.toLocaleString("en-US")}</span> · {CITIES[from]} → {CITIES[to]} · {MODES[mode].days}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </section>

          {/* proof */}
          <section id="halden-network" className="px-10 pb-6 pt-4">
            <div className="grid grid-cols-4 gap-3">
              {[["38", "countries"], ["2.1M", "shipments / yr"], ["99.2%", "on-time"], ["4.9", "client rating"]].map(([v, k]) => (
                <div key={k} className="rounded-xl border border-white/10 p-4 transition-colors hover:border-red/50">
                  <p className="text-[24px] font-semibold tracking-tight">{v}</p>
                  <p className="text-[10px] text-white/50">{k}</p>
                </div>
              ))}
            </div>
          </section>
          <section id="halden-company" className="px-10 pb-10 pt-4">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#1e080c] to-transparent p-6">
              <div className="flex gap-0.5 text-red">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-3.5 w-3.5" fill="currentColor" />)}</div>
              <p className="mt-3 max-w-lg text-[15px] leading-snug">&ldquo;Quotes went from two days to two minutes. Our team finally has one view of every shipment.&rdquo;</p>
              <p className="mt-3 text-[11px] text-white/50">Operations Director · Verra Health</p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-[10px] text-white/40">
              <span>© Halden Logistics</span>
              <span className="flex gap-4"><span>Careers</span><span>Press</span><span>Contact</span></span>
            </div>
          </section>
        </div>
      </div>

      <DemoLayer auto={demo.auto} cursor={demo.cursor} />
    </div>
  );
}

/* ───────────── 2. E-commerce (Fernway Outdoor) ───────────── */

type Product = { id: string; n: string; p: number; cat: string; g: string; r: number };
const PRODUCTS: Product[] = [
  { id: "ridge", n: "Ridge Jacket", p: 219, cat: "Jackets", g: "from-[#ff7a45] to-[#8e0f1a]", r: 4.9 },
  { id: "pack", n: "Trail Pack 32L", p: 149, cat: "Packs", g: "from-[#d4202e] to-[#5c0910]", r: 4.8 },
  { id: "boot", n: "Summit Boot", p: 189, cat: "Boots", g: "from-[#6d0a14] to-[#1a0508]", r: 4.7 },
  { id: "mug", n: "Camp Mug", p: 29, cat: "Gear", g: "from-[#ff4a8a] to-[#6d0a14]", r: 4.6 },
  { id: "shell", n: "Storm Shell", p: 259, cat: "Jackets", g: "from-[#3b0a12] to-[#c81e2c]", r: 4.8 },
  { id: "day", n: "Day Pack 18L", p: 89, cat: "Packs", g: "from-[#ff9a6b] to-[#c81e2c]", r: 4.5 },
  { id: "runner", n: "Trail Runner", p: 139, cat: "Boots", g: "from-[#ff5a66] to-[#3b0a12]", r: 4.7 },
  { id: "lamp", n: "Head Lamp", p: 39, cat: "Gear", g: "from-[#febc2e] to-[#c81e2c]", r: 4.4 },
];
const FILTERS = ["All", "Jackets", "Packs", "Boots", "Gear"];
const SIZES = ["S", "M", "L", "XL"];
type Line = { id: string; size: string; qty: number };

function ProductArt({ p, big }: { p: Product; big?: boolean }) {
  const shape = { Jackets: "rounded-[30%_30%_12%_12%]", Packs: "rounded-[38%_38%_20%_20%]", Boots: "rounded-[60%_20%_14%_14%]", Gear: "rounded-full" }[p.cat];
  return (
    <div className={clsx("relative grid place-items-center bg-gradient-to-br", p.g, big ? "h-full" : "h-[104px]")}>
      <span className={clsx("bg-white/25 shadow-inner", shape, big ? "h-28 w-32" : "h-12 w-16")} />
    </div>
  );
}

export function StoreSite() {
  const [filter, setFilter] = useState("All");
  const [view, setView] = useState<string | null>(null);
  const [size, setSize] = useState("M");
  const [cart, setCart] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState<"cart" | "paying" | "done">("cart");
  const [liked, setLiked] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [bump, setBump] = useState(0);

  const add = (id: string, s: string) => {
    setCart((c) => {
      const hit = c.find((l) => l.id === id && l.size === s);
      return hit ? c.map((l) => (l === hit ? { ...l, qty: l.qty + 1 } : l)) : [...c, { id, size: s, qty: 1 }];
    });
    setBump((b) => b + 1);
    setToast(PRODUCTS.find((p) => p.id === id)?.n ?? null);
    later(() => setToast(null), 1600);
  };
  const qty = (i: number, d: number) => setCart((c) => c.map((l, j) => (j === i ? { ...l, qty: l.qty + d } : l)).filter((l) => l.qty > 0));
  const checkout = () => {
    setStage("paying");
    later(() => setStage("done"), 1400);
  };
  const finish = () => {
    setCart([]);
    setStage("cart");
    setOpen(false);
  };

  const demo = useDemo(
    16000,
    () => [
      { at: 700, go: "filter-Jackets" },
      { at: 1400, click: true, run: () => setFilter("Jackets") },
      { at: 2400, go: "product-ridge" },
      { at: 3100, click: true, run: () => setView("ridge") },
      { at: 4100, go: "size-L" },
      { at: 4700, click: true, run: () => setSize("L") },
      { at: 5500, go: "quick-add" },
      { at: 6100, click: true, run: () => { add("ridge", "L"); setView(null); setOpen(true); } },
      { at: 7300, go: "qty-plus-0" },
      { at: 7900, click: true, run: () => qty(0, 1) },
      { at: 9000, go: "checkout" },
      { at: 9600, click: true, run: checkout },
      { at: 13500, go: "finish" },
    ],
    () => {
      setFilter("All");
      setView(null);
      setSize("M");
      setCart([]);
      setOpen(false);
      setStage("cart");
      setLiked([]);
      setToast(null);
    },
  );

  const items = PRODUCTS.filter((p) => filter === "All" || p.cat === filter);
  const count = cart.reduce((n, l) => n + l.qty, 0);
  const subtotal = cart.reduce((n, l) => n + l.qty * (PRODUCTS.find((p) => p.id === l.id)?.p ?? 0), 0);
  const shipping = subtotal >= 150 || subtotal === 0 ? 0 : 9;
  const quick = PRODUCTS.find((p) => p.id === view);

  return (
    <div {...demo.bind} className="absolute inset-0 overflow-hidden bg-[#f6f1f0] text-black">
      <div className="flex h-11 items-center justify-between border-b border-black/10 bg-white px-6">
        <button type="button" onClick={() => setFilter("All")} className="text-[14px] font-bold tracking-tight">FERNWAY</button>
        <span className="flex gap-5 text-[11px] text-black/60">
          {["New", "Men", "Women", "Journal"].map((l) => <span key={l} className="cursor-pointer hover:text-black">{l}</span>)}
        </span>
        <span className="flex items-center gap-3">
          <Search className="h-4 w-4 text-black/60" />
          <span className="relative">
            <Heart className="h-4 w-4 text-black/70" />
            {liked.length > 0 && <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-black text-[9px] font-bold text-white">{liked.length}</span>}
          </span>
          <button type="button" data-demo="bag" onClick={() => setOpen(true)} className="relative">
            <ShoppingBag className="h-4 w-4" />
            <AnimatePresence>
              {count > 0 && (
                <motion.span key={bump} initial={{ scale: 1.6 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-red text-[9px] font-bold text-white">
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </span>
      </div>

      <div data-lenis-prevent className={clsx("absolute inset-x-0 bottom-0 top-11 overflow-y-auto pb-6", noScrollbar)}>
        <div className="relative mx-6 mt-4 flex h-[84px] items-center overflow-hidden rounded-2xl bg-gradient-to-r from-[#1a0508] to-[#8e0f1a] px-6 text-white">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/60">Autumn drop · free shipping over $150</p>
            <p className="text-[20px] font-semibold tracking-tight">Built for the long way round.</p>
          </div>
          <button type="button" onClick={() => setFilter("Jackets")} className="ml-auto rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold text-black transition-transform hover:scale-105">
            Shop jackets
          </button>
        </div>
        <div className="mx-6 mt-3 flex gap-1.5">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              data-demo={`filter-${f}`}
              onClick={() => setFilter(f)}
              className={clsx("rounded-full px-3 py-1 text-[10px] font-medium transition-colors", filter === f ? "bg-black text-white" : "bg-white text-black/60 hover:text-black")}
            >
              {f}
            </button>
          ))}
          <span className="ml-auto self-center text-[10px] text-black/45">{items.length} products</span>
        </div>
        <motion.div key={filter} className="mx-6 mt-3 grid grid-cols-4 gap-3">
          {items.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.35 }}
              className="group overflow-hidden rounded-xl bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              <button type="button" data-demo={`product-${p.id}`} onClick={() => setView(p.id)} className="relative block w-full overflow-hidden">
                <div className="transition-transform duration-500 group-hover:scale-105"><ProductArt p={p} /></div>
                <span className="absolute inset-x-2 bottom-2 rounded-full bg-white/90 py-1 text-[9px] font-semibold opacity-0 transition-opacity group-hover:opacity-100">Quick view</span>
              </button>
              <div className="p-2.5">
                <div className="flex items-start justify-between gap-1">
                  <p className="text-[11px] font-semibold">{p.n}</p>
                  <button type="button" aria-label="Save" onClick={() => setLiked((l) => (l.includes(p.id) ? l.filter((x) => x !== p.id) : [...l, p.id]))}>
                    <Heart className={clsx("h-3.5 w-3.5 transition-colors", liked.includes(p.id) ? "fill-red text-red" : "text-black/30 hover:text-black")} />
                  </button>
                </div>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-[11px] text-black/60">${p.p}</span>
                  <button type="button" onClick={() => add(p.id, "M")} className="rounded-full bg-black px-2 py-0.5 text-[9px] font-semibold text-white transition-transform hover:scale-110 active:scale-90">
                    Add
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* added toast */}
      <AnimatePresence>
        {toast && !open && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute right-4 top-14 z-30 flex items-center gap-2 rounded-xl bg-black px-3 py-2 text-[10px] text-white shadow-xl">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> {toast} added to cart
          </motion.div>
        )}
      </AnimatePresence>

      {/* quick view */}
      <AnimatePresence>
        {quick && (
          <motion.div className="absolute inset-0 z-40 grid place-items-center bg-black/40 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setView(null)}>
            <motion.div
              initial={{ scale: 0.92, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-[280px] w-[520px] overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <div className="w-[45%]"><ProductArt p={quick} big /></div>
              <div className="flex flex-1 flex-col p-5">
                <button type="button" aria-label="Close" onClick={() => setView(null)} className="absolute right-3 top-3 rounded-full p-1 hover:bg-black/5"><X className="h-4 w-4" /></button>
                <p className="text-[10px] uppercase tracking-wider text-black/45">{quick.cat}</p>
                <p className="mt-1 text-[18px] font-semibold tracking-tight">{quick.n}</p>
                <p className="mt-1 flex items-center gap-1 text-[10px] text-black/55">
                  <Star className="h-3 w-3 fill-red text-red" /> {quick.r} · 214 reviews
                </p>
                <p className="mt-2 text-[16px] font-semibold">${quick.p}</p>
                <p className="mt-3 text-[10px] text-black/45">Size</p>
                <div className="mt-1 flex gap-1.5">
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      data-demo={`size-${s}`}
                      onClick={() => setSize(s)}
                      className={clsx("h-7 w-9 rounded-md border text-[11px] font-medium transition-colors", size === s ? "border-black bg-black text-white" : "border-black/15 hover:border-black/50")}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  data-demo="quick-add"
                  onClick={() => {
                    add(quick.id, size);
                    setView(null);
                    setOpen(true);
                  }}
                  className="mt-auto h-9 rounded-full bg-red text-[11px] font-semibold text-white transition-transform hover:scale-[1.02] active:scale-95"
                >
                  Add to cart · ${quick.p}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* cart drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div className="absolute inset-0 z-40 bg-black/30" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => stage !== "paying" && setOpen(false)} />
            <motion.div
              className="absolute bottom-0 right-0 top-0 z-50 flex w-[280px] flex-col bg-white p-5 shadow-2xl"
              initial={{ x: 300 }}
              animate={{ x: 0 }}
              exit={{ x: 300 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center justify-between">
                <p className="text-[14px] font-semibold">Your cart · {count}</p>
                <button type="button" aria-label="Close cart" onClick={() => setOpen(false)} className="rounded-full p-1 hover:bg-black/5"><X className="h-4 w-4" /></button>
              </div>
              <div className={clsx("mt-3 flex-1 space-y-2 overflow-y-auto", noScrollbar)}>
                {cart.length === 0 && <p className="mt-10 text-center text-[11px] text-black/45">Your cart is empty.</p>}
                {cart.map((l, i) => {
                  const p = PRODUCTS.find((x) => x.id === l.id)!;
                  return (
                    <div key={`${l.id}-${l.size}`} className="flex gap-3 rounded-xl border border-black/10 p-2.5">
                      <span className={clsx("h-12 w-12 shrink-0 rounded-lg bg-gradient-to-br", p.g)} />
                      <div className="flex-1 text-[11px]">
                        <p className="font-semibold">{p.n}</p>
                        <p className="text-black/50">Size {l.size}</p>
                        <div className="mt-1 flex items-center justify-between">
                          <span className="flex items-center gap-2 rounded-full border border-black/10 px-1.5">
                            <button type="button" aria-label="Less" onClick={() => qty(i, -1)}><Minus className="h-3 w-3" /></button>
                            <span className="w-3 text-center tabular-nums">{l.qty}</span>
                            <button type="button" aria-label="More" data-demo={`qty-plus-${i}`} onClick={() => qty(i, 1)}><Plus className="h-3 w-3" /></button>
                          </span>
                          <span className="font-semibold">${p.p * l.qty}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-3 space-y-1.5 border-t border-black/10 pt-3 text-[11px]">
                <p className="flex justify-between text-black/60"><span>Shipping</span><span>{shipping ? `$${shipping}` : "Free"}</span></p>
                <p className="flex justify-between text-[13px] font-semibold"><span>Total</span><span>${subtotal + shipping}</span></p>
              </div>
              <button
                type="button"
                data-demo="checkout"
                disabled={!cart.length || stage !== "cart"}
                onClick={checkout}
                className="mt-4 flex h-9 items-center justify-center gap-2 rounded-full bg-red text-[11px] font-semibold text-white transition-transform enabled:hover:scale-[1.02] disabled:opacity-60"
              >
                {stage === "paying" ? <><Loader2 className="h-3.5 w-3.5 animate-spin" /> Paying with •••• 4242</> : "Checkout"}
              </button>
              <AnimatePresence>
                {stage === "done" && (
                  <motion.div className="absolute inset-0 grid place-items-center bg-white" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
                    <div className="text-center">
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 15 }} className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald-500 text-white">
                        <Check className="h-6 w-6" />
                      </motion.span>
                      <p className="mt-3 text-[15px] font-semibold">Order confirmed</p>
                      <p className="text-[11px] text-black/50">#FW-10432 · arrives Thursday</p>
                      <button type="button" data-demo="finish" onClick={finish} className="mt-4 rounded-full border border-black/15 px-3 py-1.5 text-[10px] font-semibold hover:bg-black/5">
                        Continue shopping
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <DemoLayer auto={demo.auto} cursor={demo.cursor} />
    </div>
  );
}

/* ───────────── 3. Web app (Lumio project board) ───────────── */

type Task = { id: string; t: string; tag: string; col: number };
const TASKS: Task[] = [
  { id: "pricing", t: "Pricing page copy", tag: "Marketing", col: 0 },
  { id: "onboard", t: "Onboarding emails", tag: "Growth", col: 0 },
  { id: "tok", t: "Card tokenization", tag: "Payments", col: 1 },
  { id: "hooks", t: "Payment webhooks", tag: "Payments", col: 1 },
  { id: "checkout", t: "Mobile checkout", tag: "App", col: 2 },
];
const COLS = ["To do", "In progress", "Done"];
const RANGES = {
  "7d": { bars: [42, 58, 51, 66, 73, 61, 80], labels: ["M", "T", "W", "T", "F", "S", "S"], rev: "$18.4k", users: "2,310", conv: "3.8%" },
  "30d": { bars: [38, 46, 52, 49, 61, 58, 70, 66, 74, 81], labels: ["1", "4", "7", "10", "13", "16", "19", "22", "25", "28"], rev: "$84.2k", users: "9,870", conv: "4.1%" },
  "90d": { bars: [30, 34, 41, 39, 47, 52, 50, 58, 63, 69, 74, 86], labels: ["W1", "", "", "W4", "", "", "W7", "", "", "W10", "", "W12"], rev: "$231k", users: "26,400", conv: "4.6%" },
};
type Range = keyof typeof RANGES;
const TEAM = [
  ["Sara Malik", "Product lead", true],
  ["Omar Farouk", "Engineer", true],
  ["Lena Brandt", "Designer", false],
  ["Yusuf Khan", "Engineer", true],
] as const;

export function AppSite() {
  const [view, setView] = useState<"projects" | "analytics" | "team">("projects");
  const [tasks, setTasks] = useState<Task[]>(TASKS);
  const [drag, setDrag] = useState<{ id: string; dx: number; dy: number } | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [range, setRange] = useState<Range>("30d");
  const [bar, setBar] = useState<number | null>(null);
  const [invited, setInvited] = useState(false);
  const [made, setMade] = useState(0);

  const notify = (t: string) => {
    setToast(t);
    later(() => setToast(null), 2200);
  };
  const moveTask = (id: string, col: number) =>
    setTasks((ts) => {
      const t = ts.find((x) => x.id === id);
      if (!t || t.col === col) return ts;
      if (col === 2) notify(`"${t.t}" completed · synced to 4 teammates`);
      return [...ts.filter((x) => x.id !== id), { ...t, col }];
    });
  const addTask = () => {
    const n = made + 1;
    setMade(n);
    setTasks((ts) => [...ts, { id: `new-${n}`, t: n === 1 ? "Launch email" : `New task ${n}`, tag: "New", col: 0 }]);
  };

  /** Autopilot: carry a card to another column, cursor and all. */
  const autoDrag = (pilot: Pilot, id: string, col: number) => {
    const card = pilot.locate(`task-${id}`);
    const list = pilot.locate(`list-${col}`);
    const root = card?.root;
    if (!card || !list || !root) return moveTask(id, col);
    const listEl = pilot.root?.querySelector(`[data-demo="list-${col}"]`);
    const last = listEl?.lastElementChild?.getBoundingClientRect();
    const targetTop = last ? last.bottom + 8 * card.k : list.rect.top;
    const dx = (list.rect.left - card.rect.left) / card.k;
    const dy = (targetTop - card.rect.top) / card.k;
    pilot.pointAt(card.x + dx, card.y + dy);
    animate(0, 1, {
      duration: 0.8,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setDrag({ id, dx: dx * v, dy: dy * v }),
      onComplete: () => {
        setDrag(null);
        moveTask(id, col);
      },
    });
  };

  const demo = useDemo(
    17000,
    (pilot) => [
      { at: 700, go: "task-tok" },
      { at: 1400, click: true, run: () => autoDrag(pilot, "tok", 2) },
      { at: 3600, go: "add-task" },
      { at: 4200, click: true, run: addTask },
      { at: 5400, go: "nav-analytics" },
      { at: 6000, click: true, run: () => setView("analytics") },
      { at: 7200, go: "range-90d" },
      { at: 7800, click: true, run: () => setRange("90d") },
      { at: 8800, go: "bar-11", run: () => setBar(11) },
      { at: 10200, go: "nav-team", run: () => setBar(null) },
      { at: 10800, click: true, run: () => setView("team") },
      { at: 11900, go: "invite" },
      { at: 12500, click: true, run: () => { setInvited(true); notify("Invite sent to alex@lumio.io"); } },
      { at: 14600, go: "nav-projects" },
      { at: 15200, click: true, run: () => setView("projects") },
    ],
    () => {
      setView("projects");
      setTasks(TASKS);
      setDrag(null);
      setToast(null);
      setRange("30d");
      setBar(null);
      setInvited(false);
      setMade(0);
    },
  );

  /** Drag a card with the mouse or a finger; drop it on whichever column is under the pointer. */
  const onDown = (e: ReactPointerEvent<HTMLDivElement>, id: string) => {
    if (e.button !== 0) return;
    const el = e.currentTarget;
    const k = el.getBoundingClientRect().width / el.offsetWidth || 1;
    const sx = e.clientX;
    const sy = e.clientY;
    const root = demo.bind.ref.current;
    setDrag({ id, dx: 0, dy: 0 });
    const move = (ev: PointerEvent) => setDrag({ id, dx: (ev.clientX - sx) / k, dy: (ev.clientY - sy) / k });
    const up = (ev: PointerEvent) => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      setDrag(null);
      root?.querySelectorAll<HTMLElement>("[data-col]").forEach((c) => {
        const r = c.getBoundingClientRect();
        if (ev.type === "pointerup" && ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom) moveTask(id, Number(c.dataset.col));
      });
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  const data = RANGES[range];
  const max = Math.max(...data.bars);
  const done = tasks.filter((t) => t.col === 2).length;
  const nav = [
    [Home, "Overview", null],
    [LayoutGrid, "Projects", "projects"],
    [BarChart3, "Analytics", "analytics"],
    [Users, "Team", "team"],
    [Settings, "Settings", null],
  ] as const;

  return (
    <div {...demo.bind} className="absolute inset-0 flex overflow-hidden bg-[#0d0809] text-white">
      <aside className="flex w-[150px] shrink-0 flex-col gap-1 border-r border-white/10 p-3">
        <p className="mb-3 flex items-center gap-2 text-[13px] font-semibold">
          <span className="grid h-5 w-5 place-items-center rounded-md bg-red text-[10px]">L</span> Lumio
        </p>
        {nav.map(([I, label, id]) => (
          <button
            key={label}
            type="button"
            data-demo={id ? `nav-${id}` : undefined}
            onClick={() => id && setView(id)}
            className={clsx("relative flex items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[11px] transition-colors", view === id ? "text-white" : "text-white/50 hover:text-white")}
          >
            {view === id && <motion.span layoutId="lumio-nav" className="absolute inset-0 -z-10 rounded-lg bg-white/10" />}
            <I className="h-3.5 w-3.5" /> {label}
          </button>
        ))}
        <div className="mt-auto rounded-lg border border-red/30 bg-red/10 p-2 text-[10px]">
          <p className="font-semibold">Q4 launch</p>
          <p className="text-white/55">{done} of {tasks.length} tasks done</p>
          <div className="mt-1.5 h-1 rounded-full bg-white/10">
            <motion.div className="h-full rounded-full bg-red" animate={{ width: `${(done / tasks.length) * 100}%` }} />
          </div>
        </div>
      </aside>

      <div className="relative min-w-0 flex-1 p-4">
        <AnimatePresence mode="wait">
          {view === "projects" && (
            <motion.div key="projects" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <div className="flex items-center justify-between">
                <p className="text-[15px] font-semibold">Q4 launch board</p>
                <span className="flex -space-x-1.5">
                  {["#d4202e", "#ff7a45", "#8e0f1a", "#ff4a8a"].map((c) => <span key={c} className="h-6 w-6 rounded-full border-2 border-[#0d0809]" style={{ background: c }} />)}
                </span>
              </div>
              <p className="mt-0.5 text-[10px] text-white/40">Drag cards between columns</p>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {COLS.map((title, ci) => {
                  const list = tasks.filter((t) => t.col === ci);
                  return (
                    <div key={title} data-col={ci} className={clsx("h-[330px] rounded-xl border p-2 transition-colors", drag && ci === 2 ? "border-red/40 bg-red/[0.04]" : "border-white/10 bg-white/[0.02]")}>
                      <p className="mb-2 flex items-center justify-between px-1 text-[10px] uppercase tracking-wider text-white/45">
                        {title} <span className="rounded-full bg-white/10 px-1.5 text-white/70">{list.length}</span>
                      </p>
                      <div data-demo={`list-${ci}`} className="space-y-2">
                        {list.map((t) => {
                          const d = drag?.id === t.id ? drag : null;
                          return (
                            <motion.div
                              key={t.id}
                              data-demo={`task-${t.id}`}
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: d ? 1.04 : 1, rotate: d ? 2 : 0 }}
                              onPointerDown={(e) => onDown(e, t.id)}
                              style={d ? { x: d.dx, y: d.dy, zIndex: 30 } : undefined}
                              className={clsx(
                                "relative cursor-grab touch-none select-none rounded-lg border p-2.5 active:cursor-grabbing",
                                d ? "border-red/60 bg-[#24141a] shadow-2xl" : "border-white/10 bg-[#1a1012] hover:border-white/25",
                              )}
                            >
                              <p className="flex items-center gap-1.5 text-[11px]">
                                {ci === 2 ? <CheckCircle2 className="h-3 w-3 text-emerald-400" /> : <span className="h-1.5 w-1.5 rounded-full bg-red" />}
                                <span className={clsx(ci === 2 && "text-white/60 line-through decoration-white/30")}>{t.t}</span>
                              </p>
                              <span className="mt-1.5 inline-block rounded bg-white/[0.06] px-1.5 py-0.5 text-[9px] text-white/50">{t.tag}</span>
                            </motion.div>
                          );
                        })}
                      </div>
                      {ci === 0 && (
                        <button type="button" data-demo="add-task" onClick={addTask} className="mt-2 flex w-full items-center justify-center gap-1 rounded-lg border border-dashed border-white/15 py-1.5 text-[10px] text-white/50 transition-colors hover:border-white/40 hover:text-white">
                          <Plus className="h-3 w-3" /> Add task
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {view === "analytics" && (
            <motion.div key="analytics" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <div className="flex items-center justify-between">
                <p className="text-[15px] font-semibold">Analytics</p>
                <span className="flex rounded-lg bg-white/5 p-0.5 text-[10px]">
                  {(Object.keys(RANGES) as Range[]).map((r) => (
                    <button key={r} type="button" data-demo={`range-${r}`} onClick={() => setRange(r)} className={clsx("relative rounded-md px-2.5 py-1", range === r ? "text-white" : "text-white/45")}>
                      {range === r && <motion.span layoutId="lumio-range" className="absolute inset-0 -z-10 rounded-md bg-red" />}
                      {r}
                    </button>
                  ))}
                </span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[["Revenue", data.rev], ["Active users", data.users], ["Conversion", data.conv]].map(([k, v]) => (
                  <div key={k} className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
                    <p className="text-[9px] text-white/45">{k}</p>
                    <AnimatePresence mode="wait">
                      <motion.p key={v} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="text-[16px] font-semibold">{v}</motion.p>
                    </AnimatePresence>
                  </div>
                ))}
              </div>
              <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.02] p-3">
                <p className="text-[11px] font-medium">Revenue · last {range}</p>
                <div className="relative mt-3 flex h-[200px] items-end gap-1.5">
                  {data.bars.map((v, i) => (
                    <div key={`${range}-${i}`} className="relative flex h-full flex-1 flex-col justify-end" onMouseEnter={() => setBar(i)} onMouseLeave={() => setBar(null)} data-demo={`bar-${i}`}>
                      <AnimatePresence>
                        {bar === i && (
                          <motion.span initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-md bg-white px-1.5 py-0.5 text-[9px] font-semibold text-black" style={{ bottom: `${(v / max) * 100 + 4}%` }}>
                            ${(v * 0.31).toFixed(1)}k
                          </motion.span>
                        )}
                      </AnimatePresence>
                      <motion.div
                        className={clsx("w-full rounded-t-md", bar === i ? "bg-red" : "bg-red/45")}
                        initial={{ height: 0 }}
                        animate={{ height: `${(v / max) * 100}%` }}
                        transition={{ duration: 0.6, delay: i * 0.03, ease: [0.16, 1, 0.3, 1] }}
                      />
                      <span className="mt-1 text-center text-[8px] text-white/35">{data.labels[i]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {view === "team" && (
            <motion.div key="team" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <div className="flex items-center justify-between">
                <p className="text-[15px] font-semibold">Team</p>
                <button
                  type="button"
                  data-demo="invite"
                  onClick={() => {
                    setInvited(true);
                    notify("Invite sent to alex@lumio.io");
                  }}
                  className="flex items-center gap-1 rounded-full bg-red px-3 py-1.5 text-[10px] font-semibold transition-transform hover:scale-105"
                >
                  <Plus className="h-3 w-3" /> Invite
                </button>
              </div>
              <div className="mt-3 overflow-hidden rounded-xl border border-white/10">
                {TEAM.map(([n, role, online], i) => (
                  <div key={n} className="flex items-center gap-3 border-b border-white/[0.06] px-3 py-2.5 text-[11px] transition-colors last:border-0 hover:bg-white/[0.03]">
                    <span className="relative h-7 w-7 rounded-full" style={{ background: ["#d4202e", "#ff7a45", "#8e0f1a", "#ff4a8a"][i] }}>
                      <span className={clsx("absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0d0809]", online ? "bg-emerald-400" : "bg-white/30")} />
                    </span>
                    <span className="flex-1">
                      <span className="block font-medium">{n}</span>
                      <span className="block text-[10px] text-white/45">{role}</span>
                    </span>
                    <span className="text-[10px] text-white/40">{online ? "Online" : "Away"}</span>
                  </div>
                ))}
                <AnimatePresence>
                  {invited && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="flex items-center gap-3 bg-red/[0.06] px-3 py-2.5 text-[11px]">
                      <span className="grid h-7 w-7 place-items-center rounded-full border border-dashed border-white/30 text-[10px]">A</span>
                      <span className="flex-1">
                        <span className="block font-medium">alex@lumio.io</span>
                        <span className="block text-[10px] text-white/45">Engineer</span>
                      </span>
                      <span className="rounded-full bg-[#febc2e]/15 px-2 py-0.5 text-[9px] text-[#febc2e]">Invite sent</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {toast && (
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute bottom-4 right-4 z-40 flex items-center gap-2 rounded-xl border border-white/10 bg-[#1a1012] px-3 py-2 text-[11px] shadow-2xl">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" /> {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <DemoLayer auto={demo.auto} cursor={demo.cursor} />
    </div>
  );
}
