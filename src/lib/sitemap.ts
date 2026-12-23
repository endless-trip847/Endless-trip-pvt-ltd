/**
 * Sitemap module.
 *
 * Callers ask for XML. Static routes, country guides, journal posts,
 * canonical URLs, and XML escaping are assembled here.
 */

import { listCountries } from "@/data/countries";
import { listJournalPosts } from "@/data/journal-posts";
import { listJourneys } from "@/data/journeys";
import { listPolicies } from "@/data/policies";
import { canonicalUrl } from "@/lib/site";

type SitemapEntry = {
  path: string;
  lastmod?: string;
  changefreq?: "weekly" | "monthly";
  priority?: string;
};

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function buildSitemapXml(): string {
  const entries: SitemapEntry[] = [
    { path: "/", changefreq: "weekly", priority: "1.0" },
    { path: "/about", changefreq: "monthly", priority: "0.7" },
    { path: "/destinations", changefreq: "weekly", priority: "0.9" },
    { path: "/journal", changefreq: "weekly", priority: "0.7" },
    { path: "/journeys", changefreq: "weekly", priority: "0.8" },
    { path: "/contact", changefreq: "monthly", priority: "0.6" },
  ];

  for (const journey of listJourneys()) {
    entries.push({
      path: `/journeys/${journey.slug}`,
      changefreq: "monthly",
      priority: "0.7",
    });
  }

  for (const policy of listPolicies()) {
    entries.push({
      path: policy.path,
      changefreq: "monthly",
      priority: "0.3",
    });
  }

  const posts = listJournalPosts();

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
      `    <loc>${escapeXml(canonicalUrl(entry.path))}</loc>`,
      entry.lastmod ? `    <lastmod>${escapeXml(entry.lastmod)}</lastmod>` : null,
      entry.changefreq ? `    <changefreq>${escapeXml(entry.changefreq)}</changefreq>` : null,
      entry.priority ? `    <priority>${escapeXml(entry.priority)}</priority>` : null,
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
