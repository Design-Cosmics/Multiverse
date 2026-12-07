import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { FAQ } from "@/components/sections/FAQ";
import { ProcessScroller } from "@/components/home/ProcessScroller";
import { Container, Pill } from "@/components/ui/primitives";
import { processSteps } from "@/lib/process";

export const metadata: Metadata = {
  title: "Our Process",
  description: "Discover, define, design, build, launch, grow — the six-phase delivery model behind 240+ launches.",
  alternates: { canonical: "/process" },
};

const models = [
  { name: "Fixed-scope project", fit: "Clear goals, defined first release", body: "A fixed price for a fixed scope, agreed after a paid discovery. Ideal for MVPs, websites and well-understood builds." },
  { name: "Dedicated product team", fit: "Evolving roadmap, ongoing delivery", body: "A cross-functional squad that works as an extension of your company, billed monthly with a rolling 30-day notice." },
  { name: "Growth retainer", fit: "SEO, marketing and optimisation", body: "A monthly programme with agreed targets, an experiment backlog and transparent reporting on every pound spent." },
];

const faqs = [
  { q: "How quickly can you start?", a: "Discovery typically starts within one to two weeks of signing. For dedicated teams we can usually staff a full squad within three weeks." },
  { q: "Do we need a detailed specification first?", a: "No. Discovery exists to turn a goal into a plan. Bring the problem and the constraints; we'll shape the scope with you." },
  { q: "How do you report progress?", a: "A shared board you can see at all times, a working demo every two weeks, and a short written update every Friday covering progress, risks and decisions needed." },
  { q: "What happens after launch?", a: "Most clients keep us on for growth and support. If you'd rather take it in-house, we run a structured hand-over with documentation, pairing sessions and a 30-day warranty." },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Process", href: "/process" }]}
        eyebrow={<Pill>6 phases · 1 accountable lead</Pill>}
        lines={["Predictable", <>delivery, <span className="serif-accent text-red">by design.</span></>]}
        intro="We've shipped enough software to know where projects go wrong. Our process exists to make those failure points visible early — and cheap to fix."
      />
      <section className="bg-ink pb-24">
        <ProcessScroller />
      </section>

      <section className="relative bg-wine py-28">
        <Container>
          <SectionHeading index="01" eyebrow="Phase detail" lines={["What happens,", <><span className="serif-accent text-red">and when</span></>]} className="mb-14" />
          <div className="divide-y divide-white/10 border-y border-white/10">
            {processSteps.map((s) => (
              <div key={s.code} data-reveal="up" className="grid gap-6 py-10 md:grid-cols-[120px_1fr_1.2fr]">
                <p className="text-5xl font-semibold tracking-[-0.05em] text-red">{s.code}</p>
                <div>
                  <h3 className="text-3xl font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-white/45">{s.duration}</p>
                </div>
                <div>
                  <p className="leading-relaxed text-white/65">{s.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">{s.outputs.map((o) => <li key={o} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm">{o}</li>)}</ul>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink py-28">
        <Container>
          <SectionHeading index="02" eyebrow="Engagement models" lines={["Ways to", <><span className="serif-accent text-red">work together</span></>]} className="mb-14" />
          <div className="grid gap-5 lg:grid-cols-3">
            {models.map((m, i) => (
              <div key={m.name} data-reveal="up" className={`rounded-3xl border p-8 ${i === 1 ? "border-red bg-red/[0.06]" : "border-white/10 bg-ink-2"}`}>
                {i === 1 && <span className="mb-6 inline-block btn-3d rounded-full px-3 py-1 text-xs">Most popular</span>}
                <h3 className="text-2xl font-semibold tracking-tight">{m.name}</h3>
                <p className="mt-1 text-sm text-red-soft">{m.fit}</p>
                <p className="mt-5 leading-relaxed text-white/60">{m.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink pb-28">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading index="03" eyebrow="FAQs" lines={["Process", <><span className="serif-accent text-red">questions</span></>]} />
          <FAQ items={faqs} />
        </Container>
      </section>
      <CTASection />
    </>
  );
}
