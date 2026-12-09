import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceVisual } from "@/components/three/services/ServiceVisual";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { Container, Pill } from "@/components/ui/primitives";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { categories, categoryCode, getCategory } from "@/lib/services";
import { projectsForCategory } from "@/lib/work";
import { Tilt } from "@/components/motion/Tilt";
import { DeviceShowcase } from "@/components/home/DeviceShowcase";
import { hasDevices } from "@/lib/devices";

/** Every URL is prerendered at build time and fully param-driven, so each link prefetches its own static page. */
export const instant = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[category]">): Promise<Metadata> {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) return {};
  return { title: c.name, description: c.description, alternates: { canonical: `/services/${c.slug}` } };
}

export default async function CategoryPage({ params }: PageProps<"/services/[category]">) {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) notFound();
  const work = projectsForCategory(c.slug).slice(0, 2);
  const tech = [...new Set(c.services.flatMap((s) => s.tech))].slice(0, 18);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/services" }, { label: c.name, href: `/services/${c.slug}` }]}
        eyebrow={
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center btn-3d rounded-xl"><CategoryIcon slug={c.slug} className="h-5 w-5" /></span>
            <Pill>{categoryCode(c.slug)} · {c.services.length} services</Pill>
          </div>
        }
        lines={[c.name]}
        visual={<ServiceVisual slug={c.slug} className="h-full w-full" />}
        intro={<><span className="block text-2xl font-medium text-white">{c.tagline}.</span><span className="mt-4 block">{c.description}</span></>}
      />

      {hasDevices(c.slug) && <DeviceShowcase slug={c.slug} />}

      <section className="bg-ink pb-28">
        <Container>
          <div className="grid gap-5 md:grid-cols-2">
            {c.services.map((s, i) => (
              <div key={s.slug} data-reveal="up">
              <Tilt className="h-full rounded-3xl" max={6}>
              <Link
                href={`/services/${c.slug}/${s.slug}`}
                className="group relative flex h-full min-h-[22rem] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-ink-2 p-8 transition-colors duration-500 hover:border-red/50 sm:p-10"
              >
                <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-red/0 blur-3xl transition-colors duration-700 group-hover:bg-red/30" />
                <div className="relative flex items-start justify-between">
                  <span className="font-mono text-xs text-white/40">{categoryCode(c.slug)}.{String(i + 1).padStart(2, "0")}</span>
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-white/15 transition-all duration-500 group-hover:rotate-45 group-hover:border-red group-hover:btn-3d">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
                <div className="relative">
                  <h2 className="text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">{s.name}</h2>
                  <p className="mt-3 max-w-md text-white/55">{s.short}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.capabilities.slice(0, 3).map((cap) => (
                      <li key={cap} className="rounded-full bg-white/[0.05] px-3 py-1 text-xs text-white/60">{cap}</li>
                    ))}
                  </ul>
                </div>
              </Link>
              </Tilt>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative bg-wine py-24">
        <Container>
          <SectionHeading eyebrow="Toolkit" lines={["Technologies we use"]} className="mb-10" />
          <ul className="flex flex-wrap gap-2" data-reveal="up">
            {tech.map((t) => <li key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm">{t}</li>)}
          </ul>
        </Container>
      </section>

      {work.length > 0 && (
        <section className="bg-ink py-28">
          <Container>
            <SectionHeading eyebrow="Selected work" lines={[<>{c.name} <span className="serif-accent text-red">in practice</span></>]} className="mb-14" />
            <div className="grid gap-10 md:grid-cols-2">
              {work.map((p) => <ProjectCard key={p.slug} project={p} />)}
            </div>
          </Container>
        </section>
      )}
      <CTASection title={[`Let's talk about`, <span key="n" className="serif-accent">{c.name.toLowerCase()}.</span>]} />
    </>
  );
}
