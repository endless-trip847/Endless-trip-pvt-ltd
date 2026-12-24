import assert from "node:assert/strict";
import { createServer } from "vite";

const server = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const site = await server.ssrLoadModule("/src/lib/site.ts");
  const countryPage = await server.ssrLoadModule("/src/data/country-page.ts");
  const countries = await server.ssrLoadModule("/src/data/countries.ts");
  const inquiry = await server.ssrLoadModule("/src/lib/inquiry.ts");
  const journal = await server.ssrLoadModule("/src/lib/journal.ts");
  const sitemap = await server.ssrLoadModule("/src/lib/sitemap.ts");
  const inquiryLimit = await server.ssrLoadModule("/src/lib/inquiry-limit.ts");
  const maps = await server.ssrLoadModule("/src/data/map-explorer.ts");
  const places = await server.ssrLoadModule("/src/data/place-guides.ts");
  const journalPosts = await server.ssrLoadModule("/src/data/journal-posts.ts");
  const inquiryMail = await server.ssrLoadModule("/src/lib/inquiry-mail.ts");
  const journeys = await server.ssrLoadModule("/src/data/journeys.ts");
  const policies = await server.ssrLoadModule("/src/data/policies.ts");
  const siteEvents = await server.ssrLoadModule("/src/lib/site-events.ts");
  const turnstile = await server.ssrLoadModule("/src/lib/turnstile.ts");

  assert.equal(site.SITE.url, "https://endlesstrips.in");
  assert.equal(site.canonicalUrl("/"), "https://endlesstrips.in/");
  assert.equal(site.canonicalUrl("/about"), "https://endlesstrips.in/about");

  const head = site.pageHead({
    title: "About",
    description: "Studio notes",
    path: "/about",
  });
  assert.equal(head.links[0]?.href, `${site.SITE.url}/about`);

  const jsonLd = site.travelAgencyJsonLd();
  assert.deepEqual([...site.SITE.phoneGroups], ["+91", "72850", "64444"]);
  assert.equal(site.SITE.phoneDisplay, site.SITE.phoneGroups.join(" "));
  assert.equal(site.SITE.email, "md@endlesstrips.in");
  assert.equal(site.SITE.address.startsWith("226,"), true);
  assert.equal(site.SITE.streetAddress.startsWith("226,"), true);
  assert.match(site.SITE.mapsHref, /226\+Olive\+Greens/);
  assert.equal(site.SITE.googleSiteVerification, "HagOd-h76bYGgZfPuX0SllZ2PHlEcwu6Ia90KWggxN4");
  assert.equal(jsonLd.email, site.SITE.email);
  assert.equal(jsonLd.sameAs[0], site.SITE.whatsappHref);
  assert.equal(jsonLd.legalName, site.SITE.legalName);
  assert.equal(jsonLd.hasMap, site.SITE.mapsHref);
  assert.equal(jsonLd.address.streetAddress, site.SITE.streetAddress);

  assert.equal(countryPage.getCountryPage("not-a-country"), undefined);

  const italy = countryPage.getCountryPage("italy");
  assert.ok(italy);
  assert.equal(italy.country.slug, "italy");
  assert.ok(italy.places.length > 0);
  assert.ok(italy.slides.length > 0);
  assert.ok(italy.slides.length <= 8);
  assert.ok(italy.gallery.length > 0);
  assert.ok(italy.places[0].slides.length >= 1);
  assert.ok(italy.inclusions.length > 0);
  assert.ok(italy.exclusions.length > 0);
  assert.equal(italy.jsonLd[1]["@type"], "TouristDestination");
  assert.equal(italy.jsonLd[2]["@type"], "TouristTrip");

  const featured = countries.featuredCountries(6);
  assert.equal(featured.length, 6);
  assert.ok(featured.every((country) => country.featured));

  const directory = countries.countryDirectory();
  assert.ok(directory.featured.length > 0);
  assert.ok(directory.furtherAfield.every((country) => !country.featured));
  assert.equal(directory.indiaHub?.slug, "india");
  assert.ok(directory.indiaRegions.every((country) => country.slug !== "india"));
  assert.equal(countries.getCountry("italy")?.name, "Italy");
  assert.ok(countries.listCountries().length > 10);
  assert.ok(countries.searchCountries("bali").some((country) => country.slug === "indonesia"));
  assert.equal(countries.searchCountries("not-a-place-xyz").length, 0);
  assert.equal(countries.searchCountries("").length, countries.listCountries().length);

  const missingVibe = inquiry.buildInquiry({
    name: "Asha",
    email: "asha@example.com",
    phone: "",
    destination: "",
    travelers: 2,
    vibe: "",
    occasion: "Honeymoon",
    startDate: "2026-12-24",
    endDate: "",
    timing: "",
    note: "",
    flexibleDates: false,
  });
  assert.equal(missingVibe.ok, false);

  const missingName = inquiry.buildInquiry({
    name: "",
    email: "asha@example.com",
    phone: "",
    destination: "",
    travelers: 2,
    vibe: "Romantic",
    occasion: "Honeymoon",
    startDate: "2026-12-24",
    endDate: "",
    timing: "",
    note: "",
    flexibleDates: false,
  });
  assert.equal(missingName.ok, false);

  const trapped = inquiry.buildInquiry({
    name: "Asha",
    email: "asha@example.com",
    phone: "",
    destination: "",
    travelers: 2,
    vibe: "Romantic",
    occasion: "Honeymoon",
    startDate: "2026-12-24",
    endDate: "",
    timing: "",
    note: "",
    flexibleDates: false,
    website: "https://spam.example",
  });
  assert.equal(trapped.ok, false);
  assert.equal(inquiry.isBotTrap("https://spam.example"), true);

  const built = inquiry.buildInquiry({
    name: "Asha",
    email: "asha@example.com",
    phone: "",
    destination: "",
    travelers: 2,
    vibe: "Romantic",
    occasion: "Honeymoon",
    startDate: "2026-12-24",
    endDate: "2026-12-31",
    timing: "",
    note: "Quiet hotels",
    flexibleDates: false,
    defaultDestination: "Italy",
  });
  assert.equal(built.ok, true);
  assert.equal(built.payload.destination, "Italy");
  assert.match(built.payload.message, /Where: Italy/);
  assert.match(built.payload.message, /Note: Quiet hotels/);

  const whatsappHref = inquiry.inquiryWhatsAppHref(built.payload);
  assert.equal(whatsappHref.startsWith(`${site.SITE.whatsappHref}?text=`), true);
  const whatsappText = decodeURIComponent(whatsappHref.slice(whatsappHref.indexOf("text=") + 5));
  assert.match(whatsappText, /Name: Asha/);
  assert.match(whatsappText, /Where: Italy/);
  assert.match(whatsappText, /Note: Quiet hotels/);

  assert.equal(journal.formatJournalDate("2026-12-23"), "23 December 2026");
  const paragraphs = journal.renderJournalBody("Hello **Rome**\n\n<script>alert(1)</script>");
  assert.equal(paragraphs[0], "Hello <strong>Rome</strong>");
  assert.equal(paragraphs[1], "&lt;script&gt;alert(1)&lt;/script&gt;");

  const article = journal.journalArticleHead(
    { title: "A long journal title that should be shortened for the browser tab", excerpt: "Notes" },
    "rome-notes",
  );
  assert.equal(article.path, "/journal/rome-notes");
  assert.ok(article.title.endsWith("…"));

  const europe = maps.getMapRegion("europe");
  assert.equal(europe.id, "europe");
  assert.ok(europe.pins.length > 0);
  const paris = europe.pins.find((pin) => pin.id === "paris");
  assert.equal(paris?.countrySlug, "france");
  assert.equal(paris?.country?.slug, "france");
  assert.equal(maps.listMapRegions().length, 6);
  assert.equal(maps.getMapRegion("unknown").id, "europe");

  const italyGuide = places.getPlaceGuide("italy");
  assert.ok(italyGuide);
  assert.match(italyGuide.map, /italy\.svg$/);
  assert.ok(italyGuide.places.some((place) => place.slug === "rome"));
  assert.equal(places.getPlaceGuide("not-a-country"), undefined);

  assert.equal(sitemap.escapeXml(`https://example.com/journal/a&b<c>`), "https://example.com/journal/a&amp;b&lt;c&gt;");
  const sitemapXml = sitemap.buildSitemapXml();
  assert.match(sitemapXml, /https:\/\/endlesstrips\.in\/journeys\/honeymoon/);
  assert.match(sitemapXml, /https:\/\/endlesstrips\.in\/privacy/);
  assert.match(sitemapXml, /https:\/\/endlesstrips\.in\/destinations\/kashmir/);
  assert.doesNotMatch(sitemapXml, /endless-holidays\.lovable\.app/);

  inquiryLimit.resetInquiryLimit();
  for (let i = 0; i < 5; i += 1) {
    assert.equal(inquiryLimit.allowInquiry("203.0.113.10", 1_000), true);
  }
  assert.equal(inquiryLimit.allowInquiry("203.0.113.10", 1_000), false);
  assert.equal(inquiryLimit.allowInquiry("203.0.113.10", 1_000 + 10 * 60 * 1000), true);

  const posts = journalPosts.listJournalPosts();
  assert.equal(posts.length, 4);
  assert.equal(journalPosts.getJournalPost("best-time-to-visit-kashmir")?.title.includes("Kashmir"), true);
  assert.equal(journalPosts.getJournalPost("missing-story"), undefined);

  const mailPayload = {
    name: "Asha",
    email: "asha@example.com",
    phone: "",
    destination: "Italy",
    travelers: 2,
    budget: "2026-12-24 to 2026-12-31",
    travel_date: "2026-12-24",
    message: "Vibe: Romantic",
  };
  assert.match(inquiryMail.inquiryEmailSubject(mailPayload), /Asha/);
  assert.match(inquiryMail.inquiryEmailText(mailPayload), /Destination: Italy/);

  assert.equal(journeys.getJourney("honeymoon")?.name, "Honeymoon");
  assert.ok(journeys.journeyCountries("honeymoon").some((country) => country.slug === "indonesia"));
  assert.equal(journeys.journeyJsonLd("honeymoon")[1]["@type"], "TouristTrip");
  assert.equal(journeys.getJourney("missing"), undefined);

  assert.equal(policies.getPolicy("privacy")?.path, "/privacy");
  assert.equal(policies.listPolicies().length, 3);
  assert.match(policies.getPolicy("privacy")?.sections[0]?.body[0] ?? "", /226, Olive Greens/);
  assert.match(policies.getPolicy("privacy")?.sections[0]?.body[0] ?? "", /md@endlesstrips\.in/);
  assert.match(policies.getPolicy("cancellation")?.sections[3]?.body[0] ?? "", /md@endlesstrips\.in/);

  const cleanEvent = siteEvents.sanitizeSiteEvent({
    name: "search_performed",
    query: "  Kashmir honeymoon  ",
    resultCount: 2.2,
  });
  assert.equal(cleanEvent.query, "Kashmir honeymoon");
  assert.equal(cleanEvent.resultCount, 2);
  assert.equal(siteEvents.isSiteEventName("search_performed"), true);
  assert.equal(siteEvents.isSiteEventName("drop_table"), false);

  assert.equal(turnstile.turnstileConfigured(), false);
  assert.equal(await turnstile.verifyTurnstile("", "127.0.0.1"), true);

  console.log("module interface tests passed");
} finally {
  await server.close();
}
