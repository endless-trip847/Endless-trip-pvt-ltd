/**
 * Analytics module.
 *
 * Callers fire a named event. Consent, PostHog delivery, and the first-party
 * server log stay inside this module.
 */

import posthog from "posthog-js";
import { recordSiteEvent } from "@/lib/site.functions";
import type { SiteEvent, SiteEventName } from "@/lib/site-events";

const CONSENT_KEY = "et_analytics_consent";

export type AnalyticsConsent = "yes" | "no" | "unset";

let started = false;

export function readAnalyticsConsent(): AnalyticsConsent {
  if (typeof window === "undefined") return "unset";
  const value = window.localStorage.getItem(CONSENT_KEY);
  if (value === "yes" || value === "no") return value;
  return "unset";
}

export function writeAnalyticsConsent(value: "yes" | "no") {
  window.localStorage.setItem(CONSENT_KEY, value);
  if (value === "yes") {
    startAnalytics();
    return;
  }
  if (started) posthog.opt_out_capturing();
}

export function startAnalytics() {
  if (typeof window === "undefined") return;

  const key = import.meta.env.VITE_POSTHOG_KEY;
  const host = import.meta.env.VITE_POSTHOG_HOST;
  if (!key || !host) {
    reportMissingPostHogConfig(!key ? "VITE_POSTHOG_KEY" : "VITE_POSTHOG_HOST");
    return;
  }

  if (!started) {
    posthog.init(key, {
      api_host: host,
      defaults: "2026-08-30",
      capture_exceptions: true,
      opt_out_capturing_by_default: true,
      disable_session_recording: true,
    });
    started = true;
  }

  if (readAnalyticsConsent() === "yes") {
    posthog.opt_in_capturing();
  }
}

export function track(name: SiteEventName, props: Omit<SiteEvent, "name"> = {}) {
  const event: SiteEvent = { name, ...props };

  void recordSiteEvent({ data: event }).catch(() => undefined);

  if (readAnalyticsConsent() !== "yes") return;
  if (typeof window === "undefined") return;

  startAnalytics();
  if (!started) return;

  posthog.capture(name, {
    ...props,
    $current_url: window.location.href,
  });
}

function reportMissingPostHogConfig(variable: string) {
  const message = `${variable} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${variable} is configured`;
  if (import.meta.env.DEV) {
    throw new Error(message);
  }
}
