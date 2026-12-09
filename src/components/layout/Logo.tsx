import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { site } from "@/lib/site";
import logoDark from "../../../public/brand/logo-dark.png";
import { AnimatedWordmark } from "./AnimatedWordmark";

/** The Multiverse Digital wordmark. Use `tone="dark"` on light backgrounds. */
export function Wordmark({ className, tone = "light", priority }: { className?: string; tone?: "light" | "dark"; priority?: boolean }) {
  if (tone === "light") return <AnimatedWordmark className={className} priority={priority} />;
  return (
    <Image
      src={logoDark}
      alt={site.name}
      priority={priority}
      sizes="(min-width: 640px) 360px, 200px"
      className={clsx("h-auto w-auto select-none", className)}
    />
  );
}

/** Brand mark derived from the logo: the swoosh and sparkles over the "V". */
export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <path d="M8 30 L17 14 L23 30 Q27 14 36 7" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 4 l1.3 3.2 3.2 1.3 -3.2 1.3 -1.3 3.2 -1.3 -3.2 -3.2 -1.3 3.2 -1.3z" fill="#d4202e" />
      <path d="M17.5 3 l.7 1.6 1.6 .7 -1.6 .7 -.7 1.6 -.7 -1.6 -1.6 -.7 1.6 -.7z" fill="currentColor" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="group flex items-center" aria-label={`${site.name} home`}>
      <Wordmark priority className="h-14 drop-shadow-[0_0_14px_rgba(212,32,46,0.35)] transition-[filter,transform] duration-500 group-hover:scale-[1.03] group-hover:drop-shadow-[0_0_20px_rgba(212,32,46,0.6)] sm:h-16 lg:h-[72px]" />
    </Link>
  );
}
