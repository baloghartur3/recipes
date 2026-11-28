# Asztalunk

A Hungarian, local-first personal cookbook built with React, TypeScript, Vite, Tailwind CSS, Lucide and IndexedDB. Its intended GitHub Pages address is **https://baloghartur3.github.io/recipes/** after deployment; this address is not a claim that deployment succeeded.

## Run and verify

Use Node 22 or newer. Run `npm ci`, `npm run dev`, `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build`. GitHub Actions sets `GITHUB_REPOSITORY`, so Vite builds paths under `/recipes/`. Local builds use relative paths. Recipe deep links use fragments, so GitHub Pages does not need server-side route rewriting. The service worker is scoped to the application directory and its cache is versioned from the built asset names.

## Deploy to GitHub Pages

Push the repository to `main`. In GitHub open **Settings → Pages → Build and deployment → Source**, choose **GitHub Actions**. If GitHub Actions are disabled, enable them in **Settings → Actions → General**. The workflow runs lint, type checking, tests and a production build before publishing. Open the Actions run to verify it succeeded, then visit the Pages URL. Initial activation can take a few minutes. This repository was supplied as `baloghartur3/recipes`; never put credentials or private data in the repository.

## Install

On iPhone, open the deployed HTTPS URL in Safari, tap Share, then Add to Home Screen. On Android, use the Chrome menu's Install app/Add to Home screen option, or the install button in Settings when the browser offers it. Open once online so the application shell is cached. Browser storage and operating-system eviction rules still apply; keep backups. Wake Lock and install prompts vary by platform. Keep cooking mode open for timers.

## Recipes and privacy

Use **Receptek → Új recept** to add a recipe; use the pencil on a recipe to edit ingredient groups, quantities, steps, baking stages, photos, notes and verification status. Reorder ingredients and steps with the up/down controls. Uploaded images are redrawn to JPEG using a canvas to remove metadata and are stored locally. Images and personal edits are not synced. The GitHub Pages site and every file in the repository are public. Do not add handwritten photographs to the public repository without explicit publication permission.

The source photographs are in `public/handwritten-sources/` and are publicly accessible through GitHub and Pages. `src/published-sources.json` links images to recipe IDs independently of locally stored edits. The nine originally requested recipes now have source photos and provisional transcriptions; ambiguities remain marked. The remaining handwritten dishes have provisional transcriptions. Missing details and unclear quantities remain marked for review. Source photographs are hidden until the viewer opens them on the recipe page. Four planning or non-recipe pages from the source folder were excluded. Review uncertain quantities against the photos. Files in this folder use Git LFS; run `git lfs install` and `git lfs pull` after cloning. A missing LFS image fails the automated source test rather than publishing pointer files.

Food cover photos live separately in `public/recipe-covers/` (Git LFS) and are mapped to recipe IDs in `src/published-covers.json`. They appear on cards, featured recipes and detail pages; a cover uploaded locally takes precedence on that device. Public cover files are not private, and deleting them from the current version does not erase Git or LFS history.

## Backup and restore

In **Beállítások**, export a full JSON backup, which contains recipes, local photos, shopping list, favourites, ratings and nutrition data. Store it privately: it may contain personal information. Recipe-only export is also available. Import accepts either the full backup or an array of recipe objects; matching IDs are replaced after confirmation, and a full backup also replaces local user settings. Import validation is structural rather than a comprehensive security boundary: only import trusted backups. Browser data can be lost if storage is cleared or the browser is removed. Take a backup before importing or clearing storage.

## Nutrition and scaling

Enter values per 100 g from packaging in a recipe's nutrition section and record the finished weight in the editor. Ingredients measured in units other than g, dkg or kg need a measured gram weight in the ingredient editor. Carbohydrate and fibre are separate EU label values. An incomplete nutrient is displayed as unavailable rather than zero. Values are marked verified only when all contributing entries are verified; arithmetic remains an estimate because actual cooked weights and composition vary. Recipe scaling does not alter baking times. Fractional whole items are labelled approximate. No insulin advice is provided.

## Storage and future sync

`RecipeRepository` separates persistence from the UI, `StaticRepository` describes read-only seeds, and `IndexedRepository` persists recipes. User preferences and lists are separate from recipes. The versioned IndexedDB schema must receive additive upgrade migrations that preserve existing objects; seed IDs are inserted only when absent. The one-time image-only transcription upgrade replaces a local seed only when it exactly matches its saved baseline, so user edits are not overwritten. `RemoteRepository` is an extension point, not a working cloud service.

A future Supabase adapter should use real authentication for the two approved accounts, a shared household identifier, private storage buckets, and server-enforced row-level security on every table and storage object. Keep secrets on the server, never in the static bundle. Track revisions and deletion tombstones, queue offline changes, use optimistic concurrency and present conflicts for explicit resolution; migrate local recipes only after consent. Test authorization across both users and unrelated accounts before enabling sync. No authentication or sync is implemented in this version.

## Known limitations

The seed transcription is provisional and original source images are absent. There is no cloud synchronization. The cooking timer only runs while the application remains active; background throttling can delay it. The app uses a single timer. Shopping units combine compatible mass and volume units but cannot convert spoon or piece measures without ingredient-specific weights. Nutritional data is entered per ingredient name and requires measured mass; units such as cups do not infer weight. The finished weight is entered for the original yield. The app has not been verified by a real iOS or Android installation in this environment.
