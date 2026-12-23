import { PostHog } from "posthog-node";

let posthogClient = null;
let hasWarnedMissingToken = false;

// Returns null when PostHog is not configured, so call with `posthog?.capture(...)`
// and `await posthog?.flush().catch(() => {})` before the route handler returns.
export function getPostHogClient() {
  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
  if (!token) {
    if (!hasWarnedMissingToken && process.env.NODE_ENV !== "production") {
      hasWarnedMissingToken = true;
      console.warn(
        "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is configured"
      );
    }
    return null;
  }

  if (!posthogClient) {
    posthogClient = new PostHog(token, {
      host: process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim(),
      flushAt: 1,
      flushInterval: 0,
      requestTimeout: 2000,
      fetchRetryCount: 0,
      enableExceptionAutocapture: true,
    });
  }

  return posthogClient;
}
