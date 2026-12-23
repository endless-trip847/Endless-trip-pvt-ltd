# Environment variables

Local values live in `.env`. That file is gitignored; copy `.env.example` to `.env` and fill in keys from the project owner. Never commit secrets or paste live keys into chat or documentation.

Vite also reads `VITE_` keys into the browser bundle. Server-only keys must not use the `VITE_` prefix.

## Enquiry and spam protection

The form still opens WhatsApp. Server delivery and bot checks use these keys when they are present.

| Variable | Who reads it | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | `inquiry-mail.ts` | Sends the enquiry to the studio inbox |
| `INQUIRY_TO_EMAIL` | `inquiry-mail.ts` | Optional. Defaults to `sales@endlesstrips.in` |
| `INQUIRY_FROM_EMAIL` | `inquiry-mail.ts` | Optional verified Resend sender |
| `TURNSTILE_SECRET_KEY` | `turnstile.ts` | Server-side Cloudflare Turnstile check |
| `VITE_TURNSTILE_SITE_KEY` | `TurnstileField.tsx` | Browser Turnstile widget |

If the Turnstile keys are missing, the form still uses a honeypot and IP rate limit. Set both Turnstile keys before a public launch.

If `RESEND_API_KEY` is missing, `submitInquiry` still accepts a valid human enquiry and the visitor is asked to tap Send in WhatsApp.

## Analytics

| Variable | Who reads it | Purpose |
| --- | --- | --- |
| `VITE_POSTHOG_KEY` | `analytics.ts` | PostHog project token for browser capture |
| `VITE_POSTHOG_HOST` | `analytics.ts` | PostHog ingestion host, for this project `https://us.i.posthog.com` |

Search and enquiry events are always written as first-party JSON logs. PostHog loads opted out, then captures page views and named events only after the visitor allows analytics. Both keys must be present at `npm run build` so Vite can write them into the browser bundle.

## Optional or generated files

| File | Purpose |
| --- | --- |
| `.env` | Local secrets and project keys |
| `.env.example` | Blank key list for a new checkout |
| `.dev.vars` | Wrangler local Worker vars, gitignored |
| `.env.lovable.bak` | Local backup. Do not commit it |

## What breaks when a key is missing

- Without Resend, the studio receives the enquiry only if the visitor taps Send in WhatsApp.
- Without Turnstile keys, bots are slowed by the honeypot and rate limit, not by a challenge.
- Without PostHog keys, conversion events still appear in server logs.

## Rules

- `.env` is gitignored and must stay untracked. Rotate any key that was ever committed.
- Do not log secret values.
- Do not add a secret to `src/lib/site.ts` or any React component.
- After changing `.env`, restart `npm run dev`.
- Cloudflare Worker secrets must be set in the Worker dashboard or with Wrangler. A local `.env` file is not deployed.
