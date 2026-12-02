# Scout A, 2 Dec 2026 (window 28 Nov to 2 Dec 2026)

Chapters: the-queue-not-the-chip (Johor and Singapore), america-rations-the-plug, the-equipment-queue, solar-and-batteries; Power page (src/data/power.ts) where it quotes them. Nothing below has been added to any piece. Line numbers are the live files in src/ on 2 Dec 2026.

Method. FERC eLibrary public API: `POST https://elibrary.ferc.gov/eLibraryWebAPI/api/Search/AdvancedSearch` by docket (filed 25 Nov to 2 Dec), `GET .../api/File/GetFileListFromP8/<accession>`, then `POST .../api/File/DownloadP8File`. Note for the next scout: the download body that works is `{"FileType":"","accession":"","fileid":0,"FileIDAll":"","fileidLst":["<file ID>"],"Islegacy":false}`; other shapes return 401 or 500. Federal Register API (documents by agency, 27 Nov to 3 Dec) with full texts from govinfo.gov (federalregister.gov HTML now blocks scripts with a CAPTCHA; the API still works). Dewan Rakyat Hansard PDFs from parlimen.gov.my (`/files/hindex/pdf/DR-DDMMYYYY.pdf`; 26 Nov, 30 Nov and 1 Dec read by text search; 27 Nov and 2 Dec not posted). EDGAR submissions JSON (GE Vernova, Eaton, Hubbell, Vertiv, Quanta). Hitachi Energy component page and PJM ELCC page by curl. ercot.com returned 403 again. Search engines for leads only.

## Headline

1. **SPP's EL26-68 show cause response is now public** (filed 20 Nov, posted on eLibrary 30 Nov). Read in full. It makes one fold sentence in america-rations-the-plug stale and turns two trade-press facts in that fold into primary ones. (Item 1)
2. **FERC set the comment deadline for SPP's three large-load filings at 5 January 2027, denied ISO New England's extension, and gave MISO's GRITS until 15 January 2027** (notices of 1 Dec). Nothing in the body states a comment date, so nothing is made wrong. (Item 2)
3. **Hitachi Energy updated its Ludvika component delivery times on 16 November 2026.** The ARF bushings of 245 to 420 kV are now 130 weeks, not 135; GSBK and ARF 550 stay at 135. Found now, dated just before the window, not in the 28 Nov scout. One sentence, the chart and the fold in the-equipment-queue are slightly stale. (Item 4)
4. **Malaysia's investment minister in the Dewan Rakyat, 1 Dec 2026, on the BIS rule**: Malaysia will ask the US for a list of who imports the controlled chips so it can keep a register and enforce. A lead for the "licence record" watch in the Johor piece; nothing made wrong. (Item 3)
5. Solar and batteries: nothing primary landed. PJM's 2030/31 ELCC ratings are not posted. (Item 5)

## 1. SPP's response to the EL26-68 show cause order: LANDED (read in full)

Source: "Response of Southwest Power Pool, Inc. to Order Instituting Proceeding under Section 206 of the Federal Power Act and Responses to Briefing Questions", EL26-68-000, accession 20261120-5436, filed 20 Nov 2026, posted 30 Nov 2026 (eLibrary index `postedDate`), 36 pp. https://elibrary.ferc.gov/eLibrary/search (accession 20261120-5436).

