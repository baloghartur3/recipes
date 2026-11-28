# Handwritten recipe sources

This directory is reserved for explicitly approved, public handwritten photographs. It is currently empty of images. Files matching the image extensions in `.gitattributes` are stored with Git LFS, and GitHub Actions checks out the actual files before building Pages.

Before adding an image, remove EXIF and other metadata, preserve readable handwriting, and confirm publication approval. Add its relative path (for example `handwritten-sources/example.jpg`) to the array for the recipe ID in `src/published-sources.json`. These references are resolved relative to the deployed Vite base path. The lookup is separate from IndexedDB so existing device edits are preserved and new source photos can appear for recipes already stored locally.

Removing a file from the current folder and index stops linking it from the app; it does **not** remove it from Git history, LFS storage, other clones, caches, backups, or previously published deployments. Coordinate permanent removal separately.
