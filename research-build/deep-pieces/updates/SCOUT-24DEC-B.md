# Scout B, 24 Dec 2026 (window 16 Dec to 24 Dec 2026)

Chapters: building-your-own-power, nuclear-for-ai, microreactors, and src/data/power.ts where it quotes them. Nothing in src/ was edited. Line numbers are the live files at commit 3d4559e.

Method. As SCOUT-16DEC-B. Read directly: Louisiana PSC minutes of 16 Dec (PDF, full text); Entergy release of 16 Dec; Federal Register API (all NRC, DOE including FERC, and EPA documents 15 to 23 Dec by title, the public inspection list for 28 and 29 Dec, presidential documents); SEC EDGAR submissions JSON for 43 registrants, non-insider filings from 14 Dec; Vistra, Constellation, BWXT, ASP Isotopes, NRG, Cameco and CoreWeave filings; DOE Office of Nuclear Energy releases of 16 and 18 Dec; X-energy, Holtec, Centrus, TerraPower, GE Vernova, TCEQ, Governor of Texas, EPA and White House listing pages; the enrolled text of H.R. 2347 from govinfo (182 pages, sections named below read, rest searched by word); EIA-860M November 2026 workbook. Web searches and press were leads only.

Not reachable: nrc.gov (403); LPSC docket portal (403); Entergy investor regulatory page (bot check, not attempted further; it was readable on 16 Dec); TCEQ Central Registry, air permit and Commissioners' databases (401); Radiant's own site (403); Business Wire (403); sierraclub.org (403); EIA workbook direct (403), so read from the Wayback capture of EIA's own file, 23 Dec 2026 15:41 UTC. EDGAR full-text search for "HALEU" failed; the registrant-by-registrant check stands in for it.

## Headline

1. **Louisiana PSC APPROVED the second Hyperion agreement on 16 December 2026, 4 to 1.** building-your-own-power lines 223, 236 and 345 are stale. REQUIRED. (Item 1)
2. **Radiant's Kaleidos is fuelled and has gone critical (DOE, 16 Dec).** microreactors line 158, "A readiness review comes before any fuel is loaded", is now wrong. REQUIRED. (Item 2)
3. **Vistra signed a 20-year agreement with Amazon for 1,872 MW from Beaver Valley (8-K, 21 Dec).** nuclear-for-ai line 168, "cover about 9,880 MW", is stale: about 11,750 MW on the piece's own method, nine deals. REQUIRED for line 168, and line 330 with it; the chart on line 177 is dated and can stay or be redrawn. (Item 3)
4. **EIA-860M for November is out (22 Dec).** The parenthesis in building-your-own-power line 349, "next release 23 December 2026", is spent. Small REQUIRED tidy. (Item 4)
5. **The federal permitting law IS law. HANDOVER's instruction to drop it is mistaken.** The Bipartisan American Affordability and Jobs Act is Public Law 119-155, enacted through H.R. 2347, not S. 5653, which is why S. 5653 never moved. No line in these three chapters is wrong because of it. It matters most to Scout A's America chapter. (Item 5)
6. **Texas TCEQ: still no primary that the pause ended.** The waiting CHANGES-2DEC edits still wait. (Item 6)

# PART A. REQUIRED FIXES

## 1. Louisiana PSC, docket U-37882: approved

Sources:
- Louisiana Public Service Commission, Minutes, Open Session of 16 December 2026, Ex. 7, pages 2 to 3. https://lpsc.louisiana.gov/docs/minutes/December_16_2026_Minutes.pdf . The Commission voted to "(5) grant the Motion for Approval of Settlement and accept the Settlement Agreement filed into the record on December 3, 2026. The motion passed with a 4:1 vote." Moved by Chairman Skrmetta, seconded by Commissioner Campbell, Coussan and Francis concurring, Lewis opposing. It also denied Sierra Club's motion to reopen the record, waived the market-based mechanism order, and found the settlement consistent with the new federal law (item 5). Ex. 6: a late intervention was denied.
- Entergy release, 16 December 2026, "LPSC today approves infrastructure investment". https://www.entergy.com/news/metas-data-center-in-richland-parish-brings-4b-in-customer-benefits-set-to-save-entergy-louisiana-customers-an-average-of-100-annually-on-their-bills . "The Commission's action approves seven additional generation units and three batteries"; "approximately 5,300 megawatts"; "minimum bill obligations for 20 years". Entergy's 10-Q figure, 5,278 MW, stays the exact one.
- No Entergy 8-K in the window. The written order was not seen (portal 403).

