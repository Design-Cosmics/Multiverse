import Link from "next/link";
import { categories, categoryCode } from "@/lib/services";
import { mainNav, site } from "@/lib/site";
import { Container } from "@/components/ui/primitives";
import { Wordmark } from "./Logo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink pt-24">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Wordmark className="h-14 sm:h-16" />
            <p className="mt-6 max-w-sm text-lg text-white/70">{site.tagline}</p>
            <a href={`mailto:${site.email}`} className="mt-8 inline-block text-2xl font-semibold tracking-tight underline decoration-red decoration-2 underline-offset-8 hover:text-red">
              {site.email}
            </a>
            <p className="mt-4 text-sm text-white/40">{site.address}</p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">Company</p>
              <ul className="mt-5 space-y-3 text-sm">
                {mainNav.map((n) => (
                  <li key={n.href}><Link className="text-white/70 hover:text-white" href={n.href}>{n.label}</Link></li>
                ))}
                <li><Link className="text-white/70 hover:text-white" href="/contact">Contact</Link></li>
              </ul>
            </div>
            <div className="col-span-1 sm:col-span-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">Services</p>
              <ul className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link className="group text-white/70 hover:text-white" href={`/services/${c.slug}`}>
                      <span className="mr-2 font-mono text-[10px] text-white/30 group-hover:text-red">{categoryCode(c.slug)}</span>
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
      <div aria-hidden className="pointer-events-none mt-20 select-none whitespace-nowrap text-center text-[22vw] font-semibold leading-[0.8] tracking-[-0.07em] text-white/[0.04]">
        {site.shortName}
      </div>
      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-xs text-white/40 sm:flex-row">
          <p>© {site.copyrightYear} {site.legalName}. All rights reserved.</p>
          <ul className="flex gap-5">
            {site.social.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer" className="hover:text-white">{s.label}</a></li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}
