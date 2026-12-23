# Setup

This guide gets a new engineer or agent from a clean checkout to a running local site.

## Requirements

- Node.js 22 or newer
- npm
- Git
- No mail or database key is required to run the site. The recommendation form still opens WhatsApp. Mail, Turnstile, and PostHog are optional until launch.

Optional:

- Wrangler, if you will deploy to Cloudflare

## First run

```bash
cd /Users/ayushthakur/Desktop/endless-holidays
npm install
cp .env.example .env
```

Fill `.env` with real values from the project owner. Do not paste those values into chat, commits, or documentation.

```bash
npm run dev
```

Open [http://localhost:8080/](http://localhost:8080/).

## Confirm the install

```bash
npm test
npm run typecheck
npm run build
```

`npm test` loads the deep modules through Vite and asserts their public interfaces. `npm run typecheck` runs `tsc --noEmit`. `npm run build` produces the Cloudflare-ready output under `.output`.

## First-day checklist

1. Home loads, the hero video poster appears, and featured countries render.
2. `/destinations` shows featured countries, further afield, and India.
3. `/destinations/italy` shows facts, a map, and place photographs.
4. `/contact` rejects an incomplete recommendation and opens WhatsApp for a complete one.
5. `/journal` lists posts from the local journal catalogue.
6. `/packages` redirects to `/destinations`.
7. `/destinations` search finds Kashmir and Bali.
8. `/journeys/honeymoon` lists country guides and the enquiry form.
9. `/privacy`, `/terms`, and `/cancellation` load.

## Common local failures

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Contact form does not open WhatsApp | Browser blocked the new tab | Use the Open WhatsApp again button, or allow pop-ups for localhost |
| Contact form asks for a spam check | Turnstile site key is set and the widget is unfinished | Complete the widget, or unset the Turnstile keys for local work |
| `npm test` cannot resolve `@/` imports | Test was run with plain Node instead of `npm test` | Use `npm test`, which loads modules through Vite |
| Port 8080 is busy | Another Vite process is already running | Stop the old process or use the URL it printed |
| Images 404 | `public/` assets were not checked out | Restore `public/places`, `public/maps`, and `public/countries` |

## Where to go next

- Architecture: [architecture.md](architecture.md)
- Contribution rules: [contributing.md](contributing.md)
- Deploy: [deployment.md](deployment.md)
