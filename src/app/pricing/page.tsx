import type { Metadata } from "next";
import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { PackageIcon } from "@/components/pricing/PackageIcon";
import { Button, Container } from "@/components/ui/primitives";
import { alsoAvailable, combo, currency, packageHref, packages, type Tier } from "@/lib/pricing";
import { ComboCard } from "@/components/pricing/ComboCard";

export const metadata: Metadata = {
  title: "Pricing & Packages",
  description: "Fixed-price packages for websites, e-commerce, branding and digital marketing. AI, SaaS and custom software are quoted per project.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Pricing", href: "/pricing" }]}
        eyebrow="Packages"
        lines={["Clear prices.", <>No <span key="a" className="serif-accent text-red">surprises.</span></>]}
        intro="Fixed-price packages for the work that fits a package. AI agents, SaaS platforms and custom software are scoped with you and quoted per project."
      >
        <nav aria-label="Package groups" className="mt-10 flex flex-wrap gap-2" data-reveal="up">
          <a href={`#${combo.slug}`} className="btn-3d rounded-full px-4 py-2 text-sm text-white">
            {combo.name} combo
          </a>
          {packages.map((p) => (
            <a key={p.slug} href={`#${p.slug}`} className="btn-glass rounded-full border px-4 py-2 text-sm text-white/75 hover:text-white">
              {p.name}
            </a>
          ))}
        </nav>
      </PageHero>

      <section id={combo.slug} className="scroll-mt-24 bg-ink pb-20 sm:pb-28">
        <Container>
          <ComboCard detailed />
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {combo.tiers.map((t) => (
              <TierCard key={t.name} tier={t} group={`${combo.name} combo`} service={combo.service} />
            ))}
          </div>
        </Container>
      </section>

      {packages.map((p, gi) => (
        <section key={p.slug} id={p.slug} className={clsx("scroll-mt-24 py-20 sm:py-28", gi % 2 ? "bg-ink" : "bg-ink-2")}>
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-6" data-reveal="up">
              <div className="flex items-center gap-6">
                <PackageIcon icon={p.icon} className="hidden shrink-0 sm:block" />
                <div>
                  <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-red-soft">0{gi + 1} · from {p.from} {currency}</p>
                  <h2 className="mt-2 text-[clamp(2rem,4vw,3.25rem)] font-semibold tracking-[-0.035em]">{p.name}</h2>
                  <p className="mt-2 max-w-xl text-white/60">{p.summary}</p>
                </div>
              </div>
            </div>

            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {p.tiers.map((t) => (
                <TierCard key={t.name} tier={t} group={p.name} service={p.service} />
              ))}
            </div>
          </Container>
        </section>
      ))}

      <section className="bg-ink py-20 sm:py-28">
        <Container>
          <div className="grid gap-10 rounded-[28px] border border-white/10 bg-white/[0.02] p-8 sm:p-12 lg:grid-cols-[1fr_1.4fr] lg:items-center" data-reveal="up">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-red-soft">Also available</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">Need something else?</h2>
              <p className="mt-3 text-white/60">
                Combine packages, or ask for a quote on AI, SaaS and custom software. <Link href="/services" className="text-red-soft hover:text-white">See all services</Link>.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {alsoAvailable.map((a) => (
                <li key={a.label}>
                  <Link
                    href={packageHref(a.service, a.label)}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 transition-colors hover:border-red/45 hover:bg-red/[0.06]"
                  >
                    <span>
                      <span className="block font-medium">{a.label}</span>
                      <span className="text-sm text-white/50">from {a.from} {currency}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-white/40 transition-all group-hover:rotate-45 group-hover:text-red" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}

function TierCard({ tier: t, group, service }: { tier: Tier; group: string; service: string }) {
  return (
    <article
      data-reveal="up"
      className={clsx(
        "relative flex flex-col rounded-[26px] border p-7 sm:p-8",
        t.popular
          ? "glass-anim border-red/40 bg-gradient-to-b from-red/[0.12] to-white/[0.02] shadow-[0_40px_90px_-40px_rgba(212,32,46,0.7)]"
          : "border-white/10 bg-white/[0.025]",
      )}
    >
      {t.popular && (
        <span className="absolute -top-3 left-7 inline-flex items-center gap-1.5 rounded-full bg-red px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
          <Sparkles className="h-3 w-3" /> Most popular
        </span>
      )}
      <h3 className="text-lg font-semibold">{t.name}</h3>
      <p className="mt-1 text-sm text-white/50">{t.blurb}</p>
      <p className="mt-6 flex items-baseline gap-2">
        <span className={clsx("text-[2.75rem] font-semibold leading-none tracking-tight", t.popular && "text-gradient-red")}>{t.price}</span>
        <span className="text-sm text-white/45">{currency}</span>
      </p>
      <ul className="mt-7 space-y-3 border-t border-white/10 pt-6">
        {t.features.map((f) => (
          <li key={f} className="flex gap-3 text-[15px] text-white/80">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-red" /> {f}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-8">
        <Button href={packageHref(service, `${group} — ${t.name}`)} variant={t.popular ? "primary" : "ghost"} className="w-full justify-center">
          Get started
        </Button>
      </div>
    </article>
  );
}