Touches, building-your-own-power.md:
- **Line 223**, live: "A second agreement, signed in March 2026, adds seven combined-cycle plants, 5,278 MW, for 2030 and 2031. Its vote is set for December 2026." Status: **stale**. Replace the last sentence with: "The regulator approved them on 16 December 2026."
- **Line 236**, chart aria-label, live: "Entergy's second Hyperion deal, 5,278 MW: signed March 2026, vote pending, power 2030 to 2031." **Stale**. Suggest: "signed March 2026, approved December 2026, power 2030 to 2031."
- **Line 236**, chart text at y=257, live: "5,278 MW, vote pending". **Stale**. Suggest: "5,278 MW, approved". The start dot stays at March 2026: it marks the signing, as line 347 says.
- **Line 345**, live: "Entergy Form 10-Q, 31 July 2026: second agreement, seven combined-cycle plants, 5,278 MW, 2030 and 2031, vote set for December 2026." **Stale**. Suggest ending: "2030 and 2031; approved by the Commission 4 to 1 on 16 December 2026 (docket U-37882, minutes)."
- Twins: own-power/own-power.src.md lines 249 and 352; own-power/charts.py lines 129 and 153; own-power/illos/routes.svg.
- **Line 225** ("minimum charges and an exit fee"; lease from 2029): still right. The 20-year minimum bill is Entergy's own wording for the new agreement (see build-ons).

R-37905, private use networks (Ex. 5, same minutes): **DEFERRED**. Staff to open a comment period "that would allow for consideration at the March 2027 Business and Executive Session". Bulletin 1391 (18 Dec) lists a notice of change in procedural schedule. No live line mentions it.

## 2. Radiant's Kaleidos: fuelled and critical, not yet at power

Source: DOE Office of Nuclear Energy, "Department of Energy's Office of Nuclear Energy Celebrates Radiant Microreactor Achieving Criticality", 16 December 2026. https://www.energy.gov/ne/articles/department-energys-office-nuclear-energy-celebrates-radiant-microreactor-achieving . "Radiant successfully demonstrated a self-sustaining nuclear chain reaction using its commercial reactor core and full fuel load. The company will now advance toward full-power testing, culminating in a planned demonstration of 150 hours of continuous operation at full power without operator intervention." It is "the sixth DOE-authorized advanced reactor to achieve the criticality milestone", at the DOME test bed, Idaho National Laboratory. The release is dated 16 December; it does not state the hour or day of criticality, so write "announced on 16 December". No power level or uranium mass is given.

Touches, microreactors.md:
- **Line 158**, live: "Yet Kaleidos, the reactor behind Radiant's three military sites, has not yet run at power. On 29 October 2026 the DOE approved its safety analysis for full-power operation in Idaho. A readiness review comes before any fuel is loaded."
  - First sentence: **still right**. Second: **still right**. Third: **wrong now**.
  - Suggest for the third: "On 16 December the DOE said it had reached criticality in Idaho with its full fuel load. Full-power tests come next, ending in a planned 150-hour run."