What it says:
- It is the fourth piece of SPP's answer, with ER27-559, ER27-577 and ER27-578 (pp. 2, 8 fn. 34). The abeyance ran "through November 20, 2026" under 196 FERC ¶ 61,128 (p. 1 and fn. 2). The 95 days and the reason (Board moved to 17 Nov to avoid Election Day and the NARUC meeting) are on pp. 7 to 8.
- Directive table (pp. 9 to 10): interim NITS and firm or non-firm contract demand are answered by "CHILLS (accepted in CHILLS Order); PALS Filing", dockets "ER26-1323-000 (CHILLS); ER27-578-000 (PALS)".
- CHILLS: "a transitional, non-firm transmission service of up to seven years for HILLs awaiting Designated Resources or Network Upgrades, accepted June 5, 2026 (Tariff, Part VII and Attachment BC)" (p. 5; order cited as 195 FERC ¶ 61,196, fn. 19). SPP says CHILLS "already provides the interim non-firm service the Commission described" and "in one respect goes further": it bridges both unfinished upgrades and shortfalls in Designated Resources (p. 25). A CHILLS customer "must request firm service ... within one year of executing its CHILLS agreement or the agreement terminates" (pp. 25 to 26). "CHILLS also requires the load to be supported by Designated Resources or other accredited generation in commercial operation, so it does not add load without supply supporting it" (p. 26).
- PALS: "SPP's regional counterpart to the non-firm contract demand service required in the PJM Co-Location Order" (p. 26). "A PAL is dispatched to 0 MW when the LMP at its PAL Settlement Location exceeds the $25/MWh PAL Energy Bid cap" (p. 27). It differs in that "customers pay for actual hourly usage (capped at the monthly rate) rather than a reservation, and terms run from one to ten years rather than one hour to one month" (p. 27). "Eligible Customers that need higher availability can take CHILLS, if supported by generation, or firm service" (p. 27).
- Firm contract demand: "SPP is not proposing a firm contract demand service because the design of that service depends on a feature SPP's market does not have" (p. 28): PJM's version rests on its capacity auction and "SPP has no centralized capacity market". Long-term firm point-to-point "serves the same function" (p. 28).
- Loads on CHILLS or PALS "excluded from the firm load forecasts" (p. 31, bullet; not read in context beyond the line).
- Cost data repeated: delivery-point upgrade costs median $177,000/MW, 75th percentile $378,000/MW, 95th $1.018m/MW; embedded transmission investment $422,000/MW net, $572,000/MW gross (p. 33).
- Asks FERC to keep EL26-68 in abeyance "pending its issuance of orders on the Section 205 Filings" and then terminate it "without establishing replacement Tariff provisions" (pp. 35 to 36).
- No count of CHILLS agreements, signed or pending, anywhere in it (searched for "agreement", "executed", MW and GW figures).

Touches (america-rations-the-plug):
- Line 370, fold "The tiers": "SPP's direct EL26-68-000 response was not public on eLibrary by 28 November; not read." Now stale. Should say: SPP's response, EL26-68-000 (filed 20 November, public 30 November 2026), says CHILLS is its interim service and PALS its non-firm contract demand service, offers no firm contract demand service because SPP has no capacity market, and asks FERC to keep the case in abeyance until it rules on the three filings.
- Line 370, same fold: "SPP CHILLS, 195 FERC ¶ 61,196 (5 June 2026), effective 1 July 2026, non-firm for up to seven years; the generation condition and docket number are from trade press." Both can now rest on SPP's own filing: docket ER26-1323-000 (response p. 10) and the generation condition, "supported by Designated Resources or other accredited generation in commercial operation" (p. 26). The trade-press caveat can go. The "effective 1 July 2026" date is not in the response (it says accepted 5 June); keep its existing source.
- Line 370, same fold: "letter order, 196 FERC ¶ 61,128, 14 August 2026" is confirmed by SPP's own citation (p. 1 fn. 2; p. 8, "On August 14, 2026, the Commission granted the Abeyance Motion").
- Line 78 ("All six answered with new tariff filings between 13 and 19 November 2026, SPP last") and line 85 (SPP row) stay right.
- Line 96 ("The one tier in force for ordinary large loads is SPP's CHILLS, and no signed CHILLS agreement is public") stays right: the response gives no agreement.
- Lines 105 and power.ts line 74 ("Cut-first tiers state no hours either"): unchanged.
- Possible addition if Tommy wants it (not a correction): SPP is the one grid that declines a firm contract demand service, and its reason (no capacity market) is a clean sentence for the "softer plug" section.

## 2. FERC action on the large-load dockets: NOTICES LANDED; NO ORDER ON ANY TIER

