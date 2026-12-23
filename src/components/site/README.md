# Site components

These components render the public site. They may keep interaction state. They should call module interfaces for domain results.

## Chrome

| Component | Role |
| --- | --- |
| `SiteHeader.tsx` | Fixed navigation |
| `SiteFooter.tsx` | Contact facts from `SITE` |
| `WhatsAppFloat.tsx` | Floating WhatsApp link from `SITE.whatsappHref` |
| `WhatsAppIcon.tsx` | WhatsApp mark |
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
| `RecommendationAsk.tsx` | Collects form fields, calls `buildInquiry`, then `submitInquiry` |

## Rules

- Read contact facts from `SITE`.
- Read map data from `getMapRegion`.
- Read country page slides from the country page model.
- Keep GSAP, hover, and carousel timing inside the component that owns the interaction.
