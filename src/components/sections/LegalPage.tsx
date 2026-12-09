import type { ReactNode } from "react";
import { PageHero } from "./PageHero";
import { Container } from "@/components/ui/primitives";

export type LegalSection = { title: string; body: ReactNode };

/** Shared layout for policy pages: hero, last-updated line and numbered sections. */
export function LegalPage({ title, href, intro, updated, sections }: { title: string; href: string; intro: string; updated: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHero crumbs={[{ label: title, href }]} eyebrow="Legal" lines={[title]} intro={intro} />
      <section className="bg-ink pb-28">
        <Container>
          <div className="mx-auto max-w-3xl">
            <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-white/40">Last updated {updated}</p>
            <div className="mt-10 space-y-12">
              {sections.map((s, i) => (
                <section key={s.title}>
                  <h2 className="flex gap-4 text-2xl font-semibold tracking-tight">
                    <span className="font-mono text-sm text-red">{String(i + 1).padStart(2, "0")}</span>
                    {s.title}
                  </h2>
                  <div className="mt-4 space-y-4 pl-9 leading-relaxed text-white/65 [&_a]:text-red-soft [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-4 [&_li]:list-disc [&_ul]:space-y-2">
                    {s.body}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
