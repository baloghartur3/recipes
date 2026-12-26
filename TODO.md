# TODO: recipe corrections

Review of all 61 recipes then in `src/seed.json` (2026-12-23); three were removed at the owner's request on 2026-12-26. 12 are fine to follow, 49 have gaps, mostly because the handwritten pages are short reminders.

**Status:** all 61 recipes were compared with their photos on 2026-12-23 and 38 were corrected to match the page. What remains is mostly information the pages don't contain. The owner picks which recipes to change; ask before starting on ones they haven't approved. Tick items off, and delete this file when everything is done.

## How to fix a recipe

1. Compare it with its handwritten photo first (`src/published-sources.json` maps recipe ID → image). The photo is the source of truth.
2. Fix transcription mistakes directly.
3. Reuse the owner's other recipes where they cover the gap (noted below).
4. Steps that are not on the page may be added only if they are standard technique, and must be visibly marked as additions (e.g. start with „Kiegészítés:”). The marking format is a proposal; confirm it with the owner.
5. Never guess amounts, fillings or family-specific details. Ask the owner.
6. Keep uncertain quantities marked, and leave `verified` as `false`. Recipe text is Hungarian.

## Do first

- [x] **Make corrections reach existing devices.** `updateSeeds` accepts several baselines; `src/previous-seed-2026-12-23.json` holds the pre-correction versions, and `src/previous-seed-2026-12-26.json` those changed or removed on 2026-12-26. Once these corrections are published, save the then-current version of any recipe you change again as a further baseline.
- [x] **Compare all recipes with their photos.**
- [ ] **Owner to confirm overwritten numbers:** `meggyes-piskota` (140 g flour, 5 tbsp oil and milk), `gundel-palacsinta` (200 g chocolate), `kalacs` (35 ml milk), `naan-kenyer` (180 ml water), `kokusztekercs` (1.5 dl milk), `babka-teszta` (flour; 25 g syrup sugar), `turos-tarte` (50 g whipped cream), `pogi` (100 or 150 g cheese), `kakaos-granola` (coconut oil? 10 or 100 g coconut).

## A. Transcription mistakes

- [x] `choux-craquelin`: 100 g milk is missing from the cream. The short lines on the page separate groups; they are not crossings-out, so also correct the notes about the milk and the 80 g butter. The page reads: boil 450 milk + 75 sugar + salt; pour in 100 milk + 60 g yolk + 30 g vanilla sugar + 60 g pudding powder; stir in 80 g butter; then 50–100 g whipped cream. Placing the craquelin on the choux is not mentioned.
- [ ] `kokusz-kocka`: rolling and salt corrected. Still ask the owner: cocoa or chocolate for the coating, how to make it, baking time, and when the second half of the flour goes in.
- [ ] `meggyes-piskota`: amounts updated but flagged (see above). Adding the flour and cherries is never mentioned.

## B. No instructions at all

- [ ] `amerikai-palacsinta`
- [ ] `kakaos-granola`
- [ ] `piskotatorta-17cm`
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

## F. Confusing or incomplete steps

- [ ] `kardamombullar`: no shaping or filling; glaze and sugar come before baking
- [ ] `malnas-olivatorta`: two baking times, no cream recipe
- [ ] `granola`: never combines wet and dry
- [ ] `kinder-paradiso`: lemon added too late, no assembly
- [ ] `vaniliasodo`: never says to cook until thick
- [ ] `kakaos-kekszrud`: no shaping or slicing; the egg for brushing isn't listed
- [x] `lusta-retes`: layers described out of order
- [ ] `triplacsokis-mousse-torta`: no layering
