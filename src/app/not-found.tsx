import { Button, Container } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <section className="relative isolate grid min-h-[80vh] place-items-center overflow-hidden bg-ink pt-32">
      <div className="grid-texture absolute inset-0 -z-10" />
      <Container className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-red">Error 404</p>
        <h1 className="display mt-6 text-[clamp(3rem,10vw,9rem)]">Lost in the <span className="serif-accent text-red">multiverse.</span></h1>
        <p className="mx-auto mt-6 max-w-md text-white/60">This page doesn&apos;t exist in any of our universes. Let&apos;s get you back on track.</p>
        <div className="mt-10 flex justify-center gap-3">
          <Button href="/">Back home</Button>
          <Button href="/services" variant="ghost">Browse services</Button>
        </div>
      </Container>
    </section>
  );
}
