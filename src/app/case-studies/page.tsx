import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { ProjectCover } from "@/components/sections/ProjectCover";
import { Container, Pill } from "@/components/ui/primitives";
import { caseStudies } from "@/lib/work";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "In-depth case studies: the challenge, our approach, the solution and measurable results.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Case Studies", href: "/case-studies" }]}
        eyebrow={<Pill>Deep dives</Pill>}
        lines={["The full story,", <>with the <span className="serif-accent text-red">numbers.</span></>]}
        intro="How we framed the problem, the trade-offs we made, what we shipped — and what changed for the business afterwards."
      />
      <section className="bg-ink pb-28">
        <Container className="space-y-6">
          {caseStudies.map((p, i) => (
            <Link key={p.slug} href={`/case-studies/${p.slug}`} data-reveal="up" className="group grid overflow-hidden rounded-3xl border border-white/10 bg-ink-2 transition-colors duration-500 hover:border-red/50 lg:grid-cols-2">
              <div className={`relative aspect-[16/10] lg:aspect-auto ${i % 2 ? "lg:order-2" : ""}`}>
                <ProjectCover project={p} className="absolute inset-0 transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105" />
              </div>
              <div className="flex flex-col justify-between gap-10 p-8 sm:p-12">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">{p.client} · {p.industry} · {p.caseStudy.duration}</p>
                  <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">{p.title}</h2>
                  <p className="mt-4 text-white/55">{p.summary}</p>
                </div>
                <div>
                  <dl className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                    {p.caseStudy.results.map((r) => (
                      <div key={r.label}>
                        <dd className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{r.value}</dd>
                        <dt className="mt-1 text-xs text-white/45">{r.label}</dt>
                      </div>
                    ))}
                  </dl>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-red">Read case study <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" /></span>
                </div>
              </div>
            </Link>
          ))}
        </Container>
      </section>
      <CTASection />
    </>
  );
}
