import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { BriefForm } from "@/components/contact/BriefForm";
import { NetworkBackdrop } from "@/components/three/NetworkBackdrop";
import { Container } from "@/components/ui/primitives";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { categories } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Tell us what you need. A senior lead replies within one business day.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const groups = categories.map((c) => ({ name: c.name, services: c.services.map((s) => s.name) }));
  return (
    <section className="noise relative isolate overflow-hidden bg-ink pb-28 pt-40">
      <div className="grid-texture absolute inset-0 -z-20" />
      <NetworkBackdrop />
      <div className="absolute -left-40 top-20 -z-20 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(142,15,26,0.3),transparent_65%)]" />
      <Container className="grid gap-14 lg:grid-cols-[1fr_1.35fr]">
        <div>
          <p data-reveal="fade" className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-white/55">
            <span className="h-1.5 w-1.5 animate-pulse-red rounded-full bg-red" /> Accepting new projects
          </p>
          <SplitHeading as="h1" lines={["Tell us what", <>you <span className="serif-accent text-red">need.</span></>]} className="mt-6 text-[clamp(3rem,7vw,6.5rem)]" />
          <p data-reveal="up" className="mt-6 max-w-md text-lg text-white/60">
            Three quick steps. A senior lead — not a salesperson — reads every brief and replies within one business day.
          </p>
          <ul className="mt-12 space-y-5" data-reveal="up">
            {[
              [Mail, "Email", site.email, `mailto:${site.email}`],
              [Phone, "Phone", site.phone, `tel:${site.phone.replace(/[^+\d]/g, "")}`],
              [MapPin, "Studios", site.address, null],
              [Clock, "Response time", "Within 1 business day", null],
            ].map(([Icon, k, v, href]) => {
              const I = Icon as typeof Mail;
              return (
                <li key={k as string} className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10"><I className="h-4 w-4 text-red" /></span>
                  <span>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">{k as string}</span>
                    {href ? <a href={href as string} className="text-white/85 hover:text-red">{v as string}</a> : <span className="text-white/85">{v as string}</span>}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
        <div data-reveal="up">
          <Suspense fallback={<div className="min-h-[36rem] rounded-3xl border border-white/10 bg-ink-2" />}>
            <BriefForm groups={groups} />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
