import { NextResponse } from "next/server";
import { validateSubscription, type Subscription } from "@/lib/subscribe";

/**
 * SMS / offer signups. Set SUBSCRIBE_WEBHOOK_URL (or reuse CONTACT_WEBHOOK_URL) to forward them to
 * your SMS platform, CRM or Zapier; without one, signups are logged on the server.
 */
export async function POST(req: Request) {
  let body: Partial<Subscription>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }
  // Bots: filled the hidden field or submitted faster than a person can.
  if (body.website || (body.startedAt && Date.now() - Number(body.startedAt) < 2500)) return NextResponse.json({ ok: true });

  const errors = validateSubscription(body);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const signup = {
    name: body.name!.trim(),
    email: String(body.email ?? "").trim(),
    phone: body.phone!.trim(),
    consent: { terms: true, sms: true, at: new Date().toISOString() },
    source: "website-popup",
  };

  const hook = process.env.SUBSCRIBE_WEBHOOK_URL ?? process.env.CONTACT_WEBHOOK_URL;
  if (hook) {
    const res = await fetch(hook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ type: "sms-signup", ...signup }) });
    if (!res.ok) return NextResponse.json({ ok: false, error: "Could not sign you up right now. Please try again." }, { status: 502 });
  } else {
    console.info("[subscribe] new signup", signup);
  }
  return NextResponse.json({ ok: true });
}
