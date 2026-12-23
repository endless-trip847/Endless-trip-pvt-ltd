import { after } from "next/server";
import { SeverityNumber } from "@opentelemetry/api-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";

// Dedicated PostHog Logs exporter. Only lines sent through logToPostHog are exported;
// console output is left as it is, and no global logger provider is registered.

let loggerProvider = null;
let logger = null;
let hasWarnedMissingConfig = false;

function getLogger() {
  if (logger) return logger;

  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();
  if (!token || !host) {
    if (!hasWarnedMissingConfig && process.env.NODE_ENV !== "production") {
      hasWarnedMissingConfig = true;
      const missing = token
        ? "NEXT_PUBLIC_POSTHOG_HOST"
        : "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN";
      console.warn(
        `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`
      );
    }
    return null;
  }

  loggerProvider = new LoggerProvider({
    resource: resourceFromAttributes({ "service.name": "endless-trip" }),
    processors: [
      new BatchLogRecordProcessor({
        exporter: new OTLPLogExporter({
          url: `${host.replace(/\/+$/, "")}/i/v1/logs`,
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          timeoutMillis: 2000,
        }),
      }),
    ],
  });
  logger = loggerProvider.getLogger("endless-trip");

  return logger;
}

// Call from a route handler. Never pass request bodies, user data or error messages.
export function logToPostHog(severityText, body, attributes) {
  try {
    const posthogLogger = getLogger();
    if (!posthogLogger) return;

    posthogLogger.emit({
      severityNumber: SeverityNumber[severityText],
      severityText,
      body,
      attributes,
    });

    // Send after the response, so delivery never delays the request
    after(() => loggerProvider.forceFlush().catch(() => {}));
  } catch {
    // Logging must never break the request
  }
}
