# building-your-own-power: changes, 24 Dec 2026

Copy: updates/building-your-own-power.md. Diff: updates/building-your-own-power.diff. Live file untouched.

## Edited
1. Line 4: `updated:` 2026-11-28 to 2026-12-24 (set to the real publish day if later).
2. Line 223: "Its vote is set for December 2026." is now "The regulator approved them on 16 December 2026."
3. Line 236, routes chart: aria-label "signed March 2026, vote pending" is now "signed March 2026, approved December 2026"; label "5,278 MW, vote pending" is now "5,278 MW, approved". No mark moved: the hollow dot stays at the March 2026 signing (line 347).
4. Line 345: "vote set for December 2026" is now "approved by the Commission 4 to 1 on 16 December 2026 (docket U-37882, minutes)".
5. Line 349: October inventory (69,802 and 11,846 MW, "next release 23 December 2026") replaced by November (71,870 and 12,201 MW, released 22 December 2026). The Orange County sentence now says why building is below September. The Ohio search now covers September, October and November.
6. Line 376, sources: links added to the Commission minutes and the Entergy release.

Nothing else added or cut. Texas TCEQ lines unchanged.

## New figures and sources
- Approval, 4 to 1, 16 Dec 2026: LPSC minutes, Ex. 7, https://lpsc.louisiana.gov/docs/minutes/December_16_2026_Minutes.pdf (read). The vote grants the motion for approval and accepts the settlement filed 3 Dec 2026.
- Seven units, "approximately 5,300 megawatts": Entergy release, 16 Dec 2026, https://www.entergy.com/news/metas-data-center-in-richland-parish-brings-4b-in-customer-benefits-set-to-save-entergy-louisiana-customers-an-average-of-100-annually-on-their-bills (read). The piece keeps 5,278 MW from the Form 10-Q.
- 71,870 and 12,201 MW: EIA-860M November 2026 workbook, own sums, natural gas (NG), nameplate, Planned sheet, statuses U, V, TS. Release date from https://www.eia.gov/electricity/data/eia860m/ . Workbook read from the Wayback capture of EIA's file: https://web.archive.org/web/20261223154121/https://www.eia.gov/electricity/data/eia860m/xls/november_generator2026.xlsx . The same script gives the live October figures exactly (69,802 and 11,846).
- Ohio, November: gas entries planned, or operating since 2025, are only Trumbull Energy Center and Bloom's AEP Hilliard. No Socrates, Williams or Will-Power.

## Not landed yet
- The Commission's written order in U-37882 was not seen; the minutes are the record used.
- Texas TCEQ: not worked on, as instructed.

## Twin edits (not made)
In research-build/deep-pieces/own-power/:
- own-power.src.md line 249: last sentence, as edit 2.
- own-power.src.md line 352: as edit 4.
- own-power.src.md line 383: sources, as edit 6.
- own-power.src.md line 356: the twin stops at "my sums." and never carried the October text; add the live wording from edit 5 or leave.
- charts.py line 129: '5,278 MW, vote pending' to '5,278 MW, approved'.
- charts.py line 153: aria-label, as edit 3.
- illos/routes.svg line 1: both strings, as edit 3 (or rerun charts.py).
- assemble.py: no edit (no mention of Hyperion or the vote).

## What else quotes the changed facts
Searched for Hyperion, Entergy, Louisiana, 5,278, 860M and the vote wording.
- src/data/power.ts lines 227 and 228 cite docket U-37425 (the first, 2025 approval) or neighbouring sources, not the vote: no change.
- src/data/bottom-lines.ts, the study deck, brand/linkedin-posts.md: no hits.
- brand/linkedin-mini-posts.md lines 702 to 709: lease, minimum charges and exit fee only: no change.
- 2026-11-08_BuildingYourOwnPower_Brief.pdf: no hits in its text.

## LinkedIn
No draft: the update is not substantial.

## Fact-check (24 Dec)
Independent check. Primary sources reopened; EIA sums recomputed with a separate script from the September, October and November 2026 workbooks (Internet Archive copies of EIA's own files, because eia.gov refused direct downloads).

1. Line 223, approval on 16 December 2026: PASS. LPSC minutes, Ex. 7, docket U-37882, pages 2 and 3. Seven units: Entergy release, 16 Dec 2026.
2. Line 236, chart label and aria-label: PASS. Both now say approved; applying the two listed edits to illos/routes.svg reproduces the draft's chart exactly. The hollow dot stays at the March 2026 signing, as line 347 says.
3. Line 345, "4 to 1", date and docket: PASS. Minutes: "The motion passed with a 4:1 vote." 5,278 MW is the live Form 10-Q figure, not reopened; Entergy's release says "approximately 5,300 megawatts".
4. Line 349, November inventory: PASS. 71,869.7 and 12,201.3 MW; release date 22 December 2026 on EIA's page. September recomputes to 71,102.5 and 13,145.8 MW.
5. Line 349, reason building is below September: FIXED. "because" is now "mainly because". Orange County (453 + 453 + 400 = 1,306 MW, Operating from the October inventory) is the largest exit, but Horseshoe Lake (448 MW) and Staghorn Gas (10 MW) also moved to Operating, and 822 MW entered. Net fall 945 MW.
6. Line 349, Ohio search: PASS. No Socrates, Williams or Will-Power entry in Ohio, operating or planned, in any of the three workbooks.
7. Line 376, sources: PASS. Both new links open to the cited documents (Entergy's through a fetch tool; it refuses scripts).
8. Cuts: PASS. Nothing left in the draft refers to the vote as pending or to the removed October figures.
9. House style and claims: PASS. Checker 0 failures, 2 old warnings (exposure map, sources line length); no visible-word warning, so 3,600 or under.
10. Twin edits: PASS as listed, and still to be made. If own-power.src.md line 356 takes the edit 5 text, use "mainly because".
