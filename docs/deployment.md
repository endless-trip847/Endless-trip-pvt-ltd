# Deployment

The app builds with Vite and TanStack Start, then deploys as a Cloudflare Worker named `endless-trips`.

## Before you deploy

1. `npm test`
2. `npm run typecheck`
3. `npm run build`
4. Confirm Wrangler is logged in: `npx wrangler login`

## Permanent Worker

```bash
npm run deploy
```

That command:

1. Runs `npm run build`
2. Writes the Worker name into `.output/server/wrangler.json`
3. Runs `npx wrangler deploy --config .output/server/wrangler.json --name endless-trips`

## Temporary preview

```bash
npm run deploy:temp
```

Temporary `workers.dev` previews expire. If a preview URL dies, deploy again. Do not treat a temporary URL as the production host.

## Git remotes

The current public remote for this work is:

`https://github.com/endless-trip847/Endless-trip-pvt-ltd`

Push the `ayush-version` branch only. Do not push this work to `main` unless a maintainer asks.

```bash
git push -u origin ayush-version
```

Never force-push.

## Domain notes

- Canonical URLs currently come from `SITE.url` in `src/lib/site.ts`, which is `https://endless-holidays.lovable.app`.
- `endless-trips.in` did not resolve during the last check.
- `endlesstrips.in` is a separate live site. This repository is not that deployment.
- Change `SITE.url` in one place when the production host for this app is decided. Sitemap and page heads follow that value.

## Vercel

This app is not currently deployed from this repository to Vercel. If a custom domain is later pointed at Vercel, connect that host to the intended GitHub repository and branch, set the same environment variables, and update `SITE.url`. Do not assume the current Vercel project is serving this TanStack Start app.

## After deploy

1. Open `/`, `/destinations`, `/destinations/italy`, `/journeys/honeymoon`, `/journal`, `/contact`, `/privacy`, and `/sitemap.xml`.
2. Submit a test inquiry and confirm WhatsApp opens with the enquiry typed in. Tap Send only if you intend to deliver a real test.
3. Confirm journal posts load and the home hero video plays.
4. Set Worker secrets for `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`, and `VITE_TURNSTILE_SITE_KEY` before treating the host as production.
5. Set `VITE_POSTHOG_KEY` and `VITE_POSTHOG_HOST` in the environment that runs `npm run build`. Vite writes those values into the browser bundle. A Worker secret added after the build does not reach PostHog.
