import { Button, Container } from "@/components/ui/primitives";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { site } from "@/lib/site";

export function CTASection({
  title = ["Have something", <><span key="a" className="serif-accent">ambitious</span> in mind?</>],
  body = "Tell us what you're building. A senior lead replies within one business day with next steps, not a sales script.",
}: { title?: React.ReactNode[]; body?: string }) {
  return (
    <section className="relative overflow-hidden bg-ink py-10 sm:py-16">
      <Container>
        <div data-depth className="glass-anim noise relative isolate overflow-hidden rounded-[2rem] border border-red/20 bg-gradient-to-br from-[#3d0a11] via-[#1e070a] to-ink px-6 py-20 sm:px-14 sm:py-28">
          <div className="grid-texture absolute inset-0 -z-10 opacity-50" />
          <div className="absolute -right-40 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full border-[60px] border-red/10" data-parallax="0.2" />
          <div className="absolute -bottom-52 right-40 -z-10 h-[26rem] w-[26rem] rounded-full bg-red-deep/40 blur-3xl" />
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-red-soft" data-reveal="fade">Start a project</p>
          <SplitHeading lines={title} className="mt-6 max-w-4xl text-[clamp(2.6rem,7vw,6.5rem)] text-white [&_.serif-accent]:text-red-soft" />
          <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between" data-reveal="up">
            <p className="max-w-md text-lg text-white/70">{body}</p>
            <div className="flex flex-wrap gap-3">
              <Button href="/contact" variant="dark">Start your project</Button>
              <a href={`mailto:${site.email}`} className="inline-flex items-center rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white/85 transition hover:border-red hover:text-white">
                {site.email}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
