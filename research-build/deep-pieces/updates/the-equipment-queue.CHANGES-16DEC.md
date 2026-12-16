# the-equipment-queue: changes, 16 Dec 2026

Copy: research-build/deep-pieces/updates/the-equipment-queue.md. Diff: the-equipment-queue.diff.
Checker: 0 failures, 2 warnings (exposure map 193 words, sources line 175 words; both carried from the live piece). Visible words 3,599 (live about 3,596). Summary unchanged, so no bottom-lines.ts change. `date` unchanged; `updated: 2026-12-16`.

## Decision on the BLS revision
Corrected September 2026 in place rather than moving the piece to November. The chart, its aria-label (187 and 188, up 87 and 88 per cent) and every sentence stay on the same month; only the revised values move. Moving to November would change the year-on-year figure from 8.4 to 5.9 per cent, a change of framing, not a fix.

## Edits (live line numbers)
1. L4 front matter: `updated: 2026-12-07` to `2026-12-16`.
2. L51 transformer illustration (aria-label and lid label): "135 weeks" to "110 weeks" (twice).
3. L52 figcaption: Hitachi page "(16 November 2026)" to "(10 December 2026)".
4. L220 prices chart: regenerated with transformer September 2026 477.8 and switchgear 412.1 (end points move 0.3 and 0.1 px; aria-label and "+87%", "+88%" labels unchanged).
5. L221 figcaption: "read 7 December 2026" to "read 16 December 2026".
6. L224: "478.3" to "477.8"; "rose 8.6 per cent" to "rose 8.4 per cent". "87 per cent" and "It has done the opposite" still hold (November 482.724 P).
7. L260: "On 16 November 2026 it gave 130 to 135 weeks for its GSBK and ARF high-voltage bushings from Ludvika, Sweden; in 2012 the Department..." to "On 10 December 2026 it gave 110 weeks for its GSBK and ARF high-voltage bushings from Ludvika, Sweden, down from 130 to 135 in November. In 2012 the Department..."; "are quoted at 10 to 22 weeks" to "take 10 to 22 weeks" (word budget).
8. L265 parts chart: regenerated: heading "From Sweden, Dec 2026"; bar 135 to 110, label "110"; GOB+ and GSA label "37 to 42"; aria-label "updated 10 December 2026 ... 110 weeks ... 37 to 42". Title (L263) still true: 110 weeks is over two years, against five to 12 months for a whole transformer in 2010.
9. L266 figcaption: "Ludvika updated 10 December 2026"; cut "Lower-voltage bushings and tap changers show the strain is not everywhere." (repeats L260; word budget).
10. L269 kill test unchanged: 110 weeks is not below a year.
11. L388 fold: "read 16 December 2026"; September 2026 "477.8"; switchgear "412.1".
12. L394 fold: "Ludvika updated 10 December 2026: GSBK and ARF bushings 245 to 550 kV, 110 weeks;" (replaces the 130 and 135 entries); "GOB+ 37".
13. L425 sources line: component delivery page "(10 December 2026)".

## New figures and sources
- BLS PPI, PCU335311335311 and PCU335313335313, BLS public API v1, read 16 Dec 2026 (release of 15 Dec): transformers Sep 2026 477.750 (P), Sep 2025 440.550, so 8.4% a year; 477.750 / 255.325 = 87.1% above 2020. Switchgear Sep 2026 412.073 (P), 188.1 indexed. Nov 2026 transformers 482.724 (P), not used. https://data.bls.gov/timeseries/PCU335311335311
- Hitachi Energy, "Delivery times for transformer components", Ludvika "Updated as of Dec 10, 2026", read 16 Dec 2026: GSBK 110 weeks; ARF 245, 300, 362, 420, 550 all 110; GOB+ 37; GOH 50; GSA 42; GOE 25 (GOE up to 2550 is 60); tap changers 10 to 22. Hefei unchanged (4 Aug 2026). https://www.hitachienergy.com/us/en/products-and-solutions/insulation-and-components/transformer-insulation-components/delivery-times-for-transformer-components

## Siemens Energy Annual Report 2026 (item 3)
Not reopened at the PDF myself; the scout's reading repeats €52bn, €14,106m and 1.70, the figures the piece already carries from the 11 Nov release. Listed company still Siemens Energy AG. No line changed.

