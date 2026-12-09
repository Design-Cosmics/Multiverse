import Link from "next/link";
import clsx from "clsx";

export type MarqueeItem = string | { label: string; href: string };

export function Marquee({
  items,
  light,
  reverse,
  accent,
  duration,
  className,
}: {
  items: MarqueeItem[];
  light?: boolean;
  /** Scroll right-to-left (default) or left-to-right. */
  reverse?: boolean;
  /** Adds a small red dot before each label. */
  accent?: boolean;
  /** Loop length in seconds (default 40). */
  duration?: number;
  className?: string;
}) {
  const row = [...items, ...items];
  const pill = clsx(
    "inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border px-5 py-2.5 text-sm transition-colors duration-300",
    light ? "border-black/10 bg-white text-black/70" : "border-white/10 bg-white/[0.03] text-white/80",
  );
  return (
    <div className={clsx("relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]", className)}>
      <div
        className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]"
        style={{
          ...(reverse ? { animationDirection: "reverse" } : null),
          ...(duration ? { animationDuration: `${duration}s` } : null),
        }}
      >
        {row.map((item, i) => {
          const hidden = i >= items.length;
          const label = typeof item === "string" ? item : item.label;
          const content = (
            <>
              {accent && <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-red shadow-[0_0_8px_var(--color-red)]" />}
              {label}
            </>
          );
          return typeof item === "string" ? (
            <span key={i} aria-hidden={hidden} className={pill}>
              {content}
            </span>
          ) : (
            <Link
              key={i}
              href={item.href}
              aria-hidden={hidden}
              tabIndex={hidden ? -1 : undefined}
              className={clsx(pill, "hover:border-red/50 hover:bg-red/10 hover:text-white")}
            >
              {content}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
