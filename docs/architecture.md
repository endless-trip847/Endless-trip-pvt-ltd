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

Interface: `SITE`, `canonicalUrl(path)`, `pageHead(...)`, `travelAgencyJsonLd()`, `breadcrumbJsonLd(...)`.

Callers learn contact facts and metadata. Domain, phone formatting, and JSON-LD shape stay here.

### Inquiry — `src/lib/inquiry.ts`

Interface: `buildInquiry(draft)`, `inquiryWhatsAppHref(payload)`, `isBotTrap(website)`.

Returns `{ ok: true, payload }` or `{ ok: false, error }`. Validation, date labels, the stored message, the honeypot check, and the WhatsApp handoff URL stay here. `RecommendationAsk` collects fields, calls `submitInquiry`, then opens that WhatsApp URL.

### Journal — `src/lib/journal.ts`

Interface: `formatJournalDate`, `renderJournalBody`, `journalArticleHead`.

Date locale, HTML escaping, bold markers, title truncation, and Article JSON-LD stay here.

### Sitemap — `src/lib/sitemap.ts`

Interface: `buildSitemapXml()`.

Static routes, country URLs, journey URLs, policy URLs, journal URLs, and canonical hosts stay here. The `/sitemap.xml` route only returns the XML response.

### Server functions — `src/lib/site.functions.ts`

Interface: `submitInquiry`, `recordSiteEvent`.

`submitInquiry` rate-limits, checks the honeypot and Turnstile token, then emails the studio when `RESEND_API_KEY` is set. `recordSiteEvent` logs `search_performed` and `enquiry_submitted` without personal contact fields. Journal reads come from `src/data/journal-posts.ts`.

### Countries — `src/data/countries.ts`

Interface: `listCountries`, `getCountry`, `featuredCountries(limit?)`, `countryDirectory()`, `searchCountries(query)`.

The destinations page asks for the directory and search. The home page asks for six featured countries. Callers do not filter the catalogue.

### Country page — `src/data/country-page.ts`

Interface: `getCountryPage(slug)`.

Returns the guide, places with slides, notes, hero slides, gallery, inclusions, exclusions, and JSON-LD. Missing place guides fall back to the country catalogue. Unknown slugs return `undefined`.

### Place guides — `src/data/place-guides.ts`

Interface: `getPlaceGuide(countrySlug)`.

Maps, coordinates, and place photographs stay here.

### Map explorer — `src/data/map-explorer.ts`

Interface: `listMapRegions()`, `getMapRegion(id)`.

Pins arrive already joined to a country slug and country guide. Unknown region ids fall back to Europe.

### Journeys — `src/data/journeys.ts`

Interface: `listJourneys()`, `getJourney(slug)`, `journeyCountries(slug)`, `journeyJsonLd(slug)`.

Trip-type pages ask for one journey and its country guides. Unknown slugs return `undefined`.

### Policies — `src/data/policies.ts`

Interface: `listPolicies()`, `getPolicy(slug)`.

Privacy, terms, and cancellation copy stay here.

### Turnstile — `src/lib/turnstile.ts`

Interface: `turnstileConfigured()`, `verifyTurnstile(token, ip)`.

If `TURNSTILE_SECRET_KEY` is missing, verification is skipped so local work can continue. Production should set both Turnstile keys.

### Site events — `src/lib/site-events.ts`

Interface: `sanitizeSiteEvent`, `recordSiteEvent`, `isSiteEventName`.

Search words and conversion names stay here. Contact fields are not logged.

### Analytics — `src/lib/analytics.ts`

Interface: `track(name, props)`, `startAnalytics()`, consent helpers.

The browser records first-party events and, after consent, sends the same event to PostHog when `VITE_POSTHOG_KEY` and `VITE_POSTHOG_HOST` are set.

## Routes

Routes compose modules and components. See [src/routes/README.md](../src/routes/README.md).

## Components

Site components render. See [src/components/site/README.md](../src/components/site/README.md).

## Data stores

- Country copy and facts: `src/data/countries.ts`
- Place maps and photographs: `src/data/place-guides.ts` and `public/places`
- Home maps: `src/data/map-pins.json` and `public/maps`
- Journal posts: `src/data/journal-posts.ts` and `public/journal`
- Home hero video: `public/video/hero-touristy.mp4`
- Journeys: `src/data/journeys.ts`
- Policies: `src/data/policies.ts`
- Inquiries: `submitInquiry` plus WhatsApp handoff to `SITE.whatsappHref`. Mail needs `RESEND_API_KEY`. The live site still does not need Supabase.

## Tests

`npm test` runs `scripts/test-modules.mjs`. Add assertions at the module interface when you change behaviour.

## What not to do

- Do not export the raw `COUNTRIES` array again.
- Do not rebuild inquiry messages in a form component.
- Do not import `map-pins.json` from a component.
- Do not reintroduce Supabase reads for journal posts or inquiries.
- Do not invent package URLs with empty itineraries. Country guides and journey pages are the indexable landing pages.
