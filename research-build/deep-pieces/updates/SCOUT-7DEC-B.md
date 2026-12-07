# Scout B, 7 Dec 2026 (window 2 Dec to 7 Dec 2026)

Chapters: building-your-own-power, nuclear-for-ai, microreactors, and the Power page (src/data/power.ts) where it quotes them. Nothing in src/ was edited. Line numbers are the live files at commit 2e6e95a (building-your-own-power and microreactors `updated: 2026-11-28`, nuclear-for-ai `updated: 2026-12-02`).

Method. Federal Register API (NRC, DOE including FERC, and EPA documents published 2 to 7 Dec; the current public inspection list; docket NRC-2025-0379; term search "Long Mott"), full texts from govinfo.gov PDFs. SEC EDGAR submissions JSON for 29 companies (Constellation, Talen, Vistra, NextEra, Oklo, Centrus, NuScale, BWXT, GE Vernova, Bloom, Solaris, Caterpillar, Williams, ASP Isotopes, Kinder Morgan, Entergy, Duke, Energy Transfer, Nano Nuclear, EQT, ProPetro, Fermi, X-energy, Howmet, T1 Energy, Power Solutions, Standard Nuclear), non-insider filings dated 2 Dec onward. Company newsrooms by curl: Holtec (WordPress API), Savannah River Site (WordPress API), TerraPower, Centrus, Oklo, X-energy, NuScale, BWXT, GE Vernova (newsroom and investor events page), Bloom, Wärtsilä, Fermi, Nano Nuclear, Constellation, energy.gov. GE Vernova's own transcript of the Goldman Sachs conference (3 Dec). GAO-26-107385 full text (files.gao.gov) and DOE's H-Canyon Amended Record of Decision (energy.gov PDF) for the HALEU question. Web searches as leads only. Not reachable: tceq.texas.gov (site replaced by a cyber-incident holding page, see item 1), PUC Texas interchange (403), ercot.com news (no content), Caterpillar newsroom (403), Centrus investor site (403), reginfo.gov (no response). nrc.gov not tried (403 in earlier rounds).

Time note: run at about 03:20 UTC on 7 Dec (11:20 MYT), which is Sunday night in the US. Centrus Investor Day (7 Dec, 9:00 ET) had not happened.

## Headline

1. **GE Vernova, 3 Dec (CEO at Goldman Sachs, company transcript): fourth-quarter gas signings "somewhere between 15 and 20 gigawatts", "north of 130 gigawatts" under contract at year end, and "at least 150 gigawatts on contract by the end of next year".** Nothing in building-your-own-power is made wrong, but the "signings fell to 11 GW" thread (lines 248 to 250) now has a dated company forecast against it, and the claim's test (end-2027 no lower than end-2026) has a company expectation behind it. Optional update, Tommy's call. (Item 2)
2. **HALEU fact-check settled from primaries: SRS's "up to 22.8 metric tons" cannot sit inside the DOE's 21.2 t by end-2028.** DOE's own H-Canyon decision puts shipments at "approximately 12 shipments per year for approximately 13 years starting as early as 2029". The pieces' 21.2 t (2028) line stands; no edit. (Item 3)
3. **Texas TCEQ resumption: primary STILL NOT READ.** tceq.texas.gov is now a temporary page after a cyber incident; no resumption notice found from TCEQ or the governor. None of the CHANGES-2DEC edits applies yet. (Item 1)

Part 57: NOT LANDED. Palisades, Crane, Kemmerer, Centrus: nothing new primary. EPA denied reconsideration petitions on the turbine NSPS (4 Dec): touches nothing.

## 1. Texas TCEQ data-centre permits: primary NOT READ (no CHANGES-2DEC edit applies)

