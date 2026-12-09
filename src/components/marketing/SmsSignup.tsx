"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2, X } from "lucide-react";
import clsx from "clsx";
import { site } from "@/lib/site";
import { validateSubscription, type Subscription } from "@/lib/subscribe";
import { getLenis } from "@/components/motion/ScrollAnimations";

const KEY = "mv-sms-offer";
const offer = site.smsOffer;
/** Pages where the popup would get in the way. */
const QUIET = ["/contact", "/privacy", "/terms"];

const input =
  "mt-2 w-full rounded-xl border bg-white/[0.04] px-4 py-3 text-white outline-none transition-colors placeholder:text-white/25 focus:border-red/70 focus:bg-white/[0.06]";

function snoozed() {
  try {
    const until = Number(localStorage.getItem(KEY) ?? 0);
    return until > Date.now();
  } catch {
    return false;
  }
}

function snooze(days: number) {
  try {
    localStorage.setItem(KEY, String(Date.now() + days * 864e5));
  } catch {
    /* private mode */
  }
}

function Checkbox({ id, checked, onChange, error, children }: { id: string; checked: boolean; onChange: (v: boolean) => void; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer gap-3 text-[14px] leading-relaxed text-white/65">
        <span className="relative mt-0.5 shrink-0">
          <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
          <span
            className={clsx(
              "grid h-[22px] w-[22px] place-items-center rounded-md border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-red/60",
              checked ? "border-red bg-red" : error ? "border-red/70 bg-white/[0.04]" : "border-white/25 bg-white/[0.04]",
            )}
          >
            {checked && <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />}
          </span>
        </span>
        <span>{children}</span>
      </label>
      {error && <p className="ml-[34px] mt-1 text-xs text-red-soft">{error}</p>}
    </div>
  );
}

