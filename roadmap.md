# Endless Trips v2 redevelopment

## Done
- [x] New Supabase project `endless-trips` (ap-south-1) + schema + seed (45 packages, 4 posts)
- [x] Brand assets: logo.webp, Europe hero video + poster
- [x] Design system: teal / brass / cream; Bricolage + Cormorant + Jakarta
- [x] Shell: SmoothScroll, HeroVideo, Header, Footer, PackageCard
- [x] Home: video fold, scroll manifesto, DestinationExplorer, Europe-first featured
- [x] Restyle packages, destinations, about, contact, journal

## Hosting
- Preview: https://endless-trips.able-cuckoo.workers.dev (Cloudflare temporary — run `npm run deploy` after `npx wrangler login` for a permanent Worker)
- Build requires Vite 8 (TanStack Start uses `rolldownOptions`)
- Hero video is a 3840×2176 encode hosted on Supabase Storage (`site-media/hero-touristy-4k.mp4`); masters live in `scripts/video-bak/`

## Next
- [ ] Add real Supabase **service role** key from dashboard (`SUPABASE_SERVICE_ROLE_KEY` in `.env` is still the anon JWT — `role: anon`)
- [ ] `npx wrangler login` + `npm run deploy` for a durable production Worker + custom domain
- [x] Verify routes (2026-12-19): all pages 200, package/journal/country detail 200, unknown package 404, build green
- [x] Enquiry insert: RLS `"Anyone can submit inquiry"` allows anon insert, so it works on the anon key (not yet tested with a live submission)
- [ ] Package itineraries: all 45 rows have `itinerary = []` (old Lovable export too) → pages show a generic template. Need real day-by-day content
- [x] Mobile polish on DestinationExplorer pins: larger touch targets, tap no longer opens+closes, card stays open so its link is reachable, card sits below the map on phones
- [x] Sitemap includes country + journal URLs
- [ ] Sitemap `BASE_URL` still `endless-holidays.lovable.app`: switch once the production domain is decided
- [ ] `npx eslint src` → ~500 Prettier-only errors; run `npx prettier --write src` in a dedicated formatting commit
- [ ] Pause old Lovable Supabase only after sign-off
