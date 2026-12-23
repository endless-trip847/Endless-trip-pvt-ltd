# Scripts

Maintenance and verification scripts. None of these run in the browser bundle.

## Verification

| Script | npm command | Purpose |
| --- | --- | --- |
| `test-modules.mjs` | `npm test` | Asserts deep-module public interfaces through Vite |

## Deploy

| Script | npm command | Purpose |
| --- | --- | --- |
| `deploy-cloudflare.mjs` | `npm run deploy` | Build, inject Worker env vars, Wrangler deploy |

## Asset and content maintenance

These scripts regenerate maps, place photos, or seed data. Run only when a maintainer asks or when country assets change.

- `build-destination-assets.mjs`, `prepare-interactive-maps.mjs` — map and destination assets
- `place-catalog.mjs`, `download-life-photos.mjs`, `refresh-life-photos.mjs`, `replace-bad-place-photos.mjs` — place imagery
- `seed*.sql`, `*.export.json` — database seed exports (handle as sensitive if they contain real data)

See [docs/deployment.md](../docs/deployment.md) for production deploy steps.