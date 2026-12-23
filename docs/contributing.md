# Contributing

## Branching

- `main` is the remote default branch. Do not push to it from this redesign unless a maintainer asks.
- `ayush-version` is the working branch for the current site.
- Create feature branches from `ayush-version` when a change needs review.

## Before you change code

1. Read [architecture.md](architecture.md).
2. Find the module that already owns the behaviour.
3. Change the module, then update callers.
4. Add or adjust a test at that module's interface.

## Local checks

```bash
npm test
npm run typecheck
npm run build
```

If you changed a page, open it locally and use the interaction: submit the contact form, open a country, change a map region, open a journal essay.

## Commits

- Keep commits focused.
- Do not commit `.env`, `.env.lovable.bak`, or `supabase/.temp`.
- Do not rewrite published history.
- Write the commit message around why the change exists.

## Pull requests

- Target `ayush-version` unless asked otherwise.
- Describe the module interface that changed.
- List the routes you verified.
- Note any environment or deploy change.

## Code rules

- Put imports at the top of the file.
- Keep domain rules out of routes and components.
- Prefer an existing module over a new helper that only passes values through.
- Match the existing visual language. This is a finished travel site, not a blank canvas.

## Documentation

If you add a module, add its interface to [architecture.md](architecture.md) and the folder README. If you add an environment variable, add it to [environment.md](environment.md) and `.env.example`.
