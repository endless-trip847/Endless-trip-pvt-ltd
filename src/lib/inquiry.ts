/**
 * Inquiry module.
 *
 * The recommendation form hands raw field values here. Validation, date
 * labels, and the stored message shape stay inside this module.
 */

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

export function buildInquiry(draft: InquiryDraft): InquiryResult {
  if (!draft.vibe || !draft.occasion) {
    return { ok: false, error: "Choose a vibe and an occasion so we can recommend well." };
  }
  if (!draft.flexibleDates && !draft.startDate) {
    return { ok: false, error: "Add a start date, or mark the dates as flexible." };
  }
  if (draft.startDate && draft.endDate && draft.endDate < draft.startDate) {
    return { ok: false, error: "The return date should be after the start date." };
  }

  const destination = draft.destination.trim() || draft.defaultDestination || "";
  const dateLabel = draft.flexibleDates
    ? draft.timing || "Flexible dates"
    : [draft.startDate, draft.endDate].filter(Boolean).join(" to ");

  return {
    ok: true,
    payload: {
      name: draft.name,
      email: draft.email,
      phone: draft.phone,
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
