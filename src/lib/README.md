# Library modules

These modules hold site behaviour. Routes and components call them. They do not render pages.

## `site.ts`

Site identity and metadata.

- `SITE` — name, phone groups, email, WhatsApp, Instagram, address, hours, maps link, canonical host
- `canonicalUrl(path)` — absolute URL for a path
- `pageHead({ title, description, path, image?, type? })` — TanStack head object
- `travelAgencyJsonLd()` — schema.org TravelAgency document
- `breadcrumbJsonLd(items)` — schema.org BreadcrumbList document

Change the production host or a contact fact here first.

## `inquiry.ts`

Recommendation form rules.

- `buildInquiry(draft)` — validates name, email, vibe, occasion, and dates, then returns the stored payload
- `inquiryWhatsAppHref(payload)` — WhatsApp chat URL with the enquiry already typed in
- `isBotTrap(website)` — true when the hidden honeypot field is filled

The form component should not assemble the inquiry message or the WhatsApp URL.

## `journal.ts`

Journal presentation.

- `formatJournalDate(value)` — `en-IN` long date
- `renderJournalBody(body)` — escaped paragraphs with `**bold**` turned into `<strong>`
- `journalArticleHead(post, slug)` — title, description, path, and Article JSON-LD

## `sitemap.ts`

- `buildSitemapXml()` — full sitemap document, including countries, journeys, policies, and journal posts

This module reads journal slugs from the local catalogue and XML-escapes every URL. The route only returns the XML.

## `site.functions.ts`

TanStack server functions.

- `submitInquiry(payload)` — honeypot, rate limit, Turnstile, then mail when `RESEND_API_KEY` is set
- `recordSiteEvent(event)` — first-party log for search and conversion events

## `inquiry-mail.ts`

- `inquiryEmailSubject(payload)` / `inquiryEmailText(payload)` — mail contents
- `sendInquiryEmail(payload)` — Resend delivery to the studio inbox

## `inquiry-limit.ts`

- `allowInquiry(ip)` — five submissions per IP in ten minutes

## `turnstile.ts`

- `turnstileConfigured()` — true when the Turnstile secret is present
- `verifyTurnstile(token, ip)` — Cloudflare Siteverify. Skips when the secret is missing

## `site-events.ts`

- `sanitizeSiteEvent(event)` — clips search and conversion fields
- `recordSiteEvent(event)` — writes a JSON log line
- `isSiteEventName(value)` — allowed event names

## `analytics.ts`

- `track(name, props)` — first-party event, plus PostHog after consent
- `startAnalytics()` — loads PostHog opted out until the visitor allows analytics
- `readAnalyticsConsent()` / `writeAnalyticsConsent(value)`

## Other files

- `utils.ts` — class name helper
- `error-capture.ts` and `error-page.ts` — SSR error handling used by `src/server.ts`

## Tests

`npm test` covers `site`, `inquiry`, `journal`, sitemap, journeys, policies, site events, Turnstile skip, and (via data modules loaded in the same run) countries, country pages, map explorer, and place guides.
