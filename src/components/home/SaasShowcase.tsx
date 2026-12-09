"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Lock } from "lucide-react";
import { APP_H, APP_W, AnalyticsScreen, ApiScreen, BillingScreen, Terminal, ToastStack, type Toast } from "./saas-screens";

export type SaasSet = {
  id: string;
  url: string;
  app: () => ReactNode;
  terminal: { title: string; lines: [string, "cmd" | "ok" | "muted" | "accent"][] };
  toasts: Toast[];
};

export const SAAS_SETS = {
  analytics: {
    id: "analytics",
    url: "app.lumio.io/overview",
    app: () => <AnalyticsScreen />,
    terminal: {
      title: "zsh · lumio",
      lines: [
        ["git push origin main", "cmd"],
        ["✓ 412 tests passed", "ok"],
        ["✓ preview deployed in 38s", "ok"],
        ["✓ v2.4.1 live in production", "ok"],
        ["0 errors · p95 42ms", "muted"],
      ],
    },
    toasts: [
      { title: "New subscription · Acme Inc", body: "Pro plan · $99 / month", icon: "money" },
      { title: "Trial converted · Northwind", body: "Scale plan · 24 seats", icon: "user" },
      { title: "MRR milestone reached", body: "$84,000 · up 12% this month", icon: "zap" },
    ],
  },
  billing: {
    id: "billing",
    url: "app.lumio.io/billing",
    app: () => <BillingScreen />,
    terminal: {
      title: "webhooks · stripe",
      lines: [
        ["stripe listen --forward-to /hooks", "cmd"],
        ["→ invoice.paid          200", "ok"],
        ["→ customer.created      200", "ok"],
        ["→ subscription.updated  200", "ok"],
        ["4 events · 0 retries", "muted"],
      ],
    },
    toasts: [
      { title: "Payment received", body: "Northwind Clinics · $299.00", icon: "money" },
      { title: "Invoice #1041 paid", body: "Acme Inc · $99.00", icon: "money" },
      { title: "Plan upgraded", body: "Fernway · Pro → Scale", icon: "zap" },
    ],
  },
  api: {
    id: "api",
    url: "dashboard.lumio.io/api",
    app: () => <ApiScreen />,
    terminal: {
      title: "curl",
      lines: [
        ["curl api.lumio.io/v1/customers", "cmd"],
        ['{ "object": "list",', "muted"],
        ['  "data": [ 1,284 customers ],', "accent"],
        ['  "has_more": true }', "muted"],
        ["200 OK · 31ms", "ok"],
      ],
    },
    toasts: [
      { title: "New API key created", body: "Production · read/write", icon: "key" },
      { title: "Rate limit raised", body: "Acme Inc · 10k req/min", icon: "zap" },
      { title: "Webhook delivered", body: "invoice.paid · 200 OK", icon: "user" },
    ],
  },
} satisfies Record<string, SaasSet>;

/** Unscaled size of the app window + terminal + notifications arrangement. */
export const SAAS_STAGE = { w: 860, h: 600 };

function AppWindow({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_60px_120px_-30px_rgba(0,0,0,0.95),0_0_0_1px_rgba(212,32,46,0.12)]">
      <div className="flex h-8 items-center gap-3 border-b border-white/10 bg-[#1a1213] px-3">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="mx-auto flex h-5 w-72 items-center justify-center gap-1.5 rounded-md bg-white/[0.06] font-mono text-[10px] text-white/55">
          <Lock className="h-2.5 w-2.5" /> {url}
        </span>
      </div>
      <div className="relative overflow-hidden" style={{ width: APP_W, height: APP_H }}>
        {children}
      </div>
    </div>
  );
}

/** Product window, terminal and notification toasts for one demo. Laid out on a SAAS_STAGE box. */
export function SaasCluster({ set, playing }: { set: SaasSet; playing: boolean }) {
  const swap = (key: string, node: ReactNode, blank = true) => (
    // initial must stay on: with initial={false}, looping keyframe animations inside would never start
    // when the demo mounts already playing (e.g. arriving at this station in the journey).
    <AnimatePresence mode="popLayout">
      <motion.div
        key={key}
        initial={{ opacity: 0, scale: 1.02 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={blank ? "absolute inset-0" : undefined}
      >
        {playing ? node : blank ? <div className="absolute inset-0 bg-[#0e0809]" /> : null}
      </motion.div>
    </AnimatePresence>
  );

  return (
    <div className="relative" style={{ width: SAAS_STAGE.w, height: SAAS_STAGE.h }}>
      <motion.div
        className="absolute left-[100px] top-[40px]"
        animate={playing ? { y: [0, -6, 0] } : { y: 0 }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <AppWindow url={set.url}>{swap(`${set.id}-app`, set.app())}</AppWindow>
      </motion.div>

      <motion.div
        className="absolute left-0 top-[400px] z-20"
        animate={playing ? { y: [0, -10, 0] } : { y: 0 }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      >
        {swap(`${set.id}-term`, <Terminal {...set.terminal} />, false)}
      </motion.div>

      <div className="absolute right-0 top-0 z-20">{swap(`${set.id}-toasts`, <ToastStack toasts={set.toasts} />, false)}</div>
    </div>
  );
}
