# Asztalunk

A personal Hungarian cookbook that runs in the browser and can be installed on a phone like an app. It works offline.

**Live site:** https://baloghartur3.github.io/recipes/

> ⚠️ **Everything in this repository and on the site is public**, including the handwritten recipe photos and food photos. Don't add anything you wouldn't want strangers to see.

## Using the app

- **Browse and search** recipes, open one, and use **cooking mode** with a timer.
- **Add a recipe:** Receptek → Új recept.
- **Edit a recipe:** tap the pencil on the recipe page.
- **Scale** a recipe up or down. Baking times stay the same.
- **Shopping list, favourites, ratings, and nutrition** are built in.

### Your edits stay on your device

Recipes you add or edit in the app are saved **only in that browser**. They are not synced to other phones or to the website. To move them between devices:

1. Open **Beállítások** and export a backup (JSON).
2. Import that file on the other device.

Keep backups. If browser data is cleared, local edits are lost.

### Install on a phone

- **iPhone:** open the site in Safari → Share → *Add to Home Screen*.
- **Android:** open it in Chrome → menu → *Install app*.

Open the site once while online so it works offline afterwards.

## Updating the published recipes

The recipes everyone sees come from `src/seed.json`. To change them, edit that file on GitHub (in the browser, press `.` to get an editor) and commit to `main`. The site rebuilds and redeploys automatically within a few minutes.

- **Handwritten source photos** go in `public/handwritten-sources/` and are linked in `src/published-sources.json`.
- **Food cover photos** go in `public/recipe-covers/` and are linked in `src/published-covers.json`.

Deleting a photo later does **not** remove it from Git history.

## Running it locally

Requires Node 22+ and [Git LFS](https://git-lfs.com/) (the photos are stored with it).

```sh
git lfs install && git lfs pull
npm ci
npm run dev
```

Before pushing, check that everything passes:

```sh
npm run lint && npm run typecheck && npm test && npm run build
```

## Known limitations

- Many transcriptions of handwritten recipes are provisional. Unclear quantities are marked for review against the photos.
- No sync between devices or users (yet).
- Only one cooking timer, and it only runs while the app is open.
- Nutrition needs gram weights. Cups, spoons and pieces aren't converted automatically.
- Not yet tested on a real iOS/Android install.
