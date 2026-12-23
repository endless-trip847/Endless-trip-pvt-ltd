/**
 * Sitemap module.
 *
 * Callers ask for XML. Static routes, country guides, journal posts, and
 * canonical URLs are assembled here.
 */

import { listCountries } from "@/data/countries";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { canonicalUrl } from "@/lib/site";

type SitemapEntry = {
  path: string;
  lastmod?: string;
  changefreq?: "weekly" | "monthly";
  priority?: string;
};

export async function buildSitemapXml(): Promise<string> {
  const entries: SitemapEntry[] = [
    { path: "/", changefreq: "weekly", priority: "1.0" },
    { path: "/about", changefreq: "monthly", priority: "0.7" },
    { path: "/destinations", changefreq: "weekly", priority: "0.9" },
    { path: "/journal", changefreq: "weekly", priority: "0.7" },
    { path: "/contact", changefreq: "monthly", priority: "0.6" },
  ];

  const posts = await supabaseAdmin
    .from("blog_posts")
    .select("slug,published_at")
    .then((result) => result.data ?? []);

  for (const country of listCountries()) {
    entries.push({
      path: `/destinations/${country.slug}`,
      changefreq: "monthly",
      priority: country.featured ? "0.8" : "0.6",
    });
  }

  for (const post of posts) {
    entries.push({
      path: `/journal/${post.slug}`,
      lastmod: post.published_at ? new Date(post.published_at).toISOString() : undefined,
      changefreq: "monthly",
      priority: "0.6",
    });
  }

  const urls = entries.map((entry) =>
    [
      "  <url>",
      `    <loc>${canonicalUrl(entry.path)}</loc>`,
      entry.lastmod ? `    <lastmod>${entry.lastmod}</lastmod>` : null,
      entry.changefreq ? `    <changefreq>${entry.changefreq}</changefreq>` : null,
      entry.priority ? `    <priority>${entry.priority}</priority>` : null,
      "  </url>",
    ]
      .filter(Boolean)
      .join("\n"),
  );

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls,
    `</urlset>`,
  ].join("\n");
}
