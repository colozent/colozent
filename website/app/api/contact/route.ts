import { NextResponse } from "next/server";

import type { ContactLead } from "@/lib/mail";
import {
  isMailConfigured,
  sendConfirmationEmail,
  sendLeadEmail,
} from "@/lib/mail";

export const runtime = "nodejs";

/** Tiny in-memory guard: max 5 submissions per IP per 10 minutes. */
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((time) => now - time < 600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

function validate(body: Record<string, unknown>): ContactLead | string {
  const name = String(body.name || "").trim();
  const phone = String(body.phone || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const message = String(body.message || "").trim();

  if (name.length < 2 || name.length > 80) return "Please enter your name.";
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15)
    return "Enter a valid phone number.";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email))
    return "Enter a valid email address.";
  if (message.length < 10 || message.length > 1000)
    return "Message must be 10–1000 characters.";
  return { email, message, name, phone };
}

export async function POST(request: Request) {
  if (!isMailConfigured()) {
    return NextResponse.json(
      {
        message:
          "Mail service is not configured on this server. Please add the SMTP environment variables and try again.",
      },
      { status: 503 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { message: "Invalid submission. Please try again." },
      { status: 400 },
    );
  }

  // Honeypot: bots fill the hidden field; humans never see it.
  if (String(body.website || "")) {
    return NextResponse.json({ message: "Thanks. We will be in touch." });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { message: "Too many submissions. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  const lead = validate(body);
  if (typeof lead === "string") {
    return NextResponse.json({ message: lead }, { status: 422 });
  }

  try {
    await sendLeadEmail(lead);
  } catch (error) {
    console.error("[contact] lead mail failed:", error);
    return NextResponse.json(
      {
        message:
          "Our mail server could not be reached right now. Please try again in a minute, or WhatsApp / call us — +91 90196 77359.",
      },
      { status: 502 },
    );
  }

  // The lead already reached sales@ — the visitor's confirmation is sent
  // in the background so the form answers fast and never duplicates leads.
  void sendConfirmationEmail(lead).catch((error) => {
    console.error("[contact] confirmation mail failed:", error);
  });

  return NextResponse.json({
    message:
      "Thanks! Your enquiry is with our team — a confirmation mail is on its way to you.",
  });
}
