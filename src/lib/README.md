# Library modules

These modules hold site behaviour. Routes and components call them. They do not render pages.

## `site.ts`

Site identity and metadata.

- `SITE` — name, phone, email, WhatsApp, Instagram, address, hours, canonical host
- `canonicalUrl(path)` — absolute URL for a path
- `pageHead({ title, description, path, image?, type? })` — TanStack head object
- `travelAgencyJsonLd()` — schema.org TravelAgency document

Change the production host or a contact fact here first.

## `inquiry.ts`

Recommendation form rules.

- `buildInquiry(draft)` — validates vibe, occasion, and dates, then returns the stored payload

The form component should not assemble the inquiry message.

## `journal.ts`

Journal presentation.

- `formatJournalDate(value)` — `en-IN` long date
- `renderJournalBody(body)` — escaped paragraphs with `**bold**` turned into `<strong>`
- `journalArticleHead(post, slug)` — title, description, path, and Article JSON-LD

## `sitemap.ts`

- `buildSitemapXml()` — full sitemap document, including countries and journal posts

This module reads journal slugs from Supabase. The route only returns the XML.

## `site.functions.ts`

TanStack server functions.

- `listPosts()` — journal index rows
- `getPost({ slug })` — one journal row or `null`
- `submitInquiry(payload)` — insert into `inquiries`

## Other files

- `utils.ts` — class name helper
- `error-capture.ts` and `error-page.ts` — SSR error handling used by `src/server.ts`

## Tests

`npm test` covers `site`, `inquiry`, `journal`, and (via data modules loaded in the same run) countries, country pages, map explorer, and place guides. Sitemap generation is exercised at deploy time and by loading `buildSitemapXml` in the app route.
