"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight, Menu, Plus, X } from "lucide-react";
import clsx from "clsx";
import { Logo } from "./Logo";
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
  const [active, setActive] = useState(categories[0]?.slug);
  const { scrollY } = useScroll();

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
              "flex h-[72px] items-center justify-between rounded-2xl px-4 transition-all duration-500 sm:h-20 sm:px-6",
              scrolled || mega ? "glass !bg-ink/80 backdrop-blur-xl backdrop-saturate-150 shadow-2xl shadow-black/40" : "border border-transparent",
            )}
          >
            <Logo />
            <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
              {mainNav.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                const isServices = item.href === "/services";
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onMouseEnter={() => setMega(isServices)}
                    onFocus={() => setMega(isServices)}
                    aria-expanded={isServices ? mega : undefined}
                    className={clsx(
                      "relative rounded-full px-4 py-2 text-sm transition-colors",
                      isActive ? "text-white" : "text-white/60 hover:text-white",
                    )}
                  >
                    {isActive && (
                      <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/[0.07]" />
                    )}
                    {item.label}
                    {isServices && <Plus className={clsx("ml-1 inline h-3 w-3 transition-transform", mega && "rotate-45")} />}
                  </Link>
                );
              })}
            </nav>
            <div className="flex items-center gap-2">
              <Link
                href="/contact"
                className="hidden items-center gap-2 btn-3d rounded-full px-5 py-2.5 text-sm font-medium text-white sm:inline-flex"
              >
                <span className="h-1.5 w-1.5 animate-pulse-red rounded-full bg-white" />
                Start a project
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
                            active === c.slug ? "bg-white/[0.07] text-white" : "text-white/60 hover:text-white",
                          )}
                        >
                          <span className={clsx("font-mono text-[10px]", active === c.slug ? "text-red" : "text-white/30")}>{c.code}</span>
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
                        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-red">{activeCat.code}</p>
                        <p className="mt-2 text-2xl font-semibold tracking-tight">{activeCat.name}</p>
                        <p className="mt-1 text-sm text-white/50">{activeCat.tagline}</p>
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
                      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/80">Not sure where to start?</p>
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
                      className="flex w-full items-center justify-between py-2.5 text-left text-white/70"
                      aria-expanded={open === c.slug}
                    >
                      <span><span className="mr-3 font-mono text-[10px] text-red">{c.code}</span>{c.name}</span>
                      <Plus className={clsx("h-4 w-4 transition-transform", open === c.slug && "rotate-45")} />
                    </button>
                    <AnimatePresence initial={false}>
                      {open === c.slug && (
                        <motion.ul initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden pl-9">
                          <li><Link href={`/services/${c.slug}`} className="block py-2 text-sm text-red">All {c.name}</Link></li>
                          {c.services.map((s) => (
                            <li key={s.slug}>
                              <Link href={`/services/${c.slug}/${s.slug}`} className="block py-2 text-sm text-white/60">{s.name}</Link>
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
      <Link href="/contact" className="mt-8 flex items-center justify-center gap-2 btn-3d rounded-full py-4 font-medium">
        Start a project <ArrowUpRight className="h-4 w-4" />
      </Link>
    </nav>
  );
}
