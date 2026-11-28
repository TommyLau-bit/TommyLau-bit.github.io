# building-your-own-power: changes, 28 Nov 2026

Copy: research-build/deep-pieces/updates/building-your-own-power.md (live file untouched). Diff: building-your-own-power.diff.
Visible words 3,599 (unchanged; every edit is inside the boom chart or the sources folds). Checker: 0 failures, 2 warnings (exposure map 178 words, sources line 116 words; both already on the live piece).

## Source, re-downloaded and re-summed 28 Nov 2026
EIA Preliminary Monthly Electric Generator Inventory (Form EIA-860M), October 2026 data:
https://www.eia.gov/electricity/data/eia860m/xls/october_generator2026.xlsx
Page https://www.eia.gov/electricity/data/eia860m/ : "Release Date: November 24, 2026", "Next Release Date: December 23, 2026".
September 2026 file re-downloaded from https://www.eia.gov/electricity/data/eia860m/archive/xls/september_generator2026.xlsx ; same method (Energy Source Code NG, nameplate MW, Operating plus Retired by Operating Year; Planned sheet by status) reproduces the piece's September figures exactly (71,102.5 MW planned; 13,145.8 MW U/V/TS; 2026 3.725 GW; 2002 68.586 GW).

| Figure | September 2026 | October 2026 |
|---|---|---|
| Planned gas, all states | 71,102 MW | 69,802 MW |
| U + V + TS | 13,146 MW | 11,846 MW |
| TS / U / V | 2,492 / 8,710 / 1,944 | 1,186 / 8,108 / 2,551 |
| P / L / T | 39,707 / 12,710 / 5,539 | unchanged |
| Gas entered service, 2026 | 3.725 GW (to Sept) | 5.031 GW (to Oct) |
| Gas entered service, 2002 | 68.586 GW | 68.526 GW (moved; 60 MW dropped from the sheets) |
| 2000 to 2005 total | 238.0 GW | 238.0 GW |

The 1,306 MW drop is Entergy Texas's Orange County Advanced Power Station (453 + 453 + 400 MW), TS in September, on the Operating sheet in October with operating month 10, 2026. Every other year in the chart is unchanged to 0.1 GW. No Socrates, Williams or Will-Power entry in Ohio in either month.

## Edits
1. Boom chart (line 75): now built on the October 2026 inventory. Aria-label and figcaption "September 2026" to "October 2026"; 2002 "68.6" to "68.5" (bar y 34.2, height 195.8; label); 2026 bar 3.7 to 5.0 (y 215.6, height 14.4), note "2026, to October: 5.0".
2. "The boom" fold (line 315): inventory month to October 2026; 2002 68.5; "2026 to October 5.0".
3. "Plans against building" fold (line 348): stale "next release 24 November 2026" replaced by the October inventory: released 24 Nov, next 23 Dec, 69,802 MW and 11,846 MW, the Orange County plant named as the reason. Socrates line now covers both months.
4. Kept: line 249 body, the September 2025 to September 2026 comparison (40.5 to 71.1 GW; 9.6 to 13.1 GW). Dated and still true, and like for like; no October 2025 figure was computed, so switching would break the comparison.

Cut: nothing. Claims and claims-record untouched.

## src/data/power.ts
No line quotes these figures (searched 71.1, 13.1 GW, 3.7, 69.8, 11.8, 68.6, 860, Orange County, Entergy, planned gas). The only "13.1" hits (lines 652 to 653) are the December solar capacity factor, unrelated.

## Not landed yet
EIA-860M November 2026 data (due 23 Dec 2026).

## LinkedIn
Not substantial; no post.

## Fact-check (28 Nov)
Independent check. Both workbooks re-downloaded from eia.gov (october_generator2026.xlsx, archive/september_generator2026.xlsx) and re-summed with my own script (NG, nameplate MW; Planned by status; Operating plus Retired by Operating Year). EIA-860M page re-read: "Release Date: November 24, 2026", "Next Release Date: December 23, 2026".

1. Planned gas, all states: Sept 71,102.5 MW, Oct 69,802.3 MW. PASS.
2. U + V + TS: Sept 13,145.8 MW, Oct 11,845.6 MW (TS 1,186.2, U 8,108.0, V 2,551.4; P/L/T unchanged). PASS.
3. Orange County Advanced Power Station, Entergy Texas Inc., TX, units 1A/1B/1C 453 + 453 + 400 = 1,306 MW: TS on Sept Planned sheet; Oct Operating sheet, (OP), operating month 10, 2026. PASS. (Planned total fell 1,300.2 MW, so about 6 MW of other small moves net the other way; the sentence names the plant as the cause and does not claim the drop equals 1,306, so kept.)
4. 2026 entered service: Sept 3.725 GW, Oct 5.031 GW, so "5.0". Bar height 5.031 x 2.857 px/GW = 14.4, y 215.6. PASS.
5. 2002: Sept 68.586, Oct 68.526 GW, "68.5". The 60.5 MW Bayswater Peaking Facility (NY, plant 55699, operating 6/2002) is in Sept and absent from Oct Operating and Retired. Bar height 195.8, y 34.2. PASS.
6. 2000 to 2005: 237.97 GW, "about 238". Every other year 1995 to 2025 identical in both files to 0.001 GW; listed years (1998 2.2 ... 2025 5.3) match. PASS.
7. Ohio: no Socrates, Williams or Will-Power in plant or entity names on Ohio Operating or Planned sheets, either month. PASS.
8. Line 342 (Homer City, "September 2026 inventory ... July 2028"): unchanged and still true in October (first units 7/2028). PASS.
9. Cuts: none. Line 249 September-to-September comparison kept, dated and correct. PASS.
10. House style in changed lines: no em or en dashes, no "updated"/"correction" wording, claims untouched. PASS.
11. Sources: the October inventory is named in both folds. PASS.
Checker: 0 failures, 2 warnings (both on the live piece already).
