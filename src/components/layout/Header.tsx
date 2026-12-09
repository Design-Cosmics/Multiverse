"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight, Menu, Plus, X } from "lucide-react";
import clsx from "clsx";
import { Logo } from "./Logo";
import { RollText } from "@/components/ui/RollText";
import { NavPreview } from "./NavPreview";
import { mainNav } from "@/lib/site";

export type NavCategory = {
  slug: string;
  code: string;
  name: string;
  tagline: string;
  services: { slug: string; name: string }[];
};

export function Header({ categories }: { categories: NavCategory[] }) {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  /** Nav item under the pointer; a highlight glides between items. */
  const [hovered, setHovered] = useState<string | null>(null);
  const [preview, setPreview] = useState({ x: 0, dir: 1 });
  const navRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(categories[0]?.slug);
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 300 && y > prev && !mega);
  });

  // Close menus when the route changes (state-during-render pattern, no effect needed).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMega(false);
    setMobile(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const activeCat = categories.find((c) => c.slug === active) ?? categories[0];

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50"
        onMouseLeave={() => setMega(false)}
      >
        <div className="mx-auto max-w-[1400px] px-3 pt-3 sm:px-6">
          <div
            className={clsx(
              "relative flex h-[72px] items-center justify-between rounded-2xl px-4 transition-all duration-500 sm:h-20 sm:px-6",
              scrolled || mega ? "glass !bg-ink/80 backdrop-blur-xl backdrop-saturate-150 shadow-2xl shadow-black/40" : "border border-transparent",
            )}
          >
            {/* reading progress */}
            <span aria-hidden className={clsx("pointer-events-none absolute inset-x-5 bottom-0 h-px overflow-hidden transition-opacity duration-500", scrolled ? "opacity-100" : "opacity-0")}>
              <motion.span style={{ scaleX: scrollYProgress }} className="block h-full origin-left bg-gradient-to-r from-red-deep via-red to-[#ff7a45] shadow-[0_0_10px_rgba(232,48,61,0.9)]" />
            </span>
            <Logo />
            <nav
              ref={navRef}
              aria-label="Main"
              onMouseLeave={() => setHovered(null)}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
              }}
              className="group/nav relative hidden items-center gap-0.5 rounded-full border border-white/[0.09] bg-white/[0.035] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_10px_30px_-12px_rgba(0,0,0,0.7)] backdrop-blur-md lg:flex"
            >
              {/* soft red light that follows the cursor inside the capsule */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover/nav:opacity-100 [background:radial-gradient(110px_circle_at_var(--mx,50%)_var(--my,50%),rgba(232,48,61,0.28),transparent_70%)]"
              />
              {mainNav.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                const isServices = item.href === "/services";
                const isHovered = hovered === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget;
                      const x = el.offsetLeft + el.offsetWidth / 2;
                      setPreview((p) => ({ x, dir: x >= p.x ? 1 : -1 }));
                      setMega(isServices);
                      setHovered(item.href);
                    }}
                    onFocus={() => {
                      setMega(isServices);
                      setHovered(item.href);
                    }}
                    aria-expanded={isServices ? mega : undefined}
                    aria-current={isActive ? "page" : undefined}
                    className={clsx(
                      "group relative isolate flex items-center whitespace-nowrap rounded-full px-2.5 py-2 text-[14px] font-medium tracking-[-0.01em] transition-colors duration-300 xl:px-4 xl:text-[15px]",
                      isActive || isHovered ? "text-white" : "text-white/75",
                    )}
                  >
                    {/* glides to whichever item is hovered */}
                    {isHovered && !isActive && (
                      <motion.span
                        layoutId="nav-hover"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-white/[0.08] ring-1 ring-white/10"
                      />
                    )}
                    {/* current page: red glass pill with a glowing dot */}
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-gradient-to-b from-red/45 to-red-deep/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_6px_20px_-6px_rgba(212,32,46,0.8)] ring-1 ring-red/50"
                      />
                    )}
                    <RollText text={item.label} stagger={14} />
                    {isServices && <Plus className={clsx("ml-1 inline h-3.5 w-3.5 transition-transform duration-300", mega && "rotate-45")} />}
                    {isActive && (
                      <span className="absolute -bottom-[5px] left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-red shadow-[0_0_8px_2px_rgba(232,48,61,0.9)]" />
                    )}
                  </Link>
                );
              })}
              <NavPreview href={mega ? null : hovered} x={preview.x} dir={preview.dir} />
            </nav>
            <div className="flex items-center gap-2">
              <Link
                href="/contact"
                className="cta-ring group inline-flex transition-transform duration-300 hover:scale-[1.04]"
              >
                <span className="cta-glow inline-flex items-center gap-2 whitespace-nowrap rounded-full py-1.5 pl-4 pr-1.5 text-[13px] font-semibold sm:gap-2.5 sm:pl-5 sm:text-sm">
                  {/* full label where there is room; "Start" on small phones and on the crowded 1024–1279px range */}
                  <span className="hidden sm:inline-flex lg:hidden xl:inline-flex"><RollText text="Start a project" /></span>
                  <span className="inline-flex sm:hidden lg:inline-flex xl:hidden"><RollText text="Start" /></span>
                  <span className="relative grid h-8 w-8 place-items-center overflow-hidden rounded-full bg-white text-red shadow-[0_2px_8px_rgba(0,0,0,0.3)] sm:h-9 sm:w-9">
                    {/* arrow flies out top-right, a new one flies in from bottom-left */}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-5 group-hover:-translate-y-5" strokeWidth={2.5} />
                    <ArrowUpRight className="absolute h-4 w-4 -translate-x-5 translate-y-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:translate-y-0" strokeWidth={2.5} />
                  </span>
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobile(true)}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mega && activeCat && (
              <motion.div
                initial={{ opacity: 0, y: -12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="glass mt-2 hidden overflow-hidden rounded-2xl !bg-ink shadow-2xl shadow-black/60 lg:block"
              >
                <div className="grid grid-cols-[280px_1fr_300px]">
                  <ul className="border-r border-white/10 p-3">
                    {categories.map((c) => (
                      <li key={c.slug}>
                        <Link
                          href={`/services/${c.slug}`}
                          onMouseEnter={() => setActive(c.slug)}
                          onFocus={() => setActive(c.slug)}
                          className={clsx(
                            "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                            active === c.slug ? "bg-white/[0.07] text-white" : "text-white/75 hover:text-white",
                          )}
                        >
                          <span className={clsx("font-mono text-[11px]", active === c.slug ? "text-red" : "text-white/30")}>{c.code}</span>
                          {c.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="p-8">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeCat.slug}
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -12 }}
                        transition={{ duration: 0.25 }}
                      >
                        <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-red">{activeCat.code}</p>
                        <p className="mt-2 text-2xl font-semibold tracking-tight">{activeCat.name}</p>
                        <p className="mt-1 text-sm text-white/65">{activeCat.tagline}</p>
                        <ul className="mt-6 grid grid-cols-2 gap-1">
                          {activeCat.services.map((s) => (
                            <li key={s.slug}>
                              <Link
                                href={`/services/${activeCat.slug}/${s.slug}`}
                                className="group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-white/75 hover:bg-white/[0.05] hover:text-white"
                              >
                                {s.name}
                                <ArrowUpRight className="h-4 w-4 opacity-0 transition group-hover:opacity-100" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                  <div className="relative m-3 overflow-hidden rounded-xl border border-red/25 bg-gradient-to-br from-[#4a0c14] via-[#2a080c] to-[#140507] p-6">
                    <div className="grid-texture absolute inset-0 opacity-60" />
                    <div className="relative flex h-full flex-col justify-between">
                      <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-white/80">Not sure where to start?</p>
                      <div>
                        <p className="text-xl font-semibold leading-tight">Book a free 30-minute discovery call.</p>
                        <Link href="/contact" className="mt-4 inline-flex items-center gap-2 btn-3d rounded-full px-4 py-2 text-sm font-medium text-white">
                          Talk to an expert <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ clipPath: "circle(0% at 95% 4%)" }}
            animate={{ clipPath: "circle(150% at 95% 4%)" }}
            exit={{ clipPath: "circle(0% at 95% 4%)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[60] overflow-y-auto bg-ink lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex h-[76px] items-center justify-between px-6">
              <Logo />
              <button onClick={() => setMobile(false)} className="grid h-11 w-11 place-items-center rounded-full border border-white/15" aria-label="Close menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            <MobileNav categories={categories} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MobileNav({ categories }: { categories: NavCategory[] }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <nav className="px-6 pb-12" aria-label="Mobile">
      <ul className="border-t border-white/10">
        {mainNav.map((item, i) => (
          <motion.li
            key={item.href}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.05 }}
            className="border-b border-white/10"
          >
            <Link href={item.href} className="flex items-center justify-between py-5 text-3xl font-semibold tracking-tight">
              {item.label}
              <ArrowUpRight className="h-6 w-6 text-red" />
            </Link>
            {item.href === "/services" && (
              <ul className="pb-4">
                {categories.map((c) => (
                  <li key={c.slug}>
                    <button
                      onClick={() => setOpen(open === c.slug ? null : c.slug)}
                      className="flex w-full items-center justify-between py-2.5 text-left text-white/80"
                      aria-expanded={open === c.slug}
                    >
                      <span><span className="mr-3 font-mono text-[11px] text-red">{c.code}</span>{c.name}</span>
                      <Plus className={clsx("h-4 w-4 transition-transform", open === c.slug && "rotate-45")} />
                    </button>
                    <AnimatePresence initial={false}>
                      {open === c.slug && (
                        <motion.ul initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden pl-9">
                          <li><Link href={`/services/${c.slug}`} className="block py-2 text-sm text-red">All {c.name}</Link></li>
                          {c.services.map((s) => (
                            <li key={s.slug}>
                              <Link href={`/services/${c.slug}/${s.slug}`} className="block py-2 text-sm text-white/75">{s.name}</Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                ))}
              </ul>
            )}
          </motion.li>
        ))}
      </ul>
      <Link href="/contact" className="cta-glow mt-8 flex items-center justify-center gap-2 rounded-full py-4 font-semibold">
        Start a project <ArrowUpRight className="h-4 w-4" />
      </Link>
    </nav>
  );
}
