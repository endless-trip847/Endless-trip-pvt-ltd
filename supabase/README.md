# Supabase

Database schema and storage for journal posts and recommendation inquiries.

## Tables used by this site

| Table | Access | Purpose |
| --- | --- | --- |
| `blog_posts` | Public read via service role in server functions | Journal index and essays |
| `inquiries` | Public insert | Recommendation form submissions |
| `packages` | Public read | Legacy data; site routes redirect `/packages` to destinations |

Row-level security policies allow public read on posts and packages and public insert on inquiries.

## Migrations

SQL files live in `supabase/migrations/`. Apply with the Supabase CLI against the project linked to this repo, or through the Supabase dashboard.

Do not commit `supabase/.temp/` — it holds local CLI state.

## Storage

Migration `20261219101700_site_media_public_bucket.sql` defines a public `site_media` bucket when that migration is applied to your project.

## Environment

Connection keys are documented in [docs/environment.md](../docs/environment.md). Server functions use the service role client in `src/integrations/supabase/client.server.ts`.