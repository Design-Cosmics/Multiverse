import type { ReactNode } from "react";
import clsx from "clsx";
import { Eyebrow } from "@/components/ui/primitives";
import { SplitHeading } from "@/components/ui/SplitHeading";

export function SectionHeading({
  eyebrow, index, lines, intro, light, className, aside,
}: {
  eyebrow: string; index?: string; lines: ReactNode[]; intro?: ReactNode; light?: boolean; className?: string; aside?: ReactNode;
}) {
  return (
    <div className={clsx("grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end", className)}>
      <div>
        <Eyebrow index={index} light={light}>{eyebrow}</Eyebrow>
        <SplitHeading lines={lines} className="mt-6 text-[clamp(2.4rem,5.4vw,5rem)]" />
      </div>
      {(intro || aside) && (
        <div data-reveal="up" className={clsx("max-w-md text-lg leading-relaxed", light ? "text-black/60" : "text-white/60")}>
          {intro}
          {aside}
        </div>
      )}
    </div>
  );
}
