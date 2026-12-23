# Routes

TanStack Start file routes. A route may load data, set head tags, and compose components. Domain rules belong in `src/lib` or `src/data`.

| File | Path | Loader or action |
| --- | --- | --- |
| `__root.tsx` | shell | Header, footer, WhatsApp button, TravelAgency JSON-LD |
| `index.tsx` | `/` | `featuredCountries(6)` and `listPosts()` |
| `destinations.tsx` | `/destinations` | `countryDirectory()` |
| `destinations_.$country.tsx` | `/destinations/$country` | `getCountryPage(slug)` or not found |
| `journal.tsx` | `/journal` | `listPosts()` |
| `journal_.$slug.tsx` | `/journal/$slug` | `getPost()`, then journal presentation helpers |
| `about.tsx` | `/about` | Static studio page |
| `contact.tsx` | `/contact` | Recommendation form; optional `country` or `pkg` search |
| `sitemap[.]xml.ts` | `/sitemap.xml` | `buildSitemapXml()` |
| `packages.tsx` | `/packages` | Redirect to `/destinations` |
| `packages_.$slug.tsx` | `/packages/$slug` | Redirect to `/destinations` |

## Head tags

Use `pageHead()` from `src/lib/site.ts`. Journal articles add the extra fields from `journalArticleHead()`.

## Adding a route

1. Add the file under `src/routes`.
2. Load through an existing module when the data already has an owner.
3. Add the path to the sitemap module if the page is public.
4. Document the route in this file.
