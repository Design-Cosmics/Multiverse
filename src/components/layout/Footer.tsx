import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories, categoryCode } from "@/lib/services";
import { mainNav, site } from "@/lib/site";
import { Button, Container } from "@/components/ui/primitives";
import { Wordmark } from "./Logo";
import { BackToTop, SpotlightWordmark, StudioClocks } from "./FooterParts";

const studios = [
  { city: "London", tz: "Europe/London" },
  { city: "Dubai", tz: "Asia/Dubai" },
  { city: "Karachi", tz: "Asia/Karachi" },
];

/** Small brand glyphs (lucide no longer ships brand icons). */
const socialIcons: Record<string, React.ReactNode> = {
  LinkedIn: <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />,
  GitHub: <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57l-.01-2.04c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3" />,
  Dribbble: <path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm7.93 5.53a10.2 10.2 0 0 1 2.3 6.37c-.34-.07-3.71-.75-7.1-.33-.08-.19-.15-.38-.24-.57-.22-.52-.46-1.04-.71-1.55 3.76-1.53 5.47-3.73 5.75-3.92zM12 1.77c2.6 0 4.98.97 6.79 2.58-.22.31-1.79 2.4-5.45 3.77A55.6 55.6 0 0 0 9.46 2.1 10.3 10.3 0 0 1 12 1.77zm-4.5 1.03a65.6 65.6 0 0 1 3.85 5.96c-4.84 1.29-9.11 1.27-9.57 1.26A10.3 10.3 0 0 1 7.5 2.8zM1.75 12.02v-.31c.45.01 5.46.07 10.62-1.47.3.58.58 1.17.84 1.76l-.4.12c-5.33 1.72-8.17 6.43-8.4 6.83a10.2 10.2 0 0 1-2.66-6.93zM12 22.25a10.2 10.2 0 0 1-6.28-2.16c.18-.37 2.29-4.44 8.18-6.5l.07-.02a42.6 42.6 0 0 1 2.19 7.78A10.2 10.2 0 0 1 12 22.25zm5.84-1.82a44.3 44.3 0 0 0-2-7.31c3.2-.51 6 .33 6.35.44a10.2 10.2 0 0 1-4.35 6.87z" />,
  X: <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z" />,
};

function FooterLink({ href, children, code }: { href: string; children: React.ReactNode; code?: string }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 py-1 text-white/65 transition-colors hover:text-white">
      {code && <span className="shrink-0 whitespace-nowrap font-mono text-[10px] text-white/30 transition-colors group-hover:text-red">{code}</span>}
      <span className="relative">
        {children}
        <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-red transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
      </span>
      <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 text-red opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
    </Link>
  );
}

export function Footer() {
  return (
    <footer className="noise relative isolate overflow-hidden bg-ink pt-20 sm:pt-28">
      {/* glowing top edge + ambient bloom */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red/70 to-transparent" />
      <div className="absolute left-1/2 top-0 -z-10 h-[28rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(163,20,31,0.35),transparent_65%)]" />
      <div className="grid-texture absolute inset-0 -z-20 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />

      <Container>
        {/* Contact band */}
        <div className="grid gap-12 border-b border-white/10 pb-16 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-20">
          <div>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-red" />
              </span>
              Taking on new projects
            </p>
            <h2 className="display mt-7 text-[clamp(2.6rem,6vw,5.5rem)]">
              Let&apos;s build what&apos;s <span className="serif-accent text-red">next.</span>
            </h2>
            <a
              href={`mailto:${site.email}`}
              className="group mt-8 inline-flex items-center gap-4 text-xl font-medium tracking-tight text-white/85 transition-colors hover:text-white sm:text-3xl"
            >
              <span className="relative">
                {site.email}
                <span className="absolute -bottom-1.5 left-0 h-[2px] w-full bg-white/15" />
                <span className="absolute -bottom-1.5 left-0 h-[2px] w-full origin-left scale-x-0 bg-red transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
              </span>
              <span className="btn-glass grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-all duration-500 group-hover:rotate-45 group-hover:btn-3d">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </a>
          </div>
          <div>
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">Our studios · local time</p>
            <StudioClocks studios={studios} />
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button href="/contact">Start a project</Button>
              <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="btn-glass rounded-full border px-5 py-3.5 text-sm text-white/75 hover:text-white">
                {site.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Links */}
        <div className="grid gap-12 py-16 lg:grid-cols-[1.25fr_2fr] lg:gap-20">
          <div>
            <Wordmark className="h-12 sm:h-14" />
            <p className="mt-6 max-w-sm leading-relaxed text-white/55">{site.tagline}</p>
            <p className="mt-3 text-sm text-white/35">{site.address}</p>
            <ul className="mt-8 flex gap-2.5" aria-label="Social">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="btn-glass grid h-11 w-11 place-items-center rounded-full border text-white/60 hover:-translate-y-1 hover:text-white hover:btn-3d"
                  >
                    <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="currentColor" aria-hidden>
                      {socialIcons[s.label]}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-10 sm:grid-cols-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">Company</p>
              <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-1">
                {mainNav.map((n) => (
                  <li key={n.href}><FooterLink href={n.href}>{n.label}</FooterLink></li>
                ))}
                <li><FooterLink href="/contact">Contact</FooterLink></li>
              </ul>
            </div>
            <div className="sm:col-span-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">Services</p>
              <ul className="mt-5 grid gap-2 text-sm min-[420px]:grid-cols-2 sm:gap-x-6">
                {categories.map((c) => (
                  <li key={c.slug}><FooterLink href={`/services/${c.slug}`} code={categoryCode(c.slug)}>{c.name}</FooterLink></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>

      <SpotlightWordmark text={site.shortName} />

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-xs text-white/40 sm:flex-row">
          <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span>© {site.copyrightYear} {site.legalName}. All rights reserved.</span>
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
          </p>
          <p className="hidden font-mono uppercase tracking-[0.18em] md:block">Designed &amp; engineered in-house</p>
          <BackToTop />
        </Container>
      </div>
    </footer>
  );
}
