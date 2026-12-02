# nuclear-for-ai: changes, 2 Dec 2026

Copy: research-build/deep-pieces/updates/nuclear-for-ai.md (live file untouched). Diff: nuclear-for-ai.diff.
Visible words: 3,602 live, 3,597 in the copy. Checker: only the expected `updated:` FAIL; one warning (sources line length, pre-existing).

## Edited (facts now simply right)

1. `updated:` 2026-12-01 to 2026-12-02.
2. Palisades paragraph (live line 106). Was: "Loading fuel began on 30 August 2026. Then a fuel assembly tilted about 30 degrees after it was placed, and loading stopped. Holtec has given no new restart date." Now: "Loading fuel began on 30 August 2026 and stopped when an assembly tilted about 30 degrees. On 30 November Holtec said all 204 assemblies were in and the plant was in cold shutdown, assembled but not running. It still gives no restart date."
3. Restarts chart (line 115) aria-label: "has no date since its fuel loading stopped" to "has no date, though its fuel is now loaded".
4. Ladder chart (line 252) note label: "no date since September 2026" to "fuel loaded, no date". Figures unchanged (800 MW, no date).
5. Evidence table, Palisades "Date given": "None since fuel loading stopped (21 September 2026)" to "None; all 204 fuel assemblies loaded and the plant in cold shutdown (Holtec, 30 November 2026)".
6. Restart path note (figures fold): added "fuel loading complete, reactor head installed and Mode 5 (cold shutdown) entered, with no restart, criticality or grid date (Holtec, 30 November 2026)".
7. Sources line: added linked "Holtec on Palisades' fuel loading (30 November 2026)", https://holtecinternational.com/hh-41-26/.

## Cut (word budget)
- "A restart or uprate is left with repairs and paperwork, while a new build starts three clocks at zero." (line 65): repeats the illustration title directly above it.

Summary unchanged, so src/data/bottom-lines.ts needs no change. No claims touched. Lines 98 to 100, 264, 270 and 299 still right (no date; March 2027 deadline still ahead).

## New figure
- Palisades: all 204 fuel assemblies loaded, head tensioned, Mode 5 (cold shutdown); next steps heat-up, criticality, grid sync, power ascension; no date. Holtec International release, 30 November 2026, https://holtecinternational.com/hh-41-26/ (read in full).

## src/data/power.ts (do not edit here; exact replacements)
- Line ~804, basis: "Palisades, further along, has no date since its fuel loading stopped." -> "Palisades, further along, has loaded its fuel but still has no date."
- Line ~842, basis: "(Palisades has none since fuel loading stopped)." -> "(Palisades has loaded its fuel but has none)."
- Line ~860, weakness: "Only three restarts exist, and Palisades has no date since fuel loading stopped." -> "Only three restarts exist, and Palisades, with its fuel loaded, still has no date."

## Twin: research-build/deep-pieces/nuclear/nuclear.src.md (do not edit here)
- Line 110 stays as is (the twin goes on to tell the recovery). At the end of line 112, replace "Holtec has given no new restart date." with "Loading then resumed. On 30 November Holtec said all 204 assemblies were in and the plant was in cold shutdown, assembled but not running. It still gives no restart date."
- Line 293, Date given: "None since fuel loading stopped (21 September 2026)" -> "None; all 204 fuel assemblies loaded and the plant in cold shutdown (Holtec, 30 November 2026)".

## Checked, no change
- **SRS H Canyon HALEU (unresolved).** SRS release, 1 Dec 2026 (https://public.srs.gov/2026/12/srs-clears-key-milestone-toward-producing-haleu-for-next-generation-reactors/): ready to begin head-end preparations; "up to 22.8 metric tons of HALEU" from L Basin used fuel; "multiyear effort". GAO-26-107385 full text (https://files.gao.gov/reports/GAO-26-107385/index.html) gives DOE's ~21.2 MTU by end 2028 and 23.4 MTU by end 2030 as from "a limited HALEU production contract and downblended material"; it does not mention Savannah River, H Canyon or L Basin, and says ATR spent fuel downblending scope "was not clear". No primary source says whether the 22.8 t is inside or on top of the GAO figure. Lead only (not primary): DOE's February 2026 amended Record of Decision is reported to project processing from about 2028 over about 13 years, which would put most of it after 2030. Line 205 left as is.
- **TerraPower Kemmerer 1.** TerraPower's own wording, latest in its 31 Aug 2026 vendor-contracts release (also 14 Aug and 4 Mar 2026): the project "is expected to be completed in 2030". "Targets 2030" stays right. Press (ANS, 21 Sep 2026) quotes a spokesperson: construction completion 2030, commercial operation by 2031; not on a TerraPower page, so not used. Worth watching: if 2031 operation is confirmed, Kemmerer is less likely to break the 100 MW test by end 2030.

## Not landed yet (28 Nov to 2 Dec)
Palisades restart, criticality or grid date; Crane NRC decision (target 4 Mar 2027); Centrus Piketon long-term lease (DOE aim 31 Dec 2026); first AI-funded extended uprate at the NRC; any ASP Isotopes U-235 enrichment; a fourth DOE HALEU allocation round.

## LinkedIn
Not substantial (a fact refreshed in place); no post.

## Fact-check (2 Dec)

Independent check; no fixes needed to the draft.

- Palisades text, 204 assemblies loaded, head installed, Mode 5 (cold shutdown), no restart/criticality/grid date: PASS. Holtec HH 41.26, 30 Nov 2026 (https://holtecinternational.com/hh-41-26/): "With all 204 nuclear fuel assemblies loaded"; "full tensioning of the reactor vessel head"; "entering Mode 5 (Cold Shutdown)"; next steps heat-up, criticality, grid sync, power ascension, no dates.
- Loading began 30 August 2026: PASS. Holtec HH 41.17, 30 Aug 2026 (https://holtecinternational.com/wp-content/uploads/2026/08/HH-41.17.pdf): Palisades "began the process for loading nuclear fuel into the plant's reactor vessel this morning"; core of 204 assemblies.
- Tilt about 30 degrees, loading stopped: PASS. NRC amendment safety evaluation, 13 Oct 2026 (ML26282A040): DD41 "oriented at an approximate 30-degree angle"; without the amendment the NRC said it "would prevent continuation of core loading activities".
- Evidence table cell, figures note, restart chart aria-label, ladder label "fuel loaded, no date": PASS (same source). Visible chart labels still "no date", true.
- Cut sentence (line 65): PASS. Nothing refers to it; "clocks" still introduced at line 54 before lines 181 and 185.
- Sources line carries the new Holtec link: PASS. House style in changed lines: PASS. Claims and claims record untouched: PASS.
- power.ts three replacements and nuclear.src.md twin edits (lines 112, 293): PASS. "Loading then resumed" is inferred from all 204 loaded, not a Holtec sentence; true by implication.
- Minor, left as is: restart chart sub still reads "to 7 November 2026" while its aria-label now reflects 30 November; figcaption does not name Holtec's 30 November release.
- Checker: only the expected `updated` FAIL; one pre-existing warning (sources length). Visible words 3,597.
