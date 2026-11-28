# america-rations-the-plug: changes, 28 Nov 2026

Copy: research-build/deep-pieces/updates/america-rations-the-plug.md (live file untouched). Diff: america-rations-the-plug.diff.
Checker: 0 failures, 2 standing warnings (exposure map 157 words; sources line 114 words). Visible words 3,598 (live 3,596).
claims.ts, the claim box, the claims-record quotes and "What would prove me wrong": untouched. No chart changes (no charted number moved). `date` unchanged. Power page (src/data/power.ts): nothing made false ("Cut-first tiers state no hours either" still holds: PALS states a price cap and a modelled load factor, not hours).

## How the filings were read
FERC eLibrary public API, as in CHANGES-17NOV: `POST .../api/Search/AdvancedSearch` by docket (filed 15 to 30 Nov), `GET .../api/File/GetFileListFromP8/<accession>`, `POST .../api/File/DownloadP8File`. Every document below re-downloaded and read by me; the scout's notes were leads only.

## Changes in the body
- **FERC paragraph**: "Five answered with new tariff filings between 13 and 16 November 2026; SPP's answer is due on 20 November." became "All six answered between 13 and 20 November 2026 with new tariff filings, SPP last."
- **Tiers table**: date line 17 Nov became 28 Nov. SPP row: tier "CHILLS: power as available, for up to seven years" became "CHILLS, as available for up to seven years; PALS, cut to zero above $25 per MWh"; status "In force 1 July 2026" became "CHILLS in force 1 July 2026; PALS filed 19 November 2026, targeted for 2028". Last column unchanged.
- **Hours section**: added "SPP's $25 cap is far tighter: its simulation put such loads' average draw at 60% of their capacity." (after the MISO 95% sentence). Opening shortened: "No tier guarantees a number of hours, which is the gap an investor should notice. A cut-first megawatt is worth the hours it may run." became "No tier guarantees a number of hours, yet a cut-first megawatt is worth only the hours it may run."
- **Watch line**: "SPP's large-load filing by 20 November, ERCOT's audit by 10 December, and PJM's 2029/30 auction in December" became "ERCOT's audit by 10 December, PJM's 2029/30 auction in December, and FERC's orders on the new tiers, asked for early in 2027" (SPP asked by 17 Feb 2027; PJM within 120 days of 16 Nov).
- **Trims for length** (repetition only): the test restated after "So the claim's test is still open" shortened to one sentence ("It needs real data centres on such a tier in two grids by the end of 2027, shown in filed agreements."; "Rules written do not count." cut; the full test stays in "What would prove me wrong"); Fractional NITS paragraph's last sentence shortened to "If developers choose that over a cut-first plug, the rationing happens by size, not grade, and my test breaks."; Duke sentence lost "as the institute and the trade press summarise it" (the chart caption still says so).

## Changes in the evidence fold and sources line
- "SPP's response due 20 November 2026 (docket summaries). The others answered ..." became the abeyance (95 days, letter order 196 FERC ¶ 61,128, 14 August 2026, as cited in the 24 November motion) and "All six answered ...".
- CAISO entry: "ER27-506-000, refiled as ER27-532-000" became "ER27-532-000 (16 November 2026; first filed as ER27-506-000, withdrawn on 18 November for a wrong filing code)".
- New SPP entry before the ERCOT PCLR sentence: ER27-578 (PALS), ER27-559 (HILL), ER27-577 (safe harbour), and the unread EL26-68 response.
- Sources line: "the grids' large-load filings (13 and 16 November 2026)" became "(13 to 19 November 2026)".

