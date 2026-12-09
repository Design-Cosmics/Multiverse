"use client";

/**
 * Looping SaaS product "screen recordings": an analytics dashboard, a billing console and an API
 * platform, plus the terminal and notification toasts that float around them. Drawn in HTML/CSS at a
 * fixed virtual size and animated with Framer Motion.
 */
import { useEffect } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import clsx from "clsx";
import { Activity, BarChart3, Bell, Check, CreditCard, KeyRound, LayoutGrid, Search, Settings, Users, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/** Size of the app window content. */
export const APP_W = 720;
export const APP_H = 440;
const LOOP = 12;

/* ───────────── helpers ───────────── */

/** Visible from `start` to `end` (fractions of the loop), sliding in from `from`. */
function shown(start: number, end = 0.94, from: Record<string, number> = { y: 8 }) {
  const a = Math.max(0.001, start);
  const b = Math.min(a + 0.03, end - 0.01);
  const keys = Object.fromEntries(Object.entries(from).map(([k, v]) => [k, [v, v, 0, 0, 0, 0]]));
  return {
    animate: { opacity: [0, 0, 1, 1, 0, 0], ...keys },
    transition: { duration: LOOP, times: [0, a, b, end, Math.min(end + 0.03, 0.999), 1], repeat: Infinity, ease: "easeOut" as const },
  };
}

/** A number that counts up from `from` to `to` every loop. */
function Counter({ from, to, format, duration = 4 }: { from: number; to: number; format: (n: number) => string; duration?: number }) {
  const mv = useMotionValue(from);
  const text = useTransform(mv, format);
  useEffect(() => {
    const c = animate(mv, [from, to], { duration, ease: [0.16, 1, 0.3, 1], repeat: Infinity, repeatDelay: LOOP - duration });
    return () => c.stop();
  }, [mv, from, to, duration]);
  return <motion.span>{text}</motion.span>;
}

const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
const int = (n: number) => Math.round(n).toLocaleString("en-US");

/** App chrome shared by all three screens: icon sidebar and a top bar. */
function AppShell({ active, title, right, children }: { active: number; title: string; right?: React.ReactNode; children: React.ReactNode }) {
  const nav: LucideIcon[] = [LayoutGrid, BarChart3, Users, CreditCard, KeyRound, Settings];
  return (
    <div className="absolute inset-0 flex bg-[#0d0809] text-white">
      <aside className="flex w-14 flex-col items-center gap-2 border-r border-white/[0.07] bg-[#120a0b] py-3">
        <span className="mb-2 grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-[#ff5a66] to-[#8e0f1a] text-[13px] font-black">L</span>
        {nav.map((I, i) => (
          <span key={i} className={clsx("grid h-9 w-9 place-items-center rounded-lg", i === active ? "bg-red/20 text-red-soft" : "text-white/35")}>
            <I className="h-4 w-4" />
          </span>
        ))}
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-12 shrink-0 items-center justify-between border-b border-white/[0.07] px-5">
          <p className="text-[15px] font-semibold">{title}</p>
          <div className="flex items-center gap-3">
            {right}
            <span className="flex h-7 w-40 items-center gap-2 rounded-md bg-white/[0.05] px-2 text-[11px] text-white/35">
              <Search className="h-3 w-3" /> Search…
            </span>
            <Bell className="h-4 w-4 text-white/45" />
            <span className="h-7 w-7 rounded-full bg-gradient-to-br from-[#f5c6ca] to-[#c81e2c]" />
          </div>
        </header>
        <div className="relative min-h-0 flex-1 p-4">{children}</div>
      </div>
    </div>
  );
}

function Kpi({ label, children, delta, good = true }: { label: string; children: React.ReactNode; delta: string; good?: boolean }) {
  return (
    <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
      <p className="text-[10px] uppercase tracking-wider text-white/45">{label}</p>
      <p className="mt-1 text-[20px] font-semibold tabular-nums tracking-tight">{children}</p>
      <p className={clsx("mt-0.5 text-[10px] font-medium", good ? "text-[#3ddc84]" : "text-red-soft")}>{delta}</p>
    </div>
  );
}

/* ───────────── 1. Analytics ───────────── */

const CHART = "M0 150 C 40 140, 70 146, 100 128 S 160 118, 190 104 S 250 112, 280 86 S 340 70, 370 62 S 430 40, 460 28";

export function AnalyticsScreen() {
  const signups = [
    ["Acme Inc", "Pro", "$99"],
    ["Northwind", "Scale", "$299"],
    ["Kinfolk", "Starter", "$19"],
    ["Bluepeak", "Pro", "$99"],
    ["Halden", "Scale", "$299"],
  ];
  return (
    <AppShell
      active={1}
      title="Overview"
      right={
        <span className="flex rounded-md bg-white/[0.05] p-0.5 text-[10px]">
          {["7d", "30d", "90d"].map((d) => (
            <span key={d} className={clsx("rounded px-2 py-1", d === "30d" ? "bg-white/10 text-white" : "text-white/40")}>{d}</span>
          ))}
        </span>
      }
    >
      <div className="grid grid-cols-4 gap-3">
        <Kpi label="MRR" delta="▲ 12.4% this month"><Counter from={61240} to={84210} format={money} /></Kpi>
        <Kpi label="Active users" delta="▲ 8.1%"><Counter from={9812} to={12480} format={int} /></Kpi>
        <Kpi label="Churn" delta="▼ 0.6 pts">1.8%</Kpi>
        <Kpi label="ARPU" delta="▲ $4.20"><Counter from={58} to={67.4} format={(n) => `$${n.toFixed(2)}`} /></Kpi>
      </div>
      <div className="mt-3 grid grid-cols-[1fr_200px] gap-3">
        <div className="relative rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-medium">Revenue</p>
            <p className="flex items-center gap-3 text-[10px] text-white/45">
              <span className="flex items-center gap-1"><span className="h-1.5 w-3 rounded-full bg-red" /> This year</span>
              <span className="flex items-center gap-1"><span className="h-1.5 w-3 rounded-full bg-white/30" /> Last year</span>
            </p>
          </div>
          <svg viewBox="0 0 460 170" className="mt-2 h-[200px] w-full overflow-visible">
            <defs>
              <linearGradient id="saas-area" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#e8303d" stopOpacity="0.45" />
                <stop offset="1" stopColor="#e8303d" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[40, 80, 120].map((y) => <line key={y} x1="0" x2="460" y1={y} y2={y} stroke="rgba(255,255,255,0.06)" />)}
            <path d="M0 160 C 60 150, 120 150, 180 138 S 300 126, 460 104" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="2" strokeDasharray="4 4" />
            <motion.path
              d={`${CHART} L460 170 L0 170 Z`}
              fill="url(#saas-area)"
              animate={{ opacity: [0, 0, 1, 1, 0] }}
              transition={{ duration: LOOP, times: [0, 0.12, 0.35, 0.94, 1], repeat: Infinity }}
            />
            <motion.path
              d={CHART}
              fill="none"
              stroke="#ff4a55"
              strokeWidth="3"
              strokeLinecap="round"
              animate={{ pathLength: [0, 0, 1, 1, 1], opacity: [1, 1, 1, 1, 0] }}
              transition={{ duration: LOOP, times: [0, 0.05, 0.35, 0.94, 1], repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.g {...shown(0.36)}>
              <circle cx="460" cy="28" r="6" fill="#ff4a55" />
              <circle cx="460" cy="28" r="12" fill="#ff4a55" opacity="0.25" />
              <rect x="356" y="-6" width="92" height="24" rx="6" fill="#fff" />
              <text x="402" y="10" textAnchor="middle" fontSize="11" fontWeight="700" fill="#140507">$84.2k ▲12%</text>
            </motion.g>
          </svg>
        </div>
        <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
          <p className="text-[12px] font-medium">New customers</p>
          <ul className="mt-2 space-y-1.5">
            {signups.map(([n, plan, amt], i) => (
              <motion.li key={n} {...shown(0.12 + i * 0.1, 0.94, { x: 16 })} className="flex items-center gap-2 rounded-lg bg-white/[0.03] px-2 py-1.5">
                <span className="grid h-6 w-6 place-items-center rounded-md bg-red/25 text-[10px] font-bold text-red-soft">{n[0]}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[11px] font-medium">{n}</span>
                  <span className="block text-[9px] text-white/40">{plan}</span>
                </span>
                <span className="text-[11px] font-semibold text-[#3ddc84]">+{amt}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </AppShell>
  );
}

/* ───────────── 2. Billing ───────────── */

export function BillingScreen() {
  const plans = [
    { name: "Starter", price: "$19", from: 1180, to: 1204 },
    { name: "Pro", price: "$99", from: 3790, to: 3880, hot: true },
    { name: "Scale", price: "$299", from: 398, to: 412 },
  ];
  const invoices = [
    ["#1042", "Northwind Clinics", "$299.00", 0.2],
    ["#1041", "Acme Inc", "$99.00", 0.38],
    ["#1040", "Fernway", "$1,188.00", 0.56],
    ["#1039", "Kinfolk", "$19.00", 0.74],
  ] as const;
  return (
    <AppShell active={3} title="Billing" right={<span className="rounded-md bg-red px-2.5 py-1 text-[10px] font-semibold">Export</span>}>
      <div className="grid grid-cols-3 gap-3">
        {plans.map((p) => (
          <div key={p.name} className={clsx("relative rounded-xl border p-3", p.hot ? "border-red/50 bg-red/[0.1]" : "border-white/[0.07] bg-white/[0.03]")}>
            {p.hot && <span className="absolute right-2 top-2 rounded-full bg-red px-1.5 py-0.5 text-[8px] font-bold uppercase">Popular</span>}
            <p className="text-[11px] text-white/55">{p.name}</p>
            <p className="text-[20px] font-semibold">{p.price}<span className="text-[11px] font-normal text-white/40">/mo</span></p>
            <p className="mt-1 text-[11px] text-white/60"><Counter from={p.from} to={p.to} format={int} duration={6} /> subscribers</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-red to-[#ff7a45]"
                animate={{ width: ["10%", p.hot ? "78%" : p.name === "Starter" ? "42%" : "22%"] }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: LOOP - 3, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-xl border border-white/[0.07] bg-white/[0.03]">
        <div className="grid grid-cols-[70px_1fr_100px_80px] border-b border-white/[0.07] px-3 py-2 text-[10px] uppercase tracking-wider text-white/40">
          <span>Invoice</span><span>Customer</span><span>Amount</span><span>Status</span>
        </div>
        {invoices.map(([id, who, amt, t]) => (
          <div key={id} className="grid grid-cols-[70px_1fr_100px_80px] items-center border-b border-white/[0.05] px-3 py-2.5 text-[12px] last:border-0">
            <span className="font-mono text-white/50">{id}</span>
            <span>{who}</span>
            <span className="tabular-nums">{amt}</span>
            <span className="relative h-5">
              <motion.span
                className="absolute inset-y-0 left-0 inline-flex items-center rounded-full bg-[#febc2e]/15 px-2 text-[10px] font-medium text-[#febc2e]"
                animate={{ opacity: [1, 1, 0, 0, 1] }}
                transition={{ duration: LOOP, times: [0, t, t + 0.02, 0.97, 1], repeat: Infinity }}
              >
                Pending
              </motion.span>
              <motion.span
                className="absolute inset-y-0 left-0 inline-flex items-center gap-1 rounded-full bg-[#3ddc84]/15 px-2 text-[10px] font-medium text-[#3ddc84]"
                animate={{ opacity: [0, 0, 1, 1, 0], scale: [0.8, 0.8, 1, 1, 0.8] }}
                transition={{ duration: LOOP, times: [0, t, t + 0.03, 0.97, 1], repeat: Infinity }}
              >
                <Check className="h-3 w-3" /> Paid
              </motion.span>
            </span>
          </div>
        ))}
      </div>
    </AppShell>
  );
}

/* ───────────── 3. API platform ───────────── */

const LOG = [
  ["GET", "/v1/customers", 200, 31],
  ["POST", "/v1/invoices", 201, 48],
  ["GET", "/v1/usage?range=30d", 200, 27],
  ["PATCH", "/v1/subscriptions/sub_82", 200, 39],
  ["GET", "/v1/customers/cus_19", 200, 22],
  ["POST", "/v1/webhooks/test", 202, 56],
  ["DELETE", "/v1/keys/key_7", 204, 18],
  ["GET", "/v1/reports/mrr", 200, 64],
] as const;
const METHOD: Record<string, string> = { GET: "text-[#5ab0ff]", POST: "text-[#3ddc84]", PATCH: "text-[#febc2e]", DELETE: "text-red-soft" };

export function ApiScreen() {
  const bars = [34, 42, 28, 50, 38, 44, 30, 56, 40, 36, 48, 32, 42, 38, 46, 30, 52, 40];
  return (
    <AppShell
      active={4}
      title="API · Production"
      right={
        <span className="flex items-center gap-1.5 rounded-full bg-[#3ddc84]/10 px-2 py-1 text-[10px] font-medium text-[#3ddc84]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#3ddc84]" /> All systems operational
        </span>
      }
    >
      <div className="grid grid-cols-4 gap-3">
        <Kpi label="Requests / min" delta="▲ 6.2%"><Counter from={16200} to={18420} format={int} /></Kpi>
        <Kpi label="p95 latency" delta="▼ 9 ms">42 ms</Kpi>
        <Kpi label="Error rate" delta="▼ 0.01 pts">0.02%</Kpi>
        <Kpi label="Uptime (90d)" delta="SLA 99.9%">99.99%</Kpi>
      </div>
      <div className="mt-3 grid grid-cols-[1fr_220px] gap-3">
        <div className="relative h-[238px] overflow-hidden rounded-xl border border-white/[0.07] bg-black/40 font-mono text-[11px]">
          <p className="flex items-center gap-2 border-b border-white/[0.07] px-3 py-2 text-[10px] uppercase tracking-wider text-white/40">
            <Activity className="h-3 w-3 text-red-soft" /> Live requests
          </p>
          <motion.div animate={{ y: [0, -LOG.length * 26] }} transition={{ duration: 9, repeat: Infinity, ease: "linear" }}>
            {[...LOG, ...LOG].map(([m, path, code, ms], i) => (
              <div key={i} className="grid h-[26px] grid-cols-[58px_1fr_38px_44px] items-center px-3">
                <span className={clsx("font-semibold", METHOD[m])}>{m}</span>
                <span className="truncate text-white/75">{path}</span>
                <span className="text-[#3ddc84]">{code}</span>
                <span className="text-right text-white/45">{ms}ms</span>
              </div>
            ))}
          </motion.div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#0d0809] to-transparent" />
        </div>
        <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
          <p className="text-[12px] font-medium">Latency (ms)</p>
          <div className="mt-3 flex h-[110px] items-end gap-1">
            {bars.map((h, i) => (
              <motion.span
                key={i}
                className={clsx("flex-1 rounded-sm", i === bars.length - 1 ? "bg-red" : "bg-red/40")}
                animate={{ height: [h * 1.4, h * 2, h * 1.2, h * 1.8, h * 1.4] }}
                transition={{ duration: 4 + (i % 4), repeat: Infinity, ease: "easeInOut" }}
              />
            ))}
          </div>
          <div className="mt-3 space-y-1.5 text-[10px]">
            {[["/v1/customers", "31ms"], ["/v1/invoices", "48ms"], ["/v1/usage", "27ms"]].map(([p, v]) => (
              <p key={p} className="flex justify-between font-mono"><span className="text-white/60">{p}</span><span className="text-white/45">{v}</span></p>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

/* ───────────── floating pieces ───────────── */

export const TERM_W = 380;
export const TERM_H = 200;

/** Terminal window whose lines type in one after another. `[text, tone]` with tone ok / muted / accent. */
export function Terminal({ title, lines }: { title: string; lines: [string, "cmd" | "ok" | "muted" | "accent"][] }) {
  const tone = { cmd: "text-white", ok: "text-[#3ddc84]", muted: "text-white/45", accent: "text-red-soft" };
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0a0607]/95 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.95)]" style={{ width: TERM_W, height: TERM_H }}>
      <div className="flex h-7 items-center gap-1.5 border-b border-white/10 bg-[#1a1213] px-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-[10px] text-white/45">{title}</span>
      </div>
      <div className="space-y-1 p-3 font-mono text-[11.5px] leading-relaxed">
        {lines.map(([t, k], i) => (
          <motion.p key={i} {...shown(0.06 + i * 0.11, 0.94, { x: -6 })} className={tone[k]}>
            {k === "cmd" && <span className="text-red-soft">❯ </span>}
            {t}
          </motion.p>
        ))}
        <motion.span className="inline-block h-3.5 w-2 bg-white/70" animate={{ opacity: [1, 0] }} transition={{ duration: 0.8, repeat: Infinity }} />
      </div>
    </div>
  );
}

export type Toast = { title: string; body: string; icon: "money" | "user" | "zap" | "key" };
const TOAST_ICON: Record<Toast["icon"], LucideIcon> = { money: CreditCard, user: Users, zap: Zap, key: KeyRound };

/** Notifications that slide in one by one and stack, newest on top. */
export function ToastStack({ toasts }: { toasts: Toast[] }) {
  return (
    <div className="flex w-[300px] flex-col-reverse gap-2">
      {toasts.map((t, i) => {
        const I = TOAST_ICON[t.icon];
        return (
          <motion.div
            key={t.title}
            {...shown(0.15 + i * 0.22, 0.94, { x: 40 })}
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#160b0d]/95 p-3 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.9)]"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#ff5a66] to-[#8e0f1a]">
              <I className="h-4 w-4" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[12.5px] font-semibold">{t.title}</span>
              <span className="block truncate text-[11px] text-white/55">{t.body}</span>
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
