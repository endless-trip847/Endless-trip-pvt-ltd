"use client";

import NextError from "next/error";
import { useEffect } from "react";
import posthog from "posthog-js";

// Next.js catches render errors itself, so PostHog's exception autocapture never sees them
export default function GlobalError({ error }) {
  useEffect(() => {
    posthog.captureException(error);
  }, [error]);

  return (
    <html lang="en">
      <body>
        <NextError statusCode={0} />
      </body>
    </html>
  );
}
