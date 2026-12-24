# microreactors: changes, 24 Dec 2026

Line numbers are the live file's.

## Edited
- Line 4, `updated`: 2026-12-24.
- Line 158, Kaleidos: the readiness-review sentence is out. In: criticality in Idaho with its full fuel load, announced 16 December 2026 (the date of the event is not given), and full-power testing next. Source, opened: https://www.energy.gov/ne/articles/department-energys-office-nuclear-energy-celebrates-radiant-microreactor-achieving
- Line 15, "Each was a physics test run at zero or very low power": no longer true of every reactor. Valar Atomics says its Ward 250 generated electricity in July 2026 and that it now runs a language model on an NVIDIA DGX Spark, a small AI computer. Source, opened: https://www.valaratomics.com/docs/Valar-Atomics-Cleared-for-Unrestricted-Operations-Now-Powering-a-Large-Language-Model (17 December 2026). Company statement, attributed as such. POWER and Nuclear Engineering International (trade, opened) give 1 July and a 100 kWt continuous limit. An INL page said to confirm the dates returned 403, so it is not cited.
- Line 240, sources: both releases linked.

## Cut or shortened for length
- Line 104: "Each side waits for the other."
- Line 123: "The whole government stock plus the one contracted new tonne covers about half of the first figure." (the chart title below says it)
- Line 185: "That is not an industry."; "once made into fuel"; "a preorder is not a power contract" is now "they are not power contracts".

## Checked, still right
- Line 13: five between June and August (4 Jun Antares, 18 Jun Valar, 30 Jun Deployable Energy, 4 Jul Aalo, 5 Aug Oklo), plus the eVinci experiment on 24 August. Kaleidos (sixth DOE-authorised, announced 16 Dec) and MARVEL (17 Dec) fall outside the dates.
- Line 15: none has sold electricity. No sale found.
- Line 117: first delivery about 50 kgU, June 2026.
- Line 134: no company core mass found. Standard Nuclear's 10-Q for 30 September 2026 says the full Kaleidos core was delivered, with no total mass, so "only part of one core" holds.
- Lines 154, 156, 177, 185 and the summary hold. No chart, table or drawing counts criticalities.
- Line 192, claim on record: not touched. See the flag below.

## Core mass: what was opened
- Standard Nuclear release, 17 December 2026: Business Wire is blocked; the full text was read on Yahoo Finance, https://finance.yahoo.com/energy/articles/standard-nuclear-fuels-radiant-kaleidos-235900225.html . No uranium mass.
- DOE release of 16 December, DOE pilot programme page, DOE article of 14 November 2024 on Kaleidos, DOE MARVEL release of 18 December: no uranium mass.
- DOE Idaho environmental determinations on Radiant fuel: seen only as search excerpts, not opened. No mass in the excerpts.

## Flag for Tommy
The claim says the first microreactors to run at power will serve military and government sites. Ward 250, by its builder's account, already makes electricity on a Utah state energy laboratory site, for the builder's own demonstration with NVIDIA. No customer or commercial supply contract was found, so neither break test looks met.

## Twin edits (not made)
- research-build/deep-pieces/microreactors/microreactors.src.md line 14 (test sentence) and line 251 (sources). The twin has no "Yet Kaleidos" paragraph, so it was already behind the live file; the three length cuts apply where the same sentences appear.
- charts.py, illos/*.svg, assemble.py: none.

## Also quotes these facts (not edited)
- src/data/power.ts line 1069, "No microreactor has run at power or sold electricity.": first half now contradicted by Valar's account. Line 1062, "Kaleidos has not yet run at power": holds.
- src/content/journal/nuclear-for-ai.md line 216 (four pilot reactors, June to August, criticality at zero or very low power): holds. Line 332: could add Kaleidos, optional.
- study-decks/Study deck - power for AI data centres.md line 228, "It hasn't loaded fuel yet": wrong now. Line 243, "fuel loaded, then running at power": first half done.
- brand/linkedin-posts.md line 789: holds.
- src/data/bottom-lines.ts: holds; summary unchanged.

## Not landed
Kaleidos at full power; MARVEL at full power.

## LinkedIn
None: not a substantial update.

## Also quotes these facts: the email brief
~/Desktop/jobs/research coverage/briefs/2026-11-08_Microreactors_Brief.pdf says "all physics tests at zero or very low power". Same nuance as line 15: Ward 250 has since made electricity, by Valar's account.

## Fact-check (24 Dec)
- Line 158, Kaleidos: PASS. DOE release, 16 December 2026, opened: "using its commercial reactor core and full fuel load"; "will now advance toward full-power testing". It gives no date for the criticality itself, so "announced" is right.
- Line 15, Ward 250: FIXED. The writer treated it as Valar's word only. DOE also records it: Assistant Secretary Garrish's slides for the NRC meeting of 21 July 2026 (ML26198A212, slide 3): "July 2, 2026 - full power 100 kWt full power achieved, electricity generation use to power NVIDIA Spark" (dash changed here). nrc.gov refused the direct fetch; read in full from the Internet Archive copy of 27 November 2026. Now attributed to DOE, with the power level. Valar's Castle Country page says 1 July for first electricity, so the text says "July". No source gives an electrical output in kilowatts. INL was not checked.
- Line 15, trims: FIXED to hold length: "of electricity", "in a physics test" and "real" are out.
- Line 106: FIXED. "break the loop" had lost its referent when "Each side waits for the other" was cut (line 104); now "break this deadlock".
- Cuts at lines 123 and 185: PASS. The chart title carries the "about half"; nothing later depends on them.
- Sources line: FIXED. DOE slides added beside the Valar and Kaleidos releases.
- Twin (microreactors.src.md): lines 14 and 251 are right, but use the new line 15 wording and add the DOE slides link. Cuts sit at lines 124, 140 and 196. The twin's "break the loop" (126) can stay: its line 124 still says "chicken-and-egg" and "Each side waits for the other". No other twin edit needed.
- nuclear-for-ai line 216 "four reactors": NOT right as logged above. DOE counts five between June and August; line 332 omits Deployable Energy (30 June). Reported, not edited.
