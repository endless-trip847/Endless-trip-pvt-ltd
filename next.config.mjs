const posthogHost = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();

/** @type {import('next').NextConfig} */
const nextConfig = {
  // PostHog reverse proxy, so ad blockers don't drop events
  async rewrites() {
    if (!posthogHost) return [];
    const assetHost = posthogHost.replace(".i.posthog.com", "-assets.i.posthog.com");
    return [
      {
        source: "/et-ph/static/:path*",
        destination: `${assetHost}/static/:path*`,
      },
      {
        source: "/et-ph/array/:path*",
        destination: `${assetHost}/array/:path*`,
      },
      {
        source: "/et-ph/:path*",
        destination: `${posthogHost}/:path*`,
      },
    ];
  },
  // Required for PostHog's trailing slash API requests
  skipTrailingSlashRedirect: true,
  images: {
    domains: ["images.unsplash.com", "endlesstrips.in", "res.cloudinary.com"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "endlesstrips.in",
        pathname: "/uploads/**",
      },
    ],
  },
};

export default nextConfig;
