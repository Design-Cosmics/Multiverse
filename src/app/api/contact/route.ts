import { NextResponse } from "next/server";
import { validateBrief, type Brief } from "@/lib/contact";

/**
 * Receives project briefs. Set CONTACT_WEBHOOK_URL (Slack, Zapier, n8n, CRM…) to forward submissions;
 * without it, submissions are logged on the server.
 */
export async function POST(req: Request) {
  let body: Partial<Brief>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }
  if (body.website) return NextResponse.json({ ok: true }); // bot — pretend success

  const errors = validateBrief(body);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const brief = {
    services: body.services!.slice(0, 40).map(String),
    budget: String(body.budget ?? ""),
    timeline: String(body.timeline ?? ""),
    details: body.details!.trim(),
    name: body.name!.trim(),
    email: body.email!.trim(),
    company: String(body.company ?? "").trim(),
    phone: String(body.phone ?? "").trim(),
    receivedAt: new Date().toISOString(),
  };

  const hook = process.env.CONTACT_WEBHOOK_URL;
  if (hook) {
    const res = await fetch(hook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(brief) });
    if (!res.ok) return NextResponse.json({ ok: false, error: "Could not deliver your message. Please email us." }, { status: 502 });
  } else {
    console.info("[contact] new brief", brief);
  }
  return NextResponse.json({ ok: true });
}
