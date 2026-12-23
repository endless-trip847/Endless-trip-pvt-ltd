# Agent notes

Read [README.md](README.md) first, then [docs/architecture.md](docs/architecture.md).

Setup, environment variables, deployment, and contribution rules live in [docs/setup.md](docs/setup.md), [docs/environment.md](docs/environment.md), [docs/deployment.md](docs/deployment.md), and [docs/contributing.md](docs/contributing.md). Per-folder interfaces are in `src/lib/README.md`, `src/data/README.md`, `src/routes/README.md`, and `src/components/site/README.md`.

## How to work in this repo

- Start the app with `npm run dev` and use `http://localhost:8080/`.
- Prove module changes with `npm test` and `npm run typecheck`.
- Call a module interface. Do not reimplement grouping, inquiry validation, journal HTML, sitemap XML, or country-page assembly in a route.
- Keep imports at the top of each file.
- Do not commit secrets.
- Do not push to `main`. The working branch for this redesign is `ayush-version`. Do not push until a maintainer or the parent agent asks after review.
- Do not commit `.env`, `.env.lovable.bak`, or `supabase/.temp`.

## Where behaviour lives

| Need | Module |
| --- | --- |
| Brand name, phone, canonical URL, page head | `src/lib/site.ts` |
| Recommendation form validation and payload | `src/lib/inquiry.ts` |
| Journal dates, body HTML, article metadata | `src/lib/journal.ts` |
| Sitemap XML | `src/lib/sitemap.ts` |
| Journal reads and inquiry writes | `src/lib/site.functions.ts` |
| Country lists and lookup | `src/data/countries.ts` |
| One country page model | `src/data/country-page.ts` |
| Place maps and photographs | `src/data/place-guides.ts` |
| Home map regions and pins | `src/data/map-explorer.ts` |

## Verification

After a behaviour change, run `npm test` and `npm run typecheck`. After a UI change, smoke-test `/`, `/destinations`, `/destinations/italy`, `/contact`, and `/journal` on `http://localhost:8080/` and exercise the interaction, not only the first paint.
