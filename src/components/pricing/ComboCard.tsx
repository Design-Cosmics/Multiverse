import Link from "next/link";
import { ArrowRight, Check, Plus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/primitives";
import { combo, currency, packageHref } from "@/lib/pricing";
import { PackageIcon, type IconKind } from "./PackageIcon";

const pillarIcon: Record<string, IconKind> = { web: "browser", app: "phone", ai: "ai" };

/** Featured Web + App + AI bundle. `detailed` (pricing page) drops the compare link. */
export function ComboCard({ detailed = false }: { detailed?: boolean }) {
  const start = combo.tiers[0];
  return (
    <article
      data-reveal="up"
      className="glass-anim relative overflow-hidden rounded-[32px] border border-red/35 bg-gradient-to-br from-red/[0.14] via-white/[0.03] to-transparent p-7 shadow-[0_50px_120px_-50px_rgba(212,32,46,0.8)] sm:p-10 lg:p-12"
    >
      <span className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-red/20 blur-3xl" />
      <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-red px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
              <Sparkles className="h-3 w-3" /> Best value combo
            </span>
            <span className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-white/70">{combo.saving}</span>
          </div>
          <h3 className="mt-6 text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            {combo.name}
            <span className="serif-accent text-ember mt-1 block text-[0.75em]">{combo.tagline}</span>
          </h3>
          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-white/65">{combo.summary}</p>

          <p className="mt-7 flex items-baseline gap-2">
            <span className="text-sm text-white/50">from</span>
            <span className="text-gradient-red text-[3rem] font-semibold leading-none tracking-tight">{combo.from}</span>
            <span className="text-sm text-white/50">{currency}</span>
          </p>

          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {start.features.map((f) => (
              <li key={f} className="flex gap-2.5 text-[15px] text-white/80">
                <Check className="mt-1 h-4 w-4 shrink-0 text-red" /> {f}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Button href={packageHref(combo.service, `${combo.name} combo — ${start.name}`)}>Start my launch</Button>
            {!detailed && (
              <Link href={`/pricing#${combo.slug}`} className="group inline-flex items-center gap-2 font-medium text-red-soft hover:text-white">
                Compare combo plans <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            )}
          </div>
        </div>

        {/* Web + App + AI, joined */}
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center lg:flex-col xl:flex-row">
          {combo.pillars.map((p, i) => (
            <div key={p.key} className="contents">
              {i > 0 && (
                <span className="grid h-9 w-9 shrink-0 place-items-center self-center rounded-full border border-red/40 bg-red/15 text-red-soft">
                  <Plus className="h-4 w-4" />
                </span>
              )}
              <div className="flex flex-1 items-center gap-4 rounded-2xl border border-white/10 bg-black/30 p-4 sm:flex-col sm:text-center lg:flex-row lg:text-left xl:flex-col xl:text-center">
                <PackageIcon icon={pillarIcon[p.key]} className="h-[96px] w-[110px] shrink-0 scale-90" />
                <div>
                  <p className="font-semibold">{p.label}</p>
                  <p className="mt-1 text-[13px] leading-snug text-white/55">{p.note}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