- **Lines 13 and 15** ("Between June and August 2026, five new American test reactors reached criticality"; "Each was a physics test run at zero or very low power"): **still right**, dated. Adding Kaleidos is optional (build-on B1).
- **Line 134** ("Radiant's first 50 kilograms was only part of one core"; no company has published a core's uranium): **still right** on what was read. Standard Nuclear's 17 December release, "Standard Nuclear Fuels Radiant's Kaleidos Microreactor to Criticality", could not be opened (403). If it gives a core mass, this line would go stale: check it by hand.
- **Line 185** ("More criticalities: a zero-power physics test proves the reactor, not the fuel supply"): still right, and it already answers this news. Claim (line 192) and test (line 194): untouched.
- power.ts **line 1062** ("Kaleidos has not yet run at power") and **line 1069** ("No microreactor has run at power or sold electricity"): **still right**.
- nuclear-for-ai **line 216** (four pilot-programme reactors, June to August) and **line 332** (list of pilot criticalities): **still right**, dated. DOE calls Radiant a Reactor Pilot Program participant, so the list on line 332 could gain "Radiant's Kaleidos (announced 16 December)". Optional.

## 3. Vistra and Amazon: 1,872 MW from Beaver Valley

Source: Vistra Corp. Form 8-K, Item 7.01, 21 December 2026, accession 0001140361-26-048913. https://www.sec.gov/Archives/edgar/data/1692819/000114036126048913/ef20088225_8k.htm , exhibit 99.1 same folder. "a 20-year agreement ... with Amazon, pursuant to which the Company has agreed to supply Amazon with a total of 1,872 MW of carbon-free energy, capacity, and attributes from the Company's Beaver Valley nuclear power plant. The Agreement begins January 1, 2027 and ramps fully by January 1, 2029." The exhibit calls it a "20-year power purchase agreement for Beaver Valley's existing capacity of nearly 1,900 MW"; electricity "will flow into the PJM grid".

No double count: Vistra's 8-K of 9 January 2026 (0001193125-26-008508) gives Meta's 2,609 MW as 1,268 Perry, 908 Davis-Besse, and uprates of 213, 80 and 140 (Beaver Valley). Only Beaver Valley's uprate is Meta's; Amazon takes the existing output.

Arithmetic: the piece's eight deals on line 330 add to 9,880. Plus 1,872 is **11,752 MW, nine deals**.

Touches, nuclear-for-ai.md:
- **Line 168**, live: "Long, binding power purchase agreements on existing American reactors and their uprates cover about 9,880 MW (my sum of the companies' figures)." **Stale**, no date on the sentence. Suggest "cover about 11,750 MW".
- **Line 330**, live: "Vistra 2,609 including 433 of uprate (Meta); ... Sum 9,880 MW, my arithmetic". **Stale**. Add "Beaver Valley 1,872 (Amazon, 20 years from January 2027; Vistra 8-K, 21 December 2026)"; "Sum 11,752 MW".
- **Lines 176 to 177**, chart headed "to 7 November 2026", "9,880 MW across eight deals", bar label "8 deals, incl. their uprates": true for its date, but it would disagree with a new line 168. Recommended: redraw in step (9 deals, 11,752 MW, "to 21 December 2026"). The axis ends at 10,000, so it must be rescaled to at least 12,000 and every bar redrawn. Cheaper alternative: leave the chart and write line 168 as "about 9,880 MW by early November 2026, and Vistra's December deal with Amazon adds 1,872 MW".
- **Lines 147, 152, 154, 164** (every binding PJM and MISO deal runs through the grid; binding contracts sit on existing reactors): **still right**, and strengthened.
- **Line 363** sources: add the 21 December 8-K.
- Twins: nuclear/nuclear.src.md lines 168 and 304; nuclear/charts.py lines 43 and 51; nuclear/illos/deals-chart.svg.

The same 8-K has a second, non-binding part: a funding agreement and a joint development agreement to study a 960 MW, 12-unit Xe-100 plant at Beaver Valley. "Upon a feasibility determination, Amazon would enter into a long-term purchase agreement". It is not a power contract, so it stays out of the binding sum. Line 168's "Amazon a target of more than 5 GW from X-energy by 2039": **still right**, repeated in the exhibit.

## 4. EIA-860M, November 2026

Sources: https://www.eia.gov/electricity/data/eia860m/ ("Release Date: December 22, 2026", next 25 January 2027, read through a fetch tool); workbook november_generator2026.xlsx, read from https://web.archive.org/web/20261223154121/https://www.eia.gov/electricity/data/eia860m/xls/november_generator2026.xlsx . Same method as the piece; my script reproduces the October figures on line 349 exactly (69,802 and 11,846).

| Natural gas, all states, nameplate MW | Oct 2026 | Nov 2026 |
|---|---|---|
| Planned, all | 69,802 | 71,870 |
| Under construction or complete (U, V, TS) | 11,846 | 12,201 |
| Entered service in 2026 | 5,031 | 5,489 |

No Socrates, Williams or Will-Power entry in Ohio, operating or planned. Homer City's first units still July 2028. 

Touches, building-your-own-power.md:
- **Line 349**, live: "The October 2026 inventory (released 24 November 2026; next release 23 December 2026) reads 69,802 MW and 11,846 MW". The figures are right; "next release 23 December 2026" is **stale**. Minimum: delete those words. Fuller: "The November 2026 inventory (released 22 December 2026) reads 71,870 MW and 12,201 MW", keeping the Orange County explanation for the fall since September, and "Neither the September nor the October" becomes "None of the September, October and November".
- **Line 250** (September 2025 to September 2026 comparison): still right, dated.
- **Lines 76, 77, 316** (2026 to October 5.0 GW): still right, dated.

# PART B. NOTHING WRONG, BUT READ THIS

## 5. The federal permitting and data-centre cost law (P.L. 119-155)

Sources:
- H.R. 2347, enrolled, "Bipartisan American Affordability and Jobs Act of 2026". https://www.govinfo.gov/content/pkg/BILLS-119hr2347enr/pdf/BILLS-119hr2347enr.pdf (182 pages). Sections 1501 to 1503, 2107, 2114 and the pipeline parts of 1202 and 2102 read.
- FERC notice, "Market Barriers to Hydropower", 22 December 2026, doc 2026-26067, footnote 1: "Public Law 119-155, 2231(b)(1), 140 Stat. 1142 (2026)". This is the primary proof of enactment. The Louisiana PSC minutes also take notice of it "as existing federal law".
- The signing date, 3 December 2026, comes from a law firm note (Ashurst Perkins Coie, 8 Dec) and Wikipedia, not from the slip law, which govinfo has not posted. Treat the date as secondary until the slip law is up.

What it says that bears on the journal:
- Section 2107(a): within 90 days FERC must revise its 1994 transmission pricing policy so data centres pay "the embedded cost and a reasonable assessment ... of the incremental cost of transmission service", with "a lower cost" for non-firm service, and must propose a rule; a final rule within a year of the proposal. If enacted 3 December, 90 days is 3 March 2027.
- Section 2107(b), new Federal Power Act section 229: "No portion of the retail incremental cost may be allocated to, or recovered in the rates of, any customer other than a computational load owner or a computational load operator." Recovery continues after exit; financial assurance is needed before building. It applies to sites that interconnect on or after enactment; arrangements a state approved earlier stay in effect. A state may require a data centre to bring new generation.
- Section 2102(b): work on an existing interstate gas pipeline inside its existing corridor, including "looping, compression", is no longer a major federal action under the National Environmental Policy Act. Clean Water Act and Clean Air Act duties remain.
- Section 1501: the NRC may issue construction permits and operating licences without a hearing if nobody asks for one, on 30 days' notice, including for applications now pending.
- Section 1502: a uranium enrichment plant may start construction before its licence, on the same terms as other fuel facilities; NRC rules within 180 days.

Touches: no live sentence in the three chapters or power.ts is made wrong. Building-your-own-power **line 203** (about four years for 55 miles beside an existing line) is history and stands. **Line 225** (minimum charges and exit fee protect other customers) stands for the 2025 agreement. Microreactors **line 104** (an enrichment plant takes the best part of a decade) stands.

**For Scout A and HANDOVER:** the 16 Dec note "S. 5653 ... drop from the watch list" should be reversed. America's FERC and cost-allocation passages and its evidence watched need checking against section 2107.

## 6. Texas TCEQ: NOT LANDED at primary

- TCEQ news releases (read 24 Dec): two new items, 17 Dec (fines, $3,020,087) and 23 Dec, "TCEQ Announces Full Restoration of External Applications Following Cyber Incident", https://www.tceq.texas.gov/news/releases/tceq-announces-full-restoration-of-external-applications-following-cyber-incident . It says public databases are restored and comment periods due 30 Nov to 21 Jan now close on 22 January 2027. Nothing on data centres or the pause.
- Site searches ("data center", "ERCOT", "Starbase", "SpaceX", "large load"): nothing on the resumption. Governor's news page: nothing.
- The restored databases returned 401 to my requests, so I did not reach a permit record.
- Best lead, a party source and not a primary: Public Citizen and FracTracker, November 2026 (https://www.citizen.org/news/lame-duck-data-center-rush-texas-regulator-restarts-data-center-permitting-without-telling-the-public/). It says TCEQ approved three data-centre gas plants on one Monday (press: 16 Nov): SpaceX Boca Chica (43 turbines, 1,456 MW), Evolve Energy for CloudBurst in Guadalupe County (1,605 MW), and Atlas Energy Solutions in Shackelford County; and reactivated 17 suspended approvals by 13 Nov. Other press gives smaller SpaceX figures, so do not quote any of them. It also says "Neither TCEQ nor the Governor's office has posted a public notice that the pause is over."
- Next step: a person opening TCEQ's Central Registry or permit search in a normal browser for those three names. A permit issued to a data-centre plant after 13 November would be a primary for the resumption in practice.
- Live lines unchanged: building-your-own-power **line 215** ("open-ended in Texas"), **line 258** ("whether the Texas permit pause ends"), power.ts **line 436**. The 19 October fact is right. The two framing phrases look overtaken on press evidence. CHANGES-2DEC edits still wait.

## 7. NRC and DOE

- **Part 57 final rule: not landed.** No Federal Register match since 20 Nov. Sunshine notice for publication 29 Dec (doc 2026-26452, dated 23 Dec): no Commission meeting scheduled through the week of 1 February 2027. Microreactors **line 183** and power.ts **line 1083** still right.
- **Duane Arnold:** no amendment decision found in the Federal Register by title. Lines 48, 108, 113, 320 stand.
- **Palisades:** Holtec's newest items are 16 and 21 Dec (Uzbekistan; leadership). No restart date. Lines 104, 106, 113, 319 stand. The 1 March 2027 deadline is ten weeks off.
- **Crane:** Constellation's only filing is the PJM auction 8-K. Lines 15, 75, 318 stand.
- **Kemmerer 1:** nothing new from TerraPower. EIA's November inventory lists it for December 2030, consistent with "2030" on line 212.
- **Long Mott:** nothing new since the 9 Nov permit. The gate chart (line 208) is dated 7 November; the decision already taken stands.
- **MARVEL:** DOE, 18 Dec: the laboratory's own microreactor "reached zero power criticality" on 17 December 2026; 85 kW thermal, HALEU. https://www.energy.gov/ne/articles/does-marvel-microreactor-achieves-criticality-idaho-national-laboratory . No line wrong.
- **BWRX-300 in Texas:** NRC, 91 FR 84701, 22 Dec, doc 2026-25980: hearing notice for Blue Energy's Port of Victoria unit, a phased construction permit application with early works. Hearing requests due 5 February 2027. Nuclear-for-ai line 185 (no commercial design sends power before 2030) stands.
- **Xe-100 in Washington:** NRC exemption issued 15 Dec to Energy Northwest (91 FR 84168, doc 2026-25885), letting it file part one of a 12-module construction permit application early. No line touched.
- **DOE radiation rule:** proposal to drop the "as low as reasonably achievable" principle, 91 FR 83997, 21 Dec, comments to 20 January 2027. No line touched.
- **HALEU:** no Centrus filing or release after 8 Dec, no lease extension (aim 31 Dec), no fourth DOE round (the allocation page shows no new entry). Nuclear lines 201, 203, 262, 268, 332 and microreactors lines 102, 106, 140 to 146, 185 stand.
- **DOE sites for data centres, Genesis, executive orders:** nothing dated in the window found that touches a line. The executive orders of 10 to 23 Dec are on other subjects.

## 8. SEC filings, 15 to 24 Dec

- Constellation (22 Dec), Vistra (22 Dec), NRG (23 Dec): PJM 2029/30 capacity results, about $338 per MW-day (Vistra: $337.83). Scout A's subject. No line here quotes an auction price; power.ts ELCC ratings are unaffected.
- BWXT 8-K, 22 Dec: share repurchase authorisation. S-8, 23 Dec. No touch.
- ASP Isotopes 8-Ks, 18, 21 and 23 Dec: medical patents, helium and gas wells, annual meeting. Nothing on enriching uranium-235, so nuclear lines 212, 262, 289 and 332 stand.
- Cameco 6-K, 17 Dec: management changes. X-energy 8-K, 15 Dec: covered last time.
- NextEra and Dominion 425s, 17 Dec, and EQT 425, 21 Dec: merger communications, listed only, not read.
- No non-insider filing from Centrus, Talen, Oklo, Nano Nuclear, NuScale, GE Vernova, Bloom, Caterpillar, Williams, Kinder Morgan, Entergy, Duke, Energy Transfer, ProPetro, Fermi, Howmet, Standard Nuclear or Atlas Energy Solutions. Solaris: only the 14 Dec 8-K/A already covered.
- VoltaGrid is private; no filing found.
- GE Vernova newsroom: 15 Dec dividend and board chair; 21 Dec Polish switchgear. No turbine figure. Lines 17, 98, 101 to 103, 258 stand.

## 9. EPA and the courts

- EPA, Federal Register 15 to 23 Dec: 23 documents, none on turbine standards or data-centre permits. EPA's turbine page shows only the 2 December decision on reconsideration petitions, already covered.
- xAI, Southaven (N.D. Miss., NAACP v. xAI and MZX Tech): searches found no ruling after 30 October; the injunction request was last reported undecided. The docket itself was not reached. Building-your-own-power **line 343** still right.
- Louisiana: Sierra Club calls the 16 Dec approval unlawful (search result only). No court filing against the approval was found or read.

# PART C. OPTIONAL BUILD-ONS (depth over breadth; only if Tommy wants them)

- **B1, microreactors line 13 or 15:** one sentence that Kaleidos followed in December, the first of these built around a commercial core with its full fuel load, still short of power. Sharpens the claim; changes nothing. Avoid "first" beyond DOE's own words: "the first reactor design to achieve criticality at" its new test bed.
- **B2, nuclear-for-ai line 168:** the Beaver Valley pair in one line. On the same day and site, Amazon signed 20 years of power from the old reactors and only a feasibility study for the new ones. It is the cleanest evidence yet for the piece's claim.
- **B3, building-your-own-power line 225:** the new federal floor. From now on, other customers may not carry the added cost of serving a new data centre. It fits the utility-route passage, but it belongs first in the America chapter.
- **B4, building-your-own-power line 223:** Entergy's new agreement carries a 20-year minimum bill, against a campus lease with a four-year first term (line 225). That answers part of the risk the passage raises.

# Not landed (16 to 24 Dec)

TCEQ primary on the resumption; Part 57; Duane Arnold amendments; Palisades restart date; Centrus lease extension and any HALEU tonnage; a fourth HALEU round; ASP Isotopes enriching uranium-235; Louisiana's written order in U-37882; the slip law for P.L. 119-155; a ruling on the Southaven injunction; Socrates North's in-service notice (line 337 expects it in the fourth quarter; no Williams filing or release found).

# Next dated events

- 31 Dec 2026: Centrus Piketon lease extension aim; GE Vernova year-end gigawatts (reported in January).
- 1 Jan 2027: Vistra and Amazon's Beaver Valley agreement begins.
- 20 Jan 2027: comments close on DOE's radiation rule. 22 Jan: TCEQ extended comment periods close.
- 25 Jan 2027: next EIA-860M.
- 27 Jan 2027: next Louisiana PSC session; then 17 Feb; private use network rule aimed at March.
- 5 Feb 2027: hearing requests due, Blue Energy BWRX-300.
- February 2027: Standard Nuclear's target for DOE approval of two TRISO plants.
- 1 Mar 2027: Palisades grid place and contract deadline.
- About 3 Mar 2027: FERC's 90-day deadline on data-centre transmission pricing.
- 4 Mar 2027: NRC target for Crane.
- Second quarter 2027: end of Radiant's test campaign (press only).
