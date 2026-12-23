# TODO: recipe corrections

Review of all 61 recipes in `src/seed.json` (2026-12-23). 12 are fine to follow, 49 have gaps, mostly because the handwritten pages are short reminders.

**Status:** nothing below is fixed yet. The owner picks which recipes to change; ask before starting on ones they haven't approved. Tick items off, and delete this file when everything is done.

## How to fix a recipe

1. Compare it with its handwritten photo first (`src/published-sources.json` maps recipe ID → image). The photo is the source of truth.
2. Fix transcription mistakes directly.
3. Reuse the owner's other recipes where they cover the gap (noted below).
4. Steps that are not on the page may be added only if they are standard technique, and must be visibly marked as additions (e.g. start with „Kiegészítés:”). The marking format is a proposal; confirm it with the owner.
5. Never guess amounts, fillings or family-specific details. Ask the owner.
6. Keep uncertain quantities marked, and leave `verified` as `false`. Recipe text is Hungarian.

## Do first

- [ ] **Make corrections reach existing devices.** `updateSeeds` replaces a stored recipe only if it is new or exactly matches `src/previous-image-only-seed.json` (32 old placeholders). Editing `seed.json` alone therefore changes nothing for anyone who has already opened the app. Before changing recipes, save the current versions as an additional baseline and let `updateSeeds` accept several baselines per ID. Keep the old baseline, never overwrite user edits, and add tests for: unmodified old placeholder, unmodified current version, user-edited recipe.
- [ ] **Compare the remaining 53 recipes with their photos.** Only these 8 were compared: `naan-kenyer`, `chocolate-chip-cookie`, `nutella-swirl-cookies`, `choux-craquelin`, `kokusz-kocka`, `mezes-kremes`, `meggyes-piskota`, `csokis-keksz`. Three of them had likely mistakes (section A), so expect more.

## A. Transcription mistakes

- [ ] `choux-craquelin`: 100 g milk is missing from the cream. The short lines on the page separate groups; they are not crossings-out, so also correct the notes about the milk and the 80 g butter. The page reads: boil 450 milk + 75 sugar + salt; pour in 100 milk + 60 g yolk + 30 g vanilla sugar + 60 g pudding powder; stir in 80 g butter; then 50–100 g whipped cream. Placing the craquelin on the choux is not mentioned.
- [ ] `kokusz-kocka`: the page seems to say to roll the cooled pieces in the coating on all sides, not fold it in. Half of the flour mix goes in, then the milk; coconut last. The page lists no cocoa or chocolate for the coating and no baking time: ask the owner.
- [ ] `meggyes-piskota`: the overwritten flour amount could be 140 g, not 180–190 g; the oil and milk (5 or 6 tbsp) are overwritten too. Ask the owner. Adding the flour and cherries is never mentioned.

## B. No instructions at all

- [ ] `amerikai-palacsinta`
- [ ] `kakaos-granola`
- [ ] `piskotatorta-17cm`
- [ ] `brownie-batch2`
- [ ] `malnas-sajttorta-batch2`
- [ ] `haromcsokis-kremes-csokitorta`: one ingredient is also cut off in the photo
- [ ] `mezes-kremes`: the cream also has an unnamed „20 dkg” on the page, probably sugar; ask the owner
- [ ] `zserbo-egesz-adag`: `zserbo` has the dough method

## C. Key ingredient or amount missing (ask the owner)

- [ ] `chocolate-chip-cookie`: no egg or chocolate (not on the page either), no mixing
- [ ] `muszaka`: most amounts, flour and butter for the besamel, layering, baking
- [ ] `babka-teszta`: flour amount, filling
- [ ] `gozgomboc`: filling, making the dough
- [ ] `choco-chip-cookie-babo`: chocolate amount and when to add it
- [ ] `citromos-pite`: pastry recipe, baking
- [ ] `somloi-galuska`: the cream

## D. Mixing or shaping missing

- [ ] `brownie-keksz`
- [ ] `banankenyer`
- [ ] `nutella-swirl-cookies`
- [ ] `csokis-keksz`
- [ ] `sajtos-stangli`
- [ ] `burtos-sajtos-falatok` (Kürtős kalács falatok)
- [ ] `rugelach`: also filling and syrup
- [ ] `naan-kenyer`: also cooking
- [ ] `szamtorta`: also baking and assembly
- [ ] `hokifli`

## E. Stops before the end

- [ ] `csaszarmorzsa`: frying; the butter and brown sugar are never used
- [ ] `turogomboc`: shaping, cooking
- [ ] `turos-tarte`: assembly, what to bake when
- [ ] `karfiol-egetett`: seasoning, amounts
- [ ] `kokusztekercs`: rolling up, chilling
- [ ] `csokis-pofi`: everything after the first step; `csokis-pofi-reszletes` has the full method
- [ ] `pizza`: topping, baking
- [ ] `zserbo`: layering, baking, glaze
- [ ] `gundel-palacsinta`: making and filling the pancakes
- [ ] `muhammara`: roasting time, several amounts
- [ ] `sajttorta`: chilling time
- [ ] `bejgli-ket-rud-dios`, `bejgli-ket-rud-makos`: filling, rolling, baking; `bejgli-bebe-negy-rud` has these

## F. Confusing or incomplete steps

- [ ] `kardamombullar`: no shaping or filling; glaze and sugar come before baking
- [ ] `malnas-olivatorta`: two baking times, no cream recipe
- [ ] `granola`: never combines wet and dry
- [ ] `kinder-paradiso`: lemon added too late, no assembly
- [ ] `vaniliasodo`: never says to cook until thick
- [ ] `kakaos-kekszrud`: no shaping or slicing; the egg for brushing isn't listed
- [ ] `lusta-retes`: layers described out of order
- [ ] `triplacsokis-mousse-torta`: no layering