| Docket | Action | Accession, date | Text |
|---|---|---|---|
| SPP ER27-559, ER27-577, ER27-578 | Notices of Extension of Time | 20261201-3092, -3093, -3095; 1 Dec 2026 | Deadline "extended to and including January 5, 2027" (between DCC's 21 Dec and the Clean Energy Advocates' 15 Jan; SPP had offered 4 Jan) |
| SPP EL26-68 | No notice on the response date found | n/a | SPP says responses are "already December 21, 2026" (answer, p. 1 fn. 4) |
| SPP, all four | SPP answer to the extension motions | 20261201-5305; 1 Dec 2026 (read, 7 pp.) | Did not oppose 21 Dec; opposed 15 Jan; offered "no later than January 4, 2027" (p. 2); 15 Jan would leave "about 32 days" before the 16 and 17 Feb effective dates (p. 4) |
| SPP ER27-577 | Supplement: omitted Attachment A to Exhibits SPP-0001 and -0002 (two spreadsheets, "AQ-AX Requests with NTC" and "Transmission Plant Value SPP-2026") | 20261201-5176; 1 Dec 2026 (letter read; spreadsheets not opened) | "SPP is not asking to modify the tariff records"; effective date 17 Feb 2027 unchanged |
| MISO ER27-527 (GRITS) | Notice Granting Extension of Time | 20261201-3081; 1 Dec 2026 | Comments extended "to and including January 15, 2027" |
| ISO-NE ER27-484 | Notice Denying Extension of Time | 20261201-3099; 1 Dec 2026 | Deadline "remains 5pm ET December 4, 2026" |
| CAISO EL26-71 | Order Granting Rescission Request, 197 FERC ¶ 61,151 | 20261201-3037; 1 Dec 2026 (read) | Valley Electric Association, a non-public utility, removed as a respondent at its own request; no bearing on CAISO's ER27-532 tier |
| PJM ER26-3380, EL26-108 (backstop) | Notice of Denial of Rehearing by Operation of Law, 197 FERC ¶ 62,113 | 20261130-3007; 30 Nov 2026 (read) | Rehearing of the 29 Sep order (196 FERC ¶ 61,245) deemed denied; "will be addressed in a future order" |

- No FERC order, deficiency letter or notice in ER27-531, ER27-522, ER27-526, ER27-517, ER27-532 or ER27-520 in the window: interventions only (NRG, TotalEnergies, Enchanted Rock, Corporate Energy Buyers Association, state consumer advocates, Duquesne, Crusoe on ER27-526, Southern California Edison on ER27-532). One comment on PJM ride-through ER27-522 (Svolgere Group, 30 Nov, in support; not read).
- PJM ER26-3515 (large-load registry compliance filing of 9 Nov): protests by the Market Monitor (20261201-5016, pp. 1 to 3 read: asks FERC to make approval conditional on clearer reporting duties; notes "no LSE in PJM that is not also an ED has enrolled to provide service to a data center") and PPL; comments by PJM Industrial Customer Coalition. Below the bar; the fold's 9 Oct order citation stays right.

Touches (america-rations-the-plug):
- Line 80, "The status of each grid's cheaper plug, at 28 November 2026": still accurate in substance; re-date only if the table is touched.
- Line 89, ISO New England "awaits FERC": still true; comments close 4 Dec, no extension.
- Line 218 (backstop "suspended to 28 February 2027"): still right; rehearing denial by operation of law changes nothing in the text.
- Line 297 watch ("FERC's orders on the new tiers, asked for early in 2027"): still right. SPP's filings want orders before 16 and 17 Feb 2027, now with comments due 5 Jan.

## 3. Malaysia, Johor, Singapore: ONE PRIMARY ITEM LANDED (Hansard); nothing from Tenaga, the Energy Commission, MIDA, BIS, EMA or IMDA

### Dewan Rakyat, 1 Dec 2026, Johari Abdul Ghani on the BIS rule: LANDED (read)
Source: Dewan Rakyat Hansard, "Naskhah belum disemak" (unrevised), DR. 1.12.2026, pp. 28 to 31. https://www.parlimen.gov.my/files/hindex/pdf/DR-01122026.pdf . Malay; translation mine.
- A supplementary question (Kubang Pasu, p. 28) cites "kenyataan Presiden Trump pada 23 November lalu" on penalising US firms that build data centres abroad. That is the MP's characterisation, not checked.
- The minister (pp. 30 to 31): the US rule only restricts "NVIDIA punya cip, GPU chip, dia panggil super intelligence chip" (p. 30). Malaysia cannot enforce it because "kita pun tak tahu siapa yang import cip ini", so he asked the US for a list of the companies or data centres bringing in the chips "supaya kita ada rekod dalam kita punya register" (pp. 30 to 31). "Data center tak perlu takut" (p. 31). He says customs found no re-exports (p. 30).
- Earlier, a Tebrau MP asserted that Nvidia "telah berhenti hantar server dan cip mereka ke Malaysia" (p. 7). That is the MP's claim in a question, not evidence; not used.
- The Prime Minister (pp. 8 to 9) repeated that a Vietnam to Kota Bharu to Johor and Singapore subsea power link is agreed by the three countries and "sudah peringkat pelaksanaan". An oral statement without a source; not enough for the piece.

