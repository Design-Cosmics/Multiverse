import type { Metadata } from "next";
import { Counter } from "@/components/motion/Counter";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Marquee } from "@/components/sections/Marquee";
import { Container, Pill } from "@/components/ui/primitives";
import { reasons } from "@/lib/process";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `${site.name} is a senior team of engineers, designers and growth specialists building software and digital growth systems for ambitious companies.`,
  alternates: { canonical: "/about" },
};

const values = [
  { k: "Craft", v: "We sweat the details users never consciously notice — that's exactly why they trust the product." },
  { k: "Candour", v: "We'll tell you when an idea won't work, when scope is creeping, and when you don't need us." },
  { k: "Ownership", v: "We act like it's our company on the line. Deadlines, budgets and outcomes are ours to protect." },
  { k: "Curiosity", v: "New models, new frameworks, new channels — we test them on our own time so you don't pay for experiments." },
];

const timeline = [
  ["2014", "Founded as a three-person engineering studio."],
  ["2017", "Added product design and brand — first SaaS client reaches Series B."],
  ["2020", "Growth practice launches: SEO, paid media and analytics under one roof."],
  ["2023", "Dedicated AI practice; first production LLM systems shipped for logistics and legal."],
  ["2026", "120+ specialists across three studios, 240+ products launched."],
];

const leaders = [
  { name: "Aisha Rahman", role: "Founder & CEO", focus: "Product strategy" },
  { name: "Marcus Hale", role: "CTO", focus: "Platform & AI engineering" },
  { name: "Sofia Marin", role: "Design Director", focus: "Brand & product design" },
  { name: "Imran Siddiqui", role: "Head of Growth", focus: "SEO & performance" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About", href: "/about" }]}
        eyebrow={<Pill>Since 2014</Pill>}
        lines={["Many disciplines.", <>One <span className="serif-accent text-red">universe.</span></>]}
        intro={`${site.name} was founded on a simple observation: the best digital products come from teams where engineers, designers and marketers solve the same problem together — not in sequence.`}
      />

      <section className="bg-ink py-24">
        <Container>
          <dl className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-4">
            {[["120+", "Specialists"], ["240+", "Products launched"], ["38", "Countries served"], ["97%", "Client retention"]].map(([v, l]) => (
              <div key={l} className="bg-ink-2 p-8" data-reveal="up">
                <dd className="text-5xl font-semibold tracking-[-0.05em]"><Counter value={v} /></dd>
                <dt className="mt-2 text-sm text-white/50">{l}</dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="bg-ink py-24">
        <Container className="grid gap-14 lg:grid-cols-2">
          <SectionHeading index="01" eyebrow="Our mission" lines={["Make ambitious", <>technology <span className="serif-accent text-red">ordinary.</span></>]} />
          <div className="space-y-6 text-lg leading-relaxed text-white/65" data-reveal="up">
            <p>AI, cloud platforms and global distribution used to be the preserve of the largest companies. Today a 20-person business can have all three — if it has the right partner.</p>
            <p>We exist to be that partner: senior enough to make the hard architectural calls, broad enough to carry an idea from brand to backend to market, and honest enough to say what not to build.</p>
          </div>
        </Container>
      </section>

      <section className="relative bg-wine py-28">
        <Container>
          <SectionHeading index="02" eyebrow="Values" lines={["What we", <><span className="serif-accent text-red">stand for</span></>]} className="mb-14" />
          <div className="grid gap-5 sm:grid-cols-2">
            {values.map((v, i) => (
              <div key={v.k} data-reveal="up" className="flex gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-8">
                <span className="font-mono text-xs text-red">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-3xl font-semibold tracking-tight">{v.k}</h3>
                  <p className="mt-3 leading-relaxed text-white/60">{v.v}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink py-28">
        <Container>
          <SectionHeading index="03" eyebrow="Our story" lines={["Twelve years,", <><span className="serif-accent text-red">compounding.</span></>]} className="mb-14" />
          <ol className="border-l border-white/10">
            {timeline.map(([y, t]) => (
              <li key={y} data-reveal="left" className="relative py-6 pl-10">
                <span className="absolute -left-[5px] top-9 h-2.5 w-2.5 rounded-full bg-red" />
                <p className="text-4xl font-semibold tracking-[-0.05em]">{y}</p>
                <p className="mt-2 max-w-xl text-white/60">{t}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-ink-2 py-28">
        <Container>
          <SectionHeading index="04" eyebrow="Leadership" lines={["The people", <><span className="serif-accent text-red">accountable</span></>]} className="mb-14" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {leaders.map((l, i) => (
              <div key={l.name} data-reveal="up" className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-ink-3">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(212,32,46,0.5),transparent_60%)] opacity-60 transition-opacity duration-700 group-hover:opacity-100" style={{ filter: `hue-rotate(${i * 8}deg)` }} />
                  <span className="absolute inset-0 grid place-items-center text-7xl font-semibold tracking-[-0.06em] text-white/80">
                    {l.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <p className="mt-4 text-lg font-semibold">{l.name}</p>
                <p className="text-sm text-white/50">{l.role} · {l.focus}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink py-28">
        <Container>
          <SectionHeading index="05" eyebrow="Why teams choose us" lines={["The short", <><span className="serif-accent text-red">version</span></>]} className="mb-14" />
          <div className="grid gap-5 md:grid-cols-3">
            {reasons.slice(0, 3).map((r) => (
              <div key={r.title} data-reveal="up" className="rounded-3xl border border-white/10 p-8">
                <h3 className="text-2xl font-semibold tracking-tight">{r.title}</h3>
                <p className="mt-3 text-white/55">{r.body}</p>
              </div>
            ))}
          </div>
        </Container>
        <div className="mt-20"><Marquee items={["London", "Dubai", "Karachi", "Remote-first", "120+ specialists", "8 disciplines", "38 countries"]} /></div>
      </section>
      <CTASection title={["Want to build", <span key="w">something <span className="serif-accent">together?</span></span>]} />
    </>
  );
}
