# Scout A, 10 Dec 2026 (window 7 Dec to 10 Dec 2026)

Chapters: the-queue-not-the-chip (Johor and Singapore), america-rations-the-plug, the-equipment-queue, solar-and-batteries; Power page (src/data/power.ts) where it quotes them. Nothing below has been added to any piece. Line numbers are the live files in src/ on 10 Dec 2026.

Method. FERC eLibrary public API as in SCOUT-7DEC-A (AdvancedSearch by docket, filed 4 to 10 Dec, for ER27-484, ER27-559, -577, -578, EL26-68, ER27-520, -522, -526, -527, -517, -531, -532; GetFileListFromP8 returns the file ID in `DataList[].ID`; DownloadP8File with the `fileidLst` body still works; FERC staff letters come back as .docx inside the same call). Also a full-text search of FERC issuances 4 to 10 Dec for "large load". eLibrary postings ran to 9 Dec at the time of the search. PJM RPM page and auction schedule workbook (rpm-auction-schedule.xlsx, Last-Modified 9 Nov 2026) by curl; PJM ELCC page. Siemens Energy investor pages by curl (siemens-energy.com now redirects to omterra.com). EDGAR submissions JSON (GE Vernova, Eaton, Hubbell, Vertiv, Quanta). Federal Register API (BIS from 4 Dec; full-text "data center", "transformer", "large load" from 7 Dec). BLS public API v1. Hitachi Energy component page. Dewan Rakyat Hansard PDFs (7 and 8 Dec read by text search; 4, 9 and 10 Dec "File does not exist"). TNB announcements, MIDA media releases, IMDA press releases by curl; EMA page renders by script (no list read). ercot.com (including /files/docs) and puc.texas.gov returned 403 again. govinfo for the enrolled S. 5653: not posted. Search engines for leads only.

## Headline

1. **Nothing on the four chapters or power.ts is made wrong in the window.** No FERC order on any large-load tier; PJM's auction has not reported; ERCOT's audit report and Siemens Energy's annual report were not yet readable at the time of the search (both dated 10 Dec).
2. **PJM's 2029/30 auction: window 9 to 15 Dec 2026, results posted 22 Dec 2026** (PJM auction schedule, read). america-rations-the-plug line 187 ("held in December 2026, has a cap of 337.83") and line 298 stay right. (Item 1)
3. **The ride-through fight at FERC, ER27-522 (comments 7 and 8 Dec, read in part).** Microsoft and the Data Center Coalition protest PJM's rule and say existing sites would need hardware, not settings: Microsoft says compliance "may require actual hardware changes" and that "changes to software or control settings alone may be insufficient" (p. 29); the Coalition says retrofits "would take years to engineer, procure, and install" (pp. 3 to 4). PJM's Market Monitor supports the rule. This bears on the ride-through claim's break test (claims.ts line 71; piece line 333): evidence against the break, not for it. (Item 2)
4. **MISO exempts existing loads from its ride-through rule; PJM does not.** FERC staff deficiency letter to MISO, ER26-3650, 1 Dec 2026 (read; before the window and missed by the 7 Dec scout). MISO's proposal exempts a large load with service starting on or before 4 December 2026, and some later loads from ramp and ride-through. Possible addition at america-rations-the-plug lines 170 to 174. (Item 2)
5. **Siemens Energy now trades as the Omterra brand** on its own website ("Siemens Energy and Siemens Gamesa are now Omterra"); the listed company is still Siemens Energy AG and its 9 Dec release still says "Siemens Energy". Nothing wrong yet; a naming watch for the equipment chapter and power.ts. Its annual report is calendared for 10 Dec and was not posted when checked. (Item 3)
6. **Dewan Rakyat, 8 Dec 2026 (read):** a deputy minister gives 55 data centres operating, 19 under construction and 43 planned, 117 in all, in Johor, Selangor and Negeri Sembilan, with Johor at 22, 10 and 23; power applications "sehingga 23 gigawatt". Consistent with the-queue-not-the-chip lines 95, 201 and 340; a Johor split by count is new. (Item 4)

## 1. PJM capacity auction 2029/30: SCHEDULE READ; RESULTS NOT YET

