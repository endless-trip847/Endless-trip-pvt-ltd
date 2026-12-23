# Architecture

This codebase is organised as deep modules: a small interface in front of the behaviour a caller needs. Routes and components should ask a module for a result. They should not regroup countries, rebuild inquiry messages, escape journal HTML, or assemble sitemap XML themselves.

## Design rules

- A module owns one job and hides the steps inside that job.
- The interface is the test surface. `scripts/test-modules.mjs` calls the same functions the app calls.
- Do not add a port or adapter unless two real implementations exist.
- UI components may hold interaction state. They should not own domain rules.

## Request path

```
Browser
  -> src/routes/*          loaders and page composition
    -> src/lib/*           site, inquiry, journal, sitemap, server functions
    -> src/data/*          countries, country pages, places, maps
      -> src/integrations  Supabase
  -> src/components/site   rendering and interaction
```

## Modules

### Site identity — `src/lib/site.ts`

Interface: `SITE`, `canonicalUrl(path)`, `pageHead(...)`, `travelAgencyJsonLd()`.

Callers learn contact facts and metadata. Domain, phone formatting, and JSON-LD shape stay here.

### Inquiry — `src/lib/inquiry.ts`

Interface: `buildInquiry(draft)`.

Returns `{ ok: true, payload }` or `{ ok: false, error }`. Validation, date labels, and the stored message stay here. `RecommendationAsk` collects fields and submits the payload.

### Journal — `src/lib/journal.ts`

Interface: `formatJournalDate`, `renderJournalBody`, `journalArticleHead`.

Date locale, HTML escaping, bold markers, title truncation, and Article JSON-LD stay here.

### Sitemap — `src/lib/sitemap.ts`

Interface: `buildSitemapXml()`.

Static routes, country URLs, journal URLs, and canonical hosts stay here. The `/sitemap.xml` route only returns the XML response.

### Server functions — `src/lib/site.functions.ts`

Interface: `listPosts`, `getPost`, `submitInquiry`.

Supabase table access stays here. Package listing functions were removed because `/packages` now redirects to the country guides.

### Countries — `src/data/countries.ts`

Interface: `listCountries`, `getCountry`, `featuredCountries(limit?)`, `countryDirectory()`.

The destinations page asks for the directory. The home page asks for six featured countries. Callers do not filter the catalogue.

### Country page — `src/data/country-page.ts`

Interface: `getCountryPage(slug)`.

Returns the guide, places with slides, notes, hero slides, and gallery. Missing place guides fall back to the country catalogue. Unknown slugs return `undefined`.

### Place guides — `src/data/place-guides.ts`

Interface: `getPlaceGuide(countrySlug)`.

Maps, coordinates, and place photographs stay here.

### Map explorer — `src/data/map-explorer.ts`

Interface: `listMapRegions()`, `getMapRegion(id)`.

Pins arrive already joined to a country slug and country guide. Unknown region ids fall back to Europe.

## Routes

Routes compose modules and components. See [src/routes/README.md](../src/routes/README.md).

## Components

Site components render. See [src/components/site/README.md](../src/components/site/README.md).

## Data stores

- Country copy and facts: `src/data/countries.ts`
- Place maps and photographs: `src/data/place-guides.ts` and `public/places`
- Home maps: `src/data/map-pins.json` and `public/maps`
- Journal posts and inquiries: Supabase

## Tests

`npm test` runs `scripts/test-modules.mjs`. Add assertions at the module interface when you change behaviour.

## What not to do

- Do not export the raw `COUNTRIES` array again.
- Do not rebuild inquiry messages in a form component.
- Do not import `map-pins.json` from a component.
- Do not call `supabaseAdmin` from a route.
