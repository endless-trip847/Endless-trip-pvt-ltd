# Integrations

External service clients. Routes should not import these directly. Use `src/lib/site.functions.ts` for journal reads and inquiry writes unless you are building auth middleware.

## Supabase

| File | Runtime | Role |
| --- | --- | --- |
| `supabase/client.ts` | Browser and SSR fallback | Public anon client from `VITE_*` or `SUPABASE_*` |
| `supabase/client.server.ts` | Server only | Admin client with service role key |
| `supabase/auth-middleware.ts` | Worker / SSR | Session handling when auth routes are enabled |

Required keys are listed in [docs/environment.md](../../docs/environment.md).

## Rules

- Never expose `SUPABASE_SERVICE_ROLE_KEY` to the browser.
- Do not query `blog_posts` or `inquiries` from a route file. Call `listPosts`, `getPost`, or `submitInquiry` in `site.functions.ts` instead.