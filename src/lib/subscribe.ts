export type Subscription = {
  name: string;
  email: string;
  phone: string;
  /** Read the Privacy Policy and Terms. */
  agreeTerms: boolean;
  /** Consents to receive SMS. */
  agreeSms: boolean;
  /** Honeypot — must stay empty. */
  website?: string;
  /** When the form was opened (ms since epoch); very fast submissions are treated as bots. */
  startedAt?: number;
};

export function validateSubscription(s: Partial<Subscription>): Record<string, string> {
  const e: Record<string, string> = {};
  if (!s.name || s.name.trim().length < 2) e.name = "Please enter your name.";
  if (s.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email.trim())) e.email = "That email doesn't look right.";
  const digits = (s.phone ?? "").replace(/\D/g, "");
  if (!/^\+?[\d\s().-]+$/.test(s.phone?.trim() ?? "") || digits.length < 7 || digits.length > 15) e.phone = "Please enter a valid mobile number.";
  if (!s.agreeTerms) e.agreeTerms = "Please confirm you've read the Privacy Policy and Terms.";
  if (!s.agreeSms) e.agreeSms = "Please agree to receive text messages.";
  return e;
}
