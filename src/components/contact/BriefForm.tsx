"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import clsx from "clsx";
import { budgets, timelines, validateBrief, type Brief } from "@/lib/contact";

type Group = { name: string; services: string[] };

const steps = ["What you need", "Project details", "About you"] as const;

export function BriefForm({ groups }: { groups: Group[] }) {
  const params = useSearchParams();
  const pre = params.get("service");
  // Coming from a pricing card: note the chosen package in the brief.
  const pkg = params.get("package");
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [b, setB] = useState<Brief>({
    services: pre ? [pre] : [], budget: "", timeline: "", details: pkg ? `I'm interested in the ${pkg} package. ` : "", name: "", email: "", company: "", phone: "", website: "",
  });
  const set = <K extends keyof Brief>(k: K, v: Brief[K]) => setB((x) => ({ ...x, [k]: v }));
  const toggle = (s: string) => set("services", b.services.includes(s) ? b.services.filter((x) => x !== s) : [...b.services, s]);

  const stepFields: (keyof Brief)[][] = [["services"], ["details"], ["name", "email"]];
  const go = (d: number) => {
    if (d > 0) {
      const all = validateBrief(b);
      const errs = Object.fromEntries(Object.entries(all).filter(([k]) => stepFields[step].includes(k as keyof Brief)));
      setErrors(errs);
      if (Object.keys(errs).length) return;
    }
    setDir(d);
    setStep((s) => s + d);
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (step < 2) return go(1);
    const errs = validateBrief(b);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b) });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        if (json.errors) setErrors(json.errors);
        throw new Error(json.error);
      }
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="rounded-3xl border border-white/10 bg-ink-2/70 p-10 text-center backdrop-blur-xl sm:p-16">
        <span className="mx-auto grid h-16 w-16 place-items-center btn-3d rounded-full"><Check className="h-7 w-7" /></span>
        <h2 className="mt-8 text-4xl font-semibold tracking-[-0.04em]">Brief received.</h2>
        <p className="mx-auto mt-3 max-w-md text-white/60">Thanks, {b.name.split(" ")[0]}. A senior lead will review your project and reply to {b.email} within one business day.</p>
      </motion.div>
    );
  }

  const input = "w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-white placeholder:text-white/30 outline-none transition focus:border-red focus:bg-white/[0.05]";
  const err = (k: string) => errors[k] && <p className="mt-2 text-sm text-red-soft" role="alert">{errors[k]}</p>;

  return (
    <form onSubmit={submit} noValidate className="glass-anim rounded-3xl border border-white/10 bg-ink-2/70 p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-10">
      {/* progress */}
      <ol className="mb-10 grid grid-cols-3 gap-3">
        {steps.map((s, i) => (
          <li key={s}>
            <div className="h-1 overflow-hidden rounded-full bg-white/10">
              <motion.div className="h-full bg-red" initial={false} animate={{ width: i <= step ? "100%" : "0%" }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} />
            </div>
            <p className={clsx("mt-3 font-mono text-[10px] uppercase tracking-[0.18em] sm:text-[11px]", i <= step ? "text-white" : "text-white/35")}>
              {String(i + 1).padStart(2, "0")} · {s}
            </p>
          </li>
        ))}
      </ol>

      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" value={b.website} onChange={(e) => set("website", e.target.value)} aria-hidden />

      <div className="relative min-h-[26rem]">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={step}
            custom={dir}
            initial={{ opacity: 0, x: dir * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -40 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            {step === 0 && (
              <fieldset>
                <legend className="text-2xl font-semibold tracking-tight">Which services are you interested in?</legend>
                <p className="mt-1 text-sm text-white/50">Select all that apply.</p>
                <div className="mt-6 space-y-5">
                  {groups.map((g) => (
                    <div key={g.name}>
                      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">{g.name}</p>
                      <div className="flex flex-wrap gap-2">
                        {g.services.map((s) => {
                          const on = b.services.includes(s);
                          return (
                            <button
                              type="button"
                              key={s}
                              onClick={() => toggle(s)}
                              aria-pressed={on}
                              className={clsx("flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm transition", on ? "btn-3d text-white" : "border-white/10 text-white/65 hover:border-white/30 hover:text-white")}
                            >
                              {on && <Check className="h-3.5 w-3.5" />}
                              {s}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
                {err("services")}
              </fieldset>
            )}

            {step === 1 && (
              <div className="space-y-8">
                <fieldset>
                  <legend className="text-2xl font-semibold tracking-tight">Estimated budget</legend>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {budgets.map((x) => (
                      <button type="button" key={x} onClick={() => set("budget", x)} aria-pressed={b.budget === x} className={clsx("rounded-full border px-4 py-2 text-sm transition", b.budget === x ? "btn-3d" : "border-white/10 text-white/65 hover:text-white")}>{x}</button>
                    ))}
                  </div>
                </fieldset>
                <fieldset>
                  <legend className="text-2xl font-semibold tracking-tight">Timeline</legend>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {timelines.map((x) => (
                      <button type="button" key={x} onClick={() => set("timeline", x)} aria-pressed={b.timeline === x} className={clsx("rounded-full border px-4 py-2 text-sm transition", b.timeline === x ? "btn-3d" : "border-white/10 text-white/65 hover:text-white")}>{x}</button>
                    ))}
                  </div>
                </fieldset>
                <div>
                  <label htmlFor="details" className="text-2xl font-semibold tracking-tight">Tell us about the project</label>
                  <textarea id="details" rows={5} className={clsx(input, "mt-4 resize-none")} placeholder="What are you building, who is it for, and what does success look like?" value={b.details} onChange={(e) => set("details", e.target.value)} />
                  {err("details")}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <p className="text-2xl font-semibold tracking-tight">How can we reach you?</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {([
                    ["name", "Full name", "text", "name"],
                    ["email", "Work email", "email", "email"],
                    ["company", "Company (optional)", "text", "organization"],
                    ["phone", "Phone (optional)", "tel", "tel"],
                  ] as const).map(([k, label, type, ac]) => (
                    <div key={k}>
                      <label htmlFor={k} className="sr-only">{label}</label>
                      <input id={k} type={type} autoComplete={ac} placeholder={label} className={input} value={b[k]} onChange={(e) => set(k, e.target.value)} />
                      {err(k)}
                    </div>
                  ))}
                </div>
                <div className="mt-8 rounded-2xl border border-white/10 p-5 text-sm text-white/60">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">Your brief</p>
                  <p className="mt-2">{b.services.join(", ") || "—"}</p>
                  <p className="mt-1">{[b.budget, b.timeline].filter(Boolean).join(" · ") || "Budget & timeline open"}</p>
                </div>
                {status === "error" && <p className="mt-4 text-sm text-red-soft" role="alert">Something went wrong sending your brief. Please try again or email us directly.</p>}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">
        <button type="button" onClick={() => go(-1)} disabled={step === 0} className="flex items-center gap-2 text-sm text-white/60 transition hover:text-white disabled:invisible">
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
        <button type="submit" disabled={status === "sending"} className="flex items-center gap-2 btn-3d rounded-full px-7 py-3.5 text-sm font-medium disabled:opacity-60">
          {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {step < 2 ? "Continue" : status === "sending" ? "Sending" : "Send brief"}
          {step < 2 && <ArrowRight className="h-4 w-4" />}
        </button>
      </div>
    </form>
  );
}
