import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/primitives";
import { ReelsGallery } from "@/components/reels/ReelsGallery";

export const metadata: Metadata = {
  title: "Reels",
  description: "Short-form reels of our work: marketing campaigns, AI agents and mobile apps, in motion.",
  alternates: { canonical: "/reels" },
};

export default function ReelsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Reels", href: "/reels" }]}
        eyebrow="Reels"
        lines={["Our work,", <>in <span key="a" className="serif-accent text-red">motion.</span></>]}
        intro="Short reels from launches, campaigns, AI agents and apps we've built. Tap any reel to watch it full screen."
      />
      <section className="relative overflow-hidden bg-ink pb-28 sm:pb-36">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(142,15,26,0.25),transparent_65%)]" />
        <Container className="relative">
          <ReelsGallery />
        </Container>
      </section>
      <CTASection title={["Want reels", <><span key="a" className="serif-accent">like these</span>?</>]} body="We script, shoot, animate and edit short-form video that stops the scroll and moves the numbers." />
    </>
  );
}
