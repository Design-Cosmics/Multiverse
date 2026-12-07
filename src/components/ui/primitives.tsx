import Link from "next/link";
import clsx from "clsx";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={clsx("mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12", className)} {...props} />;
}

export function Eyebrow({ children, index, className, light }: { children: ReactNode; index?: string; className?: string; light?: boolean }) {
  return (
    <p
      data-reveal="fade"
      className={clsx(
        "flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em]",
        light ? "text-black/55" : "text-white/55",
        className,
      )}
    >
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-red" />
      {index && <span className="text-red">{index}</span>}
      {children}
    </p>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "light" | "dark";
  className?: string;
  arrow?: boolean;
};

export function Button({ href, children, variant = "primary", className, arrow = true }: ButtonProps) {
  const styles = {
    primary: "btn-3d text-white",
    ghost: "border border-white/15 text-white hover:border-white/40 hover:bg-white/5",
    light: "bg-white/90 text-ink hover:btn-3d hover:text-white",
    dark: "btn-3d text-white",
  }[variant];
  return (
    <Link
      href={href}
      className={clsx(
        "group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 text-sm font-medium transition-colors duration-300",
        styles,
        className,
      )}
    >
      <span>{children}</span>
      {arrow && (
        <span className="relative grid h-5 w-5 place-items-center overflow-hidden">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-5 group-hover:translate-x-5" />
          <ArrowUpRight className="absolute h-4 w-4 -translate-x-5 translate-y-5 transition-transform duration-500 ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0" />
        </span>
      )}
    </Link>
  );
}

export function Pill({ children, className, light }: { children: ReactNode; className?: string; light?: boolean }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider",
        light ? "border-black/10 text-black/60" : "border-white/10 text-white/60",
        className,
      )}
    >
      {children}
    </span>
  );
}
