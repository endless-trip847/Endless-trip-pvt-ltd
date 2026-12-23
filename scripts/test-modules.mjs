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
  const maps = await server.ssrLoadModule("/src/data/map-explorer.ts");
  const places = await server.ssrLoadModule("/src/data/place-guides.ts");

  assert.equal(site.canonicalUrl("/"), `${site.SITE.url}/`);
  assert.equal(site.canonicalUrl("/about"), `${site.SITE.url}/about`);

  const head = site.pageHead({
    title: "About",
    description: "Studio notes",
    path: "/about",
  });
  assert.equal(head.links[0]?.href, `${site.SITE.url}/about`);

  const jsonLd = site.travelAgencyJsonLd();
  assert.equal(jsonLd.email, site.SITE.email);
  assert.equal(jsonLd.sameAs[0], site.SITE.whatsappHref);

  assert.equal(countryPage.getCountryPage("not-a-country"), undefined);

  const italy = countryPage.getCountryPage("italy");
  assert.ok(italy);
  assert.equal(italy.country.slug, "italy");
  assert.ok(italy.places.length > 0);
  assert.ok(italy.slides.length > 0);
  assert.ok(italy.slides.length <= 8);
  assert.ok(italy.gallery.length > 0);
  assert.ok(italy.places[0].slides.length >= 1);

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

  console.log("module interface tests passed");
} finally {
  await server.close();
}
