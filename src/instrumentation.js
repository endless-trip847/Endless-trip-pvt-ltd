// posthog-node runs on the Node.js runtime only, so it is imported inside the runtime checks

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    // Creating the client starts capture of uncaught exceptions and unhandled rejections
    const { getPostHogClient } = await import("@/lib/posthog-server");
    getPostHogClient();
  }
}

// Next.js calls this when a Server Component, Route Handler or Server Action throws
export async function onRequestError(error, request, context) {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { getPostHogClient } = await import("@/lib/posthog-server");

    await getPostHogClient()
      ?.captureExceptionImmediate(error, {
        properties: {
          route_path: context.routePath,
          route_type: context.routeType,
          method: request.method,
        },
      })
      .catch(() => {});
  }
}
