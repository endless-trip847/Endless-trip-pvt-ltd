/**
 * Site event module.
 *
 * Callers record search and conversion events. Query trimming, allowed event
 * names, and the log line shape stay inside this module.
 */

export const SITE_EVENT_NAMES = [
  "search_performed",
  "enquiry_submitted",
  "whatsapp_clicked",
  "phone_clicked",
] as const;

export type SiteEventName = (typeof SITE_EVENT_NAMES)[number];

export type SiteEvent = {
  name: SiteEventName;
  path?: string;
  query?: string;
  destination?: string;
  occasion?: string;
  resultCount?: number;
  source?: string;
};

export function isSiteEventName(value: string): value is SiteEventName {
  return (SITE_EVENT_NAMES as readonly string[]).includes(value);
}

export function sanitizeSiteEvent(input: SiteEvent): SiteEvent {
  return {
    name: input.name,
    path: clip(input.path, 120),
    query: clip(input.query, 80),
    destination: clip(input.destination, 80),
    occasion: clip(input.occasion, 40),
    resultCount:
      typeof input.resultCount === "number" && Number.isFinite(input.resultCount)
        ? Math.max(0, Math.min(500, Math.round(input.resultCount)))
        : undefined,
    source: clip(input.source, 40),
  };
}

export function recordSiteEvent(event: SiteEvent): SiteEvent {
  const clean = sanitizeSiteEvent(event);
  console.info(
    JSON.stringify({
      type: "site_event",
      at: new Date().toISOString(),
      ...clean,
    }),
  );
  return clean;
}

function clip(value: string | undefined, max: number): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  return trimmed.slice(0, max);
}
