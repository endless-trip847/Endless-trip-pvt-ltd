# Site components

These components render the public site. They may keep interaction state. They should call module interfaces for domain results.

## Chrome

| Component | Role |
| --- | --- |
| `SiteHeader.tsx` | Fixed navigation |
| `SiteFooter.tsx` | Contact facts from `SITE` |
| `WhatsAppFloat.tsx` | Floating WhatsApp link from `SITE.whatsappHref` |
| `AnalyticsConsent.tsx` | PostHog consent when `VITE_POSTHOG_KEY` and `VITE_POSTHOG_HOST` are set |
| `WhatsAppIcon.tsx` | WhatsApp mark |
| `PhoneDisplay.tsx` | Grouped studio phone from `SITE.phoneGroups` |
| `SmoothScroll.tsx` | Lenis smooth scrolling |

## Home

| Component | Role |
| --- | --- |
| `HeroVideo.tsx` | Hero video and poster |
| `TextMarquee.tsx` | Scrolling place names |
| `DestinationExplorer.tsx` | Map tabs and pins from `map-explorer` |
| `EuropeStories.tsx` | Mood-filtered story cards |
| `ADayWith.tsx` | Day-in-the-life section |
| `WhyTravelWithUs.tsx` | Studio reasons |

## Country pages

| Component | Role |
| --- | --- |
| `CountryHeroCarousel.tsx` | Hero slides from `getCountryPage` |
| `CountryGalleryStrip.tsx` | Horizontal gallery |
| `CountryMap.tsx` | Country map and place pins |
| `CountryPlaceStage.tsx` | Active place photographs from `place.slides` |

## Inquiry

| Component | Role |
| --- | --- |
| `RecommendationAsk.tsx` | Collects form fields, calls `buildInquiry` and `submitInquiry`, then opens `inquiryWhatsAppHref` |
| `InquiryFallback.tsx` | WhatsApp, phone, and email beside the form |
| `InquiryTrust.tsx` | Studio facts near the enquiry form |
| `TurnstileField.tsx` | Cloudflare Turnstile widget when `VITE_TURNSTILE_SITE_KEY` is set |
| `DestinationSearch.tsx` | Country search that calls `searchCountries` and tracks `search_performed` |
| `PolicyArticle.tsx` | Renders a policy from `getPolicy` |

## Rules

- Read contact facts from `SITE`.
- Read map data from `getMapRegion`.
- Read country page slides from the country page model.
- Keep GSAP, hover, and carousel timing inside the component that owns the interaction.
