import clsx from "clsx";

/**
 * Text whose letters roll up one after another when the nearest `.group` ancestor is hovered:
 * each letter slides out the top while a copy slides in from below.
 */
export function RollText({ text, className, stagger = 18 }: { text: string; className?: string; stagger?: number }) {
  return (
    <span className={clsx("relative inline-flex overflow-hidden", className)}>
      <span className="sr-only">{text}</span>
      {[...text].map((ch, i) => (
        <span
          key={i}
          aria-hidden
          className="relative inline-block whitespace-pre transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
          style={{ transitionDelay: `${i * stagger}ms` }}
        >
          {ch}
          <span className="absolute left-0 top-full">{ch}</span>
        </span>
      ))}
    </span>
  );
}