- tceq.texas.gov now serves "TCEQ temporary homepage html draft" (read 7 Dec): "TCEQ is working closely with the Texas Cyber Command and the Texas Department of Information Resources in response to a cyber incident. Some systems and services may be temporarily unavailable. Core functions, including investigations and permit review, continue." Its contact PDFs are dated 4 Dec 2026 (content.govdelivery.com attachments). This is a general statement about the outage, not about data-centre permits; it does not prove the pause ended. The old response PDF and /news/releases both return 404 behind the holding page.
- TCEQ GovDelivery bulletin archive: 404 / 406. Governor's news (gov.texas.gov/news, first page, read 7 Dec): no data-centre or TCEQ post; the round of 2 Dec found none back to before 12 Nov either.
- Press (leads only, read again): CBS Austin and the Texas Tribune (17 Nov) report a governor's notice of Friday 13 Nov that "ERCOT has completed the community impact review"; CBS Austin links no letter or PDF. News 4 San Antonio says the full ERCOT report is not due until 10 Dec.
- Result: the exact edits in building-your-own-power.CHANGES-2DEC.md (line 215 close, line 258 watch item, power.ts line 436 basis) still wait for a primary. Live lines unchanged: building-your-own-power **line 215** ("has paused the issuance of all permits ... open-ended in Texas"), **line 258** ("whether the Texas permit pause ends"), power.ts **line 436** ("Texas paused such permits for data-centre infrastructure on 19 October 2026").
- Next primary chance: ERCOT's report to the PUC, due 10 Dec (docket 59142), may say when its review finished; TCEQ's permit records once its systems return (the Starbase air permit would be the dated proof).

## 2. GE Vernova at Goldman Sachs, 3 Dec 2026: LANDED (company transcript), optional update

Source: GE Vernova, "Goldman Sachs Industrials and Materials Conference 2026" transcript, 3 December 2026, 08:00 EST, Scott Strazik (CEO). https://www.gevernova.com/sites/default/files/goldman-sachs-industrials-and-materials-conference-2026-ge-vernova-transcript.pdf (10 pages, read in full by search). No 8-K was filed.

Verbatim:
- Page 1: "At October earnings, we talked about doing at least 13 gigawatts of new contracts in the fourth quarter. Sitting here today, we'll do somewhere between 15 and 20 gigawatts of new contracts in the fourth quarter at very attractive economics."
- Page 2: "we see at least 150 gigawatts on contract by the end of next year. But what's most significant with that 150 gigawatts is that at least 90 gigawatts of that will be in backlog." Directionally "two-thirds ... in backlog and one-third ... in our slot reservation agreements".
- Page 3: SoftBank's contract is "a little bit less than 8 gigawatts in contracted demand. It is all for one project site in Ohio ... on what will be north of 130 gigawatts of backlog or contracted gas by the end of the year. We've collected north of 50% of the contracts' cash".
- Page 4: "we're sitting here selling a number of slots for really '30 and '31 and multiple slots into '32 at this point. What we're really telling you when we say that we're going to have at least 150 gigawatts on contract by the end of next year is really that we'll be sold out through '32 by the end of next year."
- Page 5: "on that pathway to get to 30 gigawatts, 80% of the machines will at least be installed by the end of next year, although they'll take 6 to 12 months to be fully running. I don't see needing to put more capital into the business to meet this market".

Touches building-your-own-power:
- **Line 101** ("It expects at least 130 GW by the end of 2026") and **line 264** ("expected at 130 GW or more"): still right; "north of 130" is the same expectation. No edit.
- **Line 103** ("we sold multiple slots for 2032 delivery") and power.ts lines 135, 189, 227, 263, 318: still right ("multiple slots into '32").
- **Line 84** (20 GW to 24 GW in 2028 and 30 GW in 2030, no new heavy factory): still right; "I don't see needing to put more capital" supports "no new heavy turbine factory".
- **Lines 248 to 250** ("signings fell to 11 GW in the third quarter ... If signings keep falling while output climbs to 30 GW, the queue measured in years will shorten. For now, 11 GW a quarter is 44 GW a year"): not wrong (third-quarter fact), but the company now expects 15 to 20 GW in the fourth quarter. A writer could add one dated sentence: on 3 December its chief executive said fourth-quarter signings would be 15 to 20 GW. Fourth-quarter actuals arrive with year-end results in January, which would be the firmer source; holding until then is reasonable.
- **Claim (line 277 to 279)**: does not break. A company expectation of at least 150 GW at end-2027 against north of 130 GW at end-2026 is the direction the claim predicts; it is a forecast, not evidence of the test. No claims.ts change.
- Quality bar: company primary, dated, but a forecast. Worth at most one sentence; it does not change the mechanism.

