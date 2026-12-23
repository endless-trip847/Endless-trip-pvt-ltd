# Environment variables

Local values live in `.env`. That file is gitignored; copy `.env.example` to `.env` and fill in keys from the project owner. Never commit secrets or paste live keys into chat or documentation.

Vite also reads `VITE_` keys into the browser bundle. Server-only keys must not use the `VITE_` prefix.

## Required keys

| Variable | Who reads it | Purpose |
| --- | --- | --- |
| `SUPABASE_URL` | Server client, auth middleware, Cloudflare deploy | Supabase project URL |
| `SUPABASE_PUBLISHABLE_KEY` | Browser fallback, auth middleware, Cloudflare deploy | Public anon or publishable key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server admin client, Cloudflare deploy | Server-only key for journal reads and inquiry inserts |
| `SUPABASE_PROJECT_ID` | Cloudflare deploy script | Copied into the Worker vars |
| `VITE_SUPABASE_URL` | Browser Supabase client | Same URL as `SUPABASE_URL`, exposed to the client |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Browser Supabase client | Same public key as `SUPABASE_PUBLISHABLE_KEY` |

## Optional or generated files

| File | Purpose |
| --- | --- |
| `.env` | Local secrets and project keys |
| `.env.example` | Blank key list for a new checkout |
| `.dev.vars` | Wrangler local Worker vars, gitignored |
| `.env.lovable.bak` | Local backup. Do not commit it |

## What breaks when a key is missing

- Missing `SUPABASE_URL` or `SUPABASE_SERVICE_ROLE_KEY`: server functions throw when a journal page or inquiry runs.
- Missing `VITE_SUPABASE_URL` or `VITE_SUPABASE_PUBLISHABLE_KEY`: the browser client throws if client-side Supabase is used.
- Missing any deploy key: `npm run deploy` exits before Wrangler runs.

## Rules

- Keep the service role key on the server. `src/integrations/supabase/client.server.ts` is the only admin client.
- Do not log secret values.
- Do not add a secret to `src/lib/site.ts` or any React component.
- After changing `.env`, restart `npm run dev`.
