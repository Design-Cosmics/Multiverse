"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import {
  AutomationScreen,
  ChatScreen,
  CheckoutScreen,
  DashboardScreen,
  FeedScreen,
  ReelScreen,
  StatusBar,
  VoiceScreen,
  type PhoneOS,
} from "./phone-screens";

export type { PhoneOS };
/** Which phones a cluster shows: all iPhones, all Android, or a mix (Android either side of an iPhone). */
export type PlatformMode = PhoneOS | "both";

/**
 * A screen is either drawn in code (`render`) or a real clip (`video`, e.g. "/videos/reel-1.mp4"
 * placed in /public/videos). Vertical 9:16 MP4s, muted, under ~4 MB each work best.
 */
export type PhoneScreenSpec = { label: string; render?: () => ReactNode; video?: string; poster?: string; lightStatus?: boolean };
export type PhoneSet = { id: string; screens: [PhoneScreenSpec, PhoneScreenSpec, PhoneScreenSpec] };

export const PHONE_SETS = {
  social: {
    id: "social",
    screens: [
      { label: "Launch reel", render: () => <ReelScreen scene="city" words={["POV:", "your", "site", "loads", "in", "0.8s"]} highlight="0.8s" likes="48.2k" /> },
      { label: "Results reel", render: () => <ReelScreen scene="orbs" words={["We", "3x'd", "their", "leads", "in", "90", "days"]} highlight="3x'd" likes="112k" duration={9} /> },
      { label: "Brand reel", render: () => <ReelScreen scene="studio" words={["New", "brand.", "Same", "team.", "Zero", "agencies."]} highlight="Zero" likes="27.9k" /> },
    ],
  },
  ai: {
    id: "ai",
    screens: [
      { label: "Voice agent", render: () => <VoiceScreen /> },
      { label: "AI chatbot", render: () => <ChatScreen /> },
      { label: "Automation", render: () => <AutomationScreen /> },
    ],
  },
  apps: {
    id: "apps",
    screens: [
      { label: "Consumer app", render: () => <FeedScreen /> },
      { label: "SaaS dashboard", render: () => <DashboardScreen /> },
      { label: "Commerce", render: () => <CheckoutScreen />, lightStatus: true },
    ],
  },
} satisfies Record<string, PhoneSet>;

/** Unscaled size of the three-phone cluster. */
export const PHONE_STAGE = { w: 560, h: 560 };

export function PhoneFrame({ children, className, os = "ios" }: { children: ReactNode; className?: string; os?: PhoneOS }) {
  if (os === "android") {
    return (
      <div
        className={clsx(
          "relative h-[500px] w-[240px] rounded-[2.1rem] bg-gradient-to-b from-[#5a5254] via-[#24201f] to-[#4a4344] p-[6px]",
          "shadow-[0_50px_90px_-25px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.14)_inset,0_0_0_2px_rgba(0,0,0,0.6)]",
          className,
        )}
      >
        {/* power + volume keys, both on the right like most Android phones */}
        <span className="absolute -right-[3px] top-24 h-16 w-[3px] rounded-r bg-[#4a4344]" />
        <span className="absolute -right-[3px] top-44 h-9 w-[3px] rounded-r bg-[#4a4344]" />
        <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] bg-black [transform:translateZ(0)]">
          {children}
          {/* punch-hole camera */}
          <span className="absolute left-1/2 top-[9px] z-30 h-[13px] w-[13px] -translate-x-1/2 rounded-full bg-black shadow-[0_0_0_1.5px_rgba(255,255,255,0.08)]" />
          {/* gesture navigation bar */}
          <span className="absolute bottom-[6px] left-1/2 z-30 h-[3.5px] w-[84px] -translate-x-1/2 rounded-full bg-white/70 mix-blend-difference" />
          <span className="pointer-events-none absolute inset-0 z-30 bg-[linear-gradient(115deg,rgba(255,255,255,0.1)_0%,transparent_28%,transparent_70%,rgba(255,255,255,0.05)_100%)]" />
        </div>
      </div>
    );
  }
  return (
    <div
      className={clsx(
        "relative h-[500px] w-[240px] rounded-[2.75rem] bg-gradient-to-b from-[#3a3335] via-[#151012] to-[#2a2325] p-[7px]",
        "shadow-[0_50px_90px_-25px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.1)_inset,0_0_0_2px_rgba(0,0,0,0.6)]",
        className,
      )}
    >
      {/* side buttons */}
      <span className="absolute -left-[3px] top-24 h-10 w-[3px] rounded-l bg-[#2a2325]" />
      <span className="absolute -left-[3px] top-36 h-14 w-[3px] rounded-l bg-[#2a2325]" />
      <span className="absolute -right-[3px] top-32 h-16 w-[3px] rounded-r bg-[#2a2325]" />
      <div className="relative h-full w-full overflow-hidden rounded-[2.3rem] bg-black [transform:translateZ(0)]">
        {children}
        <span className="absolute left-1/2 top-2 z-30 h-[24px] w-[80px] -translate-x-1/2 rounded-full bg-black" />
        {/* glass glare */}
        <span className="pointer-events-none absolute inset-0 z-30 bg-[linear-gradient(115deg,rgba(255,255,255,0.12)_0%,transparent_28%,transparent_70%,rgba(255,255,255,0.05)_100%)]" />
      </div>
    </div>
  );
}

