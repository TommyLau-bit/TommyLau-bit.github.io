# nuclear-for-ai: changes, 24 Dec 2026

Copy: research-build/deep-pieces/updates/nuclear-for-ai.md (live file untouched). Diff: nuclear-for-ai.diff.
Visible words: 3,597 live, 3,598 copy. Checker: 0 failures, 1 warning (sources line length, pre-existing).

## Edited (live line numbers)
1. `updated:` 2026-12-10 to 2026-12-24.
2. Line 168: "about 9,880 MW" to "about 11,750 MW". Added: "The newest, of December 2026, sells Amazon 1,872 MW from Vistra's Beaver Valley plant in Pennsylvania for 20 years."
3. Line 168, end: added "Amazon is funding X-energy development at Beaver Valley, and would buy the power only if it proves feasible."
4. Line 176, chart sub: "to 7 November 2026" to "to 21 December 2026".
5. Line 177, chart: 9 deals, 11,752 MW; axis 0 to 12,500 (was 10,000); all bars, gridlines and labels recomputed to one scale; aria-label "11,752 MW across nine deals". The new right margin also stops the top label sitting on the edge of the drawing.
6. Line 178, caption: ends "Google's 2,700 MW supply deal on existing Constellation plants and the X-energy plant proposed at Beaver Valley are excluded."
7. Line 330, fold: Beaver Valley added, sum 11,752 MW; the 960 MW X-energy plant recorded as feasibility stage, with Amazon to sign a long-term purchase agreement upon a feasibility determination, outside the sum.
8. Line 363, sources: 21 December 8-K linked.

