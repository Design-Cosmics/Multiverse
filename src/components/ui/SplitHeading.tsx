import type { ElementType, ReactNode } from "react";
import clsx from "clsx";

/** Headline revealed line by line by ScrollAnimations. Pass one node per visual line. */
export function SplitHeading({
  lines,
  as: Tag = "h2",
  className,
  delay,
}: {
  lines: ReactNode[];
  as?: ElementType;
  className?: string;
  delay?: number;
}) {
  return (
    <Tag data-split data-delay={delay} className={clsx("display", className)}>
      {lines.map((line, i) => (
        <span key={i} className="split-line">
          <span>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
