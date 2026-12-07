import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container, Pill } from "@/components/ui/primitives";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { categories, categoryCode } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description: "AI, SaaS, web, mobile, SEO, digital marketing, branding and operations — 32 specialist services from one senior team.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const total = categories.reduce((n, c) => n + c.services.length, 0);
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/services" }]}
        eyebrow={<Pill>{total} services · 8 disciplines</Pill>}
        lines={["Everything you need", <>to build and <span className="serif-accent text-red">grow.</span></>]}
        intro="Pick one service or assemble a cross-functional team. Every discipline shares one delivery model, one reporting rhythm and one accountable lead."
      />
      <section className="bg-ink pb-28">
        <Container className="space-y-5">
          {categories.map((c) => (
            <article key={c.slug} data-reveal="up" className="group grid gap-8 rounded-3xl border border-white/10 bg-ink-2 p-6 transition-colors duration-500 hover:border-white/20 sm:p-10 lg:grid-cols-[1fr_1.3fr]">
              <div className="flex flex-col justify-between gap-8">
                <div>
                  <div className="flex items-center gap-4">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/[0.04] text-white transition-colors duration-500 group-hover:btn-3d">
                      <CategoryIcon slug={c.slug} className="h-6 w-6" strokeWidth={1.6} />
                    </span>
                    <span className="font-mono text-xs text-red">{categoryCode(c.slug)}</span>
                  </div>
                  <h2 className="mt-8 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">{c.name}</h2>
                  <p className="mt-3 text-lg text-white/50">{c.tagline}</p>
                </div>
                <Link href={`/services/${c.slug}`} className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm transition hover:border-red hover:btn-3d">
                  Explore {c.name} <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {c.services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${c.slug}/${s.slug}`} className="group/s flex h-full flex-col justify-between rounded-2xl border border-white/[0.07] bg-ink p-5 transition hover:-translate-y-1 hover:border-red/50">
                      <span className="flex items-start justify-between gap-3">
                        <span className="text-lg font-medium tracking-tight">{s.name}</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-white/30 transition group-hover/s:rotate-45 group-hover/s:text-red" />
                      </span>
                      <span className="mt-4 text-sm leading-relaxed text-white/50">{s.short}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </Container>
      </section>
      <CTASection />
    </>
  );
}
