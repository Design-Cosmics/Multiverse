"use client";

import { useSyncExternalStore } from "react";
import { Container } from "@/components/ui/primitives";
import { useQuality } from "@/components/three/core/quality";
import { ServicesShowcase, type ShowcaseCategory } from "./ServicesShowcase";
import { ServicesJourney } from "./ServicesJourney";

const query = "(min-width: 1024px)";
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(query);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

/** Desktop with 3D: the pinned scroll journey. Everyone else: the interactive list. */
export function ServicesExperience({ categories }: { categories: ShowcaseCategory[] }) {
  const quality = useQuality();
  const desktop = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
  if (desktop && quality !== "off") return <ServicesJourney categories={categories} quality={quality} />;
  return (
    <Container>
      <ServicesShowcase categories={categories} />
    </Container>
  );
}