## Twin edits (do not apply here; apply to research-build/deep-pieces/equipment/)
- charts.py L103: `478.3` to `477.8`; L104: `412.2` to `412.1`.
- charts.py L143: `('H', 'From Sweden, Nov 2026')` to `('H', 'From Sweden, Dec 2026')`; L144: `135, 'c-bar', '130 to 135'` to `110, 'c-bar', '110'`; L146: `'38 to 42'` to `'37 to 42'`; L154 aria: "updated 16 November 2026: high-voltage bushings of 245 to 550 kilovolts, 130 to 135 weeks; GOH bushings 50; GOB plus and GSA bushings 38 to 42" to "updated 10 December 2026: high-voltage bushings of 245 to 550 kilovolts, 110 weeks; GOH bushings 50; GOB plus and GSA bushings 37 to 42". (Run this way, charts.py reproduces the copy's two SVGs exactly.)
- illos.py L117 "some now wait 135 weeks from Sweden" to "110 weeks"; L131 aria "some now take 135 weeks" to "110 weeks".
- assemble.py L10 caption "(16 November 2026)" to "(10 December 2026)"; L19 parts caption "Ludvika updated 16 November 2026" to "10 December 2026" and drop " Lower-voltage bushings and tap changers show the strain is not everywhere."
- equipment.src.md L222: "478.3" to "477.8". L266: "On 16 November 2026 it gave 130 to 135 weeks" to "On 10 December 2026 it gave 110 weeks", and after "from Ludvika, Sweden" add ", down from 130 to 135 in November" (sentence split as in the copy). L286: "wait 135 weeks" to "wait 110 weeks". L383: "read 7 December 2026" to "read 16 December 2026", "478.3" to "477.8", "412.2" to "412.1". L389: same edit as copy L394. L420 sources: "(16 November 2026)" to "(10 December 2026)". The src has no 8.6 per cent line.

## power.ts
No card quotes the PPI, the Ludvika bushing weeks or these Siemens figures (grep of src/data/power.ts). No edit needed. No other file in src or public quotes 478.3, 8.6 per cent or 135 weeks.

## Not landed yet
None for this chapter's items; all three landed (BLS 15 Dec, Hitachi 10 Dec, Siemens 10 Dec).

## LinkedIn
Not substantial (two refreshed numbers); no post drafted.

## Fact-check (16 Dec)
Independent check; sources re-opened by the checker.
- BLS PPI (API v1, pulled 16 Dec, release of 15 Dec): transformers Sep 2026 477.750 P, Sep 2025 440.550 (8.4%), 2020 average 255.325 (477.8 is 87.1% higher, 187); switchgear Sep 2026 412.073 P, 2020 average 219.125 (188.1, +88%). Chart end points recomputed: 45.4 and 43.9, as drawn. L224, L220 aria-label and labels, L388 fold: PASS.
- Hitachi Energy component page, Ludvika "Updated as of Dec 10, 2026", re-read 16 Dec: GSBK and ARF 245 to 550 all 110 weeks; GOB+ 37; GOH 50; GSA-OA/ARF AF/ED 245 42; GSA-OO 42; GOE 25; tap changers UB 10 to UZ 22. Hefei 4 Aug 2026: ARF 245 and 420 14, ARF 550 16. L51, L52, L260, L265 (bar 204.5 px = 110 weeks), L266, L394, L425: PASS.
- "Down from 130 to 135 in November": no Wayback snapshot of the page exists; rests on the 2 Dec fact-check of the 16 Nov page (CHANGES-2DEC, ARF 245 to 420 130, GSBK and ARF 550 135) and the live fold. PASS. FIXED: the fold no longer recorded the November figures, so L394 now reads "110 weeks (130 to 135 on 16 November 2026);" so the sentence's earlier figure stays sourced in the piece.
- Siemens Energy Annual Report 2026 (10 Dec PDF, downloaded and read by the checker): GT orders 23,979, revenue 14,106, book-to-bill 1.70, backlog €52 billion. PASS; no line changes.
- Cut sentence in L266 figcaption: L260 still carries the point; nothing refers to it. PASS.
- No update or correction language in the text ("updated 10 December 2026" names Hitachi's page date, as before). No em or en dashes; British spelling. PASS.
- Files: nothing under src/ or public/ was touched. At ship, only src/content/journal/the-equipment-queue.md is replaced (charts and illustration are inline SVG). Build twins in research-build/deep-pieces/equipment/ are stale as listed above, plus illos/transformer.svg and illos/parts-chart.svg (regenerate from illos.py and charts.py).
- Checker: 0 failures, 2 warnings (carried). Diff regenerated.
