# Scout A, 28 Nov 2026 (window 17 to 28 Nov 2026)

Chapters: america-rations-the-plug, the-equipment-queue, building-your-own-power, solar-and-batteries; Power page (src/data/power.ts) where it quotes them. Nothing below has been added to any piece. Line numbers are the live files at commit e4ec35b.

Method. FERC eLibrary through its public API, as in america-rations-the-plug.CHANGES-17NOV.md: `POST https://elibrary.ferc.gov/eLibraryWebAPI/api/Search/AdvancedSearch` (docket or description search, filed 17 to 28 Nov), then `POST .../api/File/DownloadP8File` for each transmittal letter, read as text. EIA-860M workbooks downloaded from eia.gov and summed with the same method as the piece (reproduces the piece's September 2026 figures exactly). EDGAR submissions JSON for GE Vernova, Eaton. Newsrooms by curl. ercot.com returned 403 again. Search engines used for leads only.

## 1. SPP's answer to FERC show cause EL26-68: LANDED (three tariff filings read; the EL26-68 response itself NOT READ)

SPP answered as four pieces, all "related to Docket No. EL26-68-000":

| Docket, accession | Filed | Title as filed | Effective date requested | Comment date |
|---|---|---|---|---|
| ER27-559-000, 20261118-5252 | 18 Nov 2026 (letter dated 18 Nov; NRDC's motion says 19 Nov, the index and letter say 18) | Enhance Transmission Service for HILLs and Non-Transmission Facilities | 16 Feb 2027 | 9 Dec 2026 |
| ER27-577-000, 20261119-5227 | 19 Nov 2026 | Revisions to Establish Load Safe Harbor Limit for Delivery Point Costs | 17 Feb 2027 | 10 Dec 2026 |
| ER27-578-000, 20261119-5243 | 19 Nov 2026 | Revisions to Add Price Adaptive Load Service | 12/31/9998 (indefinite); implementation targeted Q2 2028 | 10 Dec 2026 |
| EL26-68-000 | 20 Nov 2026 | "Response of Southwest Power Pool, Inc. to Order Instituting Proceeding under Section 206 ... and Responses to Briefing Questions" | n/a | answers 21 Dec 2026 |

Source of the EL26-68 row: the Clean Energy Advocates' motion (NRDC, Sustainable FERC Project, Advanced Power Alliance, Earthjustice, Sierra Club), EL26-68-000, accession 20261124-5265, 24 Nov 2026, fn. 3: notice and copy "provided to parties on Nov. 20, 2026, to be publicly posted". The response itself does not appear in eLibrary's index as of 28 Nov (searched by docket and by title words). NOT READ. Comment dates: FERC Combined Notices of 19 Nov (20261119-3138) and 20 Nov (20261120-3078); the 21 Dec answer date is from FERC's abeyance letter order, 196 FERC ¶ 61,128 (14 Aug 2026), as quoted in the motion (I did not open the order). The motion also confirms the abeyance: 95 days, original deadline 17 Aug 2026. That closes the fact-checker's 17 Nov gap ("I did not find the order granting it").

### ER27-578, Price Adaptive Load Service (PALS): the cut-first tier. Transmittal letter read in full (44 pp.), https://elibrary.ferc.gov/eLibrary/search , accession 20261119-5243
- PALS is "a non-firm transmission service paired with a new market participation model that enables a Price Adaptive Load ... to participate as fully dispatchable demand" in the Day-Ahead Market and Real-Time Balancing Market (p. 1).
- The cut rule: withdrawals follow price bids "subject to a uniform $25/MWh cap" (p. 3). "If the LMP at the PAL Settlement Location is above $25, then the PAL will receive Dispatch Instructions for a 0 MW withdrawal" (p. 31).
- "PALS is available for renewable terms of one to ten years and is not tied to the construction of Network Upgrades" (p. 3). "It is curtailed before firm service, imposes penalties for unreserved use, carries no resource adequacy obligation, and requires control technologies or protection systems" (p. 3). Priority equal to hourly non-firm point-to-point (p. 27). Not limited to HILLs; needs no supporting resources and "will not cause Network Upgrades to be identified or constructed" (p. 4).
- Billed hourly only when used, capped at the monthly point-to-point price (p. 26).
- Hours: SPP's simulation (10 PALs of 200 MW at low-price nodes, 42 days of 2025 data) found raising the cap from $20 to $25 "increased the PAL load factor in the RTBM from 45 percent to 60 percent" (p. 31 and fn. 170). This is a modelled load factor, not a guarantee.
- SPP calls PALS its "regional variation on the Non-Firm Contract Demand transmission service" (p. 3); interim NITS and firm contract demand are addressed "in the separate filings" (p. 25), and the EL26-68 response says the tariff "remains just and reasonable without the remaining transmission service products ... either because existing or concurrently proposed Tariff provisions provide comparable service or because regional differences warrant a different approach" (p. 27, as SPP describes its own response).
- Board approval 17 Nov 2026; MOPC 13 Oct 2026 (pp. 6 to 7). Order requested "not later than February 17, 2027" (p. 2).
- Also states CHILLS gives "up to seven years of non-firm transmission service" (p. 4), consistent with the tiers table.

### ER27-559 (letter read pp. 1 to 5): HILL study must evaluate grid-enhancing technologies; HILL operating duties written into pro forma NITS and point-to-point agreements; upgrade costs for HILL delivery points published in a searchable STEP; a defined "Non-Transmission Facility" and study/registration rules for behind-the-meter and co-located generation. HILL: 10 MW or more at 69 kV or below, 50 MW or more above 69 kV (fn. 3). No cut-first tier in it.

### ER27-577, Load Safe Harbor Limit (letter read pp. 1 to 4, figures by search): regionally funded delivery-point upgrade costs capped at "the lesser of $25 million or $500,000 per MW of transmission service"; costs above it directly assigned to the customer and secured. SPP's data: delivery-point upgrade costs about $177,000/MW median, $378,000/MW 75th percentile, $1.018m/MW 95th percentile.

### Also in SPP, in the window
- ER26-3591-001, accession 20261119-5176, 19 Nov 2026: SPP's deficiency response on modifying the CHILL policy for planned outages (a CHILL "will not be curtailed solely due to supporting Resource insufficiency" when the supporting resource's outage is scheduled 14 days ahead). Effective 12/31/9998. Read pp. 1 to 3. Says nothing on how many CHILLs are running.
- Motions to extend comment dates: Clean Energy Advocates (24 Nov) to 15 Jan 2027 in EL26-68, ER27-559, -577, -578 (reason includes the Bipartisan American Affordability and Jobs Act, H.R. 2347 / S. 5653, § 2107 on cost allocation); Data Center Coalition (25 Nov, 20261125-5153) to 21 Dec 2026 for the three ER27 dockets, asking FERC to act by 1 Dec. Google, Constellation, SEIA, Sierra Club and others intervened.
- No signed PALS or CHILLS agreement in the window (none searched for beyond the eLibrary index).

### Touches (america-rations-the-plug)
- Line 77: "Five answered with new tariff filings between 13 and 16 November 2026; SPP's answer is due on 20 November." SPP has now answered: three tariff filings on 18 and 19 November and a response on 20 November. All six have answered.
- Line 79: "at 17 November 2026" date line.
- Line 84, SPP row: "CHILLS: power as available, for up to seven years | In force 1 July 2026 | None found; no signed agreement published". CHILLS row still true. SPP now also proposes a second, permanent tier: PALS, non-firm, cut whenever the local price passes $25/MWh, 1 to 10 year terms, implementation targeted Q2 2028, no effective date set.
- Line 95: "The one tier in force for ordinary large loads is SPP's CHILLS": still true (PALS not in force).
- Lines 102 to 104, hours section: "No tier guarantees a number of hours ... MISO says past prices would have left its non-firm service running in more than 95% of hours." Still true; SPP's $25 cap is far lower than MISO's $100, NYISO's $200 and ISO-NE's $250, and SPP's own simulation gives about 60% load factor at that cap. A strong contrast if Tommy wants it; it is a modelled figure.
- Line 297, watch line: "SPP's large-load filing by 20 November" is now past.
- Line 316, claim "Breaks if" ("such as ... SPP's CHILLS ..."): untouched; "such as" list, nothing made false. Do not reword.
- Line 369, fold: "SPP's response due 20 November 2026 (docket summaries)": now filed; abeyance confirmed (95 days, letter order 196 FERC ¶ 61,128, 14 Aug 2026, as cited in the 24 Nov motion).
- Line 429, sources line: "the grids' large-load filings (13 and 16 November 2026)" would need 18 to 20 November added.
- Power page, src/data/power.ts line 74: "Cut-first tiers state no hours either." Still true (PALS states a price cap and a simulated load factor, not hours).

## 2. EIA Electric Power Monthly and Form 860M (released 24 Nov 2026): LANDED; two building-your-own-power figures moved

EIA-860M page: "Release Date: November 24, 2026 ... Next Release Date: December 23, 2026", https://www.eia.gov/electricity/data/eia860m/ ; file https://www.eia.gov/electricity/data/eia860m/xls/october_generator2026.xlsx (October 2026 data). My sums, same method as the piece (which reproduces its September figures exactly: 71,102 MW planned, 13,146 MW U/V/TS):

| Planned sheet, natural gas, all states | Sep 2026 (piece) | Oct 2026 |
|---|---|---|
| All planned | 71,102 MW | 69,802 MW |
| Under construction or complete (U, V, TS) | 13,146 MW | 11,846 MW |
| of which TS / U / V | 2,492 / 8,710 / 1,944 | 1,186 / 8,108 / 2,551 |
| Early stages P / L / T | 39,707 / 12,710 / 5,539 | identical (EIA did not move them this month) |

- The whole 1,306 MW drop is Entergy's Orange County Advanced Power Station, Texas (453 + 453 + 400 MW, status TS in September), now on the Operating sheet with operating year 2026. Only 5.8 MW of new planned gas (Temple SEGF).
- Gas entered service in 2026 (Operating plus Retired sheets): 3.7 GW to September (piece) becomes 5.0 GW to October.
- Socrates, Williams, Will-Power: still no entry in Ohio, operating or planned.
- Touches building-your-own-power: line 249 ("planned gas capacity rose from 40.5 GW in September 2025 to 71.1 GW in September 2026. The part under construction or built rose only from 9.6 GW to 13.1 GW") is a dated September comparison and stays true as written; the October inventory reads 69.8 GW and 11.8 GW, lower only because one plant finished. Line 348 fold ("Released 23 October 2026; next release 24 November 2026"). Line 315 fold and the line 75 chart ("2026 to September 3.7"): would read 5.0 GW to October if refreshed. The September-to-September comparison is like for like; a switch to October would break it (no October 2025 figure computed).
- Electric Power Monthly (release 24 Nov 2026, data for September 2026), Table 6.07.B, https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_6_07_b : 2025 monthly values the solar-and-batteries chart carries are unchanged (solar Jan 16.2, Jun 31.9, Jul 31.9, Dec 13.1; nuclear Jan 98.3, Dec 99.2, checked). No change to solar-and-batteries lines 40, 46, 176.
- Solar-and-batteries line 28 (86 GW planned for 2026) comes from the 20 Feb 2026 Today in Energy and is not a monthly figure: no change.

## 3. FERC action on the ER27 large-load filings: NO ORDER, NO DEFICIENCY LETTER; notices and comment dates LANDED

No FERC order or deficiency letter in ER27-484, -506/532, -517, -520, -522, -526, -527 or -531, or in EL26-67 to -72, filed or issued 17 to 28 Nov (eLibrary docket searches). What did land:

| Docket | Comment date set | Source | Motions |
|---|---|---|---|
| ISO-NE ER27-484 | 4 Dec 2026 | Combined Notice #2, 13 Nov (20261113-3088) | Public Interest Organizations (CLF, Earthjustice, EDF), 24 Nov (20261124-5062), 40 days more, to 14 Jan 2027 |
| CAISO ER27-532 | 16 Dec 2026 | Combined Notice #1, 18 Nov (20261118-3090) | CAISO withdrew ER27-506 entirely on 18 Nov (20261118-5188): "The CAISO has resubmitted this same Tariff amendment and response in Docket No. ER27-532"; wrong eTariff code (85, compliance) was the only reason. Read. |
| NYISO ER27-517 | 14 Dec 2026 | Errata notice extending comment period, 18 Nov (20261118-3050): 7 Dec "inadvertently" shown, corrected to 14 Dec | |
| NY TOs ER27-529 | 7 Dec 2026 | Combined Notice, 18 Nov | |
| PJM TOs (PECO) ER27-520 | 15 Jan 2027 | Errata notice, 18 Nov (20261118-3051) | |
| PJM ER27-531 | 15 Jan 2027 | Combined Notice, 18 Nov | |
| PJM ER27-522 (ride-through) | 7 Dec 2026 | Combined Notice, 18 Nov | PJM notice of filing, 18 Nov (20261118-5286) |
| MISO ER27-526 | 16 Dec 2026 | Combined Notice, 18 Nov | Community Organizations and Clean Energy Advocates, 18 Nov (20261118-5011), 30 days more |
| MISO ER27-527 (GRITS) | 7 Dec 2026 | Combined Notice, 18 Nov | MISO itself, 24 Nov (20261124-5163): extend to 15 Jan 2027, "60 Days from date of filing"; EPSA supports (20261124-5245). Read. |

- Touches america-rations-the-plug: nothing in the body states a comment date. Line 88 ISO-NE "awaits FERC" still true. CAISO's fold entry cites "ER27-506-000 ... (refiled ER27-532-000)": still right; ER27-506 is now withdrawn and ER27-532 is the live docket (the fact-checker had assumed identity; CAISO's withdrawal notice now confirms "the same eTariff records").
- No FERC order on PJM's reliability backstop (ER26-3380, EL26-108) or ER26-3515 in the window.

