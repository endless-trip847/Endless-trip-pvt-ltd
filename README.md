# Endless Trips

Endless Trips is the public website for Endless Trips Pvt. Ltd., an Ahmedabad travel studio. The site presents country guides, a journal, studio information, and a recommendation form for Indian travellers.

This repository is a TanStack Start application. Pages live in `src/routes`. Domain behaviour lives in deep modules under `src/lib` and `src/data`. Visual pieces live in `src/components`.

## Start here

1. Read [docs/setup.md](docs/setup.md) and run the site locally.
2. Read [docs/environment.md](docs/environment.md). WhatsApp works without keys. Mail, Turnstile, and PostHog need the keys listed there.
3. Read [docs/architecture.md](docs/architecture.md) before changing a page or a module.
4. Use [docs/contributing.md](docs/contributing.md) for branch, commit, and review rules.
5. Use [docs/deployment.md](docs/deployment.md) only when you are ready to publish.

A new engineer or agent should be able to install, run, test, and find the right module from these documents alone.

## What the site does

| Route | Purpose |
| --- | --- |
| `/` | Home: hero video, featured countries, map explorer, journal teasers |
| `/destinations` | Country directory grouped into featured, further afield, and India |
| `/destinations/$country` | One country guide: facts, map, places, gallery, inquiry |
| `/journal` | Journal index from the local journal catalogue |
| `/journal/$slug` | One journal essay |
| `/about` | Studio story and team |
| `/journeys` and `/journeys/$slug` | Trip-type landing pages: honeymoon, family, friends, slow travel, celebration |
| `/contact` | Recommendation form and studio contact facts |
| `/privacy`, `/terms`, `/cancellation` | Privacy, terms, and cancellation policies |
| `/sitemap.xml` | XML sitemap of static pages, countries, journeys, policies, and journal posts |
| `/packages` and `/packages/$slug` | Redirect to `/destinations` |

## Everyday commands

```bash
npm install
npm run dev
npm test
npm run typecheck
npm run build
```

The local site listens on [http://localhost:8080/](http://localhost:8080/).

## Documentation map

| Document | What it covers |
| --- | --- |
| [docs/setup.md](docs/setup.md) | Install, local run, tests, and first-day checklist |
| [docs/environment.md](docs/environment.md) | Every environment variable, where it is read, and what happens if it is missing |
| [docs/architecture.md](docs/architecture.md) | Module map, interfaces, and where to put a change |
| [docs/contributing.md](docs/contributing.md) | Branching, commits, tests, and review |
| [docs/deployment.md](docs/deployment.md) | Cloudflare Worker deploy, temporary previews, and domain notes |
| [src/lib/README.md](src/lib/README.md) | Site, inquiry, journal, sitemap, and server-function modules |
| [src/data/README.md](src/data/README.md) | Country catalogue, country pages, place guides, and map explorer |
| [src/routes/README.md](src/routes/README.md) | File routes and what each loader may call |
| [src/components/site/README.md](src/components/site/README.md) | Site components and the modules they may use |
| [src/integrations/README.md](src/integrations/README.md) | Supabase clients and auth helpers |
| [scripts/README.md](scripts/README.md) | Tests, deploy, and asset scripts |
| [supabase/README.md](supabase/README.md) | Schema, migrations, and storage |
| [AGENTS.md](AGENTS.md) | Short operating notes for coding agents |

## Repository layout

```
src/routes/              File-based pages
src/lib/                 Site identity, inquiry, journal, sitemap, server functions
src/data/                Country catalogue, place guides, maps
src/components/site/     Page sections and chrome
src/components/ui/       Shared UI primitives
src/integrations/        Supabase clients
public/                  Static images, maps, video posters
scripts/                 Tests, deploy, asset maintenance
supabase/                Database migrations
docs/                    Setup, environment, architecture, contribution, deployment
```

## Safety rules

- Do not commit `.env`, `.env.lovable.bak`, or `supabase/.temp`.
- Do not put the Supabase service role key in client code.
- Do not push to `main` unless a maintainer asks for that explicitly.
- Prefer a module interface over copying logic into a route or component.
