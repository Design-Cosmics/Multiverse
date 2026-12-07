import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/primitives";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/lib/site";

export type Crumb = { label: string; href: string };

export function PageHero({
  crumbs, eyebrow, lines, intro, children, aside, visual,
}: {
  crumbs: Crumb[]; eyebrow?: ReactNode; lines: ReactNode[]; intro?: ReactNode; children?: ReactNode; aside?: ReactNode;
  /** Optional 3D/visual panel; switches the header to a two-column layout. */
  visual?: ReactNode;
}) {
  const all = [{ label: "Home", href: "/" }, ...crumbs];
  return (
    <section className="noise relative isolate overflow-hidden bg-ink pb-20 pt-40 sm:pb-28 sm:pt-48">
      <div className="grid-texture absolute inset-0 -z-10" />
      <div className="absolute -right-40 -top-40 -z-10 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(142,15,26,0.32),transparent_65%)]" data-parallax="0.3" />
      <Container>
        <nav aria-label="Breadcrumb" data-reveal="fade">
          <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">
            {all.map((c, i) => (
              <li key={c.href} className="flex items-center gap-2">
                {i > 0 && <span className="text-white/20">/</span>}
                {i === all.length - 1 ? <span className="text-white/80" aria-current="page">{c.label}</span> : <Link href={c.href} className="hover:text-white">{c.label}</Link>}
              </li>
            ))}
          </ol>
        </nav>
        {visual ? (
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              {eyebrow && <div data-reveal="fade" className="mb-6">{eyebrow}</div>}
              <SplitHeading as="h1" lines={lines} className="text-[clamp(2.6rem,5.6vw,5.75rem)]" />
              {(intro || aside) && (
                <div data-reveal="up" className="mt-8 max-w-xl text-lg leading-relaxed text-white/60">
                  {intro}
                  {aside}
                </div>
              )}
            </div>
            <div className="relative -mx-6 h-[340px] sm:h-[420px] lg:-mr-12 lg:ml-0 lg:h-[560px]">{visual}</div>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-end">
            <div>
              {eyebrow && <div data-reveal="fade" className="mb-6">{eyebrow}</div>}
              <SplitHeading as="h1" lines={lines} className="text-[clamp(2.8rem,7vw,7rem)]" />
            </div>
            {(intro || aside) && (
              <div data-reveal="up" className="text-lg leading-relaxed text-white/60">
                {intro}
                {aside}
              </div>
            )}
          </div>
        )}
        {children}
      </Container>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${site.url}${c.href === "/" ? "" : c.href}` })),
        }}
      />
    </section>
  );
}