Source: PJM, "rpm-auction-schedule.xlsx", sheet "29-30 BRA Post", https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/rpm-auction-schedule.xlsx (Last-Modified 9 Nov 2026; read 10 Dec 2026).
- "Auction window opens" 9 December 2026; "Auction window closes" 15 December 2026; "Auction results posted" 22 December 2026.
- The next base auction, 2030/2031: window 12 to 18 May 2027, results 25 May 2027 (sheet "30-31 BRA Post").
- RPM page, 10 Dec: the 2029-2030 folder still has no results files (planning parameters, FRR list, transitional capability study only).

Touches:
- america-rations-the-plug line 185 (chart title "the cap rises in December"), line 187 aria-label ("The auction for 2029/30, held in December 2026, has a cap of 337.83"), line 188 caption: still right.
- Line 298 ("PJM's 2029/30 auction in December"): still right; the result lands 22 Dec.
- solar-and-batteries and power.ts ELCC lines (power.ts 182 to 183, 277 to 278, 683 to 684, 762 to 763 and others): PJM ELCC page, 10 Dec, still lists only "29-30-bra-elcc-class-ratings.pdf"; no 2030/31 file. Unchanged.

## 2. FERC and the large-load dockets: COMMENTS ONLY; NO ORDER ON ANY TIER

FERC issuances 4 to 10 Dec with "large load": three, none an order on a tier: 20261204-3066 (extension denied, ER27-499 et al.), 20261204-3068 (extension granted, ER27-512 and -523), 20261208-3037 (staff attendance at a NERC technical conference, RR27-1). Not read beyond the titles.

### PJM ride-through and operational requirements, ER27-522: comments 7 and 8 Dec (read in part)
| Filer | Accession | Position (read) |
|---|---|---|
| Microsoft | 20261207-5258 (48 pp.) | Protest. PJM's rule leaves substance to the Manuals; asks FERC to "categorically exclude" Transitional Large Computational Loads (existing and advanced sites). Says PJM cites "approximately 10 GW of existing Large Computational Load" and "expressly declines to exempt any existing facilities" (p. 28). Ride-through "may require actual hardware changes ... changes to software or control settings alone may be insufficient" (p. 29). A twelve-month window would mean retrofitting "approximately 830 MW of load per month" (p. 38, its arithmetic) |
| Data Center Coalition | 20261207-5273 (37 pp.) | Protest; asks FERC to reject. Retrofits "would take years to engineer, procure, and install" (pp. 3 to 4). Settings changes "would not be sufficient to allow an existing data center to meet the new ride-through requirements" but help now (p. 6). Cites ERCOT's 21 May 2026 assessment that "identified 3,200 MW as the current limit for load loss events" (p. 6 and fn. 13; ERCOT document not read, 403) |
| Independent Market Monitor for PJM | 20261208-5261 (7 pp.) | "generally supports" the rule (p. 2); wants Manuals to cover reactive power and ramping, and suggests data centre backup as black start (p. 3) |
| Constellation | 20261207-5288 (7 pp.) | Limited protest: requirements should be in the tariff, not the Manuals (pp. 2 to 3) |
| Union of Concerned Scientists; Aiontracks; ON Energy Storage | 20261209-5110; 20261207-5196; 20261207-5236 | Support (titles only, not read) |
| Ohio Blockchain Council; Loudoun Data Center Watch; NERC; EEI; NAM; CTC Global | 20261207-5281; 20261209-5021; 20261207-5135 to -5165; 20261207-5201; 20261207-5195; 20261209-5106 | Comments (titles only, not read) |

Touches (america-rations-the-plug):
- Line 172 ("existing sites by the later of 16 January 2028 or a year after switching on"): still right. Microsoft's reading of the filing is the same: "the later of one year following the proposed effective date or one year following the facility's commercial operation date" (pp. 27 to 28).
- Lines 168 to 174 and claim block lines 331 to 333 (claims.ts line 71, breaks if "Ride-through turns out to be a cheap settings change rather than a constraint"): nothing wrong. **Possible addition:** the two largest data centre voices now tell FERC that compliance at existing sites needs hardware and takes years; that is the operators' own evidence against the break test. Attribute it as their protest, not a finding.
- **Possible addition, "who now requires it?" (line 174):** the FERC staff deficiency letter to MISO (ER26-3650, 1 Dec 2026, read pp. 1 to 2) describes MISO's own reliability rules for large loads of 50 MW or more, filed 28 August 2026. MISO's text exempts a large load "that has a service commencement date on or prior to December 4, 2026" from the whole section, and some later loads from "the ramp and ride-through requirements". So PJM covers existing sites and MISO largely does not. MISO's answer is due within 45 days. Not in the window (1 Dec); below the window but primary and unread by earlier scouts.
- Line 298 watch and claims.ts line 264 ("PJM's large computational load ride-through filing (November 2026)"): unchanged; no order.

