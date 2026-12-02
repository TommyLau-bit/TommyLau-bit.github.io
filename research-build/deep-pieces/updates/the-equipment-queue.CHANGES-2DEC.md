# the-equipment-queue: changes, 2 Dec 2026

Copy: research-build/deep-pieces/updates/the-equipment-queue.md (live file untouched). Diff: the-equipment-queue.diff.
Visible words: 3,594 (was 3,592; cap 3,600). Checker: one FAIL (the expected `updated:` set), two existing warnings (exposure map 193 words, sources line 175 words). No other failures.

## Source (reopened 2 Dec 2026)
Hitachi Energy, Delivery times for transformer components, Ludvika section, "Updated as of Nov 16, 2026":
https://www.hitachienergy.com/us/en/products-and-solutions/insulation-and-components/transformer-insulation-components/delivery-times-for-transformer-components
Read directly 2 Dec 2026. Page date confirmed (the 28 Nov scout missed it). Figures: GSBK 135; ARF 245, 300, 362, 420: 130; ARF 550: 135; GSA-OA/ARF AF/ED 170 and 245 kV: 42; GSA-OO 42; GOH 50; GOB+ 38; GOE 25; tap changers UB 10, UZ 22, UCG and UCL 11. Hefei still "Updated as of Aug 04, 2026" (not rechecked in detail beyond the scout; unchanged per scout).

## Edits (all fix-in-place; the piece never says it changed)
1. Front matter `updated: 2026-11-17` to `updated: 2026-12-02`. `date` unchanged.
2. Line 52 figcaption: component page date 29 October 2026 to 16 November 2026.
3. Line 260: "On 29 October 2026 it gave 135 weeks" to "On 16 November 2026 it gave 130 to 135 weeks" (GSBK and ARF bushings, Ludvika). The point stands: still longer than a whole transformer took in 2010, and far above the 2012 five months.
4. Line 265 chart: aria-label date and figures (130 to 135; GOH 50; GOB plus and GSA 38 to 42); group label "From Sweden, Oct 2026" to "Nov 2026"; top bar kept at 135 weeks (range top, same convention as the 10 to 22 tap-changer bar), label "130 to 135"; GOH bar 46 to 50 (width 85.5 to 92.9, label x 288.9); GOB+ and GSA bar 40 to 38 to 42 (width 74.4 to 78.1, label x 274.1). Title still true.
5. Line 266 figcaption: Ludvika date to 16 November 2026.
6. Line 394 fold "Parts": "ARF bushings 245 to 420 kV, 130 weeks; GSBK and ARF 550 kV, 135; GSA-OA, ARF AF and ED 245 kV, 42; GOH 50; GOB+ 38; GSA 42; GOE 25; tap changers 10 to 22."
7. Line 425 sources line: component delivery page date (29 October 2026) to (16 November 2026); link kept.

Unchanged, checked:
- Line 51 drawing aria-label "some now take 135 weeks": still true (GSBK, ARF 550).
- Line 269 kill test ("Swedish bushing waits falling below a year would kill it"): stated as a test, nowhere described as met; still not met (130 to 135 weeks, about two and a half years). No edit needed.
- Line 287 watch (component page shows whether parts are easing): fine as is.
- Summary unchanged, so no bottom-lines.ts change.

## Flag for Tommy (not edited)
- claims.ts (equipment queue claim, `watch`) quotes "the 140 weeks quoted for some Ludvika bushings". Claims are never reworded; it is a record from an earlier reading, not a wrong fact about that date, so left alone. Tommy to decide if he sees it as a wrong fact to fix in place.

## Twin: research-build/deep-pieces/equipment/equipment.src.md (not edited; same edits to apply)
- Line 266: "On 29 October 2026 it gave 135 weeks for its GSBK and ARF high-voltage bushings of 245 to 550 kilovolts from Ludvika, Sweden; other series from the same plant quote 27 to 46 weeks." becomes "On 16 November 2026 it gave 130 to 135 weeks for its GSBK and ARF high-voltage bushings of 245 to 550 kilovolts from Ludvika, Sweden; other series from the same plant quote 25 to 50 weeks."
- Line 389: same replacement as edit 6 above.
- Line 420 sources: "component delivery page</a> (29 October 2026)" to "(16 November 2026)".
- Chart figures (parts-chart) are built from the piece; apply edit 4 if the src build carries its own chart data.

## Not landed yet (per scout section 4, not re-verified by me)
No EDGAR filings with backlog or lead-time figures 27 Nov to 2 Dec (GE Vernova, Eaton, Hubbell, Vertiv, Quanta). Siemens Energy annual report due 10 Dec. Nothing primary from HD Hyundai Electric, Hyosung, LS Electric, Prolec GE, Schneider, EEI or DOE transformer data.

## LinkedIn post
Not drafted: a small refresh of one source, not a substantial update.

## Fact-check (2 Dec)
Source reopened 2 Dec 2026: Hitachi Energy component delivery page, Ludvika "Updated as of Nov 16, 2026"; Hefei "Updated as of Aug 04, 2026".
- Edit 2, drawing figcaption date 16 November 2026: PASS.
- Edit 3, text "130 to 135 weeks" GSBK and ARF, Ludvika (ARF 245/300/362/420 130; ARF 550 and GSBK 135): PASS. Tap changers 10 to 22 (UB 10, UZ 22, UCG/UCL 11): PASS.
- Edit 4, chart: aria-label, group label Nov 2026, GOH 50, GOB+ 38 and GSA 42 ("38 to 42"): PASS. Bars drawn at range top (135 = 251.0; 50 = 92.9; 42 = 78.1; scale 96.67 px per 52 weeks), same convention as tap changers (22 = 40.9) and DOE "about 22"; label x = bar end + 6: PASS. Hefei bars 16 and 14 unchanged and still true: PASS.
- Edit 5, chart figcaption: PASS.
- Edit 6, fold Parts (ARF 245 to 420 130; GSBK and ARF 550 135; GSA-OA/ARF AF/ED 42 (≤170 and 245); GOH 50; GOB+ 38; GSA-OO 42; GOE 25): PASS.
- Edit 7, sources line date: PASS.
- Unchanged lines 51/55 ("some now wait 135 weeks") and kill test (below a year, not met): PASS.
- Checker: only the known `updated` FAIL; two old warnings. No dashes added.
- Twin list: the three src.md edits are correct (fold line 389 is byte-identical to the live fold, so the same replacement applies; line 266 wording differs from the piece but "25 to 50" is right: GOE 25 to GOH 50). INCOMPLETE: the twin also needs charts.py lines 143 to 146 and 154 (Nov 2026; 135 label "130 to 135"; GOH 50; GOB+ and GSA 42 label "38 to 42"; aria text), assemble.py line 19 (parts-chart caption date) and assemble.py line 10 (transformer drawing caption date), then re-run charts.py.
