# Setup

This guide gets a new engineer or agent from a clean checkout to a running local site.

## Requirements

- Node.js 22 or newer
- npm
- Git
- A `.env` file with the keys in [environment.md](environment.md)

Optional:

- Wrangler, if you will deploy to Cloudflare
- Supabase CLI, if you will apply migrations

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
4. `/contact` rejects an incomplete recommendation and accepts a complete one when Supabase is configured.
5. `/journal` lists posts from Supabase.
6. `/packages` redirects to `/destinations`.

## Common local failures

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Journal or inquiry fails with a missing Supabase variable | `.env` is incomplete | Compare with [environment.md](environment.md) |
| `npm test` cannot resolve `@/` imports | Test was run with plain Node instead of `npm test` | Use `npm test`, which loads modules through Vite |
| Port 8080 is busy | Another Vite process is already running | Stop the old process or use the URL it printed |
| Images 404 | `public/` assets were not checked out | Restore `public/places`, `public/maps`, and `public/countries` |

## Where to go next

- Architecture: [architecture.md](architecture.md)
- Contribution rules: [contributing.md](contributing.md)
- Deploy: [deployment.md](deployment.md)