## New figures and sources (all FERC eLibrary, https://elibrary.ferc.gov/eLibrary/search)
- SPP, ER27-578-000, accession 20261119-5243, letter dated and filed 19 Nov 2026 (read in full, 44 pp.): PALS "a non-firm transmission service paired with a new market participation model" (p. 1); bids "subject to a uniform $25/MWh cap"; "available for renewable terms of one to ten years and is not tied to the construction of Network Upgrades"; "curtailed before firm service ... carries no resource adequacy obligation" (p. 3); not limited to HILLs, "will not cause Network Upgrades to be identified or constructed" (p. 4); billed hourly when used, capped at the monthly point-to-point price (p. 26); "If the LMP at the PAL Settlement Location is above $25, then the PAL will receive Dispatch Instructions for a 0 MW withdrawal" (p. 31); simulation of ten 200 MW PALs at historically low-price nodes, 42 days of 2025 (fn. 170): cap $20 to $25 "increased the PAL load factor in the RTBM from 45 percent to 60 percent" (p. 31); effective date 12/31/9998, "implementation is targeted for the second quarter of 2028", order asked "not later than February 17, 2027" (p. 2). Comment date 10 Dec 2026 (Combined Notice #1, 19 Nov, 20261119-3138).
- SPP, ER27-559-000, accession 20261118-5252, filed 18 Nov 2026 (pp. 1 to 2 read): HILL studies must evaluate alternative transmission technologies; HILL operating duties in pro forma agreements; transparency on HILL upgrade costs; "Non-Transmission Facility" defined; effective 16 Feb 2027 requested. HILL = 10 MW or more at 69 kV or below, 50 MW or more above (fn. 3). Comment date 9 Dec 2026 (20261119-3138).
- SPP, ER27-577-000, accession 20261119-5227, filed 19 Nov 2026 (figures read by search in the text): regionally funded delivery-point costs capped at "the lesser of $25 million or $500,000 per MW of transmission service"; SPP's history: about $177,000/MW median, $378,000/MW 75th percentile, $1.018 million/MW 95th percentile. Comment date 10 Dec 2026.
- SPP's section V (ER27-578 p. 42): the three ER27 filings plus "SPP's response to the Show Cause Order in Docket No. EL26-68-000" together form its answer; SPP says the tariff "remains just and reasonable without the remaining transmission service products" (p. 27).
- Clean Energy Advocates' motion, EL26-68-000, accession 20261124-5265, 24 Nov 2026: SPP's response "filed Nov. 20, 2026 ... to be publicly posted" (fn. 3); abeyance letter order 196 FERC ¶ 61,128 (14 Aug 2026), 95 days, original deadline 17 Aug 2026; answers due 21 Dec 2026; asks extension to 15 Jan 2027. (Order itself not opened.)
- CAISO notice of withdrawal, ER27-506-000, accession 20261118-5188, 18 Nov 2026 (read in full): "The CAISO has resubmitted this same Tariff amendment and response in Docket No. ER27-532"; wrong eTariff filing code the sole reason. ER27-532-000 (20261116-5343) comment date 16 Dec 2026 (Combined Notice #1, 18 Nov, 20261118-3090).

## Read and unread
- Read: ER27-578 (full), ER27-559 (pp. 1 to 2), ER27-577 (cap and percentile passages), Clean Energy Advocates' EL26-68 motion (pp. 1 to 4), CAISO withdrawal (full), FERC Combined Notices of 18, 19 and 20 Nov (SPP and CAISO entries).
- Not read: SPP's EL26-68 response (not in eLibrary's index on 28 Nov, docket search 17 to 28 Nov returns only the motion, an intervention and a service-list item); SPP tariff sheets; the 14 Aug abeyance order itself; ER26-3591-001 (CHILL outage tweak; nothing in the piece rests on it); the comment-date motions beyond the NRDC one.
- "None found" in the table still rests on the 7 Nov search; no PALS or CHILLS service agreement appears in the SPP dockets searched.

## Not landed yet
- SPP's EL26-68 response public on eLibrary (filed 20 Nov per the motion); answers due 21 Dec 2026 unless extended.
- FERC orders on any ER27 large-load filing or EL26-67 to 72 (none issued 17 to 28 Nov); FERC action on the comment-date motions (DCC asked by 1 Dec, Clean Energy Advocates by 4 Dec).
- Comment dates: ISO-NE 4 Dec; SPP ER27-559 9 Dec, ER27-577/578 10 Dec; CAISO ER27-532 16 Dec; PJM ER27-531 15 Jan 2027.
- ERCOT Batch Zero audit: due by 10 Dec 2026. PJM 2029/30 auction: opens 9 Dec 2026. NERC Project 2026-02 filing: 31 Dec 2026.
- Any signed agreement under ERCOT PCLR, SPP CHILLS or any new tier.

## LinkedIn
Not substantial (one table row, one sentence on hours, fold entries); no post drafted. The $25 against MISO's $100, NYISO's $200 and ISO-NE's $250 contrast could carry a post if Tommy wants one.

## Fact-check (28 Nov)

Independent check. Every source re-downloaded from FERC eLibrary (AdvancedSearch by docket, GetFileListFromP8, DownloadP8File) and read at the cited passages.

- FERC paragraph, "All six answered between 13 and 20 November": FIXED to "with new tariff filings between 13 and 19 November 2026, SPP last". The 20 Nov date rested only on SPP's EL26-68 response, still not on eLibrary (docket search 25 Jul to 28 Nov: no SPP response). SPP's readable filings: ER27-559 (letter dated and filed 18 Nov, 20261118-5252), ER27-577 and ER27-578 (19 Nov).
- 95-day abeyance: FIXED to rest on FERC's own issuance. Letter order 196 FERC ¶ 61,128 (20260814-3060, 14 Aug 2026) read: "hold this proceeding in abeyance for 95 days, until November 20, 2026"; responses due 20 Nov, answers 21 Dec. Fold now cites the order, not the motion.
- Fold line on the unread EL26-68 response: FIXED, no longer dated from the motion.
- Tiers table SPP row (cut to zero above $25; filed 19 Nov; targeted 2028): PASS, ER27-578 pp. 1 to 3, 31.
- Hours sentence, 60%: FIXED wording to "in its own simulation, such loads averaged 60% of their capacity"; ER27-578 p. 31 and fn. 170 (ten 200 MW PALs, low-price nodes, 42 days of 2025, load factor 45% to 60%). Simulation, not real loads.
- Fold PALS entry (one to ten years, any load, no upgrades, $25 cap, 0 MW quote, Q2 2028, order by 17 Feb 2027, 12/31/9998): PASS, pp. 2 to 4, 31.
- ER27-559 (alternative transmission technologies): PASS, p. 1. ER27-577 ("lesser of $25 million or $500,000 per MW"): PASS, p. 10.
- CAISO: PASS. Withdrawal 20261118-5188 read; ER27-532 (20261116-5343) live, interventions to 24 Nov, comment date 16 Dec (Combined Notice 18 Nov).
- Comment dates: PASS (ER27-559 9 Dec, Combined Notice 19 Nov; ER27-577 10 Dec, same; ER27-578 10 Dec, Combined Notice of 20 Nov, 20261120-3078, not the 19 Nov notice as logged above).
- Watch line, FERC orders "early in 2027": PASS (SPP asks by 17 Feb 2027; PJM ER27-531 asks an order within 120 days, p. 5).
- Cuts: remaining text reads; full test kept in "What would prove me wrong"; Duke caption keeps the summary caveat. PASS.
- House style, sources line (13 to 19 November): PASS. Checker: 0 failures, 2 standing warnings. Live file untouched; .diff regenerated.
