import clsx from "clsx";

export function Marquee({ items, light, className }: { items: string[]; light?: boolean; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={clsx("relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]", className)}>
      <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span
            key={i}
            aria-hidden={i >= items.length}
            className={clsx(
              "whitespace-nowrap rounded-full border px-5 py-2.5 text-sm",
              light ? "border-black/10 bg-white text-black/70" : "border-white/10 bg-white/[0.03] text-white/70",
            )}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