Touches (the-queue-not-the-chip):
- Line 174 (the BIS rule paragraph) and line 176 ("read Tenaga's ratio beside the licence record"): nothing made wrong. If Tommy wants a sentence on Malaysia's side, the primary is this Hansard: the minister wants a US list of importers to keep a national register. Press (The Vibes, Malaysiakini, mid November) reports a proposed disclosure framework (operators, sites, GPU counts) for the 117 approved projects; leads only, not traced to a primary document.
- 30 Nov Hansard: one passing mention of a data centre industry in Kapar (pp. 33 to 34), nothing on power. 26 Nov: no data centre mention.

### Not landed
- Tenaga: nothing after the 27 Nov 3QFY2026 briefing (already in the piece at lines 16, 93, 95, 108, 141). TNB announcements via search show nothing dated 28 Nov to 2 Dec. The piece's September 2026 figures (6.11 GW, 1.49 GW, about 24 per cent) stand.
- Energy Commission, MIDA, Ministry of Energy Transition (PETRA): nothing primary found in the window.
- BIS, 91 FR 74970: the Federal Register API shows `corrections: []` and effective 19 Nov 2026; the only BIS document in the window is an ICTS final determination (RETN US LLC, 91 FR 77459, 1 Dec), unrelated. No FAQ found on bis.gov by search.
- Singapore EMA, IMDA, EDB, MDDI: nothing in the window found by search.

## 4. Equipment queue: ONE ITEM LANDED (Hitachi Energy component page); no filings

### Hitachi Energy, delivery times for transformer components, Ludvika: LANDED (read, page dated 16 Nov 2026)
Source: https://www.hitachienergy.com/us/en/products-and-solutions/insulation-and-components/transformer-insulation-components/delivery-times-for-transformer-components , read 2 Dec 2026. Ludvika section "Updated as of Nov 16, 2026".

| Part, Ludvika | Piece (29 Oct 2026) | Page now (16 Nov 2026) |
|---|---|---|
| GSBK | 135 | 135 |
| ARF 245, 300, 362, 420 | 135 (piece says "GSBK and ARF bushings 245 to 550 kV, 135 weeks") | 130 |
| ARF 550 | 135 | 135 |
| GSA-OA, ARF AF and ED, 245 kV and below | 40 | 42 |
| GSA-OO | 40 ("GSA 40") | 42 |
| GOH | 46 | 50 |
| GOB+ | 40 | 38 |
| GOE | 27 | 25 |
| Tap changers | 10 to 22 | 10 to 22 (UB 10, UZ 22, UCG and UCL 11) |

Hefei section still "Updated as of Aug 04, 2026" (ARF 245 and 420, 14 weeks; ARF 550, 16): unchanged. I could not find an archived copy of the 29 Oct page, so the old figures are the piece's own (already fact-checked).

Touches (the-equipment-queue):
- Line 260: "On 29 October 2026 it gave 135 weeks for its GSBK and ARF high-voltage bushings from Ludvika". Should read along the lines of: "On 16 November 2026 it gave 130 to 135 weeks for its GSBK and ARF high-voltage bushings from Ludvika". The point (longer than a whole transformer took in 2010) is unchanged. "Tap changers ... 10 to 22 weeks" stays right.
- Line 265, chart: title stays true; the aria-label and bars ("updated 29 October 2026", "245 to 550 kilovolts, 135 weeks", "GOH bushings 46", "GOB plus and GSA bushings 40") are stale; the first bar would read 130 to 135, GOH 50, and GOB+ (38) and GSA (42) no longer share a figure.
- Line 266 figcaption and line 52 figcaption: "Ludvika updated 29 October 2026" would become 16 November 2026.
- Line 394 fold "Parts": the list of figures as above.
- Line 269 kill test ("Swedish bushing waits falling below a year would kill it"): not met; still 130 to 135 weeks.
- Line 287 watch names this page: this is that reading, and it moved slightly down at the top end and up in the middle.
- power.ts: no line quotes these figures.

