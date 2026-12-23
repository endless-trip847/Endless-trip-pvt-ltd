/**
 * Site identity module.
 *
 * Callers learn one interface: canonical URLs, contact facts, and page-head
 * metadata. The Lovable preview host, phone formatting, and JSON-LD shape stay
 * inside this module so a domain or contact change happens in one place.
 */

export const SITE = {
  name: "Endless Trips",
  legalName: "Endless Trips Pvt. Ltd.",
  url: "https://endless-holidays.lovable.app",
  phoneDisplay: "+91 72850 64444",
  phoneTel: "+917285064444",
  email: "sales@endlesstrips.in",
  whatsappHref: "https://wa.me/917285064444",
  instagramHref: "https://www.instagram.com/endlesstrips.pvt.ltd/",
  instagramHandle: "@endlesstrips.pvt.ltd",
  address: "227, Olive Greens, Gota, SG Highway, Ahmedabad, Gujarat, India",
  streetAddress: "227, Olive Greens, Gota, SG Highway",
  locality: "Ahmedabad",
  region: "Gujarat",
  country: "IN",
  hours: "Mon - Sat, 10:00 to 19:30 IST",
} as const;

export function canonicalUrl(path: string): string {
  if (!path || path === "/") return `${SITE.url}/`;
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export function pageHead(input: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}) {
  const url = canonicalUrl(input.path);
  return {
    meta: [
      { title: input.title },
      { name: "description", content: input.description },
      { property: "og:title", content: input.title },
      { property: "og:description", content: input.description },
      { property: "og:url", content: url },
      { property: "og:type", content: input.type ?? "website" },
      ...(input.image ? [{ property: "og:image", content: input.image }] : []),
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function travelAgencyJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: SITE.name,
    url: SITE.url,
    logo: canonicalUrl("/favicon.ico"),
    telephone: "+91-72850-64444",
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.streetAddress,
      addressLocality: SITE.locality,
      addressRegion: SITE.region,
      addressCountry: SITE.country,
    },
    sameAs: [SITE.whatsappHref, SITE.instagramHref],
  };
}