## Cut (word budget; no figure or anchor lost)
- Line 40: "Nuclear is the only carbon-free source that runs nearly every hour at the scale of many gigawatts." (repeats the section's opening)
- Crane money paragraph: "The money is modest by nuclear standards."
- Before TerraPower: "Each reactor linked to AI buyers meets that wall."
- Enrichment: "The replacements arrive slowly." (the chart title says it)

## New figures
- 1,872 MW, Amazon, 20 years, begins 1 January 2027, "ramps fully by January 1, 2029": Vistra 8-K, Item 7.01, 21 December 2026, https://www.sec.gov/Archives/edgar/data/1692819/000114036126048913/ef20088225_8k.htm . Exhibit 99.1 (ef20088225_ex99-1.htm, same folder): "20-year power purchase agreement for Beaver Valley's existing capacity of nearly 1,900 MW"; output "will flow into the PJM grid".
- 960 MW, 12-unit Xe-100 plant: same 8-K and exhibit; funding agreement "to evaluate the feasibility"; a long-term purchase would follow only "upon a feasibility determination".
- Sum: 835 + 1,920 + 1,121 + 615 + 690 + 890 + 2,609 + 1,200 = 9,880; + 1,872 = 11,752 (my arithmetic). The eight older figures were checked against the fold, not reopened at source.
- No double count: Vistra 8-K, 9 January 2026 (0001193125-26-008508): Meta's 2,609 = 1,268 Perry + 908 Davis-Besse + uprates 213 Perry, 80 Davis-Besse, 140 Beaver Valley. Meta has only the Beaver Valley uprate; Amazon has the existing output. The December exhibit names the 140 MW uprate separately.

## Read and left alone
Summary, claims, lines 134, 147, 152, 154, 160, 164, 180, 250, 260, 328 and the exposure map: still right. Uprate sum unchanged (Amazon's deal is existing output). src/data/bottom-lines.ts needs no change.

## Twin edits (not made)
- research-build/deep-pieces/nuclear/nuclear.src.md
  - 168: "about 9,880 MW" to "about 11,750 MW"; add to its list "and Amazon's Beaver Valley deal with Vistra"; add the sentence in edit 2.
  - 170: add the sentence in edit 3 at the end.
  - 304: same fold additions and sum as edit 7. 337: same source link as edit 8.
  - The four cuts are optional in the twin (lines 38, 82, 210, 230), whose wording already differs.
- research-build/deep-pieces/nuclear/charts.py
  - 43: `('Existing reactors', '9 deals, incl. their uprates', 11752, 'c-bar', '11,752 MW'),`
  - 50: `], 12500, ticks=(0, 2500, 5000, 7500, 10000, 12500), right=80)`
  - 51: aria "9,880 MW across eight deals" to "11,752 MW across nine deals".
- research-build/deep-pieces/nuclear/illos/deals-chart.svg: replace with the SVG in the copy (or rerun charts.py after the edits).
- research-build/deep-pieces/nuclear/assemble.py 16: sub to "21 December 2026"; caption as edit 6.

## What else quotes 9,880 MW (list only)
- study-decks/Study deck - power for AI data centres.md line 201 ("About 9,880 MW against 50 MW"), and its PDF.
- ~/Desktop/jobs/research coverage/_note_template/examples/build_brief_nuclear_for_ai.py line 19, and so ~/Desktop/jobs/research coverage/briefs/2026-11-08_NuclearForAI_Brief.pdf (PDF not opened; no text tool here).
- ~/Desktop/jobs/Tommy's CV/CAREER_RECORD.md lines 129, 235, 327, 759, 762. research-build/CV_INTERVIEW_ANSWERS_19NOV.md lines 83, 89 (says the CV reads "about 9,900 MW"; the CV PDF itself was not checked).
- study-decks/Tommy's notes - checked 17 Nov 2026.md line 134 ("about 9,880 MW").
- src/data/power.ts, src/data/bottom-lines.ts, brand/linkedin-posts.md, brand/linkedin-mini-posts.md: no mention found.

## Not landed yet
Not searched afresh; this task was the Vistra item only. See SCOUT-24DEC-B.md.

## Draft LinkedIn post (only if this update is to have one)
Amazon has signed for 1,872 megawatts of nuclear power for 20 years. All of it comes from reactors that already exist.

The plant is Vistra's Beaver Valley in Pennsylvania. Supply starts in January 2027 and reaches the full amount by January 2029.

The same announcement covered new reactors on the same site: twelve small units from X-energy, 960 megawatts in all. For those, Amazon is funding development and feasibility work. A long-term purchase would come only if the project proves feasible.

That is the pattern across the market. By my count, binding deals for AI on existing American reactors now cover about 11,750 megawatts. The one binding contract on a new reactor is for up to 50.

An old reactor already has its licence, its place on the grid and its fuel. A new one has to win all three.

## Fact-check (24 Dec)
- 1,872 MW, Amazon, 20 years, begins 1 January 2027, full by 1 January 2029: PASS (Vistra 8-K, Item 7.01, 21 December 2026).
- Amazon's role in the new X-energy reactors: FIXED. "agreed to fund only feasibility work" was too narrow. The 8-K says the agreements "cover development activities and feasibility work"; exhibit 99.1 says "Upon a feasibility determination, Amazon would enter into a long-term purchase agreement". Body sentence, caption, fold and the draft LinkedIn post reworded; edits 3, 6 and 7 above now give the final wording for the twin.
- 960 MW, 12 units, X-energy, Beaver Valley: PASS (same 8-K and exhibit).
- No double count: PASS. Vistra 8-K, 9 January 2026: 1,268 Perry + 908 Davis-Besse + uprates 213, 80 and 140 (Beaver Valley) = 2,609. The December exhibit covers "existing capacity" and names the 140 MW uprate separately.
- Eight older deals sum to 9,880; plus 1,872 is 11,752: PASS (arithmetic).
- Reopened at the companies' own documents: PASS for Vistra and Meta 2,609; Susquehanna 1,920 through 2042 (Talen, 11 June 2025, and its June 2026 quarterly report); Comanche Peak 1,200 (Vistra 8-K, 29 September 2025); Clinton 1,121 with 30 of uprate; Calvert Cliffs 690 with 190; Constellation uprates 890, and the excluded 2,700; Crane about 835.
- Duane Arnold 615: NOT CONFIRMED at source (NextEra's site returned 403). Secondary search results agree. Unchanged from the live piece.
- Comanche Peak's buyer being Amazon (chief executive, 26 February 2026): not reopened; unchanged from the live piece.
- Chart: PASS. 270 units for 12,500 MW; bars 253.8, 14.9, 25.9, 10.8 and 108.0 match 11,752, 690, 1,200, 500 and 5,000. The 50 MW bar is drawn at the script's 2.0 minimum (true width 1.1), as in the live chart. Rendered and viewed: no clipping. aria-label agrees.
- Four cuts: PASS. Nothing later depends on them.
- Sources line: PASS (21 December 8-K linked).
- Twin edits: PASS after the fixes above. charts.py, run in a scratch copy with the listed edits, gives the same SVG as the draft. Line numbers confirmed.
- Quote list: "Tommy's notes - checked 17 Nov 2026.md" line 134 added.