## 3. SRS H Canyon HALEU against GAO's 21.2 t: SETTLED, no edit

Last round's flag (SCOUT-2DEC-B item 3): is SRS's "up to 22.8 metric tons" inside the DOE's "about 21.2 MTU by 2028"?

- **GAO-26-107385** (20 August 2026), full text at https://files.gao.gov/reports/GAO-26-107385/index.html (read 7 Dec): "As of April 2026, DOE has indicated that it will have about 21.2 MTU of HALEU available for advanced reactor demonstration companies by the end of 2028, with a total of 23.4 MTU projected to be available by the end of 2030." Elsewhere: supply is "through a limited HALEU production contract and downblended material". GAO gives no breakdown by source.
- **DOE Amended Record of Decision, "Recovery of Uranium and Production of High Assay Low Enriched Uranium (HALEU) in the H-Canyon Facility, at the Savannah River Site" (DOE/EIS-0279)**, signed 21 January 2026 by Timothy J. Walsh, Office of Environmental Management. https://www.energy.gov/sites/default/files/2026-02/arod-eis-0279-spent-nuclear-fuel-mgmt-2026-02.pdf (8 pages, read 7 Dec):
  - Page 2: "DOE will process approximately 16.2 metric tons heavy metal (MTHM) aluminum-clad spent nuclear fuel (ASNF) in H-Canyon." "Processing would begin around 2028 and continue for approximately 13 years".
  - Page 3: "Transfer will include approximately 12 shipments per year for approximately 13 years starting as early as 2029."
  - Transportation: "Shipments would begin around 2029 ... and continue for approximately 13 years."
- Reading: the 22.8 t from H Canyon leaves SRS from about 2029 into the early 2040s. **None of it can be in a total "by the end of 2028"**, and at most two years of it could be inside the 23.4 t "by the end of 2030". It is a later, separate stream, not an addition to the near-term figure.
- Touches: microreactors **line 123** and the HALEU chart and note (**lines 128, 129, 211**), nuclear-for-ai **line 205**, power.ts **line 1014**: all stand. No edit. If a writer wants one clause, it would be: a further government stream from Savannah River's H Canyon, up to 22.8 t, ships from about 2029 over about 13 years (SRS, 1 Dec 2026; DOE ROD, January 2026). This strengthens, not weakens, the pieces' point that near-term HALEU is short. Not recommended unless the HALEU section is being touched anyway.

## 4. Nuclear and microreactors

### 4a. NRC Part 57 microreactor rule: NOT LANDED
- Federal Register docket NRC-2025-0379: still only the proposed rule (2026-08550, 1 May 2026) and its correction (C1-2026-08550, 15 May 2026).
- All 13 NRC documents published 2 to 7 Dec checked (Blue Energy docketing and Duke licence transfers on 2 Dec; Catawba AXIOM cladding exemption, Dewey-Burdock board, operator-licensing collection on 3 Dec; AP1000 renewal withdrawal, materials-exemption withdrawal, Homestake board on 4 Dec; three ACMUI calls and a Sunshine Act notice on 7 Dec). None is Part 57.
- NRC Sunshine Act notice (91 FR 79978, 7 Dec, doc 2026-24786): Commission meetings for the weeks of 7 Dec to 11 Jan list no Part 57 affirmation in the part read (8 Dec closed international briefing; 15 Dec EEO briefing).
- Microreactors **line 183** and power.ts **line 1083** ("proposed in May 2026 ... but is not final") stay right.

