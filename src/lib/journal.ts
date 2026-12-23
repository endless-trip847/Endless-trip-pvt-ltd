/**
 * Journal module.
 *
 * Callers pass a post and receive display dates, safe paragraph HTML, and
 * article metadata. Escaping, date locale, and JSON-LD stay inside this module.
 */

import { canonicalUrl, SITE } from "@/lib/site";

export type JournalPost = {
  title: string;
  excerpt?: string | null;
  body?: string | null;
  hero_image?: string | null;
  author?: string | null;
  published_at?: string | null;
  slug?: string;
};

export function formatJournalDate(value: string | null | undefined): string {
  if (!value) return "";
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  const date = dateOnly
    ? new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]))
    : new Date(value);
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export function renderJournalBody(body: string | null | undefined): string[] {
  return (body ?? "")
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((paragraph) => {
      const escaped = paragraph
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
      return escaped.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    });
}

export function journalArticleHead(post: JournalPost, slug: string) {
  const title = post.title.length <= 60 ? post.title : `${post.title.slice(0, 57)}…`;
  const description = (post.excerpt ?? post.title).slice(0, 160);
  const path = `/journal/${slug}`;
  const url = canonicalUrl(path);

  return {
    title,
    description,
    path,
    image: String(post.hero_image ?? ""),
    publishedAt: String(post.published_at ?? ""),
    author: String(post.author ?? ""),
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description,
      image: post.hero_image ? [post.hero_image] : [],
      datePublished: post.published_at,
      author: { "@type": "Person", name: post.author },
      publisher: {
        "@type": "Organization",
        name: SITE.name,
        logo: { "@type": "ImageObject", url: canonicalUrl("/favicon.ico") },
      },
      mainEntityOfPage: url,
    },
  };
}
