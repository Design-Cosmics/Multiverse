export const budgets = ["< $10k", "$10k – $25k", "$25k – $75k", "$75k – $150k", "$150k+"] as const;
export const timelines = ["ASAP", "1–3 months", "3–6 months", "Flexible"] as const;

export type Brief = {
  services: string[];
  budget: string;
  timeline: string;
  details: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  /** Honeypot — must stay empty. */
  website?: string;
};

export function validateBrief(b: Partial<Brief>): Record<string, string> {
  const e: Record<string, string> = {};
  if (!b.services?.length) e.services = "Pick at least one service.";
  if (!b.details || b.details.trim().length < 20) e.details = "Tell us a little more (20+ characters).";
  if (!b.name || b.name.trim().length < 2) e.name = "Please enter your name.";
  if (!b.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email)) e.email = "Please enter a valid email.";
  if ((b.details?.length ?? 0) > 5000) e.details = "Please keep it under 5,000 characters.";
  return e;
}
