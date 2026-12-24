# solar-and-batteries: 24 Dec 2026

Item: PJM 2029/30 Base Residual Auction. Copy only; src/ not touched. No charts changed: every ELCC rating still stands.

## Sources (both read 24 Dec 2026 through Wayback copies; pjm.com does not resolve here)
- PJM, 2029/2030 Base Residual Auction Report, 22 December 2026: https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2029-2030/2029-2030-bra-results-report.pdf
- PJM Inside Lines release, 22 December 2026: https://insidelines.pjm.com/pjm-capacity-auction-underscores-urgent-need-for-new-electricity-supply/

## Edits (live line numbers)
- Front matter: `updated: 2026-12-24`.
- 83: "the auction that opens on 9 December 2026" is now "the auction held in December 2026".
- 119: 2028/29 result replaced by 2029/30.
- 187 (fold): same, with the base of the percentages. The 2028/29 price and shortfall are kept as the comparison; its cleared MW and mix are cut. "Next auction opens" is now "was set to open", still cited to FERC.
- 216 (sources): report and release added; 2028/29 report kept (it supports the comparison).

## New figures
| Figure | Where |
|---|---|
| $337.83 per MW-day, cap, every zone | report p. 4 |
| 131,466.2 MW cleared; 142,399.1 MW with FRR up to the obligation; 16,313.3 MW short (6,831.3 before) | report p. 3 |
| Load rise "driven primarily but not entirely by data center development"; fewer resources offered | release |
| Gas 45.4%, nuclear 21.0%, coal 18.1%, solar 1.2% | release |
| 147,064 MW, all cleared plus all FRR; solar 1,706.7 MW | report p. 12, Table 6 |

**What the percentages are shares of:** 147,064 MW, not 142,399 or 131,466. Table 6 counts FRR plants committed above the obligation. Checked: gas 66,809.3 / 147,064 = 45.4%; nuclear 30,894.3 = 21.0%; coal 26,661.2 = 18.1%; solar 1,706.7 = 1.2%. Against 142,399 gas would be 46.9%.

## Twin edits, not made
- research-build/deep-pieces/solar/solar.src.md lines 72, 98, 166, 195: the same four text edits. It has no `updated:` line.
- charts.py, assemble.py, illos/*.svg: none.

## What else quotes the changed facts, not edited
- study-decks/Study deck - power for AI data centres.md line 175, "PJM's next capacity auction (opens 9 December 2026)": stale. Also line 58, "three times running" (now four), and line 76, "PJM's auction results" (America's chapter).
- src/data/claims.ts line 25, watch list, "The 2029/2030 Base Residual Auction, opening 9 December 2026": past. Left, since claims entries are not reworded.
- brand/linkedin-mini-posts.md line 478, "For 2028/29 it was $325, the cap": right as dated.
- power.ts, bottom-lines.ts, linkedin-posts.md, the solar brief PDF: no auction result quoted. Summary unchanged, so no bottom-lines change.

## Noticed, not changed (outside the item)
- Live line 102 has broken grammar: "The fall is in PJM's preliminary ratings, published in September 2026 and not binding, take the four-hour battery from 57". It needs "which take".

## Not landed yet
- Final ELCC ratings for 2030/31 and 2031/32, the claim's test: the scout did not find them; not rechecked here.

## LinkedIn
None: a results refresh, not a substantial update.

## Second fact-check (24 Dec, archived PJM and ERCOT copies approved by Tommy)
Separate checker, from PJM's auction report and release (22 Dec 2026).

| Item | Result | Source |
|---|---|---|
| $337.83, every zone; 131,466, 142,399 and 16,313 MW | PASS | report pp. 3, 4, 8 |
| "More than double" July's gap | PASS: 16,313.3 / 6,831.3 = 2.4 | report p. 3 |
| Gas 45.4%, nuclear 21.0%, coal 18.1%, solar 1.2%, base 147,064 MW | PASS, recomputed | report p. 12, Table 6 |
| "Driven primarily by data centres, and shrinking supply" | PASS | release |
| July's 2028/29 auction never called latest | PASS | whole piece |
| 30-word opening sentence of the auction paragraph | FIXED: split in two | house style |
| Claims on record | PASS, unchanged | diff |
