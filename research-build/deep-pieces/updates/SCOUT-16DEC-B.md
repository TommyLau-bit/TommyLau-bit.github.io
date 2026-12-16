# Scout B, 16 Dec 2026 (window 10 Dec to 16 Dec 2026)

Chapters: building-your-own-power, nuclear-for-ai, microreactors, and the Power page (src/data/power.ts) where it quotes them. Nothing in src/ was edited. Line numbers are the live files at commit 7dc2901 (building-your-own-power and microreactors `updated: 2026-11-28`, nuclear-for-ai `updated: 2026-12-10`).

Method. Same as SCOUT-10DEC-B. Federal Register API (NRC, DOE including FERC, and EPA documents published 10 to 15 Dec; the current public inspection list, which carries the 16 Dec issue), with the NRC Duane Arnold EA and FONSI notice (2026-25385) read in full. SEC EDGAR submissions JSON for Centrus and 26 others (Constellation, Talen, Vistra, NextEra, Oklo, Nano Nuclear, NuScale, BWXT, GE Vernova, Bloom, Solaris, Caterpillar, Williams, ASP Isotopes, Kinder Morgan, Entergy, Duke, Energy Transfer, EQT, ProPetro, Fermi, X-energy, Howmet, T1 Energy, Power Solutions, Dominion), non-insider filings dated 8 Dec onward; BWXT and X-energy 8-Ks and exhibits read in full; Entergy 10-Q to 30 September 2026 read for the Hyperion passage. Newsrooms by curl: Centrus, Holtec, TerraPower, X-energy, NuScale, Bloom, BWXT, energy.gov (newsroom, Office of Nuclear Energy, HALEU Availability Program page), gov.texas.gov/news, tceq.texas.gov (home, news releases, site search, the /downloads/response/ folder, the December 2026 Biennial Report SFR-057/26 read in full by text search), lpsc.louisiana.gov (home, 16 Dec agenda and supplemental agenda, 18 Nov minutes). Entergy's investor regulatory page. govinfo public-law feed and BILLS-119s5653 packages. Web searches as leads only.

Not reachable: nrc.gov, ercot.com, congress.gov and interchange.puc.texas.gov were not retried (403 on every earlier run); the LPSC docket portal (lpscpubvalence.lpsc.louisiana.gov) returned 403; GE Vernova, Oklo and Kairos newsrooms load by script, so EDGAR stood in.

Time note: run on 16 Dec at about 11:30 MYT, which is the night of 15 Dec in the US. The Louisiana PSC meets at 9:00 a.m. Central on 16 Dec (23:00 MYT 16 Dec), after this run. The Federal Register of 16 Dec was seen only as the public inspection list.

## Headline

1. **Louisiana PSC Hyperion vote: NOT YET HELD, but now on a dated agenda.** The PSC's Business and Executive Session of 16 December 2026 lists, as Ex. 7, docket U-37882 (Entergy's application for the second Meta agreement, "Project Evest", seven combined-cycle plants, 5,278 MW): "Discussion and possible vote on Motion for Approval of Settlement". building-your-own-power **line 223** ("Its vote is set for December 2026"), **line 345** and the routes chart (**line 236**, "vote pending") are still right today; they go stale within hours if the PSC votes. Recheck on 17 Dec. (Item 1)
2. **Texas TCEQ: website is BACK, but still no primary on the resumption.** tceq.texas.gov is the normal site again (no cyber-incident page). Its news releases (newest 19 Nov, fines), site search, the /downloads/response/ folder and the December 2026 Biennial Report have nothing on the data-centre pause ending. The 19 October letter was re-read at its URL and the live quote is exact. None of the CHANGES-2DEC edits applies yet. (Item 2)
3. **Nothing else in the window makes a line wrong.** Duane Arnold's final EA and FONSI (NRC, 9 Dec, published 14 Dec) is a milestone, not a date; Part 57 not landed; no Centrus filing since 7 Dec; no S. 5653 public law; BWXT and X-energy 8-Ks are board changes only; no GE Vernova, Bloom, Caterpillar or Solaris filing that touches a figure. (Items 3 to 5)

## 1. Louisiana PSC, Hyperion second agreement: vote on the 16 Dec agenda, not yet held

