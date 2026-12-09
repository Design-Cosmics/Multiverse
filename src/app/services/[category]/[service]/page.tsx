import type { Metadata } from "next";
import { Counter } from "@/components/motion/Counter";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceVisual } from "@/components/three/services/ServiceVisual";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { FAQ } from "@/components/sections/FAQ";
import { Marquee } from "@/components/sections/Marquee";
import { Button, Container, Pill } from "@/components/ui/primitives";
import { JsonLd } from "@/components/ui/JsonLd";
import { allServices, categoryCode, getService } from "@/lib/services";
import { projects, projectsForCategory } from "@/lib/work";
import { site } from "@/lib/site";

/** Every URL is prerendered at build time and fully param-driven, so each link prefetches its own static page. */
/** Mobile service pages show the matching phones: iPhones for iOS, Android phones for Android. */
const PLATFORM_BY_SERVICE: Record<string, "ios" | "android" | "both"> = {
  "ios-app-development": "ios",
  "android-app-development": "android",
};

export const instant = false;

export function generateStaticParams() {
  return allServices.map(({ category, service }) => ({ category: category.slug, service: service.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[category]/[service]">): Promise<Metadata> {
  const { category, service } = await params;
  const found = getService(category, service);
  if (!found) return {};
  const { service: s, category: c } = found;
  return {
    title: `${s.name} — ${c.name}`,
    description: s.short,
    alternates: { canonical: `/services/${c.slug}/${s.slug}` },
    openGraph: { title: `${s.name} · ${site.name}`, description: s.short },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[category]/[service]">) {
  const { category, service } = await params;
  const found = getService(category, service);
  if (!found) notFound();
  const { service: s, category: c } = found;
  const href = `/services/${c.slug}/${s.slug}`;
  const idx = c.services.findIndex((x) => x.slug === s.slug);
  const related = [...projects.filter((p) => p.services.includes(s.name)), ...projectsForCategory(c.slug)]
    .filter((p, i, arr) => arr.findIndex((q) => q.slug === p.slug) === i)
    .slice(0, 2);
  const siblings = c.services.filter((x) => x.slug !== s.slug);

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Services", href: "/services" },
          { label: c.name, href: `/services/${c.slug}` },
          { label: s.name, href },
        ]}
        eyebrow={<Pill>{categoryCode(c.slug)}.{String(idx + 1).padStart(2, "0")} · {s.name}</Pill>}
        visual={<ServiceVisual slug={c.slug} platform={PLATFORM_BY_SERVICE[s.slug]} className="h-full w-full" />}
        lines={s.headline.split(" ").reduce<string[]>((lines, w) => {
          const last = lines[lines.length - 1];
          if (last && (last + " " + w).length <= 18) lines[lines.length - 1] = last + " " + w;
          else lines.push(w);
          return lines;
        }, [])}
        intro={<>{s.intro}</>}
        aside={
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={`/contact?service=${encodeURIComponent(s.name)}`}>Discuss your project</Button>
            <Button href="#process" variant="ghost" arrow={false}>Our approach</Button>
          </div>
        }
      >
        <dl className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-3">
          {s.stats.map((st) => (
            <div key={st.label} className="bg-ink-2 p-7" data-reveal="up">
              <dt className="sr-only">{st.label}</dt>
              <dd className="text-5xl font-semibold tracking-[-0.05em] text-white"><Counter value={st.value} /></dd>
              <dd className="mt-2 text-sm text-white/50">{st.label}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      {/* Problems */}
      <section className="relative bg-wine py-28 sm:py-36">
        <Container>
          <SectionHeading index="01" eyebrow="Problems we solve" lines={["Sound", <>familiar<span className="serif-accent text-red">?</span></>]} className="mb-14" />
          <div className="grid gap-5 md:grid-cols-2">
            {s.problems.map((p, i) => (
              <div key={p.title} data-reveal="up" className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
                <p className="font-mono text-xs text-red">P.{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-white/60">{p.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Solutions & capabilities */}
      <section className="bg-ink py-28 sm:py-36">
        <Container className="grid gap-16 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading index="02" eyebrow="Our solutions" lines={["What we", <><span className="serif-accent text-red">deliver</span></>]} />
            <p className="mt-8 max-w-md text-lg text-white/60" data-reveal="up">A focused set of capabilities, delivered by specialists who have shipped them many times before.</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {s.capabilities.map((cap) => (
              <li key={cap} data-reveal="up" className="flex items-start gap-4 rounded-2xl border border-white/10 bg-ink-2 p-5">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-red/15 text-red"><Check className="h-4 w-4" /></span>
                <span className="font-medium">{cap}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Features & benefits */}
      <section className="bg-ink pb-28 sm:pb-36">
        <Container>
          <SectionHeading index="03" eyebrow="Key features & benefits" lines={["Why it", <>works <span className="serif-accent text-red">better</span></>]} className="mb-14" />
          <div className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2">
            {s.features.map((f, i) => (
              <div key={f.title} data-reveal="fade" className="group bg-ink p-8 transition-colors duration-500 hover:bg-ink-2 sm:p-12">
                <span className="text-6xl font-semibold tracking-[-0.06em] text-white/10 transition-colors duration-500 group-hover:text-red">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight">{f.title}</h3>
                <p className="mt-3 leading-relaxed text-white/55">{f.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section id="process" className="scroll-mt-24 bg-ink-2 py-28 sm:py-36">
        <Container>
          <SectionHeading index="04" eyebrow="Our process" lines={["How we", <><span className="serif-accent text-red">deliver</span> it</>]} className="mb-14" />
          <ol className="relative">
            <span className="absolute bottom-0 left-[1.4rem] top-0 w-px bg-white/10 sm:left-1/2" aria-hidden />
            {s.process.map((p, i) => (
              <li key={p.title} data-reveal="up" className={`relative mb-10 grid gap-4 pl-16 sm:grid-cols-2 sm:gap-16 sm:pl-0 ${i % 2 ? "" : ""}`}>
                <span className="absolute left-0 top-0 grid h-11 w-11 place-items-center rounded-full border border-red bg-ink font-mono text-xs text-red sm:left-1/2 sm:-translate-x-1/2">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className={i % 2 ? "sm:col-start-2 sm:pl-12" : "sm:pr-12 sm:text-right"}>
                  <h3 className="text-2xl font-semibold tracking-tight">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/55">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Technologies */}
      <section className="bg-ink py-20">
        <Container className="mb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/50"><span className="text-red">05</span> · Technologies</p>
        </Container>
        <Marquee items={s.tech} />
      </section>

      {/* Related projects */}
      {related.length > 0 && (
        <section className="bg-ink py-28">
          <Container>
            <SectionHeading index="06" eyebrow="Related projects" lines={[<>Recent <span className="serif-accent text-red">work</span></>]} className="mb-14" />
            <div className="grid gap-10 md:grid-cols-2">{related.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
          </Container>
        </section>
      )}

      {/* FAQs */}
      <section className="relative bg-wine py-28">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading index="07" eyebrow="FAQs" lines={["Questions,", <><span className="serif-accent text-red">answered</span></>]} />
            <p className="mt-6 text-white/55" data-reveal="up">Something else on your mind? <Link href="/contact" className="text-red underline underline-offset-4">Ask us directly.</Link></p>
          </div>
          <FAQ items={s.faqs} />
        </Container>
      </section>

      {/* Sibling services */}
      <section className="bg-ink pt-24">
        <Container>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/50">More in {c.name}</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {siblings.map((x) => (
              <li key={x.slug}>
                <Link href={`/services/${c.slug}/${x.slug}`} className="group flex items-center justify-between rounded-2xl border border-white/10 p-5 transition hover:border-red/50">
                  <span className="font-medium">{x.name}</span>
                  <ArrowUpRight className="h-4 w-4 text-white/40 transition group-hover:rotate-45 group-hover:text-red" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CTASection title={[`Ready to start`, <span key="n">your <span className="serif-accent">{s.name.toLowerCase()}</span> project?</span>]} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Service", name: s.name, description: s.intro, serviceType: c.name, provider: { "@type": "Organization", name: site.legalName, url: site.url }, url: `${site.url}${href}` },
            { "@type": "FAQPage", mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
          ],
        }}
      />
    </>
  );
}
