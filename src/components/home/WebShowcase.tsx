"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { Lock, RotateCw } from "lucide-react";
import { PhoneFrame } from "./PhoneShowcase";
import { CheckoutScreen, DashboardScreen, StatusBar } from "./phone-screens";
import { BACK_H, BACK_W, BusinessMobile, CodeDeploy, OrdersFeed, SCREEN_H, SCREEN_W, SpeedScores } from "./web-screens";
import { AppSite, BusinessSite, StoreSite } from "./web-sites";

export type WebSet = {
  id: string;
  url: string;
  backUrl: string;
  laptop: () => ReactNode;
  back: () => ReactNode;
  phone: () => ReactNode;
  phoneLight?: boolean;
};

export const WEB_SETS = {
  business: {
    id: "business",
    url: "haldenlogistics.com",
    backUrl: "pagespeed · report",
    laptop: () => <BusinessSite />,
    back: () => <SpeedScores />,
    phone: () => <BusinessMobile />,
  },
  store: {
    id: "store",
    url: "fernway.store",
    backUrl: "admin.fernway.store",
    laptop: () => <StoreSite />,
    back: () => <OrdersFeed />,
    phone: () => <CheckoutScreen />,
    phoneLight: true,
  },
  app: {
    id: "app",
    url: "app.lumiopay.com",
    backUrl: "github · settle.ts",
    laptop: () => <AppSite />,
    back: () => <CodeDeploy />,
    phone: () => <DashboardScreen />,
  },
} satisfies Record<string, WebSet>;

/** Unscaled size of the laptop + browser + phone arrangement. */
export const WEB_STAGE = { w: 1060, h: 660 };

function BrowserBar({ url, small }: { url: string; small?: boolean }) {
  return (
    <div className={clsx("flex items-center gap-3 border-b border-white/10 bg-[#1a1213] px-3", small ? "h-7" : "h-8")}>
      <span className="flex gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      </span>
      <span className="mx-auto flex h-5 min-w-[45%] items-center justify-center gap-1.5 rounded-md bg-white/[0.06] px-3 text-[10px] text-white/55">
        <Lock className="h-2.5 w-2.5" /> {url}
      </span>
      <RotateCw className="h-3 w-3 text-white/30" />
    </div>
  );
}

function Laptop({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="relative">
      {/* lid */}
      <div className="relative rounded-t-[18px] bg-gradient-to-b from-[#3a3335] to-[#1a1416] p-[10px] pb-[14px] shadow-[0_0_0_1px_rgba(255,255,255,0.1)_inset]">
        <span className="absolute left-1/2 top-[4px] h-1 w-1 -translate-x-1/2 rounded-full bg-black/80" />
        <div className="overflow-hidden rounded-[6px] bg-black">
          <BrowserBar url={url} />
          <div className="pointer-events-auto relative overflow-hidden [transform:translateZ(0)]" style={{ width: SCREEN_W, height: SCREEN_H }}>
            {children}
            <span className="pointer-events-none absolute inset-0 z-[60] bg-[linear-gradient(120deg,rgba(255,255,255,0.07)_0%,transparent_30%)]" />
          </div>
        </div>
      </div>
      {/* base */}
      <div className="relative -mx-[60px] h-[16px] rounded-b-[14px] bg-gradient-to-b from-[#4a4244] via-[#2a2325] to-[#141011] shadow-[0_30px_60px_-10px_rgba(0,0,0,0.9)]">
        <span className="absolute left-1/2 top-0 h-[6px] w-[120px] -translate-x-1/2 rounded-b-lg bg-black/40" />
      </div>
    </div>
  );
}

function BackWindow({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-black shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)]">
      <BrowserBar url={url} small />
      <div className="relative overflow-hidden" style={{ width: BACK_W, height: BACK_H }}>
        {children}
      </div>
    </div>
  );
}

/** Laptop playing a site, the behind-the-scenes window and the mobile version. Laid out on a WEB_STAGE box. */
export function WebCluster({ set, playing }: { set: WebSet; playing: boolean }) {
  const swap = (key: string, node: ReactNode) => (
    <AnimatePresence initial={false}>
      <motion.div
        key={key}
        className="absolute inset-0"
        initial={{ opacity: 0, scale: 1.02 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {playing ? node : <div className="absolute inset-0 bg-[#0e0809]" />}
      </motion.div>
    </AnimatePresence>
  );

  return (
    <div className="relative" style={{ width: WEB_STAGE.w, height: WEB_STAGE.h }}>
      <motion.div
        className="absolute left-0 top-0 brightness-[0.85]"
        animate={playing ? { y: [0, -8, 0] } : { y: 0 }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <BackWindow url={set.backUrl}>{swap(`${set.id}-back`, set.back())}</BackWindow>
      </motion.div>

      <div className="absolute left-[150px] top-[70px] z-10">
        <Laptop url={set.url}>{swap(`${set.id}-laptop`, set.laptop())}</Laptop>
      </div>

      <motion.div
        className="absolute bottom-0 right-0 z-20 origin-bottom-right scale-[0.68]"
        animate={playing ? { y: [0, -10, 0] } : { y: 0 }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <PhoneFrame>
          {swap(`${set.id}-phone`, set.phone())}
          <StatusBar dark={set.phoneLight} />
        </PhoneFrame>
      </motion.div>
    </div>
  );
}
