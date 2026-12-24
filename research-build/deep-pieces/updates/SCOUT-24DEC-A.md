# Scout A, 24 Dec 2026 (window 16 Dec to 24 Dec 2026)

Chapters: the-queue-not-the-chip (Johor and Singapore), america-rations-the-plug, the-equipment-queue, solar-and-batteries; Power page (src/data/power.ts) where it quotes them. Nothing below has been added to any piece. Line numbers are the live files in src/ on 24 Dec 2026.

Method. pjm.com did not resolve from this machine (router DNS SERVFAIL), and ercot.com and interchange.puc.texas.gov returned 403, so PJM's and ERCOT's own files were read from Wayback Machine byte copies. **FERC (ferc.gov and the eLibrary API that earlier scouts used) now returns a Cloudflare page, "Sorry, you have been blocked". I did not try to get round it. Nothing in the FERC dockets after 16 Dec was read.** Read directly: EDGAR, EIA, BLS API, Hitachi Energy page, govinfo, congress.gov API, whitehouse.gov, Oracle's investor site, TNB, MIDA, Energy Commission home page. Search engines for leads only; where only a search excerpt was seen, it says so.

## Headline

1. **PJM's 2029/30 auction landed 22 Dec (report read in full).** Every zone cleared at the cap, $337.83, the fourth time running. PJM fell 16,313 MW short of its reliability requirement, more than double July's 6,831 MW. Seven places in america and three in solar are now wrong or stale. (Item 1)
2. **ERCOT reopened the gate (17 Dec deck, read).** "The energization process resumes" for data centres classed as base load that have met the conditions. America line 68, "ERCOT named no date to reopen the gate", is now **wrong**. (Item 2)
3. **Federal law now says other customers may not carry a data centre's extra cost.** P.L. 119-155, section 2107, signed 3 December 2026 (date now confirmed at primary). America line 210, "only the states can send it to a customer", is **stale**, and the bill section omits the law. (Item 3)
4. **Oracle has "fully delivered" Abilene (14 Dec, Oracle's own transcript, read).** America lines 271, 283 to 288, 306 and 327 are **stale**, as are the Oracle backlog figures at 254 and 403. (Item 4)
5. **Missed by earlier runs:** Nebius (12 Nov) and CoreWeave (10 Nov) third-quarter figures. America line 249 still says Nebius's letter "is due on 12 November 2026". (Item 5)
6. **Hitachi Energy updated its Swedish page again on 18 Dec:** bushings unchanged at 110 weeks; tap changers now 8 to 22 weeks, not 10 to 22. Small fix, equipment. (Item 6)
7. **Not landed or not reachable:** FERC's 17 Dec co-location order (exists, not read), the 21 Dec EL26-68 answers (blocked), PJM's final 2030/31 ELCC ratings, any Malaysia or Singapore primary, December Hansard. (Items 7 to 10)

# PART A. REQUIRED FIXES

## 1. PJM 2029/30 base residual auction: READ

Sources:
- PJM, "2029/2030 Base Residual Auction Report", 22 December 2026, 20 pp. https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2029-2030/2029-2030-bra-results-report.pdf (read via web.archive.org).
- PJM Inside Lines, "PJM Capacity Auction Underscores Urgent Need for New Electricity Supply", 22 December 2026. https://insidelines.pjm.com/pjm-capacity-auction-underscores-urgent-need-for-new-electricity-supply/ (read via web.archive.org/web/20261223222654/).
- Cross-check: Constellation 8-K (22 Dec, "$338" in every PJM zone) and Vistra 8-K (22 Dec, $337.83 in all seven zones listed).

| Measure | 2028/29 (July 2026) | 2029/30 (Dec 2026) | Page |
|---|---|---|---|
| Price, all zones | $325.00, cap | **$337.83, cap**; no zone separated | 4, 8 |
| Price without cap and floor, PJM simulation | $554.72 (ComEd $776.69) | **$594.48** (ComEd $892.16; MAAC $674.08) | 17 |
| Cleared in the auction | 138,317.8 MW | **131,466.2 MW** | 4 |
| With utilities' own plans (FRR) | 149,182 MW (piece) | **142,399.1 MW** | 3 |
| Short of the reliability requirement | 6,831.3 MW | **16,313.3 MW** | 3 |
| Reserve margin, whole region (target) | 14.7% (20.0%) | **8.0% (20.4%)**; auction only 7.1% | 3, 6 |
| New plants and uprates | 524.7 MW | **1,343.7 MW** (1,028.4 new, 315.3 uprates) | 4, 9 |
| Cleared MW times price | $16.4bn | **$16.2bn** | 4 |
| Demand response cleared | 7,017.4 MW | 6,164.1 MW | 14 |

- Requirement 158,712 MW, cap $337.83 and floor $181.91 as already in the piece.
- Load: forecast peak 171,916 MW (release), up 5,963 MW, 3.6%, "mainly from additional Large Loads" (report p. 5). **Neither document gives a megawatt figure for data centres alone; do not state one.**
- Why short (p. 3): "a combination of increased demand and reduced supply. Much of the reduction in supply is due to resources committing to serve counterparties outside of the RPM auction." PJM's operating chief: "existing generation resources contracted to serve new large electricity customers" (release).
- The 16,313 MW excludes capacity utilities committed above their current obligation (p. 3).
- Mix, cleared plus FRR (release): gas 45.4%, nuclear 21.0%, coal 18.1%, demand response 4.4%, hydro 4.0%, oil 2.5%, wind 2.3%, solar 1.2%.
- "the final year for the cap and floor based on the existing rules" (p. 5).

Touches, america-rations-the-plug.md:
- **Line 178**, "In PJM that price has sat at its cap three times running": **wrong**. "four times running".
- **Line 185**, chart title, "PJM's auction has sat at its cap three times running, and the cap rises in December": **wrong**. "PJM's auction has now sat at its cap four times running".
- **Line 187**, aria-label and last bar ("cap three times running ... The auction for 2029/30, held in December 2026, has a cap of 337.83"; bar label "cap $337.83"): **stale**. The last bar is now a result: $337.83, cap. Bar height is unchanged. If the uncapped marker is kept, it can now show $594.48 for 2029/30.
- **Line 188**, caption: **stale**. Sources become PJM's reports to 22 December 2026. PJM's own report now prints the $554.72, so "as reported by the American Public Power Association" can go.
- **Line 191**, "The 2028/29 auction fell 6,831 MW short" and "The cap has not called up new plant": the first is right but no longer the latest; the second is **too strong** against 1,344 MW. Suggested: "The cap has called up little new plant: 1,344 MW in December's auction, about 1% of what cleared. That auction, for 2029/30, fell 16,313 MW short of PJM's own reliability requirement, against 6,831 MW in July, as demand rose and some existing plants signed directly with large customers." The market monitor's 4,017 MW and 3,055 MW sentence is about 2028/29 only: keep it tied to July's auction or cut it.
- **Line 166**, "about seven times the 525 MW ... that PJM's last capacity auction added": **wrong**, July's is no longer the last. "about three times the 1,344 MW of new and enlarged power stations that PJM's latest capacity auction added" (3,900 / 1,343.7 = 2.9). Then also fold line 380 ("Seven times is 3,900 MW against 525 MW"), and the scale bar in the line 162 chart, whose label names the 2028/29 auction and is still right as dated.
- **Line 298**, "PJM's 2029/30 auction in December": **stale**, it is a reading taken. See item 3 for a replacement.
- **Lines 392 to 393**, table: 2029/30 row is **stale**. "December 2026 | $337.83, the cap; $16.2 billion; 16,313 MW short; 1,344 MW of new and enlarged power stations".
- **Line 395**: **stale** on "it is not in PJM's release" for $554.72 (now in PJM's report, p. 17); add the 22 December report.
- **Still right:** 182, 197 and 397 (the monitor's $6.3bn, 38.2%, is of the 2028/29 auction), 206, 218 to 220, 391 (6,623 MW is FERC's count; PJM's release now says "approximately ... 6,500 MW").

Touches, solar-and-batteries.md:
- **Line 119**, "PJM's last auction, for June 2028 to May 2029, cleared at its price cap of $325": **wrong**. Suggested: "PJM's latest auction, for June 2029 to May 2030, cleared at its price cap of $337.83 per megawatt per day, in results PJM published on 22 December 2026. It secured 131,466 megawatts in the auction, and 142,399 megawatts with utilities' own committed plants, 16,313 megawatts short of its reliability requirement. PJM blamed rising demand, driven mainly by data centres, and shrinking supply. Of everything cleared, gas was 45 per cent, nuclear 21 per cent and coal 18 per cent. Solar ... was 1 per cent". The section's claim gets stronger.
- **Line 83**, "For the auction that opens on 9 December 2026": **stale** tense. "For the auction held in December 2026".
- **Line 187** (fold), "Next auction opens 9 December 2026" and the 2028/29 figures: **stale**.
- Line 216 sources: add the 22 December report.
- **Still right:** every ELCC rating (83 to 111, 183), 121, 155, 157.

power.ts: 2029/30 ELCC lines (182, 277, 368, 453, 601, 683, 762, 854, 943): **still right**.

## 2. ERCOT, 17 December open meeting: THE GATE REOPENS

Source, read in full: ERCOT, "Batch Zero Verification Results and Study Schedule", PUC Open Meeting, December 17, 2026, 9 slides (Seely and Switzer). https://www.ercot.com/files/docs/2026/12/17/ERCOT_Batch_Zero_Verification_PUC_OM_2026-12-17.pdf (via web.archive.org/web/20261218185544/).

- Slide 7, "Starting now ... Approval to energize. The energization process resumes for Large Loads classified as Base Load, have met the energization conditions described in Planning Guide Section 9.6, and have completed the energization checklist."
- ERCOT market notice M-E121826-01 (18 December 2026) says ERCOT "will now resume processing requests for approval to energize". **Seen only as a search excerpt; the page returned 403.** https://www.ercot.com/services/comm/mkt_notices/M-E121826-01
- This is ERCOT's statement to the PUC. I found no PUC order or vote, and no record that any paused site has since been energised.
- Slide 2: qualified base load 208 loads, 72,776 MW; studied load 136 loads, 107,296 MW. The reopening covers the first group only.
- Slides 8 and 9, schedule: study start cases 15 to 22 January 2027; withdrawal deadline 29 January; contested cases assumed settled by 31 March; studies April to October 2027; **report 8 October 2027**; commitment deadline 7 December 2027; **final transmission plan 6 March 2028**; ERCOT board April 2028.
- Slide 5: 15 studied loads, 11,665 MW, have chosen PCLR, the flexible, cut-first route (11 loads, 8,515 MW, on 3 September).

Touches, america-rations-the-plug.md:
- **Line 68**, "ERCOT named no date to reopen the gate": **wrong**. Suggested: "A week later ERCOT reopened the gate, but only for sites it classes as base load, 72.8 GW including those already running; the other 107 GW must wait for a study due in October 2027."
- **Line 298**, "ERCOT reopening the gate": **stale**. The next Texas readings are the first paused sites switched on, and the study on 8 October 2027.
- **Line 368** (fold), "no date for approvals to energise": **wrong**; add the 17 December deck. The Oncor quotation, final plan "not expected until fall of 2027", is right as Oncor's words of 5 November, but ERCOT's schedule now says 6 March 2028: say so beside it.
- Line 430: add the deck to the sources.
- **Still right:** 62, 63 and 66 (the August pause, as dated); 84 (PCLR "may not run before 2027", none running); power.ts 66 to 67. claims.ts 264 watch: the resume date has now arrived; claims are never reworded.

## 3. Section 2107 of the federal permitting law (P.L. 119-155): READ

Sources, reopened by me:
- H.R. 2347, enrolled, "Bipartisan American Affordability and Jobs Act of 2026", section 2107, read in full, plus 2114, 2117 heads and 2118. https://www.govinfo.gov/content/pkg/BILLS-119hr2347enr/html/BILLS-119hr2347enr.htm
- **Signing date confirmed at primary: 3 December 2026.** congress.gov API, H.R. 2347 actions: "2026-12-03 ... Signed by President" and "Became Public Law No: 119-155". The White House release on the signing is dated December 3, 2026: https://www.whitehouse.gov/releases/2026/12/president-trump-signs-landmark-permitting-reform-to-cut-energy-bills-and-get-america-building-again/
- FERC notice 2026-26067 (22 December 2026), footnote 1: "Public Law 119-155, 2231(b)(1), 140 Stat. 1142 (2026)". Confirmed. The slip law is not on govinfo yet.

What it says:
- **2107(a)(3), wholesale transmission.** Within 90 days of enactment (**3 March 2027**, my count) FERC "shall" revise its 1994 pricing policy so utilities charge data centre customers "the embedded cost and a reasonable assessment ... of the incremental cost of transmission service", with "a lower cost" for those that "elect non-firm transmission service", and propose a rule. Final rule within a year of the proposal. FERC may assign the cost to data centres as a class.
- **2107(b), new Federal Power Act section 229, retail.** "No portion of the retail incremental cost may be allocated to, or recovered in the rates of, any customer other than a computational load owner or a computational load operator." The cost includes generation, storage, transmission and distribution built to serve the site; recovery continues after exit; financial assurance comes before building.
- States may auction service, require new generation, or make service conditional on a limited or cut-first plug (229(c)(1)(C) to (E)). The law says this is power the states already had (229(e)(2)).
- **Limits.** Applies to a site "that interconnects on or after the date of enactment"; arrangements a state approved earlier "remain in effect", though the state may revise them (229(f)). It neither expands nor diminishes FERC or state jurisdiction (229(e)(1)).
- **Not in the text:** it does not mention PJM's capacity auction, the price cap or the backstop. Whether an auction price rise counts as "retail incremental cost" is unsettled; do not claim the law ends the shared auction bill.

Touches, america-rations-the-plug.md. Wrong or stale:
- **Line 210**, "Only part of the way. FERC can send the bill to a zone, the area one utility serves; only the states can send it to a customer": **stale, and misleading without the law**. States still set retail rates, but Congress has now set the floor they must meet. Suggested: "Only part of the way so far. FERC can send the bill to a zone, the area one utility serves; the states send it to a customer. Since 3 December 2026 a federal law says no other customer may carry the extra cost of a newly connected data centre."
- **Line 220**, "None of it is in force": **ambiguous now**. True of the backstop and the governors' pledge; a reader will take it to mean no such rule exists. Suggested: "None of the backstop is in force."
- **Line 224**, "The states have instead written long contracts with minimum bills": **stale** on "instead". Suggested: "The states had already written long contracts with minimum bills, and the new law leaves those in place." GS-5's own figures are still right. How section 229 applies to a new site joining GS-5 is unsettled.
- **Line 298**, "FERC's orders on the new tiers, asked for early in 2027": right but incomplete. Suggested whole line, joining items 1 and 2: "The readings come quickly: the first paused Texas sites switched on, FERC's rule on what data centres pay for the wires, due to be proposed by 3 March 2027, and its orders on the new tiers, asked for early in 2027."
- **Lines 399 to 401** (fold) and 430 (sources): **incomplete**; add the law, sections and date.

Still right:
- Summary line 5 and lines 20 and 178, households "still share the bill": yes today. Sites connected before 3 December, approved arrangements and the auction price are untouched, and FERC has no rule yet. Any "for good" reading would be wrong.
- Lines 47 and 53 (no rule can hurry the steel); 78, 86 to 90 (filed tiers); 214 (FERC's 9 October quotations); 218; 302 to 304; 370 (dated 7 November).
- claims.ts 264 watch list does not mention the law. Claims are never reworded; adding a watch item is Tommy's choice.

Other chapters: the-equipment-queue, the-queue-not-the-chip, solar-and-batteries and power.ts have **nothing wrong or stale**. A text search of the Act finds no mention of transformers, sections 45Y or 48E, or "foreign entity", so equipment lines 198 to 211 and solar lines 135 to 143 stand.

**HANDOVER line 59** ("S. 5653 ... drop") should be reversed: the vehicle was H.R. 2347.

## 4. Oracle, 14 and 15 December: ABILENE IS DONE

Sources, read:
- Oracle, Q2 FY2027 earnings call transcript, 14 December 2026, Oracle's own PDF: https://s23.q4cdn.com/440135859/files/content_files/Oracle_Q2_FY2027_Transcript.pdf . "Abilene, Texas is now fully delivered with 455,000 GB200s across 832 megawatts of IT load."
- Oracle release, 8-K exhibit 99.1, 14 December: "the completion of its gigawatt-scale AI datacenter campus in Abilene, Texas". https://www.sec.gov/Archives/edgar/data/1341439/000119312526495937/orcl-ex99_1.htm
- Oracle Form 10-Q, 15 December: remaining performance obligations "$638 billion as of November 30, 2026", "approximately 15%" in the next twelve months; "$263 billion of additional lease commitments", to commence "between the third quarter of fiscal 2027 and fiscal 2029". https://www.sec.gov/Archives/edgar/data/1341439/000119312526497485/orcl-20261130.htm

Touches, america-rations-the-plug.md:
- **Line 254**, "US$664 billion ... only about 13%": **stale**. US$638 billion, about 15%.
- **Line 271 and 283** (chart: "Crusoe expects completion by the end of 2026", "the rest due by 30 Nov 2026"): **stale**. Last dot becomes 100%, fully delivered, reported 14 December 2026.
- **Line 285**, "since I found no primary copy": **stale for this quarter**; Oracle now posts its own transcript.
- **Line 288**: **stale**. Suggested: "By 14 December 2026 Oracle said the campus was fully delivered: 832 MW of IT load and 455,000 chips." "more than two years passed" can become "about two and a half years passed between the start of work and full delivery".
- **Line 306**, the Abilene test: **resolved before its deadline**. Oracle reports full delivery, so the break condition cannot now be met on that limb. It does not name "eight buildings"; say "the whole campus". The claim text at 323 to 325 stays word for word.
- **Line 327**, "nothing confirms delivery by 7 November": **stale**; add the 14 December reading.
- **Line 403** (fold): **stale**, same figures.

## 5. Nebius and CoreWeave, third quarter: OUTSIDE THE WINDOW, BUT LIVE LINES ARE STALE

Sources, read: Nebius shareholder letter, 12 November 2026, https://www.sec.gov/Archives/edgar/data/1513845/000110465926126008/tm2629571d1_ex99-2.htm ; CoreWeave release, 10 November 2026, https://www.sec.gov/Archives/edgar/data/1769628/000176962826000461/coreweave3q26earningspress.htm

- Nebius: "more than 4 GW contracted" today, still 5 GW by year-end. Delivery dates at "a number of colocation sites shifted into the first half of 2027". My text search found **no restatement of the 800 MW to 1 GW connected guide and no connected or active figure**; it was a search, not a full read. Prepayments on Q3 deals "covered more than 100%" of the linked capital spending.
- CoreWeave: "over 1.7 GW" active, "over 4.6 GW" contracted at 30 September 2026, about 37%, my division.

Touches, america-rations-the-plug.md:
- **Line 249**, "its third-quarter letter is due on 12 November 2026": **wrong**, it is out. 
- **Line 327**, "Nebius reports its connected power on 12 November": **wrong**; it did not give the figure, as far as my search shows.
- **Lines 243, 248 and 403**, CoreWeave 3.7 and 1.5 GW, about 41%: right as dated 30 June, **stale**. Now 4.6 and 1.7, about 37%.
- **Line 254**, "against 800 MW to 1 GW connected": right as the August guide; date it, and note the slipped sites after a full read of the letter.
- Line 351: conclusion stands and is strengthened by the Q3 prepayments.

## 6. Hitachi Energy component page: UPDATED 18 DEC

Source: https://www.hitachienergy.com/us/en/products-and-solutions/insulation-and-components/transformer-insulation-components/delivery-times-for-transformer-components , Ludvika "Updated as of Dec 18, 2026", read 24 Dec. GSBK and all ARF 245 to 550: 110 weeks. GOB+ 37, GOH 50, GSA 42, GOE 25: unchanged. **Tap changers: UB 8, VUBB 8, UCG, UCL, VUCG and VUCL 9, UZ 22**, so the range is 8 to 22. Hefei still 4 August.

Touches, the-equipment-queue.md:
- **Lines 51 (illustration), 260, 265 (chart and aria-label) and 394**, tap changers "10 to 22 weeks": **stale**; 8 to 22.
- **Lines 52, 260, 266 and 394**, "10 December 2026": **stale** date; 18 December. Bushing figures unchanged.
- **Still right:** 256, 263, 269. The kill test (below a year) is not met.

# PART B. NOTHING WRONG

## 7. FERC: ORDER EXISTS, NOT READ
- 17 December: "Order On Rehearing, Clarification, And Compliance Filing", EL25-49-003, with ER26-1479-001 and ER26-1088-001, -002 (title from search excerpts of FERC's PJM page). https://www.ferc.gov/sites/default/files/2026-12/EL25-49-003.pdf . Blocked; no Wayback copy. Secondary reports say FERC largely upheld its co-location rules; unverified. **Read it before relying on america line 370 (the EL25-49 citations) or nuclear-for-ai lines 154 and 158 (Scout B's chapter)**, which describe co-location rules.
- EL26-68 answers (due 21 December), ER27-484, -517, -520, -522, -526, -527, -531, -532, -559, -577, -578: **not checked, FERC blocked**. No order surfaced in searches, which is weak evidence. America lines 80 to 90 are unchallenged, not confirmed.
- Discrepancy to settle: PJM's auction report cites the amended backstop as ER27-454-000, "(Nov. 9, 2026)"; america line 218 says "PJM refiled on 29 October", from Inside Lines of that date. Check eLibrary when it is reachable. PJM still says the backstop "would commence in March upon approval by FERC".
- Lead: NERC's petition on large-load standards is docket RD27-3 (Foley alert); comments were due 17 December. This is the docket the 16 Dec scout could not trace.

## 8. EIA-860M, November inventory: LANDED 22 DEC, NO LINE WRONG IN THESE CHAPTERS
Source: https://www.eia.gov/electricity/data/eia860m/xls/november_generator2026.xlsx , "Release Date: December 22, 2026", next 25 January 2027. My sums, net summer MW, excluding Puerto Rico:

| | In service Jan to Nov 2026 | Still planned for Dec 2026 |
|---|---|---|
| All | 50,016 | 22,863 |
| Solar | 23,108 | 15,141 |
| Batteries | 13,465 | 5,441 |
| Gas | 4,954 | 104 |

Solar lines 13, 29 and 175 quote EIA's February 2026 plan (86 GW) and are **still right** as a dated plan. Scout B's figures for building-your-own-power are nameplate and gas only, so they differ from these.

## 9. PJM final ELCC for 2030/31: NOT FOUND
No final ratings on the 10 December Wayback copy of PJM's page, at the likely file addresses, or in search. The page could not be opened live. The claim's test is open; solar lines 102 to 111 and 155 stand.

## 10. Companies, Malaysia and Singapore: NOTHING THAT TOUCHES A LINE
- EDGAR from 15 Dec: GE Vernova, Eaton, Hubbell, Vertiv, Quanta, Oncor, Powell, Exelon, Talen: no substantive filing. AEP: prospectus supplement, not read. Dominion: two merger communications with NextEra. Cleveland-Cliffs 8-K (18 Dec): credit agreement only. Sempra: item 5.02. Vistra and Amazon, Beaver Valley: Scout B.
- Siemens Energy/Omterra and Hitachi: no new results due; omterra.com's press page gave no readable list.
- BLS: no release in the window. September transformers still 477.750, November 482.724 (P). Equipment lines 220 to 224 and 388 **still right**.
- Dewan Rakyat Hansard, 4, 9 to 11, 14 to 18 and 21 to 23 Dec: still 23-byte "not found" replies.
- Tenaga: latest announcement 10 Dec. MIDA: latest 11 Dec. Energy Commission: home page latest 2 Dec. IMDA: no data centre item readable. EMA: page renders by script, not read. EDB: no December data centre item found by search.
- the-queue-not-the-chip: unchanged.
- Federal Register from 16 Dec: nothing on "large load" or "transformer".

# PART C. OPTIONAL BUILD-ONS (only if Tommy wants them)

1. **America, why the auction ran short.** PJM's stated reason is new to the piece: existing plants are leaving the auction to sign directly with large customers. One sentence at line 191.
2. **America, the claim's Texas leg.** 15 loads, 11,665 MW, have chosen ERCOT's cut-first route, but ERCOT's schedule finishes on 6 March 2028, after the claim's deadline of 31 December 2027. My inference: Texas is now unlikely to count towards the "two of seven" by then. An honest line for "What would prove me wrong".
3. **America, the law and the cheap plug.** Congress has told FERC to price non-firm service below firm and confirmed states may require it. It supports the rationing thesis. One sentence near line 78.
4. **America chart:** $594.48, the price PJM says the auction would have reached without the cap.
5. **Solar:** a clause that 2026 additions had reached 50.0 GW by November, with 22.9 GW still listed for December.

# Next dated events
- 15 to 22 Jan 2027: ERCOT study start cases. 29 Jan: Batch Zero withdrawal deadline.
- Mid-January: BLS December producer prices (date not checked). 25 Jan: EIA-860M.
- 17 Feb: order date SPP asked for on PALS. 28 Feb: end of FERC's backstop suspension.
- 3 March 2027: FERC's revised pricing policy and proposed rule due under section 2107(a).
- February: Siemens Energy AG shareholders' meeting. March: PJM backstop, if approved; Oracle's third quarter.
- 31 March: ERCOT's assumed date for PUC rulings on contested loads.
- May 2027: PJM 2030/31 auction, on PJM's filing ER26-3661 (search excerpt only); final ELCC before it.
- 8 Oct 2027: Batch Zero study report. 6 March 2028: final Texas transmission plan.
- Open: FERC EL25-49-003 text; EL26-68 answers; December Hansard.
