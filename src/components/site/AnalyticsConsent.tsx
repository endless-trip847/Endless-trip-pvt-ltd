import { useEffect, useState } from "react";
import {
  readAnalyticsConsent,
  startAnalytics,
  writeAnalyticsConsent,
  type AnalyticsConsent as Consent,
} from "@/lib/analytics";

export function AnalyticsConsent() {
  const [consent, setConsent] = useState<Consent>("yes");

  useEffect(() => {
    startAnalytics();
    setConsent(readAnalyticsConsent());
  }, []);

  if (consent !== "unset") return null;
  if (!import.meta.env.VITE_POSTHOG_KEY || !import.meta.env.VITE_POSTHOG_HOST) return null;

  return (
    <div className="fixed inset-x-4 bottom-20 z-50 mx-auto max-w-xl rounded-2xl border border-border bg-ivory p-5 shadow-luxe md:bottom-6">
      <p className="text-sm leading-6 text-ink">
        We use analytics to see which countries people search for and which pages
        lead to an enquiry. You can decline and still use the site.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          className="inline-flex min-h-11 items-center rounded-full bg-teal px-5 py-2 text-sm font-medium text-cream"
          onClick={() => {
            writeAnalyticsConsent("yes");
            setConsent("yes");
          }}
        >
          Allow analytics
        </button>
        <button
          type="button"
          className="inline-flex min-h-11 items-center rounded-full border border-ink/20 px-5 py-2 text-sm font-medium text-ink"
          onClick={() => {
            writeAnalyticsConsent("no");
            setConsent("no");
          }}
        >
          Decline
        </button>
      </div>
    </div>
  );
}