### ISO New England, ER27-484: more protests posted for the 4 Dec deadline (read in part)
Found now, filed 4 Dec, not listed by the 7 Dec scout:
| Filer | Accession | Position (read) |
|---|---|---|
| Data Center Coalition | 20261204-5255 (84 pp.) | Protest (table of contents read): calls the "Bring Your Own New Capacity" rule and price-based curtailment of non-firm service "unduly discriminatory"; asks for wider grandfathering |
| Vistra | 20261204-5248 (31 pp.) | Protest (p. 2): energy price-based curtailment "inappropriately conflates transmission system and energy market conditions"; seven issues |
| EPSA and New England Power Generators Association | 20261204-5264 (37 pp.) | Protest (p. 2): "must be rejected", citing FERC's rejection of PJM's Interim Resource Adequacy Service in 197 FERC ¶ 61,019 |
| API, Advanced Energy United, NEPOOL (supplemental) | 20261204-5240, -5242, -5241 | Not read |
| After the deadline: CTC Global, Potomac Economics (out of time), NERC, Sierra Club (93 members), WATT Coalition | 20261207-5155, -5069, -5135; 20261208-5093, -5007 | Not read |

Touches: america-rations-the-plug line 89 ("Filed 13 November 2026; awaits FERC"): still right. Line 105: the 7 Dec scout's optional ISO-NE "99% of hours" clause has not been added; still optional.