### 4b. AP1000 design certification renewal: direct final rule WITHDRAWN, 4 Dec (touches nothing)
- 91 FR 79471, doc 2026-24698, docket NRC-2026-2377: "The NRC is withdrawing a direct final rule that would have revised its regulations to renew the AP1000 design certification and incorporate Revision 20 ... because it has received a significant adverse comment in response to the companion proposed rule". Effective 4 Dec 2026. The renewal goes on through the ordinary proposed-rule track.
- Pieces: AP1000 appears only as Vogtle's cost basis (power.ts line 993) and Westinghouse in the exposure list (nuclear-for-ai line 351). Nothing made wrong.

### 4c. Palisades (Holtec): nothing new
- Holtec WordPress API, posts after 29 Nov: only HH 41.26 (30 Nov, Mode 5, already in the live text). No restart, criticality or grid date. Nuclear-for-ai lines 106 to 116 and power.ts lines 804, 842, 860 stand as fixed on 2 Dec.

### 4d. Crane, Duane Arnold, Talen, Vistra: nothing
- Constellation, Talen, Vistra: no non-insider SEC filing since 2 Dec; Constellation newsroom shows nothing new. NextEra's two 8-Ks (2 and 4 Dec) are Florida Power & Light bond and note sales. "Second half of 2027" and the 4 Mar 2027 NRC target stand.

### 4e. Centrus and HALEU supply: NOT LANDED
- Investor Day is 7 Dec at 9:00 ET at Piketon (Centrus 8-K and release of 24 Nov); it had not begun when this ran. No Centrus filing since 2 Dec. Centrus newsroom's latest is the 24 Nov announcement; "VIDEO: Centrus Begins Shipping Centrifuges" (20 Nov) is before the window and video only (not read). Check the Investor Day slides and any 8-K on 7 to 8 Dec (US time) for: the Piketon build-out schedule and "12 tonne a year" HALEU capacity (nuclear-for-ai lines 203, 268, 332; microreactors line 102), firm customers (nuclear-for-ai line 268 says this would "move me"), and the Piketon lease aim of 31 Dec.
- DOE: energy.gov press releases newest 1 Dec (Corpus Christi LNG). No fourth HALEU allocation round.

### 4f. TerraPower, Kemmerer 1: nothing primary
- TerraPower newsroom's newest item is 29 July 2026. No release on Kemmerer dates after Bechtel's exit. The 2030 / 2031 question (HANDOVER lead) stays a lead; nuclear-for-ai line 212 ("targets 2030"), the ladder and power.ts line 986 stand.

