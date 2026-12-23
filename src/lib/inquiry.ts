/**
 * Inquiry module.
 *
 * The recommendation form hands raw field values here. Validation, date
 * labels, the stored message shape, and the WhatsApp handoff URL stay inside
 * this module.
 */

import { SITE } from "@/lib/site";

export type InquiryDraft = {
  name: string;
  email: string;
  phone: string;
  destination: string;
  travelers: number;
  vibe: string;
  occasion: string;
  startDate: string;
  endDate: string;
  timing: string;
  note: string;
  flexibleDates: boolean;
  defaultDestination?: string;
  website?: string;
};

export type InquiryPayload = {
  name: string;
  email: string;
  phone: string;
  destination: string;
  travelers: number;
  budget: string;
  travel_date?: string;
  message: string;
};

export type InquiryResult =
  | { ok: true; payload: InquiryPayload }
  | { ok: false; error: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isBotTrap(website: string | undefined): boolean {
  return Boolean(website && website.trim());
}

export function buildInquiry(draft: InquiryDraft): InquiryResult {
  if (isBotTrap(draft.website)) {
    return { ok: false, error: "Could not send this request. Please try WhatsApp." };
  }

  const name = draft.name.trim();
  const email = draft.email.trim();
  const phone = draft.phone.trim();

  if (name.length < 2 || name.length > 100) {
    return { ok: false, error: "Add your name so we know who to reply to." };
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 200) {
    return { ok: false, error: "Add a valid email address." };
  }
  if (phone.length > 30) {
    return { ok: false, error: "That WhatsApp number looks too long." };
  }
  if (!draft.vibe || !draft.occasion) {
    return { ok: false, error: "Choose a vibe and an occasion so we can recommend well." };
  }
  if (!draft.flexibleDates && !draft.startDate) {
    return { ok: false, error: "Add a start date, or mark the dates as flexible." };
  }
  if (draft.startDate && draft.endDate && draft.endDate < draft.startDate) {
    return { ok: false, error: "The return date should be after the start date." };
  }
  if (!Number.isInteger(draft.travelers) || draft.travelers < 1 || draft.travelers > 50) {
    return { ok: false, error: "Tell us how many people are travelling." };
  }

  const destination = draft.destination.trim() || draft.defaultDestination || "";
  const dateLabel = draft.flexibleDates
    ? draft.timing || "Flexible dates"
    : [draft.startDate, draft.endDate].filter(Boolean).join(" to ");

  return {
    ok: true,
    payload: {
      name,
      email,
      phone,
      destination,
      travelers: draft.travelers,
      budget: dateLabel.slice(0, 50),
      travel_date: draft.startDate || undefined,
      message: [
        `Vibe: ${draft.vibe}`,
        `Occasion: ${draft.occasion}`,
        `People: ${draft.travelers}`,
        `Dates: ${dateLabel}`,
        draft.timing && !draft.flexibleDates ? `When: ${draft.timing}` : null,
        destination ? `Where: ${destination}` : "Where: open to recommendations",
        draft.note ? `Note: ${draft.note}` : null,
      ]
        .filter(Boolean)
        .join("\n"),
    },
  };
}

export function inquiryWhatsAppText(payload: InquiryPayload): string {
  return [
    "Endless Trips enquiry",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    payload.phone ? `WhatsApp: ${payload.phone}` : null,
    "",
    payload.message,
  ]
    .filter((line) => line !== null)
    .join("\n");
}

export function inquiryWhatsAppHref(payload: InquiryPayload): string {
  return `${SITE.whatsappHref}?text=${encodeURIComponent(inquiryWhatsAppText(payload))}`;
}
