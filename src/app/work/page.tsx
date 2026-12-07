import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { WorkGrid } from "@/components/work/WorkGrid";
import { Container, Pill } from "@/components/ui/primitives";
import { categories } from "@/lib/services";
import { projects } from "@/lib/work";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Selected AI, SaaS, web, mobile, SEO and brand projects designed, engineered and grown by Multiverse Digital.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const used = new Set(projects.flatMap((p) => p.categories));
  return (
    <>
      <PageHero
        crumbs={[{ label: "Work", href: "/work" }]}
        eyebrow={<Pill>{projects.length} selected projects</Pill>}
        lines={["Work that", <>moved the <span className="serif-accent text-red">needle.</span></>]}
        intro="Products, platforms and campaigns for startups, scale-ups and enterprises across logistics, fintech, health, retail and energy."
      />
      <section className="bg-ink pb-28">
        <Container>
          <WorkGrid
            filters={categories.filter((c) => used.has(c.slug)).map((c) => ({ slug: c.slug, name: c.name }))}
            items={projects.map((p) => ({ slug: p.slug, categories: p.categories, node: <ProjectCard project={p} reveal={false} /> }))}
          />
        </Container>
      </section>
      <CTASection />
    </>
  );
}