### Not landed
- EDGAR, 27 Nov to 2 Dec: GE Vernova none; Eaton one Form 4 (30 Nov); Hubbell none; Vertiv one Form 144; Quanta none. No 8-K with backlog or lead-time numbers.
- Siemens Energy annual report still due 10 Dec. Hitachi Energy newsroom: nothing new after the 12 Nov Bad Honnef inauguration (outside window, European). HD Hyundai Electric, Hyosung, LS Electric, Prolec GE, Schneider, EEI: nothing primary found by search in the window.
- DOE: no transformer data in the window. Two DOE Federal Register notices worth knowing, neither touching a line:
  - EIA, "Agency Information Collection Proposed New Survey", 91 FR 76760, 27 Nov 2026 (doc 2026-24077, read in full on govinfo): Form EIA-872, Data Center Energy Consumption Survey, facility-level energy data from "all U.S. data centers with a design capacity of at least 1 megawatt (MW)", about 1,400 respondents, collected in 2027, published "only in aggregate form"; comments by 26 Jan 2027. A future primary source for national data-centre demand; nothing published yet.
  - DOE Office of Electricity, "Notice of Availability: National Interest Electric Transmission Corridor Report", 91 FR 77139, 30 Nov 2026 (doc 2026-24222, read in full): "DOE will not move forward with the three proposed designations announced on December 16, 2024"; signed 8 Oct 2026. No piece mentions NIETCs; background for "build the upgrades", below the bar on its own.

## 5. Solar and batteries: NOT LANDED

- PJM ELCC page (https://www.pjm.com/planning/resource-adequacy-planning/effective-load-carrying-capability), 2 Dec: newest class ratings file is still "29-30-bra-elcc-class-ratings.pdf"; no 2030/31 file. Line 168 (claim "Breaks if") and line 183 fold, and power.ts ELCC lines, unchanged.
- EIA: no 860M or Electric Power Monthly release in the window (next 23 Dec). Today in Energy items 27 Nov to 1 Dec are on fuels, global generation and conversion losses; nothing on solar or batteries.
- ERCOT: ercot.com 403; not checked. Batch Zero eligibility report still due by 10 Dec (america-rations-the-plug line 297 stands).
- CAISO: newsroom is script-rendered; not checked beyond the FERC dockets above.

## Read and unread
- Read: SPP EL26-68 response (full); SPP answer to the extension motions (full); SPP ER27-577 supplement letter; FERC notices 20261201-3081, -3092, -3093, -3095, -3099; FERC order 197 FERC ¶ 61,151 (EL26-71); FERC notice 197 FERC ¶ 62,113 (ER26-3380); IMM protest ER26-3515 pp. 1 to 3; Federal Register 2026-24077 and 2026-24222 (govinfo); Hansard DR 26.11, 30.11 and 1.12.2026 (text search, passages read); Hitachi Energy component page.
- Not read: the ER27-577 Attachment A spreadsheets; Svolgere and PJM ICC comments; PPL protest; any comment in ER27-484 filed for the 4 Dec deadline; ercot.com; CAISO newsroom; Hansard 27 Nov and 2 Dec (not posted).

## For the update round (if Tommy says go)
1. America, fold line 370: replace "SPP's direct EL26-68-000 response was not public ... not read" with the response, and move CHILLS's docket and generation condition from trade press to SPP's own filing.
2. Equipment: refresh the Ludvika figures (line 260, chart at 265, captions 52 and 266, fold 394) to 16 November 2026.
3. Johor: optional, one clause on Malaysia's response (register of chip importers), from Hansard 1 Dec, if Tommy wants Malaysia's side beside the BIS rule.
4. Watch: ISO-NE comments 4 Dec; ER27-522 and SPP EL26-68 responses 7 and 21 Dec; SPP 205 filings comments 5 Jan; MISO GRITS 15 Jan; PJM BRA in December; ERCOT audit and Siemens Energy annual report 10 Dec; EIA-860M 23 Dec.
