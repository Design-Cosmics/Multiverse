import Link from "next/link";
import { Counter } from "@/components/motion/Counter";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { type ShowcaseCategory } from "@/components/home/ServicesShowcase";
import { ServicesExperience } from "@/components/home/ServicesExperience";
import { ProcessScroller } from "@/components/home/ProcessScroller";
import { Testimonials } from "@/components/home/Testimonials";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { CTASection } from "@/components/sections/CTASection";
import { Marquee } from "@/components/sections/Marquee";
import { Button, Container, Eyebrow } from "@/components/ui/primitives";
import { allServices, categories, categoryCode, serviceHref } from "@/lib/services";
import { projectHref, projects, testimonials } from "@/lib/work";
import { WorkShowcase } from "@/components/home/WorkShowcase";
import { reasons, techGroups } from "@/lib/process";
import { Tilt } from "@/components/motion/Tilt";
import { PackagesSection } from "@/components/pricing/PackagesSection";

export default function HomePage() {
  const showcase: ShowcaseCategory[] = categories.map((c) => ({
    slug: c.slug,
    code: categoryCode(c.slug),
    name: c.name,
    tagline: c.tagline,
    description: c.description,
    services: c.services.map((s) => ({ slug: s.slug, name: s.name, short: s.short })),
  }));
  const featured = projects.filter((p) => p.caseStudy).slice(0, 4);

  return (
    <>
      <Hero />

      {/* Services ticker */}
      <section className="border-y border-white/10 bg-ink py-8">
        <Marquee
          accent
          duration={90}
          items={allServices.map(({ category, service }) => ({ label: service.name, href: serviceHref(category.slug, service.slug) }))}
        />
      </section>

      {/* Manifesto */}
      <section className="bg-ink py-28 sm:py-40">
        <Container>
          <Eyebrow index="00">Who we are</Eyebrow>
          <p data-reveal="up" className="mt-10 max-w-6xl text-[clamp(1.75rem,3.9vw,3.6rem)] font-medium leading-[1.1] tracking-[-0.035em] text-white/90">
            Most companies hire five agencies and spend their time translating between them. We are the{" "}
            <span className="serif-accent text-red">one partner</span> that designs the brand, engineers the product,
            wires in the AI and grows the audience — <span className="text-white/40">with every discipline held to the same number.</span>
          </p>
          <div className="mt-14 flex flex-wrap gap-3" data-reveal="up">
            <Button href="/about" variant="ghost">About us</Button>
            <Button href="/process" variant="ghost">How we work</Button>
          </div>
        </Container>
      </section>

      {/* Services showcase */}
      <section id="services" className="scroll-mt-20 bg-ink pb-28 sm:pb-40">
        <Container>
          <SectionHeading
            index="01"
            eyebrow="Services"
            lines={["Eight disciplines.", <><span className="serif-accent text-red">One</span> accountable team.</>]}
            intro="From the first line of code to the hundredth campaign, every service is built to plug into the others."
            className="mb-16"
          />
        </Container>
        <ServicesExperience categories={showcase} />
      </section>

      {/* Technology — wine section */}
      <section className="relative overflow-hidden bg-wine py-28 sm:py-40">
        <div className="grid-texture absolute inset-0" />
        <Container className="relative">
          <SectionHeading
            index="02"
            eyebrow="Technology & expertise"
            lines={["A modern stack,", <>chosen <span className="serif-accent text-red">on purpose.</span></>]}
            intro="We're opinionated about tools because we've lived with the consequences. Each choice is justified in an architecture decision record you keep."
            className="mb-16"
          />
          <div className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {techGroups.map((g, i) => (
              <div key={g.name} data-reveal="tilt" className="group bg-ink-2/80 p-8 transition-colors duration-500 hover:bg-white/[0.04]">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">{String(i + 1).padStart(2, "0")}</p>
                  <span className="h-2 w-2 rounded-full bg-white/15 transition-colors group-hover:bg-red" />
                </div>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight">{g.name}</h3>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <li key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-white/70">{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-16 grid gap-8 border-t border-white/10 pt-12 sm:grid-cols-4">
            {[
              ["240", "+", "Products shipped"],
              ["14", " yrs", "Average lead experience"],
              ["38", "", "Countries served"],
              ["99.9", "%", "Uptime across managed platforms"],
            ].map(([v, s, l]) => (
              <div key={l} data-reveal="up">
                <p className="text-5xl font-semibold tracking-[-0.05em] sm:text-6xl"><Counter value={v} /><span className="text-red">{s}</span></p>
                <p className="mt-2 text-sm text-white/55">{l}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured work */}
      <section className="bg-ink py-28 sm:py-40">
        <Container>
          <SectionHeading
            index="03"
            eyebrow="Featured work"
            lines={["Proof, not", <><span className="serif-accent text-red">promises.</span></>]}
            aside={<div className="mt-6"><Button href="/case-studies" variant="ghost">All case studies</Button></div>}
            intro="A selection of products we've designed, engineered and grown — with the numbers that mattered to our clients."
            className="mb-16"
          />
          <WorkShowcase
            projects={featured.map((p) => ({
              slug: p.slug,
              cover: p.cover,
              hue: p.hue,
              client: p.client,
              title: p.title,
              industry: p.industry,
              year: p.year,
              href: projectHref(p),
              metric: p.metric,
            }))}
            fallback={
              <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
                {featured.map((p, i) => (
                  <div key={p.slug} className={i % 2 === 1 ? "md:mt-32" : ""}>
                    <ProjectCard project={p} large />
                  </div>
                ))}
              </div>
            }
          />
        </Container>
      </section>

      {/* Process */}
      <section className="bg-ink pb-28 sm:pb-40">
        <Container className="mb-12">
          <SectionHeading
            index="04"
            eyebrow="How we deliver"
            lines={["Six phases.", <>Zero <span className="serif-accent text-red">surprises.</span></>]}
            intro="A delivery model refined over 240+ launches — structured enough to be predictable, flexible enough to follow the evidence."
          />
        </Container>
        <ProcessScroller />
        <Container className="mt-12">
          <Link href="/process" className="inline-flex items-center gap-2 text-sm font-medium text-red hover:text-white">
            See our full process <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Container>
      </section>

      {/* Why us */}
      <section className="relative bg-ink-2 py-28 sm:py-40">
        <Container>
          <SectionHeading
            index="05"
            eyebrow="Why choose us"
            lines={["Built like a product", <>company. <span className="serif-accent text-red">Run like</span> a partner.</>]}
            className="mb-16"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r, i) => (
              <div key={r.title} data-reveal="tilt">
              <Tilt className="h-full rounded-3xl">
              <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-ink p-8 transition-colors duration-500 hover:border-red/40">
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-red/0 blur-2xl transition-colors duration-700 group-hover:bg-red/25" />
                <p className="font-mono text-xs text-red">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-10 text-2xl font-semibold tracking-tight">{r.title}</h3>
                <p className="mt-3 leading-relaxed text-white/55">{r.body}</p>
              </div>
              </Tilt>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Packages / pricing */}
      <PackagesSection />

      {/* Testimonials — wine section */}
      <section className="relative bg-wine py-28 sm:py-40">
        <Container>
          <Eyebrow index="06">Client voices</Eyebrow>
          <div className="mt-12">
            <Testimonials items={testimonials} />
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
