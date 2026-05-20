import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const BASE_URL = "https://endless-holidays.lovable.app";

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/about", changefreq: "monthly", priority: "0.7" },
          { path: "/destinations", changefreq: "weekly", priority: "0.8" },
          { path: "/packages", changefreq: "weekly", priority: "0.9" },
          { path: "/journal", changefreq: "weekly", priority: "0.7" },
          { path: "/contact", changefreq: "monthly", priority: "0.6" },
        ];

        const [pkgs, posts] = await Promise.all([
          supabaseAdmin.from("packages").select("slug").then((r) => r.data ?? []),
          supabaseAdmin.from("blog_posts").select("slug,published_at").then((r) => r.data ?? []),
        ]);

        for (const p of pkgs) entries.push({ path: `/packages/${p.slug}`, changefreq: "monthly", priority: "0.8" });
        for (const p of posts)
          entries.push({
            path: `/journal/${p.slug}`,
            lastmod: p.published_at ? new Date(p.published_at).toISOString() : undefined,
            changefreq: "monthly",
            priority: "0.6",
          });

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
