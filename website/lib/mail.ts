import path from "node:path";

import nodemailer, { type SendMailOptions } from "nodemailer";

import {
  BUSINESS_ADDRESS_LINES,
  GOOGLE_MAPS_LINK,
  SALES_EMAIL,
} from "@/content/site-contact";

const SITE_URL = (process.env.SITE_URL || "https://www.colozent.com").replace(
  /\/$/,
  "",
);
const WHATSAPP_HREF =
  "https://wa.me/919019677359?text=Hi%20Colozent!%20I%20just%20sent%20an%20enquiry%20from%20your%20website.";

export type ContactLead = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

export function isMailConfigured() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.SMTP_PORT,
  );
}

function transporter(port: number) {
  return nodemailer.createTransport({
    auth: {
      pass: process.env.SMTP_PASS,
      user: process.env.SMTP_USER,
    },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    socketTimeout: 12000,
  });
}

const NETWORK_ERRORS = new Set([
  "ECONNREFUSED",
  "ECONNRESET",
  "ETIMEDOUT",
  "ESOCKET",
  "EAI_AGAIN",
  "ENOTFOUND",
]);

/** Sends via the configured port; if the network blocks it, retries once
 *  on the alternate port (465 SSL <-> 587 STARTTLS). */
async function sendWithFallback(mail: SendMailOptions) {
  const configured = Number(process.env.SMTP_PORT || 465);
  const ports = configured === 465 ? [465, 587] : [configured, 465];
  let lastError: unknown;
  for (const port of ports) {
    try {
      return await transporter(port).sendMail(mail);
    } catch (error) {
      lastError = error;
      const code = (error as { code?: string }).code;
      if (!code || !NETWORK_ERRORS.has(code)) throw error;
      console.error(`[mail] port ${port} failed (${code}), trying fallback…`);
    }
  }
  throw lastError;
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const nl2br = (value: string) => escapeHtml(value).replace(/\n/g, "<br />");

/** The exact logo files the website uses, embedded so mails never depend
 *  on the public site being up (works in Gmail/Outlook via cid:). */
function brandAttachments() {
  const publicDir = path.join(process.cwd(), "public");
  return [
    {
      cid: "colozent-mark",
      filename: "logo-mark.png",
      path: path.join(publicDir, "logo-mark.png"),
    },
    {
      cid: "colozent-wordmark",
      filename: "logo-wordmark.png",
      path: path.join(publicDir, "logo-wordmark.png"),
    },
    {
      cid: "colozent-wordmark-white",
      filename: "logo-wordmark-white.png",
      path: path.join(publicDir, "logo-wordmark-white.png"),
    },
  ];
}

/** Branded shell shared by every outgoing mail: logo header + dark footer. */
function layout(intro: string, inner: string, cta: string, ctaHref: string) {
  return `<!doctype html>
<html>
  <body style="margin:0;padding:0;background:#f4f1f0;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f1f0;padding:28px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:24px;overflow:hidden;border:1px solid #eee6e2;">
            <tr>
              <td style="padding:28px 32px 20px;background:#ffffff;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td>
                      <table role="presentation" cellpadding="0" cellspacing="0"><tr>
                        <td style="padding-right:10px;">
                          <img src="cid:colozent-mark" alt="" width="38" height="40" style="display:block;height:40px;width:38px;" />
                        </td>
                        <td>
                          <img src="cid:colozent-wordmark" alt="Colozent" width="160" height="17" style="display:block;height:17px;width:160px;" />
                        </td>
                      </tr></table>
                    </td>
                    <td align="right" style="color:#a5988f;font-size:11px;letter-spacing:1px;text-transform:uppercase;">AI Voice Agents</td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr><td style="height:4px;background:linear-gradient(90deg,#d7141a,#ff6b3d 60%,#ffb800);font-size:0;line-height:0;">&nbsp;</td></tr>
            <tr>
              <td style="padding:28px 32px;color:#141011;">
                <p style="margin:0 0 16px;font-size:15px;line-height:24px;color:#4b4340;">${intro}</p>
                ${inner}
                <table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0 4px;">
                  <tr>
                    <td style="background:#d7141a;border-radius:999px;">
                      <a href="${ctaHref}" style="display:inline-block;padding:13px 26px;color:#ffffff;font-size:14px;font-weight:bold;text-decoration:none;">${cta}</a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="background:#141011;padding:24px 32px;color:#ffffff;">
                <img src="cid:colozent-wordmark-white" alt="Colozent" width="151" height="16" style="display:block;height:16px;width:151px;" />
                <p style="margin:10px 0 0;font-size:12px;line-height:20px;color:rgba(255,255,255,.78);">
                  ${BUSINESS_ADDRESS_LINES.map(escapeHtml).join(", ")}<br />
                  <a href="mailto:${SALES_EMAIL}" style="color:#ffffff;text-decoration:none;">${SALES_EMAIL}</a> ·
                  <a href="https://wa.me/919019677359" style="color:#ffffff;text-decoration:none;">+91 90196 77359</a><br />
                  <a href="${GOOGLE_MAPS_LINK}" style="color:#ffb800;text-decoration:none;">Get directions on Google Maps</a>
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

const fieldRow = (label: string, value: string) =>
  `<tr>
     <td style="padding:8px 12px 8px 0;font-size:12px;font-weight:bold;color:#a5988f;text-transform:uppercase;letter-spacing:1px;white-space:nowrap;vertical-align:top;">${escapeHtml(label)}</td>
     <td style="padding:8px 0;font-size:14px;line-height:22px;color:#141011;">${nl2br(value)}</td>
   </tr>`;

/** Lead notification → sales@colozent.com (Reply-To = the visitor). */
export async function sendLeadEmail(lead: ContactLead) {
  const receivedAt = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
  });
  const html = layout(
    `A new enquiry just arrived from the website. Reply to this mail to answer the customer directly.`,
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#faf7f5;border:1px solid #eee6e2;border-radius:16px;padding:6px 16px;">
       ${fieldRow("Name", lead.name)}
       ${fieldRow("Phone", lead.phone)}
       ${fieldRow("Email", lead.email)}
       ${fieldRow("Requirement", lead.message)}
       ${fieldRow("Received", receivedAt + " IST")}
     </table>`,
    "Reply to this lead",
    `mailto:${escapeHtml(lead.email)}?subject=${encodeURIComponent("Re: your enquiry to Colozent")}`,
  );
  const text = [
    "New website enquiry — Colozent",
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    `Email: ${lead.email}`,
    `Requirement: ${lead.message}`,
    `Received: ${receivedAt} IST`,
  ].join("\n");

  await sendWithFallback({
    attachments: brandAttachments(),
    from: `"Colozent Website" <${process.env.SMTP_USER}>`,
    html,
    replyTo: lead.email,
    subject: `New lead — ${lead.name} (${lead.phone})`,
    text,
    to: process.env.SALES_EMAIL || SALES_EMAIL,
  });
}