### 4g. X-energy, NuScale, Oklo, Nano Nuclear, BWXT, ASP Isotopes: no touch
- X-energy 8-K, 4 Dec (Items 5.02, 5.03; https://www.sec.gov/Archives/edgar/data/2088896/000208889626000010/xe-20261203.htm): director Michael J. Wallace resigned 3 Dec, "not the result of any disagreement", plus a charter matter. Newsroom 3 Dec: Centrica and X-energy accepted into the UK's advanced nuclear pipeline (UK, not read in full). Nothing on Long Mott dates or fuel.
- NuScale newsroom 4 Dec: research collaboration with Missouri S&T. No touch.
- Oklo newsroom 4 Dec: spent fuel disposal pilot in Oklahoma with Deep Isolation and others. No touch to Aurora dates or fuel.
- ASP Isotopes 8-K, 4 Dec (https://www.sec.gov/Archives/edgar/data/1921865/000119312526487749/aspi-20261204.htm): first commercial-sized batch of enriched silicon-28. Not uranium. 8-K of 2 Dec: annual meeting moved to 21 Dec. Nuclear-for-ai line 212 ("had still not applied its technology to uranium-235", 15 Oct) stands.
- BWXT newsroom: newest 1 Dec (medical business sale). Nano Nuclear: no filing since the 30 Nov 10-K. Standard Nuclear: no filing.

### 4h. Carried over, outside the window (not new): Long Mott construction permit, 9 Nov
- Already flagged by SCOUT-14NOV and SCOUT-28NOV-B (item 5g) and not taken up. Primary re-read: 91 FR (12 Nov 2026), doc 2026-23029, "Construction Permit No. CPAR-3 was issued on November 9, 2026" to Long Mott Energy, LLC, "immediately effective".
- Nuclear-for-ai gate chart (**line 205 to 209**) is dated "at 7 November 2026" and shows Long Mott's permit cell as "review done Oct 2026" (half-filled). Literally true at its date, but two days later the permit was issued. Listed only so the writer knows; Tommy has passed on it twice.

## 5. Building your own power: other items

### 5a. EPA, 4 Dec: turbine NSPS reconsideration petitions denied (touches nothing)
- 91 FR 79498, doc 2026-24693, docket EPA-HQ-OAR-2024-0419: EPA denies "one petition for reconsideration in full and ... partially" another, on "New Source Performance Standards Review for Stationary Combustion Turbines and Stationary Gas Turbines" (final rule of 15 January 2026). Judicial review petitions due by 2 February 2027.
- The piece's air-permit section (lines 207 to 215) is about NOx review thresholds and netting, not the turbine NSPS. Nothing made wrong; not worth adding (it leaves the standard as it was).

### 5b. Companies: nothing primary
- Bloom, Caterpillar, Solaris, Williams, Fermi, ProPetro, Howmet, EQT, Entergy, Duke: no non-insider filing since 2 Dec. Energy Transfer: an SEC "EFFECT" notice only. Kinder Morgan 8-K, 4 Dec: it will present at Wells Fargo on 9 Dec (no content).
- Wärtsilä: 1 Dec (Sabah, Malaysia, 100 MW, grid) and 3 Dec (marine). Nothing for US data centres; line 159 stands.
- Louisiana PSC vote on Entergy's second Hyperion agreement (line 223, "set for December 2026"): no evidence it has been held. Press search found nothing after August.
- xAI Southaven: nothing primary.

## Not landed yet (2 to 7 Dec)

- Texas TCEQ resumption primary (TCEQ site down after a cyber incident; governor's office has published nothing).
- NRC Part 57 final rule (Nano Nuclear expects 1Q 2027).
- Centrus Investor Day (7 Dec, 9:00 ET: after this run).
- Palisades restart, criticality or grid date (Holtec: nothing after 30 Nov).
- TerraPower's own wording on Kemmerer 1 after Bechtel's exit.
- Louisiana PSC Hyperion vote (December).
- ERCOT's report to the PUC (10 Dec), Siemens Energy annual report (10 Dec), EIA 860M (23 Dec), Piketon lease aim (31 Dec), GE Vernova year-end results (January), Kaleidos fuel load, Standard Nuclear DOE approvals, fourth DOE HALEU round.

## Recommended for Tommy (short list)

1. **No fix needed this round.** Nothing primary in the window makes a live sentence wrong in the three chapters or power.ts.
2. **Optional, building-your-own-power (item 2):** one dated sentence near lines 248 to 250 that GE Vernova's CEO expects 15 to 20 GW of fourth-quarter signings (3 Dec). Better: wait for the year-end results in January and update the chart, table and lines 101, 248 to 250 together.
3. **Close the HALEU flag (item 3):** H Canyon's 22.8 t ships from about 2029 over about 13 years (DOE ROD), so the 21.2 t (2028) figure stands. Remove it from the HANDOVER leads.
4. **Texas (item 1):** still waiting on a primary. Recheck after ERCOT's 10 Dec report and when TCEQ's systems are back.
5. **Recheck on 8 Dec (MYT evening or later):** Centrus Investor Day slides and any 8-K.
