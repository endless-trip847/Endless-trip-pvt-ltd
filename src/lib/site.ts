/**
 * Site identity module.
 *
 * Callers learn one interface: canonical URLs, contact facts, and page-head
 * metadata. The production host, phone formatting, and JSON-LD shape stay
 * inside this module so a domain or contact change happens in one place.
 */

export const SITE = {
  name: "Endless Trips",
  legalName: "Endless Trips Pvt. Ltd.",
  url: "https://endlesstrips.in",
  phoneGroups: ["+91", "72850", "64444"],
  phoneDisplay: "+91 72850 64444",
  phoneTel: "+917285064444",
  email: "md@endlesstrips.in",
  whatsappHref: "https://wa.me/917285064444",
  instagramHref: "https://www.instagram.com/endlesstrips.pvt.ltd/",
  instagramHandle: "@endlesstrips.pvt.ltd",
  address: "226, Olive Greens, Gota, SG Highway, Ahmedabad, Gujarat, India",
  streetAddress: "226, Olive Greens, Gota, SG Highway",
  locality: "Ahmedabad",
  region: "Gujarat",
  postalCode: "382481",
  country: "IN",
  hours: "Mon - Sat, 10:00 to 19:30 IST",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=226+Olive+Greens+Gota+SG+Highway+Ahmedabad",
  googleSiteVerification: "HagOd-h76bYGgZfPuX0SllZ2PHlEcwu6Ia90KWggxN4",
  geo: { latitude: 23.1016, longitude: 72.5407 },
  founded: "2011",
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
    legalName: SITE.legalName,
    url: SITE.url,
    logo: canonicalUrl("/favicon.ico"),
    image: canonicalUrl("/favicon.ico"),
    telephone: "+91-72850-64444",
    email: SITE.email,
    foundingDate: SITE.founded,
    priceRange: "₹₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.streetAddress,
      addressLocality: SITE.locality,
      addressRegion: SITE.region,
      postalCode: SITE.postalCode,
      addressCountry: SITE.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.latitude,
      longitude: SITE.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "19:30",
      },
    ],
    areaServed: "IN",
    sameAs: [SITE.whatsappHref, SITE.instagramHref, SITE.mapsHref],
    hasMap: SITE.mapsHref,
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}