/** Branded confirmation → the visitor who submitted the form. */
export async function sendConfirmationEmail(lead: ContactLead) {
  const firstName = lead.name.trim().split(/\s+/)[0] || "there";
  const html = layout(
    `Hi ${escapeHtml(firstName)}, thank you for reaching out to Colozent. Your enquiry is now with our team — we will reply to <strong>${escapeHtml(lead.email)}</strong> or call <strong>${escapeHtml(lead.phone)}</strong> within one business day.`,
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#faf7f5;border:1px solid #eee6e2;border-radius:16px;padding:6px 16px;">
       ${fieldRow("What you sent", lead.message)}
     </table>
     <p style="margin:18px 0 0;font-size:14px;line-height:22px;color:#4b4340;">
       While we prepare your reply, hear the agent speak your industry's
       scripts in 8 Indian languages, or price your own configuration in
       rupees:
     </p>`,
    "Hear a live demo",
    `${SITE_URL}/demo`,
  );
  const text = [
    `Hi ${firstName},`,
    "Thanks for contacting Colozent. Your enquiry is with our team — we will reply within one business day.",
    `Your message: ${lead.message}`,
    `Demo: ${SITE_URL}/demo · Calculator: ${SITE_URL}/calculator · WhatsApp: +91 90196 77359`,
  ].join("\n");

  await sendWithFallback({
    attachments: brandAttachments(),
    from: `"Colozent" <${process.env.SMTP_USER}>`,
    html,
    replyTo: process.env.SALES_EMAIL || SALES_EMAIL,
    subject: "We received your enquiry — Colozent",
    text,
    to: lead.email,
  });
}

export { WHATSAPP_HREF };
