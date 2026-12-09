"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import clsx from "clsx";
import type { CategorySlug } from "@/lib/services/types";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { CATEGORY_DEVICES, CategoryDevices, rotateMs } from "./CategoryDevices";
import type { PlatformMode } from "./PhoneShowcase";

const PLATFORMS: { id: PlatformMode; label: string }[] = [
  { id: "both", label: "iOS + Android" },
  { id: "ios", label: "iOS" },
  { id: "android", label: "Android" },
];

type Demo = { title: string; body: string; points: string[] };

/** Copy for each demo, in the same order as the sets in CATEGORY_DEVICES. */
const DEMOS: Partial<Record<CategorySlug, { heading: [string, string]; intro: string; demos: Demo[] }>> = {
  "mobile-app-development": {
    heading: ["Apps you can", "almost touch."],
    intro: "Live previews of the kind of apps we design and ship for iOS and Android, from one codebase or fully native. Pick an app and a platform to see it in motion.",
    demos: [
      { title: "Consumer & commerce apps", body: "Social feeds, dashboards and one-tap checkout, built cross-platform and native-fast.", points: ["Feeds, profiles and messaging", "Real-time dashboards", "Apple Pay / Google Pay checkout"] },
      { title: "AI-powered apps", body: "Voice agents, chat assistants and automations, inside your app and working 24/7.", points: ["AI voice receptionist", "Support chatbot on your data", "Automated lead follow-up"] },
      { title: "Social & content apps", body: "Short-form video, reels and stories, with the creator tools to match.", points: ["Vertical video and captions", "Likes, comments and sharing", "Creator analytics"] },
    ],
  },
  "saas-products": {
    heading: ["Products people", "pay for."],
    intro: "Live previews of the SaaS platforms we design, build and run: dashboards, billing and APIs, shipped with the engineering behind them.",
    demos: [
      { title: "Analytics & dashboards", body: "Real-time metrics your customers check every morning: MRR, active users, churn, all live.", points: ["Live KPIs and charts", "Customer and usage insights", "CI/CD with every push"] },
      { title: "Billing & subscriptions", body: "Plans, invoices and payments wired to Stripe, with upgrades, trials and dunning handled.", points: ["Stripe subscriptions", "Automatic invoicing", "Webhooks that never miss"] },
      { title: "APIs & platforms", body: "Fast, documented APIs with keys, rate limits and monitoring, ready for partners to build on.", points: ["REST & webhooks", "p95 under 50ms", "99.99% uptime"] },
    ],
  },
  "website-development": {
    heading: ["Websites that", "work for you."],
    intro: "Live previews of business sites, online stores and web apps we build. Pick one to see it in motion, on desktop and mobile.",
    demos: [
      { title: "Business websites", body: "Fast, SEO-ready sites that turn visitors into enquiries, with a CMS your team can actually use.", points: ["Under 1s page loads", "Lead forms wired to your CRM", "Perfect on every screen"] },
      { title: "E-commerce stores", body: "Product pages, cart and checkout designed to convert, with live order tracking.", points: ["Add to cart in one tap", "Secure, fast checkout", "Orders and stock in real time"] },
      { title: "Web apps & SaaS", body: "Dashboards and tools your customers log in to every day: real-time, collaborative, secure.", points: ["Drag-and-drop workflows", "Live collaboration", "Role-based access"] },
    ],
  },
};


/** Large tabbed device demo for the mobile and web category pages. */
export function DeviceShowcase({ slug }: { slug: CategorySlug }) {
  const copy = DEMOS[slug];
  const count = CATEGORY_DEVICES[slug]?.sets.length ?? 0;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [platform, setPlatform] = useState<PlatformMode>("both");
  // Someone is using the interactive demo: hold on this one until they stop.
  const [held, setHeld] = useState(false);
  const phones = CATEGORY_DEVICES[slug]?.kind === "phones";
  const playing = inView && !reduced;

  // Auto-advance while on screen; picking a tab restarts the timer.
  useEffect(() => {
    if (!playing || held || count < 2) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % count), rotateMs(slug));
    return () => window.clearTimeout(id);
  }, [playing, held, active, count, slug]);

  if (!copy || !count) return null;

  return (
    <section className="relative overflow-hidden bg-ink pb-24 sm:pb-32">
      <div className="pointer-events-none absolute right-0 top-1/3 h-[40rem] w-[40rem] translate-x-1/3 rounded-full bg-[radial-gradient(circle,rgba(142,15,26,0.3),transparent_65%)]" />
      <Container className="relative">
        <div className="max-w-3xl">
          <Eyebrow>See it in action</Eyebrow>
          <SplitHeading lines={[copy.heading[0], <span key="a" className="serif-accent text-red">{copy.heading[1]}</span>]} className="mt-6 text-h2" />
          <p data-reveal="up" className="mt-5 max-w-xl text-lg text-white/75">{copy.intro}</p>
        </div>

        <div ref={ref} className="mt-14 grid items-center gap-8 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-12">
          <div role="tablist" aria-label="Demos" className="order-2 flex flex-col gap-3 lg:order-1">
            {copy.demos.map((d, i) => {
              const on = i === active;
              return (
                <button
                  key={d.title}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  className={clsx(
                    "relative overflow-hidden rounded-2xl border p-5 text-left transition-colors duration-300",
                    on ? "border-red/45 bg-gradient-to-br from-red/[0.12] to-white/[0.02]" : "border-white/10 bg-white/[0.02] hover:border-white/20",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span className={clsx("font-mono text-xs", on ? "text-red" : "text-white/35")}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={clsx("text-lg font-semibold tracking-tight", on ? "text-white" : "text-white/80")}>{d.title}</span>
                  </span>
                  <motion.div
                    initial={false}
                    animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="mt-3 text-[15px] leading-relaxed text-white/75">{d.body}</p>
                    <ul className="mt-3 space-y-1.5">
                      {d.points.map((p) => (
                        <li key={p} className="flex gap-2 text-sm text-white/75">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-red" /> {p}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                  {/* progress until the next demo */}
                  {on && playing && !held && (
                    <motion.span
                      key={`p-${active}-${held}`}
                      className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-red to-[#ff7a45]"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: rotateMs(slug) / 1000, ease: "linear" }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="order-1 lg:order-2">
            {phones && (
              <div role="radiogroup" aria-label="Platform" className="mx-auto mb-4 flex w-fit gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1.5">
                {PLATFORMS.map((p) => {
                  const on = platform === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => setPlatform(p.id)}
                      className={clsx("relative isolate whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors", on ? "text-white" : "text-white/70 hover:text-white")}
                    >
                      {on && <motion.span layoutId={`platform-${slug}`} className="btn-3d absolute inset-0 -z-10 rounded-full" />}
                      {p.label}
                    </button>
                  );
                })}
              </div>
            )}
            <div className="h-[320px] min-[420px]:h-[380px] sm:h-[480px] lg:h-[600px]">
              <CategoryDevices slug={slug} playing={playing} active={active} platform={platform} labels={phones} onHold={setHeld} className="h-full w-full" maxScale={1.1} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