## 4. Equipment queue, gas turbines, accreditation: NOT LANDED (nothing that moves a number)

- GE Vernova: EDGAR (CIK 0001996810) only a Form 4 (25 Nov). Newsroom, https://www.gevernova.com/news/press-releases : newest items 17 Nov (Goldman Sachs conference notice; HYpact-145g 145 kV SF6-free compact switchgear launch, Cologne; wind orders; Taubaté). Nothing on gas turbines for data centres, transformer capacity or backlog. Below the bar.
- Eaton: EDGAR (CIK 0001551182) only Forms 4 (17 and 23 Nov). Newsroom not reachable by curl.
- Siemens Energy: newsroom is script-rendered; nothing found by search in the window. Annual report still due 10 Dec.
- Hitachi Energy: Bad Honnef, Germany transformer factory inauguration, 12 Nov 2026 (outside window, European), https://www.hitachienergy.com/news-and-events/press-releases/2026/11/hitachi-energy-inaugurates-its-expanded-transformer-factory-in-bad-honnef-germany (search snippet only, not opened). Nothing American in the window.
- Mitsubishi Power: 19 Nov 2026, two M701JAC gas turbines for O Mon 3, Vietnam (newsroom list, https://power.mhi.com/news ). Not American, not data centres.
- Press leads only (not primary, not checked): Reuters via Oil & Gas 360, 9 Nov, used turbines and aeroderivatives for AI developers; Doosan Enerbility US order for three 380 MW-class turbines for a data centre (undated in snippet).
- PJM ELCC: RPM page (https://www.pjm.com/markets-and-operations/rpm) shows no new ELCC file; final 2030/31 ratings still not posted. 2029/30 BRA still opens 9 Dec. Solar-and-batteries line 167 claim and power.ts ELCC lines unchanged.
- PJM Inside Lines, 18 Nov 2026, Board transmission changes: Valley Link 765 kV estimate "approximately $3.0 billion (2024 dollars) to $5.1 billion (2026 dollars)", in-service moved from 1 June 2029 to January 2030 to May 2031; Exelon projects up $783m to $1.69bn (read via fetch summary, not quoted from the page by me). No piece mentions Valley Link; a possible lead for america-rations-the-plug's "build the upgrades" step, not a correction.
- ERCOT and MISO accreditation: not checked (ercot.com 403; MISO not searched in depth).

## 5. ERCOT large-load interconnection (Batch Zero, PCLR): NOT CHECKED

ercot.com returned 403 to every request. Searches found nothing from ERCOT dated 17 to 28 Nov. The Batch Zero eligibility verification report is still due by 10 Dec 2026 (line 67 "due by 10 December 2026" and line 297 still stand). No PCLR agreement found.

## Read and unread
- Read: SPP transmittals ER27-578 (full), ER27-559 (pp. 1 to 5), ER27-577 (pp. 1 to 4 plus figures by search), ER26-3591-001 (pp. 1 to 3); Clean Energy Advocates' EL26-68 motion; DCC motion; MISO's GRITS extension motion; ISO-NE PIO motion (p. 1); CAISO withdrawal and amendment notices; FERC combined notices of 13 (B), 18, 19, 20 Nov; NYISO and PECO errata; EIA-860M September and October 2026 workbooks; EPM Table 6.07.B.
- Not read: SPP's EL26-68 response of 20 Nov (not public in eLibrary yet); SPP tariff sheets; FERC's 14 Aug abeyance order itself; anything on ercot.com.

## For the update round (if Tommy says go)
1. America: SPP row and FERC paragraph (lines 77, 79, 84, 297, 369, 429). Read SPP's EL26-68 response once posted, for whether SPP offers interim NITS or firm contract demand or argues it needs neither.
2. Building your own power: decide whether to keep the September-to-September gas comparison (still true) or refresh the fold's "next release" line and the 2026 bar.
3. Watch: FERC action on the comment-date motions (DCC asked by 1 Dec; Clean Energy Advocates by 4 Dec); ISO-NE comments 4 Dec; ER27-522 and GRITS comments 7 Dec unless extended; PJM BRA 9 Dec; SPP comments 9 to 10 Dec; ERCOT audit and Siemens Energy annual report 10 Dec; EIA-860M 23 Dec.
