# Data modules

These modules own catalogue content and the shapes pages need.

## `countries.ts`

Country catalogue.

- `listCountries()` — every country and India region
- `getCountry(slug)` — one guide or `undefined`
- `featuredCountries(limit?)` — featured guides, optionally capped
- `countryDirectory()` — `{ featured, furtherAfield, indiaHub, indiaRegions }`
- `searchCountries(query)` — guides matching a country, city, place, or match term

Each `CountryGuide` includes slug, name, facts, places, requirements, and imagery. The destinations page uses `countryDirectory()`. The home page uses `featuredCountries(6)`.

## `country-page.ts`

One country route model.

- `getCountryPage(slug)` — `{ country, guide, places, notes, slides, gallery, inclusions, exclusions, jsonLd }` or `undefined`

Each place includes `slides` ready for the place stage. Hero slides are de-duplicated and capped at eight. If a place guide is missing, the module builds fallback places from the country catalogue.

## `place-guides.ts`

- `getPlaceGuide(countrySlug)` — map path and places, or `undefined`

Places include coordinates, map percentages, descriptions, and photographs under `public/places`.

## `map-explorer.ts`

Home page map.

- `listMapRegions()` — id, label, and blurb for each tab
- `getMapRegion(id)` — map source, viewBox, and pins joined to country guides

Unknown ids fall back to Europe. Components should not import `map-pins.json`.

## `map-pins.json`

Raw pin coordinates. Only `map-explorer.ts` should read this file.

## `journal-posts.ts`

- `listJournalPosts()` — essays newest first
- `getJournalPost(slug)` — one essay or `undefined`

Photographs live under `public/journal`.

## `journeys.ts`

- `listJourneys()` — honeymoon, family, friends, slow travel, celebration
- `getJourney(slug)` — one journey or `undefined`
- `journeyCountries(slug)` — country guides that usually fit
- `journeyJsonLd(slug)` — BreadcrumbList and TouristTrip documents

## `policies.ts`

- `listPolicies()` — privacy, terms, cancellation
- `getPolicy(slug)` — one policy page or `undefined`

## Tests

`npm test` covers country lookup, the directory, country pages, and the map explorer.
