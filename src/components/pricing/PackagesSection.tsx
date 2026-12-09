import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { alsoAvailable, currency, packageHref, packages } from "@/lib/pricing";
import { PackageIcon } from "./PackageIcon";
import { ComboCard } from "./ComboCard";

/** Home page pricing overview: one card per package group, linking to the full comparison. */
export function PackagesSection() {
  return (
    <section id="packages" className="relative scroll-mt-20 overflow-hidden bg-ink py-28 sm:py-40">
      <div className="pointer-events-none absolute left-1/2 top-24 h-[34rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(142,15,26,0.35),transparent_65%)]" />
      <div className="grid-texture pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <Container className="relative">
        <div className="mx-auto max-w-5xl text-center">
          <Eyebrow className="justify-center">Packages</Eyebrow>
          <SplitHeading
            lines={["Tailor-made packages for", <>design, web <span key="a" className="serif-accent text-red">and marketing.</span></>]}
            className="mt-6 text-[clamp(2.2rem,5vw,4.5rem)]"
          />
          <p data-reveal="up" className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/60">
            Fixed-price packages for websites, branding and marketing. AI agents, SaaS and custom software are scoped with you and quoted per project.
          </p>
        </div>

        <div className="mt-24 grid gap-x-6 gap-y-20 sm:grid-cols-2 xl:grid-cols-4">
          {packages.map((p) => {
            const start = p.tiers[0];
            return (
              <article
                key={p.slug}
                data-reveal="up"
                className="group relative flex flex-col rounded-[28px] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.015] p-7 pt-20 transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-2 hover:border-red/45 hover:shadow-[0_30px_80px_-30px_rgba(212,32,46,0.55)]"
              >
                <PackageIcon icon={p.icon} className="absolute -top-14 left-5" />
                <h3 className="text-xl font-semibold tracking-tight">{p.name}</h3>
                <p className="mt-3 flex items-baseline gap-2">
                  <span className="text-sm text-white/50">from</span>
                  <span className="text-gradient-red text-[2.6rem] font-semibold leading-none tracking-tight">{p.from}</span>
                  <span className="text-sm text-white/50">{currency}</span>
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-white/60">{p.summary}</p>

                <div className="mt-6 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">
                    Starts with <span className="text-red-soft">{start.name}</span>
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {start.features.slice(0, 3).map((f) => (
                      <li key={f} className="flex gap-2.5 text-[15px] text-white/80">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-red" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/pricing#${p.slug}`}
                  className="mt-auto inline-flex items-center gap-2 pt-8 font-medium text-red-soft transition-colors hover:text-white"
                >
                  Compare packages <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            );
          })}
        </div>

        <div className="mt-20">
          <ComboCard />
        </div>

        <div className="mt-20 text-center" data-reveal="up">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">Also available</p>
          <ul className="mt-5 flex flex-wrap justify-center gap-3">
            {alsoAvailable.map((a) => (
              <li key={a.label}>
                <Link
                  href={packageHref(a.service, a.label)}
                  className="btn-glass inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm text-white/75 hover:text-white"
                >
                  {a.label} <span className="font-semibold text-white">from {a.from}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-red-soft" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
