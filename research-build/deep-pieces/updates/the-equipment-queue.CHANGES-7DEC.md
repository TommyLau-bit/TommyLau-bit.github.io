# the-equipment-queue: changes, 7 Dec 2026

Copy: research-build/deep-pieces/updates/the-equipment-queue.md (fresh from live). Diff: the-equipment-queue.diff. src/ not touched.
Checker: 0 failures, 2 warnings (exposure map and sources line length, both already on the live piece). Visible words: unchanged, no word-count warning.

## Source, reopened 7 Dec 2026
BLS public API v1, series PCU335311335311 (transformers) and PCU335313335313 (switchgear), read 7 Dec 2026. October 2026 PPI released 13 Nov 2026; November due 15 Dec 2026.
- Transformers: Sep 2025 440.550; Oct 2025 458.356; Dec 2025 455.909; Aug 2026 478.291 (P); Sep 2026 478.291 (P, was 475.1); Oct 2026 483.910 (P).
- Switchgear: Sep 2026 412.180 (P, unchanged at 412.2); Oct 2026 413.606 (P).
- Arithmetic: Sep 2026 / 2020 average 255.3 = 1.873 (87 per cent, index 187.3); year to Sep 2026 478.291 / 440.550 = +8.57 per cent (8.6). Oct: +89.5 per cent on 2020, +5.6 per cent on Oct 2025.

## Decision: keep September (revised), not October
- The year to October (5.6 per cent) is held down by a one-month step in October 2025 (440.6 to 458.4); quoting it would make "rising faster" look weaker for a base-effect reason, and explaining that costs words.
- September keeps both series on the same month (switchgear's 412.2 / +88 per cent stays right) and keeps the chart's last point and fold consistent.
- September is still preliminary (BLS footnote P); the text already says "preliminary for the latest month". No over-claim: 8.6 per cent and 87 per cent are exact to the primary.

## Edits (live line numbers)
1. Line 4: `updated: 2026-12-02` to `updated: 2026-12-07`.
2. Line 220 (chart SVG): aria-label "186 in September 2026, up 86 per cent" to "187 in September 2026, up 87 per cent"; transformer polyline last point and last dot y 47.2 to 45.1; label y 63.2 to 61.1 and "Transformers, +86%" to "Transformers, +87%". Switchgear unchanged. (y from charts.py: Y(187.34) = 45.1.)
3. Line 222 (figcaption): "read 7 November 2026" to "read 7 December 2026".
4. Line 224 (text): "By September 2026 it was 475.1, 86 per cent higher" to "478.3, 87 per cent higher"; "and in the year to September 2026 nearly 8 per cent." to "and 8.6 per cent in the year to September 2026."
5. Line 388 (fold): "read 7 November 2026" to "read 7 December 2026"; "September 2026 475.1." to "September 2026 478.3."
Line 214/277 ("rising faster than in 2023 and 2024"): still right. Sources line: BLS already linked; no change. Summary unchanged, so no bottom-lines.ts change.

## Twin edits (research-build/deep-pieces/equipment/, NOT edited)
- charts.py line 103: `TR = [255.3, 410.3, 425.9, 432.6, 455.9, 475.1]` to `... 455.9, 478.3]`; line 111 label `'Transformers, +86%'` to `'Transformers, +87%'`; line 118 aria-label "186 in September 2026, up 86 per cent" to "187 in September 2026, up 87 per cent".
- assemble.py line 16 (prices-chart caption): "read 7 November 2026" to "read 7 December 2026".
- equipment.src.md line 222: "By September 2026 it was 475.1, 86 per cent higher." to "478.3, 87 per cent higher." (the twin lacks the live year-by-year sentence; if it is ever synced, use the live wording "and 8.6 per cent in the year to September 2026").
- equipment.src.md line 383: "read 7 November 2026" to "read 7 December 2026"; "September 2026 475.1." to "September 2026 478.3."

## GE Vernova, Goldman Sachs, 3 Dec 2026
Transcript (gevernova.com) per scout: Trench close "in the second half of 2027" agrees with fold line 394 "closing expected late 2027"; no new Electrification backlog figure. Nothing in this piece made wrong; no change.

## Not landed yet
BLS November PPI (15 Dec); Siemens Energy annual report (10 Dec); no new Hitachi Energy component page (still 16 Nov).

No LinkedIn post: not a substantial update.

## Fact-check (7 Dec)
Source reopened 7 Dec 2026: BLS public API v2, series PCU335311335311 and PCU335313335313 (the two IDs in the figcaption and fold), 2020 to 2026, pulled fresh.
- Transformers Sep 2026 478.291 (P), Aug 478.291 (P), Oct 483.910 (P), Sep 2025 440.550, Dec 2025 455.909: PASS.
- 2020 average, 12 months: 255.325 (255.3): PASS. 478.291 / 255.325 = 1.873, "87 per cent", index 187.3: PASS.
- Year to Sep 2026: 478.291 / 440.550 = 1.0857, "8.6 per cent": PASS.
- Unchanged year steps re-tested (Dec to Dec): 2021 +34.4%, 2022 +18.0%, 2023 +3.8%, 2024 +1.6%, 2025 +5.4%: PASS.
- Switchgear: 2020 average 219.125; Sep 2026 412.180 (P); 412.180 / 219.125 = 1.881, "+88%", chart y 43.8: PASS.
- Chart scale from the other points: y = 190.7 minus 1.6675 per index point (100 at 190.7, 140 at 124.0); Dec 2022 to Dec 2025 points reproduce 89.5, 79.3, 74.9, 59.7. 187.33 maps to 45.08, drawn 45.1; label offset +16 kept (61.1); no clash with switchgear label (35.8): PASS.
- Aria-label "187 ... up 87 per cent", label "+87%", figcaption and fold "read 7 December 2026", fold "478.3": PASS. No other 475.1 or 86 per cent left in the draft: PASS.
- Twin edits: fold line after the stated replacements is byte-identical to the draft's; charts.py aria-label after replacement identical to the draft's; assemble.py caption after replacement identical: PASS. equipment.src.md line 222 replacement text matches the draft's phrase (twin sentence otherwise differs, as noted).
- Checker: 0 failures, 2 existing warnings. No fixes needed.