Sources:
- Louisiana Public Service Commission, "Agenda-Revised, Business and Executive Session, December 16, 2026, 9:00 AM, Shreveport Convention Center". https://lpsc.louisiana.gov/docs/agenda/Dec_16_2026_Agenda_Revised.pdf (read 16 Dec). Ex. 6: "U-37882 - Entergy Louisiana, LLC, ex parte. In re: Application for certification of generation and transmission resources and for other relief. In re: Discussion and possible vote on late intervention filed by the Louisiana Landowners Coalition, James Dickson Kenney, and Dustin McAnn." Ex. 7: same docket, "Discussion and possible vote on Motion for Approval of Settlement pursuant to Order No. U-37882."
- Entergy investor regulatory page (https://investors.entergy.com/investors/regulatory-and-other-information-1/regulatory-and-other-information/default.aspx, read 16 Dec): 3/27/26 "application for approval of investments proposed in connection with the new agreement with Meta (docket U-37882)"; 9/28/26 notice of settlement with the LPSC Staff and 10/15/26 with Walmart, both "in connection with a new agreement with Meta (Project Evest)". This ties U-37882 to the second Hyperion agreement.
- Entergy Form 10-Q to 30 September 2026, filed 2 Nov 2026, accession 0000065984-26-000325 (https://www.sec.gov/Archives/edgar/data/65984/000006598426000325/etr-20260930.htm): "seven new combined cycle combustion turbine generation resources totaling 5,278 MW at a total cost of approximately $12.9 billion"; "various estimated in-service dates in 2030 and 2031"; settlement with LPSC staff and one intervenor "recommends, among other things, that the LPSC certify the proposed resources. An LPSC decision is expected in December 2026."
- LPSC 18 Nov 2026 minutes (https://lpsc.louisiana.gov/docs/minutes/November_18_2026_Minutes.pdf): no U-37882 vote.

Touches:
- **building-your-own-power line 223** ("A second agreement, signed in March 2026, adds seven combined-cycle plants, 5,278 MW, for 2030 and 2031. Its vote is set for December 2026."): **still right** at this run. Becomes stale once the PSC votes (16 Dec US time). If approved, the fix is one sentence: the regulator approved it on 16 December 2026; if deferred, "set for December 2026" becomes wrong and needs the new date.
- **line 236** (routes chart aria-label, "vote pending") and **line 345** (sources fold, "vote set for December 2026"): same status as line 223.
- Primary for the outcome: the PSC's 16 Dec minutes or an order in U-37882 (the docket portal is 403; minutes are posted on lpsc.louisiana.gov about a month later, as the 18 Nov minutes show), or an Entergy 8-K or release.
- Optional, not a fix: Ex. 5 on the same agenda, R-37905, "determination and evaluation of private use electrical networks in order to enable generation to serve new large loads", "possible vote on Proposed Final Rule" (deferred on 18 Nov). It bears on building your own power in Louisiana; no live line mentions it.

## 2. Texas TCEQ data-centre permits: site back, primary still NOT READ

- tceq.texas.gov home (read 16 Dec): the normal site, "Last Modified 2026-12-14"; the cyber-incident holding page is gone.
- News releases (https://www.tceq.texas.gov/news/releases, read 16 Dec): newest "TCEQ approves fines totaling $3,146,770", Nov. 19, 2026. No release on data centres, the pause or its end anywhere in the list back to July 2026.
- Site search, "data center" sorted newest first: newest hits are the Biennial Report (30 Nov) and Vantage Data Centers operating-permit hearing notices (May and August 2026). Searches "ERCOT data center", "permit pause", "data center directive": 0 results.
- /downloads/response/ folder (all pages): the only data-centre document is the 19 October letter.
- TCEQ, letter to Governor Abbott, 19 October 2026 (https://www.tceq.texas.gov/downloads/response/tceq-response-gov-abbott-dc-directive.pdf, now reachable, read 16 Dec): "TCEQ has paused the issuance of all permits related to the construction or development of infrastructure directly supporting data centers." The live quote on **building-your-own-power line 215** is exact.
- TCEQ Biennial Report to the 90th Legislature, FY2025 to FY2026, SFR-057/26, December 2026 (https://www.tceq.texas.gov/downloads/publications/sfr/sfr57-26/sfr-057-2026.pdf, 101 pages, text searched): no mention of data centres, ERCOT or the pause.
- gov.texas.gov/news (first page): no data-centre or TCEQ post.
- Live lines unchanged: building-your-own-power **line 215** ("open-ended in Texas"), **line 258** ("whether the Texas permit pause ends"), power.ts **line 436** ("Texas paused such permits for data-centre infrastructure on 19 October 2026"). Press since 17 Nov says the pause ended; that still rests on press. The lines stay fair for their dates.
- Next primary chance: TCEQ's permit records (Central Registry and the air permit database are back online) for a data-centre air permit issued after 13 Nov, such as the Starbase permit named in press; ERCOT's report in PUC docket 59142 and the PUC's 17 Dec open meeting (both 403).

## 3. Nuclear and microreactors

### 3a. Duane Arnold: final EA and FONSI, no date change
- NRC, "NextEra Energy Duane Arnold, LLC; Duane Arnold Energy Center; Environmental Assessment and Finding of No Significant Impact", 91 FR 82288, 14 December 2026, doc 2026-25385 (https://www.federalregister.gov/documents/2026/12/14/2026-25385/, read in full). "The EA and FONSI referenced in this document are available on December 9, 2026." The proposed actions are "an exemption and three license amendments"; the need is "to provide an option for 610 megawatts-electric of baseload power generation capability through February 21, 2034"; "the NRC staff has determined that the preparation of an environmental impact statement (EIS) is not necessary". The DOE Office of Energy Dominance Financing is a cooperating agency.
- Touches: nuclear-for-ai **lines 48, 108, 113, 320** (615 MW; first quarter of 2029 at the latest; must run by 31 December 2029) and power.ts **line 794**: **still right**. The NRC's 610 MWe is its own figure; the piece uses the company's 615 MW, labelled as the companies give them (line 330). The licence amendments themselves are not yet granted; no restart date in the notice. Optional only: the restart chart or evidence table could note the finished environmental review.

### 3b. NRC Part 57: NOT LANDED
- Federal Register, NRC, 10 to 15 Dec (12 documents) and the public inspection list for 16 Dec: ACRS corrections, Duane Arnold EA, CASTOR geo69 cask rule, North Anna early site permit renewal scoping, the 11 Dec Sunshine notice (read on 10 Dec: no Commission meeting before 18 Jan 2027), information collections, Brunswick licence renewal, a licensing board, a cable guide. None is Part 57. Term search since 1 Nov finds only the October adjudication rule.
- Microreactors **line 183** and power.ts **line 1083** ("not final"): **still right**.

### 3c. Palisades, Crane, Kemmerer, X-energy, Oklo, Kairos, Radiant, NuScale, BWXT
- Holtec newsroom newest still 30 Nov (Mode 5, already in the live text). Constellation 8-K/A, 11 Dec (0001868275-26-000130): Items 5.02 and 9.01, amending the 9 Dec officer appointment. No Talen or Vistra filing. Nuclear-for-ai Palisades and Crane lines stand.
- X-energy 8-K, 15 Dec (0002088896-26-000015), Items 5.02 and 7.01: E. James Ferland appointed director from 13 Dec, succeeding Michael Wallace. Exhibit 99.1 repeats that Long Mott "recently received its construction permit from the NRC" (the 9 Nov permit, already flagged in SCOUT-7DEC-B item 4h; the gate chart at **line 208** is dated "at 7 November 2026" and stays true for its date). Nuclear-for-ai **line 214** ("expects power in the early 2030s"): still right.
- BWXT 8-K, 10 Dec (0001104659-26-136103), Items 5.02, 7.01, 9.01: Jan Bertsch to retire as chair at the 28 April 2027 annual meeting; Rex Geveden to become chair. No touch.
- NuScale release, 10 Dec ("NuScale Power Comments on Doicesti SMR Project Status", Romania): no line in the three chapters or power.ts mentions NuScale or Romania. No touch.
- TerraPower newsroom: no new dated item. No Oklo, Nano Nuclear or NuScale 8-K.
- Kemmerer 1 (**line 212**, "targets 2030"; power.ts **lines 986, 1006, 1025**): nothing new.

### 3d. Centrus and HALEU: nothing new
- EDGAR: no Centrus filing after the 7 Dec 8-K (0001628280-26-077542). Centrus newsroom newest "12.08.2026" (the Investor Day release, already used on 10 Dec).
- No Piketon lease news. DOE HALEU Availability Program page: no new allocation round (page shows a 15 Dec workforce item in its sidebar only). Office of Nuclear Energy page newest: 15 Dec PNNL workforce programme; 18 Nov INL supercomputer; 13 Nov "Dow, X-energy Receive Construction Permit" (not new).
- Nuclear-for-ai **lines 201, 203, 231, 232, 262, 268, 332** and microreactors **lines 102, 106, 108, 185** and power.ts **lines 1013, 1014, 1026**: still right.

## 4. Building your own power: other checks

- GE Vernova: no EDGAR filing since 7 Dec. Its newsroom (via search, read only as leads) shows a 7 Dec Newfoundland LM6000 order "booked in the first quarter of 2026" and a 9 Dec Shin Oita (Japan) 7F.04 order; both before the window and neither changes the 122 GW, 20 GW a year or the 2032 slot (**lines 17, 103, 163, 258**; power.ts **line 227**). Still right.
- Solaris 8-K/A, 14 Dec (0001193125-26-495951): Amendment No. 2 restating exhibit 99.3, the Omega pro forma, to add an omitted cost line. No touch (exposure map lists Solaris only by what it makes, **line 362**).
- Bloom release, 10 Dec (survey of commercial and industrial businesses pursuing onsite power): a company survey, not evidence on margins or deployment times. Claim box (**lines 291 to 297**): still right.
- Caterpillar, Williams, Kinder Morgan, Energy Transfer, Howmet, Fermi, ProPetro: no non-insider filing in the window. Power Solutions 8-K, 14 Dec: Item 5.02 only. Duke 424B3, 14 Dec: retail notes. EQT S-4, 14 Dec: registration for a transaction; EQT appears only as a gas producer (**line 366**). Dominion and NextEra 425s, 9 Dec: their combination; out of scope. No touch.
- EPA, 14 Dec, 91 FR 82167 (2026-25338): proposed approval of Texas's 14 April 2026 SIP revision on public participation for air permit applications; comments to 13 January 2027. Not the data-centre pause; touches nothing on lines 207 to 215.
- S. 5653: govinfo has only the introduced text (BILLS-119s5653is); enrolled and engrossed versions return govinfo's error page. Public-law feed newest is P.L. 119-154 (14 Dec); none is S. 5653. Not read. Scout A's chapters in any case.

## Not landed yet (10 to 16 Dec)

- Louisiana PSC vote on U-37882 (16 Dec, 9:00 a.m. Central, after this run); minutes or an order to follow.
- Texas TCEQ resumption primary (site back, nothing posted); ERCOT's report in PUC docket 59142 and the PUC's 17 Dec meeting (unreachable).
- NRC Part 57 final rule (no Commission meeting set to 18 Jan 2027).
- Duane Arnold licence amendments and exemption (EA done; decision not yet issued).
- Centrus Piketon lease extension (aim 31 Dec) and any HALEU tonnage or firm HALEU customer; a fourth DOE HALEU round.
- Palisades restart or grid date; TerraPower's own wording on Kemmerer 1.
- S. 5653 enrolled text; GE Vernova year-end results (January); EIA 860M (23 Dec).

## Recommended for Tommy (short list)

1. **Recheck Louisiana on 17 Dec (item 1).** If the PSC approves U-37882 on 16 Dec, building-your-own-power line 223 ("Its vote is set for December 2026"), line 236 ("vote pending") and line 345 need one fact each changed to the approval date, read from the PSC or Entergy. If it defers, "set for December 2026" is wrong and needs the new date. Fact-check and Tommy's OK as usual.
2. **No other fix.** Nothing else in the window makes a live sentence wrong in the three chapters or power.ts.
3. **Texas (item 2):** TCEQ's site is back but silent. The next real chance is its permit records, or the PUC docket. Lines 215 and 258 and power.ts line 436 stay as they are until then.
4. **Optional, low priority:** Duane Arnold's finished environmental review (item 3a) and the Louisiana private-use network rule (item 1). Neither changes a mechanism.
