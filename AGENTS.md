# Agent guide

Hungarian, local-first personal cookbook PWA: React 19, TypeScript, Vite, Tailwind CSS, Lucide, IndexedDB. Deployed to GitHub Pages via `.github/workflows/deploy.yml` on push to `main`. Human-facing docs live in `README.md`. Keep it short and non-technical.

**Open work:** `TODO.md` lists the recipe corrections still to do and how to make them. Read it before changing any recipe, and tick items off as you finish them.

## Commands

Node 22+. Run all of these before considering a change done (CI runs the same):

```sh
npm run lint && npm run typecheck && npm test && npm run build
```

## Layout

- `src/App.tsx`: UI. `src/logic.ts`: scaling, shopping, nutrition. `src/db.ts`: persistence. `src/types.ts`: data model.
- `src/Motif.tsx`: folk patterns (per category) shown when a recipe has no photo. `src/style.css`: styles; colours are variables at the top, with dark-mode values.
- `src/seed.json`: published recipes. `src/seed-update.ts` + `src/previous-image-only-seed.json`: one-time seed upgrade.
- `src/published-sources.json`: recipe ID → handwritten source images (`public/handwritten-sources/`).
- `src/published-covers.json`: recipe ID → cover images (`public/recipe-covers/`).
- `public/sw.js`: service worker, scoped to the app directory; cache versioned from built asset names.

## Rules

- **Privacy:** the repo and Pages site are public. Never commit credentials, secrets, or private data. Don't add handwritten photos without explicit publication permission. Strip EXIF/metadata from images before adding them. Removing a file does not remove it from Git/LFS history.
- **Git LFS:** images in `public/handwritten-sources/` and `public/recipe-covers/` are LFS (see `.gitattributes`). A missing LFS file (pointer only) must fail the tests, not publish silently.
- **Base path:** in CI, `GITHUB_REPOSITORY` makes Vite build under `/recipes/`. Local builds use relative paths. Image paths in the JSON lookups are relative (e.g. `handwritten-sources/x.jpg`) and resolved against the Vite base.
- **Routing:** deep links use URL fragments. No server rewrites.
- **Local data must survive upgrades:**
  - IndexedDB schema changes need additive, versioned migrations that preserve existing objects.
  - Seed IDs are inserted only when absent.
  - The image-only seed upgrade replaces a local recipe only if it exactly matches its saved baseline, so user edits are never overwritten.
  - Image/cover lookups are kept separate from IndexedDB so they apply to recipes already stored locally. A locally uploaded cover takes precedence.
- **Uploads:** user images are redrawn to JPEG via canvas to strip metadata and are stored locally only.
- **Transcriptions:** keep ambiguities and unclear quantities explicitly marked. Don't invent missing details.
- **Nutrition:** values are per 100 g. Incomplete nutrients show as unavailable, never zero. "Verified" only if all contributing entries are verified. No insulin/medical advice.
- **Backup import** is structural validation only, not a security boundary.

## Architecture / future sync

`RecipeRepository` abstracts persistence: `StaticRepository` (read-only seeds), `IndexedRepository` (IndexedDB). `RemoteRepository` is an unimplemented extension point. A future Supabase adapter should use real auth for the two approved accounts, a shared household ID, private storage buckets, and row-level security on every table and storage object. Keep secrets server-side, never in the bundle. Track revisions and deletion tombstones, queue offline changes, use optimistic concurrency with explicit conflict resolution, and migrate local recipes only with consent.
