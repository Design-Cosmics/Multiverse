import type { Metadata } from "next";
import { Counter } from "@/components/motion/Counter";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { ProjectCover } from "@/components/sections/ProjectCover";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Container, Pill } from "@/components/ui/primitives";
import { caseStudies } from "@/lib/work";
import { allServices } from "@/lib/services";

/** Every URL is prerendered at build time and fully param-driven, so each link prefetches its own static page. */
export const instant = false;

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/case-studies/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = caseStudies.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: `${p.client} case study`, description: p.summary, alternates: { canonical: `/case-studies/${p.slug}` } };
}

export default async function CaseStudyPage({ params }: PageProps<"/case-studies/[slug]">) {
  const { slug } = await params;
  const idx = caseStudies.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const p = caseStudies[idx];
  const cs = p.caseStudy;
  const next = caseStudies[(idx + 1) % caseStudies.length];
  const serviceLinks = p.services
    .map((name) => allServices.find((x) => x.service.name === name))
    .filter((x): x is (typeof allServices)[number] => Boolean(x));

  return (
    <>
      <PageHero
        crumbs={[{ label: "Case Studies", href: "/case-studies" }, { label: p.client, href: `/case-studies/${p.slug}` }]}
        eyebrow={<Pill>{p.client} · {p.industry}</Pill>}
        lines={[p.title]}
        intro={p.summary}
      >
        <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
          {[["Client", p.client], ["Duration", cs.duration], ["Team", cs.team], ["Year", p.year]].map(([k, v]) => (
            <div key={k} data-reveal="up">
              <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">{k}</dt>
              <dd className="mt-2 text-white/85">{v}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <section className="bg-ink pb-10">
        <Container>
          <div data-reveal="scale" className="relative aspect-[16/8] overflow-hidden rounded-[2rem]">
            <ProjectCover project={p} className="absolute inset-0" />
          </div>
        </Container>
      </section>

      <section className="bg-ink py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading index="01" eyebrow="The challenge" lines={["Where they", <>were <span className="serif-accent text-red">stuck</span></>]} />
          <p data-reveal="up" className="text-2xl leading-snug tracking-tight text-white/80 sm:text-3xl">{cs.challenge}</p>
        </Container>
      </section>

      <section className="relative bg-wine py-24 sm:py-32">
        <Container>
          <SectionHeading index="02" eyebrow="Our approach" lines={["How we", <><span className="serif-accent text-red">thought</span> about it</>]} className="mb-14" />
          <div className="grid gap-5 md:grid-cols-3">
            {cs.approach.map((a, i) => (
              <div key={a.title} data-reveal="up" className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
                <p className="font-mono text-xs text-red">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-8 text-2xl font-semibold tracking-tight">{a.title}</h3>
                <p className="mt-3 leading-relaxed text-white/60">{a.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading index="03" eyebrow="The solution" lines={["What we", <><span className="serif-accent text-red">shipped</span></>]} />
            <div className="mt-10" data-reveal="up">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">Stack</p>
              <ul className="mt-4 flex flex-wrap gap-2">{cs.stack.map((t) => <li key={t} className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-white/70">{t}</li>)}</ul>
            </div>
          </div>
          <ul className="space-y-3">
            {cs.solution.map((s) => (
              <li key={s} data-reveal="up" className="flex gap-4 rounded-2xl border border-white/10 bg-ink-2 p-6">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-red/15 text-red"><Check className="h-4 w-4" /></span>
                <span className="text-lg">{s}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="relative bg-wine py-24 sm:py-32">
        <Container>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-red-soft">04 · Results</p>
          <dl className="mt-12 grid gap-10 sm:grid-cols-3">
            {cs.results.map((r) => (
              <div key={r.label} data-reveal="up" className="border-t border-red/40 pt-6">
                <dd className="text-[clamp(3rem,7vw,6rem)] font-semibold leading-none tracking-[-0.06em]"><Counter value={r.value} /></dd>
                <dt className="mt-4 text-lg text-white/60">{r.label}</dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {cs.quote && (
        <section className="relative bg-wine py-24 sm:py-32">
          <Container>
            <figure data-reveal="up" className="max-w-5xl">
              <blockquote className="text-[clamp(1.75rem,3.6vw,3.2rem)] font-medium leading-[1.12] tracking-[-0.03em]">
                <span className="serif-accent text-red">“</span>{cs.quote.text}<span className="serif-accent text-red">”</span>
              </blockquote>
              <figcaption className="mt-8"><span className="font-semibold">{cs.quote.name}</span> <span className="text-white/55">— {cs.quote.role}</span></figcaption>
            </figure>
          </Container>
        </section>
      )}

      <section className="bg-ink py-20">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">Services involved</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {serviceLinks.map(({ category, service }) => (
                <li key={service.slug}><Link href={`/services/${category.slug}/${service.slug}`} className="inline-flex items-center gap-1 rounded-full border border-white/15 px-4 py-2 text-sm hover:border-red hover:text-red">{service.name} <ArrowUpRight className="h-3.5 w-3.5" /></Link></li>
              ))}
            </ul>
          </div>
          <Link href={`/case-studies/${next.slug}`} className="group rounded-3xl border border-white/10 p-8 transition hover:border-red/50">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">Next case study</p>
            <p className="mt-3 flex items-center justify-between gap-6 text-2xl font-semibold tracking-tight group-hover:text-red">{next.title}<ArrowUpRight className="h-6 w-6 shrink-0 transition group-hover:rotate-45" /></p>
          </Link>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
