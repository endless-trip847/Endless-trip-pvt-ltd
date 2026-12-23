/**
 * Server functions module.
 *
 * Routes call submitInquiry and recordSiteEvent. Rate limiting, Turnstile,
 * honeypot handling, mail delivery, and event logging stay inside this module.
 */

import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { isBotTrap } from "@/lib/inquiry";
import { allowInquiry } from "@/lib/inquiry-limit";
import { sendInquiryEmail } from "@/lib/inquiry-mail";
import {
  isSiteEventName,
  recordSiteEvent as writeSiteEvent,
  type SiteEventName,
} from "@/lib/site-events";
import { verifyTurnstile } from "@/lib/turnstile";

function requestIp(): string {
  const request = getRequest();
  return (
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

const inquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  destination: z.string().trim().max(100).optional().or(z.literal("")),
  travelers: z.coerce.number().int().min(1).max(50).optional(),
  budget: z.string().trim().max(50).optional().or(z.literal("")),
  travel_date: z.string().trim().max(40).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
  turnstileToken: z.string().max(2048).optional().or(z.literal("")),
  website: z.string().max(200).optional().or(z.literal("")),
});

const siteEventSchema = z.object({
  name: z.string(),
  path: z.string().max(120).optional(),
  query: z.string().max(80).optional(),
  destination: z.string().max(80).optional(),
  occasion: z.string().max(40).optional(),
  resultCount: z.number().optional(),
  source: z.string().max(40).optional(),
});

export const submitInquiry = createServerFn({ method: "POST" })
  .validator((d: unknown) => inquirySchema.parse(d))
  .handler(async ({ data }) => {
    if (isBotTrap(data.website)) {
      return { ok: true as const, emailed: false };
    }

    const ip = requestIp();
    if (!allowInquiry(ip)) {
      return { ok: false as const, error: "Please wait a few minutes before sending another request." };
    }

    const human = await verifyTurnstile(data.turnstileToken, ip);
    if (!human) {
      return { ok: false as const, error: "Please complete the spam check and try again." };
    }

    const payload = {
      name: data.name,
      email: data.email,
      phone: data.phone || "",
      destination: data.destination || "",
      travelers: data.travelers ?? 2,
      budget: data.budget || "",
      travel_date: data.travel_date || undefined,
      message: data.message || "",
    };

    if (!process.env.RESEND_API_KEY) {
      return { ok: true as const, emailed: false };
    }

    const mailed = await sendInquiryEmail(payload);
    if (!mailed.ok) {
      return { ok: true as const, emailed: false };
    }

    return { ok: true as const, emailed: true };
  });

export const recordSiteEvent = createServerFn({ method: "POST" })
  .validator((d: unknown) => siteEventSchema.parse(d))
  .handler(async ({ data }) => {
    if (!isSiteEventName(data.name)) {
      return { ok: false as const };
    }
    writeSiteEvent({
      name: data.name as SiteEventName,
      path: data.path,
      query: data.query,
      destination: data.destination,
      occasion: data.occasion,
      resultCount: data.resultCount,
      source: data.source,
    });
    return { ok: true as const };
  });