/** Timed SMS signup offer. Opens once per visit window, closes on Esc / backdrop / ×, remembers dismissal. */
export function SmsSignup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState<Subscription>({ name: "", email: "", phone: "", agreeTerms: false, agreeSms: false, website: "" });
  const startedAt = useRef(0);
  const dialog = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const set = <K extends keyof Subscription>(k: K, v: Subscription[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => {
      if (!e[k]) return e;
      const next = { ...e };
      delete next[k];
      return next;
    });
  };

  const done = useRef(false);
  const close = useCallback(() => {
    setOpen(false);
    // Subscribers aren't asked again for six months; everyone else after `snoozeDays`.
    snooze(done.current ? 180 : offer.snoozeDays);
  }, []);

  // Show after a delay or once the visitor is halfway down the page, whichever comes first.
  useEffect(() => {
    if (!offer.enabled || QUIET.includes(pathname) || snoozed()) return;
    const show = () => {
      if (snoozed()) return;
      lastFocus.current = document.activeElement as HTMLElement | null;
      startedAt.current = Date.now();
      setOpen(true);
      cleanup();
    };
    const timer = window.setTimeout(show, offer.delayMs);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max > 0.5) show();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    function cleanup() {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    }
    return cleanup;
  }, [pathname]);

  // While open: pause smooth scroll, focus the first field, trap Tab, close on Esc.
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const t = window.setTimeout(() => dialog.current?.querySelector<HTMLElement>("input:not([tabindex='-1'])")?.focus(), 350);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab" || !dialog.current) return;
      const items = [...dialog.current.querySelectorAll<HTMLElement>("a[href],button,input:not([tabindex='-1']),[tabindex]:not([tabindex='-1'])")].filter((el) => !el.hasAttribute("disabled"));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prevOverflow;
      lenis?.start();
      lastFocus.current?.focus?.();
    };
  }, [open, close]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validateSubscription(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...form, startedAt: startedAt.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        done.current = true;
        setStatus("done");
      }
      else {
        if (data.errors) setErrors(data.errors);
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center overflow-y-auto p-3 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          data-lenis-prevent
        >
          <button type="button" aria-label="Close" tabIndex={-1} onClick={close} className="absolute inset-0 cursor-default bg-black/70 backdrop-blur-sm" />

          <motion.div
            ref={dialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby="sms-title"
            className="relative my-auto w-full max-w-[620px] overflow-hidden rounded-[28px] border border-white/10 bg-[#120809] shadow-[0_60px_140px_-30px_rgba(0,0,0,0.95),0_0_0_1px_rgba(212,32,46,0.15)]"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* top accent + glow */}
            <span className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-red-deep via-red to-[#ff7a45]" />
            <span className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-red/25 blur-3xl" />

            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="btn-glass absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border text-white/80 hover:text-white sm:right-5 sm:top-5"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative px-6 pb-7 pt-9 sm:px-10 sm:pb-10 sm:pt-11">
              {status === "done" ? (
                <div className="py-10 text-center">
                  <motion.span
                    className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-red to-red-deep shadow-[0_20px_50px_-15px_rgba(212,32,46,0.9)]"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 16 }}
                  >
                    <Check className="h-8 w-8 text-white" strokeWidth={3} />
                  </motion.span>
                  <h2 id="sms-title" className="mt-6 text-3xl font-semibold tracking-tight">You&apos;re in!</h2>
                  <p className="mx-auto mt-3 max-w-sm text-white/60">Thanks, {form.name.split(" ")[0]}. Watch your phone for your discount code and our next update.</p>
                  <button type="button" onClick={close} className="btn-3d mt-8 inline-flex rounded-full px-7 py-3 font-medium text-white">
                    Back to the site
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <p className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.22em] text-red-soft">
                    <span className="h-px w-8 bg-gradient-to-r from-red to-[#ff7a45]" /> {offer.eyebrow}
                  </p>
                  <h2 id="sms-title" className="mt-5 pr-12 text-[clamp(1.9rem,5vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
                    {offer.title}
                    <span className="serif-accent text-ember mt-1 block text-[0.85em]">{offer.highlight}</span>
                  </h2>
                  <p className="mt-4 text-white/60">{offer.body}</p>

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <label className="block text-sm font-medium text-white/85">
                      Name <span className="text-red">*</span>
                      <input
                        className={clsx(input, errors.name ? "border-red/70" : "border-white/12")}
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => set("name", e.target.value)}
                        aria-invalid={!!errors.name}
                      />
                      {errors.name && <span className="mt-1 block text-xs font-normal text-red-soft">{errors.name}</span>}
                    </label>
                    <label className="block text-sm font-medium text-white/85">
                      Email <span className="font-normal text-white/40">(optional)</span>
                      <input
                        type="email"
                        className={clsx(input, errors.email ? "border-red/70" : "border-white/12")}
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => set("email", e.target.value)}
                        aria-invalid={!!errors.email}
                      />
                      {errors.email && <span className="mt-1 block text-xs font-normal text-red-soft">{errors.email}</span>}
                    </label>
                  </div>
                  <label className="mt-5 block text-sm font-medium text-white/85">
                    Mobile number <span className="text-red">*</span>
                    <input
                      type="tel"
                      inputMode="tel"
                      className={clsx(input, errors.phone ? "border-red/70" : "border-white/12")}
                      autoComplete="tel"
                      placeholder="+1 555 010 2040"
                      value={form.phone}
                      onChange={(e) => set("phone", e.target.value)}
                      aria-invalid={!!errors.phone}
                    />
                    {errors.phone && <span className="mt-1 block text-xs font-normal text-red-soft">{errors.phone}</span>}
                  </label>

                  {/* honeypot: hidden from people, tempting for bots */}
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden
                    className="absolute -left-[9999px] h-0 w-0 opacity-0"
                    value={form.website}
                    onChange={(e) => set("website", e.target.value)}
                  />

                  <div className="mt-6 space-y-4">
                    <Checkbox id="sms-terms" checked={form.agreeTerms} onChange={(v) => set("agreeTerms", v)} error={errors.agreeTerms}>
                      I have read the{" "}
                      <Link href="/privacy" target="_blank" className="text-red-soft underline underline-offset-4 hover:text-white">Privacy Policy</Link> and{" "}
                      <Link href="/terms" target="_blank" className="text-red-soft underline underline-offset-4 hover:text-white">Terms &amp; Conditions</Link>.
                    </Checkbox>
                    <Checkbox id="sms-consent" checked={form.agreeSms} onChange={(v) => set("agreeSms", v)} error={errors.agreeSms}>
                      By submitting this form and signing up for texts, you consent to receive marketing messages from {site.legalName} at
                      the number provided, including messages sent by autodialer. Consent is not a condition of purchase. Message &amp; data
                      rates may apply. Message frequency varies. Unsubscribe at any time by replying STOP. Reply HELP for help.
                    </Checkbox>
                  </div>

                  {status === "error" && !Object.keys(errors).length && (
                    <p className="mt-5 rounded-xl border border-red/40 bg-red/10 px-4 py-3 text-sm text-white/80">Something went wrong. Please try again in a moment.</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-3d mt-7 flex w-full items-center justify-center gap-2 rounded-full py-4 text-[17px] font-semibold text-white disabled:opacity-70"
                  >
                    {status === "sending" ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
                    {status === "sending" ? "Signing you up…" : "Subscribe now"}
                  </button>
                  <button type="button" onClick={close} className="mx-auto mt-4 block text-sm text-white/40 hover:text-white/70">
                    No thanks
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