### Other dockets, 4 to 9 Dec
- SPP ER27-559, -577, -578, EL26-68: comments by an individual (Cebron O'Bier, 8 Dec) and Svolgere (4 Dec); "Motion of Clean Energy Advocates ... to Consolidate Proceedings and Establish Paper Hearing Proceedings" (20261208-5085, not read). No SPP answer and no FERC notice. EL26-68 answers 21 Dec and comments 5 Jan 2027 unchanged.
- MISO ER27-526, -527 (GRITS): Walmart limited protest and comments (20261207-5215, 20261208-5029), Bloom Energy limited protest (20261207-5245), Minnesota Power (20261207-5053), Svolgere (20261207-5037), CTC Global (20261208-5273). Not read. GRITS comments 15 Jan 2027 unchanged.
- PJM ER27-520 (transmission owners): EEI comments (20261207-5201); PJM IMM on the Exelon filing (20261208-5005). Not read.
- NYISO ER27-517 and CAISO ER27-532: NERC, EEI and CTC Global comments; not read.

## 3. Equipment queue: NOT LANDED (annual report not yet posted); one naming watch

### Siemens Energy annual report 2026: NOT POSTED when checked
Source: Siemens Energy financial calendar, https://www.omterra.com/global/en/home/investor-relations/financial-calendar-events.html (read 10 Dec 2026): "December 10, 2026 Release Annual Report 2026". The publications page (publications-ad-hoc.html) lists the Annual Report 2025 and the Q4 FY2026 analyst presentation (11 Nov) and shareholder letter (17 Nov), but no Annual Report 2026 at the time of reading (about 05:00 to 06:00 in Germany). Re-check later today. The piece's figures (lines 122, 179 to 181, 275, 295, 342, 356, 360: €52bn, €14,106m, 1.30 and 1.70) come from the 11 Nov release; the annual report should repeat them.

### Omterra brand: READ (company page)
Source: Siemens Energy, "Siemens Energy begins preparations for the launch of an independent brand", 14 July 2026, now served at https://www.omterra.com/global/en/home/press-releases/omterra-brand-announcement.html (read 10 Dec). The page now carries a banner: "Siemens Energy and Siemens Gamesa are now Omterra ... some existing company and product names ... may continue to appear during the transition." The investor page still says "Siemens Energy AG Investor Relations", and the 9 Dec release is headed "Siemens Energy extends Executive Board mandates". The start date of the switch (1 Dec per press reports) is not on a primary page I read.
Touches: the-equipment-queue (lines 17, 122, 155 to 181, 275, 285, 293 to 295, 306 to 360 and the claim) and power.ts lines 49, 108, 199 ("Siemens Energy"): not wrong, since the legal and reporting entity is unchanged. Possible later: one gloss at first mention ("Siemens Energy, now branded Omterra"). Tommy's call; do not rename the claim text (claims are never reworded).

### Siemens Energy and Saudi Energy, 30 Nov 2026: READ (company release)
https://www.omterra.com/global/en/home/press-releases/siemens-energy-strengthens-saudi-arabia-s-grid-with--1-4-billion.html . A seven-year framework for high and extra-high voltage transformers and reactors "valued at €1.4 billion"; "The stated value reflects the anticipated cumulative volume over the full term ... rather than an order received in the current year"; about €140 million to expand Dammam by 60,000 square metres. Tim Holt: "We are deliberately focusing on expanding our existing facilities". Outside the piece's Europe and North America frame; below the bar. It fits line 5 ("adds floor space only as fast as orders justify") if Tommy ever wants a non-US example.

### Not landed
- EDGAR 4 to 10 Dec: only Hubbell's 4 Dec 8-K (already noted). No GE Vernova, Eaton, Vertiv or Quanta filing.
- Hitachi Energy component page, 10 Dec: Ludvika still "Updated as of Nov 16, 2026"; Hefei "Aug 04, 2026". Lines 52, 260, 265, 266, 394 stay right.
- BLS: API unchanged since 7 Dec (October 483.910 P; September 478.291 P). Line 224, chart 220 and fold 388 (September 478.3, 87 per cent, 8.6 per cent) stay right. November PPI due 15 Dec.

## 4. Malaysia, Johor, Singapore: ONE ITEM (Hansard, 7 and 8 Dec); nothing from Tenaga, MIDA, BIS, EMA or IMDA

### Dewan Rakyat, 8 Dec 2026, question 9 (read, pp. 43 to 46, DR-08122026.pdf)
Deputy Minister of Energy Transition and Water Transformation, Abdul Rahman Mohamad, on data centre water:
- Projected data centre water demand 2025 to 2030 in Selangor, Johor and Negeri Sembilan: 445.04 million litres a day; operating centres reported 63.90 million litres a day, "kira-kira 14 peratus" (p. 43). SPAN's guideline caps water use at 2.2 cubic metres per megawatt hour (p. 43).
- Supplementary (p. 44): "yang telah beroperasi sebanyak 55 pusat data dan dalam pembinaan 19 dan dalam perancangan 43, berjumlah semua 117"; "Permohonan penggunaan elektrik saja telah mencecah sehingga 23 gigawatt" (p. 45).
- Johor (p. 46): "sebanyak 22 dan dalam pembinaan ada 10 dan dalam perancangan ada 23".
- Spoken, in supplementaries; the 19 under construction differs from Tenaga's 14 projects (line 95), so the bases differ.

### Dewan Rakyat, 7 Dec 2026, question 4 (read, pp. 12 to 13, DR-07122026.pdf)
Deputy Investment Minister Sim Tze Tzin: "Kesemua 60 projek pusat data yang telah diluluskan oleh DCTF setakat Oktober 2026" met the PUE and WUE design targets; MIDA monitors every six months; power and water are "40 hingga 60 peratus" of a data centre's operating costs.

Touches (the-queue-not-the-chip):
- Line 95 (55 projects completed, 6.11 GW; 14 under construction), line 201 aria-label (117 approved, about 23 to 23.5 GW), line 340 ("of 117 approved (about 23.5 GW) ... no Johor split"), line 348 ("About 23,000 or 23,500 megawatt" for 117 centres): all still right; the 8 Dec answer repeats 55, 117 and about 23 GW.
- **Possible addition, line 62 or the fold at line 340:** a Johor split by count from the ministry: 22 of 55 operating, 10 of 19 under construction and 23 of 43 planned (8 Dec, spoken). Line 62 has Johor at "29 of Malaysia's 61 secured" in June on Tenaga's count; the two counts differ in basis, so only one should be used, attributed.
- The DCTF's 60 approved projects and the cost share are heat-and-water or company-economics material; below the bar for this chapter.

### Not landed
- Tenaga announcements: nothing after 30 Nov (Google MoU, already in SCOUT-7DEC-A).
- MIDA: 9 Dec release on supplier access to anchor companies; not data centres.
- Hansard 4, 9 and 10 Dec: not posted.
- BIS (Federal Register from 4 Dec): two Russian airline denial orders; 2026-24712 (HTS clarifications, polysilicon); 2026-24863 (91 FR 80146, 8 Dec, abstract read): procedures for polysilicon makers to apply for onshoring agreements for "zero percent duty rate"; applications from 8 Dec. Nothing on chips; no change to 91 FR 74970.
- IMDA: two 2 Dec media-industry releases only. EMA, EDB: nothing in the window found by search.

## 5. Solar and batteries: NOT LANDED
- PJM ELCC page unchanged (see item 1). solar-and-batteries lines 155, 166, 168 and claims.ts lines 23 to 25 unchanged.
- EIA: nothing quoted by the piece was due (Electric Power Monthly figures at lines 39 to 47 and 177 are 2025 values; EIA-860M due 23 Dec).
- Polysilicon notice (above): the piece does not mention polysilicon or tariffs; below the bar.

## 6. ERCOT: NOT LANDED (403)
- ercot.com, ercot.com/files/docs and puc.texas.gov all returned 403 again.
- Lead (Community Impact, 3 Dec, updated 4 Dec, press): the ERCOT board was to hear audit details in executive session on 8 Dec; the report is "scheduled" for release on 10 Dec; ERCOT is to present findings to the PUC at its 17 Dec open meeting. It also says ERCOT postponed its Batch Zero study, earlier planned for April, with no new timeline. Unverified at primary.
- Touches: america-rations-the-plug line 68 ("the gate is shut until the audit reports, due by 10 December 2026"), line 298 ("ERCOT's audit by 10 December"), fold line 368 ("verification report by 10 December 2026") and claims.ts line 264 watch: still right today. Once the report is public, lines 68 and 298 become stale in tense ("due by"); they need a refresh then, not now. If the report slips past today, line 298's date becomes wrong in the reader's eyes; re-check on the next run.

## 7. Leads, not primary yet
- S. 5653 (federal permitting law, reported signed 3 Dec): enrolled text still not on govinfo (BILLS-119s5653enr redirects to an error page). No chapter touched until read.
- ERCOT 21 May 2026 "Final Ad Hoc Interim Voltage Ride-Through Assessment", cited by the Data Center Coalition for a 3,200 MW load-loss limit: ercot.com 403, unread. If readable later, it would sit beside line 174 ("Texas went first").

## Read and unread
- Read: PJM auction schedule workbook; PJM RPM and ELCC pages; Microsoft ER27-522 protest pp. 1 to 6, 27 to 32, 36 to 41; DCC ER27-522 protest pp. 3 to 6; PJM IMM ER27-522 pp. 1 to 5; Constellation ER27-522 pp. 2 to 3; DCC ISO-NE protest contents; Vistra ISO-NE p. 2; EPSA and NEPGA ISO-NE pp. 2 to 3; FERC staff deficiency letter ER26-3650 pp. 1 to 2; Siemens Energy financial calendar, publications page, Omterra page, Saudi release; Hitachi Energy page; BLS API; Hansard 7 Dec pp. 12 to 13 and 8 Dec pp. 43 to 46; TNB, MIDA and IMDA lists; Federal Register abstracts 2026-24863 and 2026-24712.
- Not read: all other comments listed above; FERC notices 20261204-3066, -3068, 20261208-3037; ercot.com; puc.texas.gov; the enacted S. 5653; Siemens Energy Annual Report 2026 (not posted).

## Recommended short list (if Tommy says go)
1. Nothing to fix today. No line in my four chapters or power.ts is wrong.
2. America, optional: one sentence near lines 172 to 174 that MISO's own rule exempts loads in service by 4 December 2026 while PJM's covers existing sites (FERC staff letter, ER26-3650, 1 Dec 2026, quoting MISO's tariff text).
3. America, optional: at the ride-through claim (lines 331 to 333), note that Microsoft and the Data Center Coalition told FERC on 7 Dec that existing sites need hardware retrofits taking years, attributed as their protests.
4. Johor, optional: the ministry's Johor split by count (22 operating, 10 building, 23 planned, of 117; Hansard 8 Dec, spoken), in the fold only.
5. Re-check on the next run: PJM results 22 Dec (lines 185 to 188, 298); ERCOT audit and the 17 Dec PUC meeting (lines 68, 298, 368; claims.ts 264); Siemens Energy annual report (posted later on 10 Dec?); BLS November PPI 15 Dec; EL26-68 answers 21 Dec; EIA-860M 23 Dec; MISO's deficiency answer (about 15 Jan); SPP comments 5 Jan; GRITS and PJM TO comments 15 Jan; the Omterra naming.