/** Real clip or drawn screen; drawn screens only animate while `playing`. */
export function PhoneScreen({ screen, playing }: { screen: PhoneScreenSpec; playing: boolean }) {
  if (screen.video) {
    return (
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={screen.video}
        poster={screen.poster}
        muted
        loop
        playsInline
        autoPlay={playing}
        preload="metadata"
      />
    );
  }
  return playing && screen.render ? <>{screen.render()}</> : <div className="absolute inset-0 bg-[#0e0809]" />;
}

const SLOTS = [
  { x: -150, y: 34, rotate: -9, scale: 0.84, z: 10 },
  { x: 0, y: 0, rotate: 0, scale: 1, z: 20 },
  { x: 150, y: 34, rotate: 9, scale: 0.84, z: 10 },
];

/** Three phones fanned out, each playing one screen of the set. Laid out on a PHONE_STAGE box. */
const MIXED: PhoneOS[] = ["android", "ios", "android"];

export function PhoneCluster({ set, playing, platform = "both", labels = false }: { set: PhoneSet; playing: boolean; platform?: PlatformMode; labels?: boolean }) {
  return (
    <div className="relative" style={{ width: PHONE_STAGE.w, height: PHONE_STAGE.h }}>
      <div className="absolute left-1/2 top-[20px] h-[500px] w-[240px] -translate-x-1/2">
        {SLOTS.map((slot, i) => {
          const os = platform === "both" ? MIXED[i] : platform;
          return (
          <motion.div key={i} className="absolute inset-0" style={{ zIndex: slot.z, x: slot.x, y: slot.y, rotate: slot.rotate, scale: slot.scale }}>
            <motion.div
              animate={playing ? { y: [0, -10, 0] } : { y: 0 }}
              transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 }}
            >
              <PhoneFrame os={os} className={i === 1 ? "" : "brightness-[0.8]"}>
                <AnimatePresence initial={false}>
                  <motion.div
                    key={`${set.id}-${i}`}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <PhoneScreen screen={set.screens[i]} playing={playing} />
                    <StatusBar os={os} dark={set.screens[i].lightStatus} />
                  </motion.div>
                </AnimatePresence>
              </PhoneFrame>
              {labels && (
                <span className="absolute -bottom-9 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[12px] font-medium text-white/85 backdrop-blur">
                  <span className={clsx("h-1.5 w-1.5 rounded-full", os === "ios" ? "bg-white" : "bg-[#3ddc84]")} />
                  {os === "ios" ? "iOS" : "Android"}
                </span>
              )}
            </motion.div>
          </motion.div>
          );
        })}
      </div>
    </div>
  );
}
