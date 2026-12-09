"use client";

/**
 * Looping "video" screens for the phone showcase. Everything is drawn with HTML/CSS and animated
 * with Framer Motion (compositor-friendly opacity/transform only), so no video files are needed.
 * To show a real clip instead, give a screen a `video` source in PhoneShowcase.
 */
import { motion } from "framer-motion";
import { ArrowUp, Bot, Check, Heart, MessageCircle, Mic, Music2, Send, ShoppingBag, Sparkles, Zap } from "lucide-react";
import clsx from "clsx";

/** Timing for an element that appears at `start` (0–1 of the loop) and hides at `end`. */
function seq(duration: number, start: number, end = 0.92) {
  const a = Math.max(0.001, start);
  const b = Math.min(a + 0.035, end - 0.01);
  return { duration, times: [0, a, b, end, Math.min(end + 0.03, 0.999), 1], repeat: Infinity, ease: "easeOut" as const };
}
const appear = { opacity: [0, 0, 1, 1, 0, 0], y: [10, 10, 0, 0, 0, 0] };
const pop = { opacity: [0, 0, 1, 1, 0, 0], scale: [0.6, 0.6, 1, 1, 1, 1] };

export type PhoneOS = "ios" | "android";

/** Top status bar drawn over every screen: iOS (time left of the island) or Android (time left, icons right, punch-hole centre). */
export function StatusBar({ dark, os = "ios" }: { dark?: boolean; os?: PhoneOS }) {
  if (os === "android") {
    return (
      <div className={clsx("absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 pt-[9px] text-[10.5px] font-medium", dark ? "text-black/75" : "text-white")}>
        <span>12:30</span>
        <span className="flex items-center gap-1.5">
          {/* wifi */}
          <span className="h-[9px] w-[12px] bg-current [clip-path:polygon(50%_100%,0_22%,15%_8%,50%_0,85%_8%,100%_22%)]" />
          {/* cell signal */}
          <span className="h-[9px] w-[9px] bg-current [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
          {/* battery */}
          <span className="relative h-[11px] w-[6.5px] rounded-[1.5px] border border-current">
            <span className="absolute inset-x-[0.5px] bottom-[0.5px] h-[70%] rounded-[0.5px] bg-current" />
          </span>
          <span>87%</span>
        </span>
      </div>
    );
  }
  return (
    <div className={clsx("absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 pt-3 text-[11px] font-semibold", dark ? "text-black/80" : "text-white")}>
      <span>9:41</span>
      <span className="flex items-center gap-1">
        <span className="flex items-end gap-[2px]">
          {[4, 6, 8, 10].map((h) => (
            <span key={h} className="w-[3px] rounded-sm bg-current" style={{ height: h }} />
          ))}
        </span>
        <span className="ml-1 h-[10px] w-[20px] rounded-[3px] border border-current p-[1.5px]">
          <span className="block h-full w-3/4 rounded-[1px] bg-current" />
        </span>
      </span>
    </div>
  );
}

/* ───────────────────────── Social / short-form video ───────────────────────── */

type Scene = "orbs" | "city" | "studio";

