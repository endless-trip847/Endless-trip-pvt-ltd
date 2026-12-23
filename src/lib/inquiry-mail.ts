/**
 * Inquiry mail module.
 *
 * Callers pass a validated inquiry payload. Recipient, subject, body, and the
 * Resend request stay inside this module.
 */

import type { InquiryPayload } from "@/lib/inquiry";
import { SITE } from "@/lib/site";

export function inquiryEmailSubject(payload: InquiryPayload): string {
  const where = payload.destination || "open brief";
  return `Endless Trips inquiry: ${payload.name} · ${where}`;
}

export function inquiryEmailText(payload: InquiryPayload): string {
  return [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    payload.phone ? `Phone: ${payload.phone}` : null,
    payload.destination ? `Destination: ${payload.destination}` : null,
    payload.travelers ? `Travellers: ${payload.travelers}` : null,
    payload.travel_date ? `Travel date: ${payload.travel_date}` : null,
    payload.budget ? `Dates: ${payload.budget}` : null,
    "",
    payload.message || "",
  ]
    .filter((line) => line !== null)
    .join("\n");
}

export async function sendInquiryEmail(
  payload: InquiryPayload,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { ok: false, error: "Could not send this request. Please try WhatsApp." };
  }

  const to = process.env.INQUIRY_TO_EMAIL || SITE.email;
  const from = process.env.INQUIRY_FROM_EMAIL || `Endless Trips <${SITE.email}>`;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: payload.email,
      subject: inquiryEmailSubject(payload),
      text: inquiryEmailText(payload),
    }),
  });

  if (!response.ok) {
    return { ok: false, error: "Could not send this request. Please try WhatsApp." };
  }

  return { ok: true };
}
