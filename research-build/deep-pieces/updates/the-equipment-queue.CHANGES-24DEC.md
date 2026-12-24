# the-equipment-queue: changes, 24 Dec 2026

Copy: research-build/deep-pieces/updates/the-equipment-queue.md. Diff: the-equipment-queue.diff.
Checker: 0 failures, 2 warnings (exposure map 193 words, sources line 175 words; both carried from the live piece). Summary unchanged, so no bottom-lines.ts change. `date` unchanged.

## Edits (live line numbers)
1. L4 front matter: `updated: 2026-12-16` to `2026-12-24`.
2. L51 transformer illustration: "10 to 22 weeks" to "8 to 22 weeks" (aria-label and tap changer label).
3. L52 figcaption: "(10 December 2026)" to "(18 December 2026)".
4. L260: "On 10 December 2026" to "On 18 December 2026"; tap changers "10 to 22 weeks" to "8 to 22 weeks".
5. L265 parts chart: aria-label "updated 18 December 2026" and "8 to 22"; bar label "8 to 22". Bar geometry unchanged: every bar is drawn to the top of its range, still 22 weeks (40.9 px on the 156-week scale).
6. L266 figcaption: "Ludvika updated 18 December 2026".
7. L394 fold: "Ludvika updated 18 December 2026"; "tap changers 8 to 22".
8. L425 sources line: component delivery page "(18 December 2026)".

Nothing added or cut. L269 kill test unaffected (bushings still 110 weeks).

## New figure and source
Hitachi Energy, "Delivery times for transformer components", Ludvika "Updated as of Dec 18, 2026", read 24 Dec 2026: tap changers UB and VUBB 8 weeks; UCG, UCL, VUCG, VUCL 9; UZ 22; UCC/UCD on request. Bushings GSBK and ARF 245 to 550 all 110; GOB+ 37; GOH 50; GSA 42; GOE 25 (GOE up to 2550 is 60). Hefei still 4 Aug 2026: ARF 245 and 420 14, ARF 550 16.
https://www.hitachienergy.com/us/en/products-and-solutions/insulation-and-components/transformer-insulation-components/delivery-times-for-transformer-components

## Twin edits (not made; all in research-build/deep-pieces/equipment/)
- charts.py L147: `'10 to 22'` to `'8 to 22'` (keep the value 22). L154 aria: "10 December 2026" to "18 December 2026", "10 to 22" to "8 to 22".
- illos.py L126 label and L131 aria: "10 to 22 weeks" to "8 to 22 weeks".
- assemble.py L10 and L19: "10 December 2026" to "18 December 2026".
- equipment.src.md L266: "On 10 December 2026" to "On 18 December 2026". L270: "10 to 22 weeks" to "8 to 22 weeks". L389: "10 December 2026" to "18 December 2026", "10 to 22" to "8 to 22". L420: "(10 December 2026)" to "(18 December 2026)".
- illos/transformer.svg and illos/parts-chart.svg: rerun illos.py and charts.py. Tested in a scratch copy: with these edits both scripts reproduce the copy's two SVGs exactly.

## What else quotes the changed facts
None found by text search of power.ts, bottom-lines.ts, the study deck, linkedin-posts.md, linkedin-mini-posts.md and the jobs briefs folder (text files only; PDF text not searched). claims.ts mentions Ludvika bushings (140 weeks, a claim's watch list), not tap changers; left alone.

## Not landed yet
None for this item.

## LinkedIn
Not substantial; no post.