function ReelBackground({ scene }: { scene: Scene }) {
  if (scene === "orbs") {
    return (
      <div className="absolute inset-0 overflow-hidden bg-[#120406]">
        {[
          { c: "#d4202e", s: 220, x: [-40, 60, -40], y: [40, 160, 40], d: 9 },
          { c: "#ff7a45", s: 160, x: [120, 20, 120], y: [260, 120, 260], d: 11 },
          { c: "#6d0a14", s: 260, x: [40, -30, 40], y: [300, 380, 300], d: 13 },
          { c: "#ff4a8a", s: 120, x: [140, 100, 140], y: [60, 30, 60], d: 7 },
        ].map((o, i) => (
          <motion.span
            key={i}
            className="absolute left-0 top-0 rounded-full opacity-80 blur-2xl"
            style={{ width: o.s, height: o.s, background: o.c }}
            animate={{ x: o.x, y: o.y }}
            transition={{ duration: o.d, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_30%,rgba(0,0,0,0.55)_100%)]" />
      </div>
    );
  }
  if (scene === "city") {
    const towers = [62, 110, 84, 150, 96, 128, 70, 140, 90, 118, 76, 104];
    return (
      <div className="absolute inset-0 overflow-hidden bg-gradient-to-b from-[#05010a] via-[#2a0610] to-[#5c0910]">
        <div className="absolute inset-x-0 bottom-[30%] h-40 bg-[radial-gradient(ellipse_at_50%_100%,rgba(255,90,70,0.55),transparent_70%)]" />
        {/* Slow camera pan across the skyline */}
        <motion.div
          className="absolute bottom-[22%] left-0 flex w-[200%] items-end gap-1.5"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        >
          {[...towers, ...towers].map((h, i) => (
            <span
              key={i}
              className="w-9 shrink-0 rounded-t-sm bg-[#0b0305] [background-image:repeating-linear-gradient(0deg,transparent_0_7px,rgba(255,200,150,0.22)_7px_9px),repeating-linear-gradient(90deg,transparent_0_6px,rgba(0,0,0,0.9)_6px_10px)]"
              style={{ height: h }}
            />
          ))}
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-b from-[#1a0508] to-black" />
        {/* Drifting bokeh */}
        {Array.from({ length: 9 }, (_, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-[#ff6a5a]/40 blur-[2px]"
            style={{ width: 8 + (i % 4) * 7, height: 8 + (i % 4) * 7, left: `${(i * 37) % 100}%`, top: `${15 + ((i * 23) % 55)}%` }}
            animate={{ y: [0, -24, 0], opacity: [0.25, 0.8, 0.25] }}
            transition={{ duration: 4 + (i % 3) * 1.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
          />
        ))}
      </div>
    );
  }
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#070304] [perspective:600px]">
      {/* Sweeping spotlight */}
      <motion.div
        className="absolute -top-20 left-1/2 h-[140%] w-[140%] -translate-x-1/2 origin-top bg-[conic-gradient(from_160deg_at_50%_0%,transparent_0deg,rgba(255,80,90,0.28)_20deg,transparent_40deg)]"
        animate={{ rotate: [-18, 18, -18] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Chrome ring turning in 3D */}
      <motion.div
        className="absolute left-1/2 top-[34%] h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border-[6px] border-white/80 shadow-[0_0_40px_rgba(212,32,46,0.7),inset_0_0_20px_rgba(212,32,46,0.6)]"
        animate={{ rotateX: [60, 75, 60], rotateY: [0, 360] }}
        transition={{ rotateY: { duration: 10, repeat: Infinity, ease: "linear" }, rotateX: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
      />
      <motion.div
        className="absolute left-1/2 top-[34%] h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffd9dc,#d4202e_45%,#3a0509)] shadow-[0_0_60px_rgba(212,32,46,0.8)]"
        animate={{ scale: [1, 1.12, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/60 to-transparent" />
    </div>
  );
}

export function ReelScreen({
  scene,
  words,
  highlight,
  likes,
  duration = 8,
}: {
  scene: Scene;
  words: string[];
  highlight: string;
  likes: string;
  duration?: number;
}) {
  return (
    <div className="absolute inset-0">
      <ReelBackground scene={scene} />
      {/* Playback progress, like a story */}
      <div className="absolute inset-x-4 top-9 z-10 h-[3px] overflow-hidden rounded-full bg-white/25">
        <motion.span
          className="block h-full origin-left rounded-full bg-white"
          animate={{ scaleX: [0, 1] }}
          transition={{ duration, repeat: Infinity, ease: "linear" }}
        />
      </div>
      {/* Pop-in captions */}
      <div className="absolute inset-x-5 top-[44%] z-10 flex flex-wrap justify-center gap-x-1.5 gap-y-0.5 text-center text-[26px] font-black uppercase leading-[1.05] tracking-tight">
        {words.map((w, i) => (
          <motion.span
            key={i}
            className={clsx(
              "inline-block [text-shadow:0_3px_12px_rgba(0,0,0,0.8)]",
              w === highlight ? "rounded-md bg-red px-1.5 text-white" : "text-white",
            )}
            animate={pop}
            transition={seq(duration, 0.06 + i * 0.075, 0.9)}
          >
            {w}
          </motion.span>
        ))}
      </div>
      {/* Side actions */}
      <div className="absolute bottom-24 right-3 z-10 flex flex-col items-center gap-4 text-white">
        <div className="flex flex-col items-center gap-1">
          <motion.span animate={{ scale: [1, 1, 1.35, 1, 1], color: ["#fff", "#fff", "#ff3b4a", "#ff3b4a", "#fff"] }} transition={{ duration, times: [0, 0.55, 0.6, 0.66, 1], repeat: Infinity }}>
            <Heart className="h-6 w-6" fill="currentColor" />
          </motion.span>
          <span className="text-[10px] font-semibold">{likes}</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <MessageCircle className="h-6 w-6" fill="currentColor" />
          <span className="text-[10px] font-semibold">1.2k</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Send className="h-6 w-6" />
          <span className="text-[10px] font-semibold">Share</span>
        </div>
      </div>
      {/* Handle + audio */}
      <div className="absolute inset-x-4 bottom-5 z-10 text-white">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-red to-red-deep text-[11px] font-bold">M</span>
          <span className="text-[12px] font-semibold">multiverse.digital</span>
          <span className="rounded-md border border-white/60 px-2 py-0.5 text-[10px] font-semibold">Follow</span>
        </div>
        <p className="mt-2 line-clamp-1 text-[11px] text-white/85">Built in-house. Shipped in weeks. #growth</p>
        <div className="mt-1.5 flex items-center gap-1.5 overflow-hidden text-[10px] text-white/75">
          <Music2 className="h-3 w-3 shrink-0" />
          <motion.span className="whitespace-nowrap" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 7, repeat: Infinity, ease: "linear" }}>
            Original audio · Multiverse Digital · Original audio · Multiverse Digital ·
          </motion.span>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── AI agents ───────────────────────── */

function Typing() {
  return (
    <span className="flex gap-1">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-white/70"
          animate={{ y: [0, -3, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </span>
  );
}

export function ChatScreen() {
  const d = 10;
  const msgs: { me?: boolean; text?: string; typing?: boolean; at: number; until?: number; card?: boolean }[] = [
    { me: true, text: "Can you book a demo for Friday?", at: 0.04 },
    { typing: true, at: 0.12, until: 0.22 },
    { text: "Done — Friday 3:00 PM is booked. I've emailed the invite.", at: 0.22 },
    { card: true, at: 0.3 },
    { me: true, text: "Perfect. Send the pricing deck too?", at: 0.46 },
    { typing: true, at: 0.54, until: 0.64 },
    { text: "Sent ✓ Anything else I can do?", at: 0.64 },
  ];
  return (
    <div className="absolute inset-0 flex flex-col bg-[#0e0809] pt-10">
      <div className="flex items-center gap-2.5 border-b border-white/10 px-4 pb-3">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-red to-red-deep">
          <Bot className="h-4 w-4 text-white" />
        </span>
        <div>
          <p className="text-[12px] font-semibold text-white">Nova · AI assistant</p>
          <p className="flex items-center gap-1 text-[10px] text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> online
          </p>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-end gap-2 px-3 pb-3">
        {msgs.map((m, i) =>
          m.typing ? (
            <motion.div key={i} className="w-fit rounded-2xl rounded-bl-sm bg-white/10 px-3 py-2.5" animate={appear} transition={seq(d, m.at, m.until)}>
              <Typing />
            </motion.div>
          ) : m.card ? (
            <motion.div key={i} className="w-[80%] rounded-xl border border-red/40 bg-red/10 p-2.5" animate={appear} transition={seq(d, m.at)}>
              <p className="text-[10px] uppercase tracking-wider text-red-soft">Calendar</p>
              <p className="mt-0.5 text-[12px] font-semibold text-white">Product demo · Fri 3:00 PM</p>
              <p className="text-[10px] text-white/50">Invite sent to 3 guests</p>
            </motion.div>
          ) : (
            <motion.p
              key={i}
              className={clsx(
                "max-w-[82%] rounded-2xl px-3 py-2 text-[12px] leading-snug",
                m.me ? "self-end rounded-br-sm bg-red text-white" : "rounded-bl-sm bg-white/10 text-white/90",
              )}
              animate={appear}
              transition={seq(d, m.at)}
            >
              {m.text}
            </motion.p>
          ),
        )}
      </div>
      <div className="mx-3 mb-6 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
        <span className="flex-1 text-[11px] text-white/35">Message Nova…</span>
        <span className="grid h-6 w-6 place-items-center rounded-full bg-red">
          <ArrowUp className="h-3.5 w-3.5 text-white" />
        </span>
      </div>
    </div>
  );
}

export function VoiceScreen() {
  const d = 9;
  const lines = ["Hi! How can I help today?", "Checking your order…", "It ships tomorrow by 10 AM."];
  return (
    <div className="absolute inset-0 flex flex-col items-center bg-[radial-gradient(circle_at_50%_38%,#3a0710,#0b0506_65%)] pt-14">
      <p className="flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-[10px] uppercase tracking-widest text-white/70">
        <motion.span className="h-1.5 w-1.5 rounded-full bg-red" animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 1.2, repeat: Infinity }} />
        Voice agent · live
      </p>
      <div className="relative mt-12 grid h-36 w-36 place-items-center">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute inset-0 rounded-full border border-red/50"
            animate={{ scale: [0.7, 1.5], opacity: [0.7, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.8, ease: "easeOut" }}
          />
        ))}
        <motion.span
          className="h-24 w-24 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffd9dc,#d4202e_45%,#4a0610)] shadow-[0_0_60px_rgba(212,32,46,0.7)]"
          animate={{ scale: [1, 1.08, 0.96, 1.05, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <div className="mt-10 flex h-10 items-center gap-[3px]">
        {Array.from({ length: 26 }, (_, i) => (
          <motion.span
            key={i}
            className="w-[3px] rounded-full bg-gradient-to-t from-red to-red-soft"
            style={{ height: 36 }}
            animate={{ scaleY: [0.15, 0.4 + ((i * 37) % 60) / 100, 0.15] }}
            transition={{ duration: 0.7 + (i % 5) * 0.12, repeat: Infinity, ease: "easeInOut", delay: (i % 7) * 0.08 }}
          />
        ))}
      </div>
      <div className="relative mt-8 h-12 w-full px-6 text-center">
        {lines.map((l, i) => (
          <motion.p
            key={l}
            className="absolute inset-x-6 text-[15px] font-medium leading-snug text-white"
            animate={appear}
            transition={seq(d, 0.04 + i * 0.31, 0.04 + i * 0.31 + 0.27)}
          >
            {l}
          </motion.p>
        ))}
      </div>
      <span className="absolute bottom-8 grid h-12 w-12 place-items-center rounded-full bg-white/10 ring-1 ring-white/15">
        <Mic className="h-5 w-5 text-white" />
      </span>
    </div>
  );
}

export function AutomationScreen() {
  const d = 8;
  const steps = ["New lead captured", "AI qualifies & scores", "Synced to CRM", "Follow-up email sent"];
  return (
    <div className="absolute inset-0 bg-[#0e0809] px-4 pt-12">
      <p className="text-[10px] uppercase tracking-widest text-white/45">Workflow</p>
      <p className="mt-1 text-[16px] font-semibold text-white">Lead → Revenue</p>
      <div className="relative mt-5">
        <span className="absolute bottom-6 left-[19px] top-6 w-px bg-white/10" />
        <motion.span
          className="absolute left-[16px] top-6 h-2 w-2 rounded-full bg-red shadow-[0_0_12px_#d4202e]"
          animate={{ y: [0, 0, 210, 210], opacity: [0, 1, 1, 0] }}
          transition={{ duration: d, times: [0, 0.05, 0.75, 0.8], repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="space-y-4">
          {steps.map((s, i) => (
            <div key={s} className="relative flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
              <motion.span
                className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full border"
                animate={{ backgroundColor: ["rgba(255,255,255,0.04)", "rgba(255,255,255,0.04)", "#d4202e", "#d4202e", "rgba(255,255,255,0.04)"], borderColor: ["rgba(255,255,255,0.2)", "rgba(255,255,255,0.2)", "#d4202e", "#d4202e", "rgba(255,255,255,0.2)"] }}
                transition={{ duration: d, times: [0, 0.08 + i * 0.2, 0.12 + i * 0.2, 0.92, 0.97], repeat: Infinity }}
              >
                <Check className="h-3 w-3 text-white" />
              </motion.span>
              <span className="text-[12px] text-white/85">{s}</span>
              <motion.span className="ml-auto text-[10px] text-red-soft" animate={appear} transition={seq(d, 0.12 + i * 0.2)}>
                {(i + 1) * 0.4}s
              </motion.span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <p className="text-[10px] text-white/45">Leads today</p>
          <p className="mt-1 text-[18px] font-semibold text-white">1,284</p>
        </div>
        <div className="rounded-xl border border-red/30 bg-red/10 p-3">
          <p className="text-[10px] text-white/45">Hours saved</p>
          <p className="mt-1 flex items-center gap-1 text-[18px] font-semibold text-white">
            <Zap className="h-4 w-4 text-red" /> 46
          </p>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Apps & SaaS ───────────────────────── */

export function DashboardScreen() {
  const d = 7;
  const bars = [38, 52, 44, 66, 58, 80, 94];
  return (
    <div className="absolute inset-0 bg-[#0e0809] px-4 pt-12">
      <p className="text-[10px] uppercase tracking-widest text-white/45">Revenue · this month</p>
      <div className="mt-1 flex items-end gap-2">
        <p className="text-[28px] font-semibold tracking-tight text-white">$84.2k</p>
        <motion.span className="mb-1.5 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-400" animate={pop} transition={seq(d, 0.5)}>
          +32%
        </motion.span>
      </div>
      <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-3">
        <svg viewBox="0 0 200 80" className="h-20 w-full">
          <defs>
            <linearGradient id="dash-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#d4202e" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#d4202e" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d="M0 70 L25 60 L50 64 L75 44 L100 50 L125 30 L150 36 L175 16 L200 8 L200 80 L0 80 Z"
            fill="url(#dash-fill)"
            animate={{ opacity: [0, 0, 1, 1, 0] }}
            transition={{ duration: d, times: [0, 0.3, 0.45, 0.9, 0.97], repeat: Infinity }}
          />
          <motion.path
            d="M0 70 L25 60 L50 64 L75 44 L100 50 L125 30 L150 36 L175 16 L200 8"
            fill="none"
            stroke="#ff4a55"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{ pathLength: [0, 0, 1, 1, 1], opacity: [1, 1, 1, 1, 0] }}
            transition={{ duration: d, times: [0, 0.05, 0.45, 0.9, 0.97], repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>
      </div>
      <div className="mt-3 flex h-24 items-end justify-between gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-3">
        {bars.map((h, i) => (
          <motion.span
            key={i}
            className={clsx("w-full origin-bottom rounded-t-md", i === bars.length - 1 ? "bg-red" : "bg-white/20")}
            style={{ height: `${h}%` }}
            animate={{ scaleY: [0, 0, 1, 1, 0] }}
            transition={{ duration: d, times: [0, 0.08 + i * 0.05, 0.2 + i * 0.05, 0.9, 0.97], repeat: Infinity, ease: "easeOut" }}
          />
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          ["Users", "12.4k"],
          ["MRR", "$31k"],
          ["Churn", "1.2%"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl border border-white/10 bg-white/[0.03] p-2">
            <p className="text-[9px] text-white/45">{k}</p>
            <p className="text-[13px] font-semibold text-white">{v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FeedScreen() {
  const cards = [
    { t: "Morning flow yoga", s: "12 min · Beginner", g: "from-[#ff7a45] to-[#d4202e]" },
    { t: "HIIT power session", s: "20 min · Intense", g: "from-[#8e0f1a] to-[#2a0610]" },
    { t: "Mindful breathing", s: "8 min · Calm", g: "from-[#ff4a8a] to-[#6d0a14]" },
    { t: "Core strength", s: "15 min · Medium", g: "from-[#d4202e] to-[#3a0509]" },
  ];
  const list = [...cards, ...cards];
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0e0809]">
      <div className="absolute inset-x-0 top-0 z-10 bg-[#0e0809] px-4 pb-2 pt-11">
        <p className="text-[18px] font-semibold text-white">Discover</p>
        <div className="mt-2 flex gap-1.5">
          {["For you", "Popular", "New"].map((c, i) => (
            <span key={c} className={clsx("rounded-full px-2.5 py-1 text-[10px]", i === 0 ? "bg-red text-white" : "bg-white/10 text-white/60")}>
              {c}
            </span>
          ))}
        </div>
      </div>
      <motion.div className="space-y-3 px-4 pt-[112px]" animate={{ y: ["0%", "-50%"] }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }}>
        {list.map((c, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
            <div className={clsx("relative h-24 bg-gradient-to-br", c.g)}>
              <span className="absolute bottom-2 right-2 rounded-full bg-black/40 px-2 py-0.5 text-[9px] text-white">▶ Play</span>
            </div>
            <div className="p-2.5">
              <p className="text-[12px] font-semibold text-white">{c.t}</p>
              <p className="text-[10px] text-white/50">{c.s}</p>
            </div>
          </div>
        ))}
      </motion.div>
      <div className="absolute inset-x-0 bottom-0 z-10 flex justify-around border-t border-white/10 bg-[#0e0809]/95 px-6 pb-6 pt-3 backdrop-blur">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={clsx("h-1.5 w-5 rounded-full", i === 0 ? "bg-red" : "bg-white/20")} />
        ))}
      </div>
    </div>
  );
}

export function CheckoutScreen() {
  const d = 6;
  return (
    <div className="absolute inset-0 bg-[#f4efef] pt-11">
      <div className="flex items-center justify-between px-4">
        <p className="text-[13px] font-semibold text-black">Aero Store</p>
        <span className="relative">
          <ShoppingBag className="h-5 w-5 text-black" />
          <motion.span
            className="absolute -right-1.5 -top-1.5 grid h-4 w-4 place-items-center rounded-full bg-red text-[9px] font-bold text-white"
            animate={pop}
            transition={seq(d, 0.5)}
          >
            1
          </motion.span>
        </span>
      </div>
      <div className="relative mx-4 mt-3 grid h-44 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#ffd9dc] to-[#f1a3aa]">
        <motion.div
          className="h-20 w-32 rounded-[40%_60%_45%_55%] bg-gradient-to-br from-[#d4202e] to-[#5c0910] shadow-[0_20px_30px_-10px_rgba(92,9,16,0.6)]"
          animate={{ rotate: [-8, 4, -8], y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/80 px-2 py-0.5 text-[9px] font-semibold text-black">NEW</span>
      </div>
      <div className="px-4 pt-3">
        <p className="text-[15px] font-semibold text-black">Aero Runner</p>
        <p className="text-[12px] text-black/50">Lightweight · Recycled knit</p>
        <p className="mt-1 text-[16px] font-bold text-black">$129</p>
        <div className="mt-3 flex gap-1.5">
          {["40", "41", "42", "43"].map((s, i) => (
            <motion.span
              key={s}
              className="grid h-8 w-9 place-items-center rounded-lg border text-[11px] font-semibold"
              animate={
                i === 2
                  ? { backgroundColor: ["#fff", "#fff", "#111", "#111", "#fff"], color: ["#000", "#000", "#fff", "#fff", "#000"], borderColor: ["#ddd", "#ddd", "#111", "#111", "#ddd"] }
                  : undefined
              }
              transition={i === 2 ? { duration: d, times: [0, 0.18, 0.22, 0.92, 0.97], repeat: Infinity } : undefined}
              style={i === 2 ? undefined : { background: "#fff", borderColor: "#ddd", color: "#000" }}
            >
              {s}
            </motion.span>
          ))}
        </div>
      </div>
      <motion.div
        className="absolute inset-x-4 bottom-7 grid h-11 place-items-center rounded-full bg-red text-[13px] font-semibold text-white"
        animate={{ scale: [1, 1, 0.94, 1, 1] }}
        transition={{ duration: d, times: [0, 0.4, 0.44, 0.48, 1], repeat: Infinity }}
      >
        Add to cart
      </motion.div>
      <motion.div
        className="absolute inset-x-4 top-12 z-10 flex items-center gap-2 rounded-xl bg-black px-3 py-2.5 text-[11px] text-white shadow-xl"
        animate={{ opacity: [0, 0, 1, 1, 0, 0], y: [-14, -14, 0, 0, -8, -8] }}
        transition={seq(d, 0.5, 0.85)}
      >
        <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-500">
          <Check className="h-3 w-3" />
        </span>
        Added to cart · Aero Runner
        <Sparkles className="ml-auto h-3.5 w-3.5 text-red-soft" />
      </motion.div>
    </div>
  );
}
