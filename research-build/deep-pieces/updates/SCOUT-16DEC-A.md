# Scout A, 16 Dec 2026 (window 10 Dec to 16 Dec 2026)

Chapters: the-queue-not-the-chip (Johor and Singapore), america-rations-the-plug, the-equipment-queue, solar-and-batteries; Power page (src/data/power.ts) where it quotes them. Nothing below has been added to any piece. Line numbers are the live files in src/ on 16 Dec 2026.

Method. FERC eLibrary public API as in SCOUT-10DEC-A (AdvancedSearch by docket, filed 10 to 16 Dec, for ER27-484, ER27-559, -577, -578, EL26-68, ER27-520, -526, -527, -517, -531, -532, -522, ER26-3650; the body that works is `{"searchText":"*","searchFullText":true,"searchDescription":true,"dateSearches":[{"dateType":"filed_date","startDate":"2026-12-10","endDate":"2026-12-16"}],"docketSearches":[{"docketNumber":"<docket>","subDocketNumbers":[]}],"resultsPerPage":100,"curPage":0,"groupBy":"NONE","allDates":false, ...}`; GetFileListFromP8 then DownloadP8File with `fileidLst`, unchanged). Full-text searches of everything filed 10 to 16 Dec for "large load", "large loads", "co-located", "data center", "reliability backstop", "ride-through". ercot.com and puc.texas.gov returned 403 again to curl, WebFetch and the built-in browser; **the ERCOT report was read from Wayback Machine copies of the ercot.com files** (byte copies of ERCOT's own PDFs and release, captured 13 to 16 Dec 2026). Siemens Energy annual report from assets.omterra.com (read by text search). BLS public API v1. Hitachi Energy component page, PJM RPM, ELCC pages and auction workbook by curl. EDGAR submissions JSON (GE Vernova, Eaton, Hubbell, Vertiv, Quanta, Oncor, AEP, Sempra). Federal Register API from 10 Dec. Dewan Rakyat Hansard PDFs (4, 9, 10, 11, 14, 15, 16 Dec). TNB, MIDA, IMDA lists by curl. congress.gov API for S. 5653. Search engines for leads only.

## Headline

1. **ERCOT's audit is out (10 Dec, read).** 234 of the 252 not-yet-energised Batch Zero loads qualified, 155,555 MW of 166,798 MW; 18 loads, 11,237 MW, disqualified. ERCOT "will resume work on the Batch Zero study in January"; the PUC hears it on 17 Dec. No primary page I read says approvals to energise have resumed. america-rations-the-plug lines 68, 298 and 368 ("due by 10 December") are now **stale**. (Item 1)
2. **BLS revised the transformer index (15 Dec release, read).** September 2026 is now 477.750, not 478.3, and the year-on-year rise 8.4 per cent, not 8.6. the-equipment-queue line 224 and fold line 388 are now **wrong** on those two figures; the chart (line 220) and "87 per cent" still hold. November 2026: 482.724 (P), 89 per cent above 2020. (Item 2)
3. **Hitachi Energy cut its Swedish bushing waits (page updated 10 Dec, read).** Ludvika GSBK and ARF 245 to 550 kV bushings are now 110 weeks, from 130 to 135; GOB+ 37 from 38. the-equipment-queue lines 52, 260, 265, 266 and 394 quote the 16 November figures and are now **stale**; the chart needs redrawing. The kill test (line 269, "below a year") is not met; the chart title (line 263) still holds. (Item 3)
4. **Siemens Energy Annual Report 2026 (10 Dec, read):** repeats €52bn, €14,106m, €23,979m and GT book-to-bill 1.70. No line wrong. It confirms "The decision to change the company name to Omterra"; the AG is not yet renamed. (Item 4)
5. **PJM 2029/30 auction: window closed 15 Dec, no results posted** (RPM page read 16 Dec); results 22 Dec. Lines 185 to 188 and 298 still right. (Item 5)
6. **FERC: no order on any large-load tier.** Comments and protests only (NYISO ER27-517 deadline 14 Dec drew about 25). FERC's 17 Dec agenda carries PJM co-location (EL25-49, AD24-11) and the PJM backstop order (ER26-3380) is now under appeal in two courts. Nothing in the chapters made wrong. (Item 6)
7. **Malaysia and Singapore: nothing that touches a line.** Hansard for 4 and 9 to 16 Dec not posted. (Item 7)

## 1. ERCOT audit: READ (Wayback copies of ERCOT's own files); NOW STALE in three lines

Sources (ercot.com 403 directly; read from Wayback byte copies):
- ERCOT, cover letter to the PUC, "PUC Project No. 59142 ... ERCOT Batch Zero Eligibility Verification and Audit Report", 10 December 2026, signed Chad V. Seely. https://www.ercot.com/files/docs/2026/12/10/Cover-Letter-for-PUC-Filing-of-Batch-Zero-Eligibility-Verification-and-Audit-Report.pdf (read via web.archive.org/web/20261213051836id_/...).
- ERCOT, "Batch Zero Eligibility Verification and Audit Report", 10 December 2026, 26 pp. https://www.ercot.com/files/docs/2026/12/10/Batch_Zero_Verification_and_Audit_Report_2026-12-10-.pdf (via web.archive.org/web/20261214131443id_/...).
- ERCOT news release, "ERCOT Publishes Data Center State and Community Impact Report and Batch Zero Eligibility Verification Report", 10 December 2026, https://www.ercot.com/news/release/12102026-ercot-publishes-data (via Wayback capture 20261216020641).

What it says:
- Release: "234 (totaling 155,555 MW) of the 252 (overall peak demand capacity of 166,798 MW) proposed large load facilities in the Batch Zero process met the criteria". Disqualified loads are out of Batch Zero; they "may seek interconnection through a future batch study" (report p. 23).
- Report Table 1 and cover letter p. 2, "as of December 10, 2026": qualified 344 loads, 180,072 MW, including the 110 already energised (51 loads, 9,022 MW, and 59 loads, 15,496 MW), which were not audited (report p. 3); disqualified 18 loads, 11,237 MW (12 advancing loads, 7,589 MW; 6 studied loads, 3,648 MW). Results "could change", for example on pending complaints (p. 4, Docket No. 60356).
- Base load under 9.2.1.1(1)(c) (loads in a quarterly stability assessment or voltage ride-through study): 17 qualified, 6,604 MW, none disqualified. This may be the same group as the piece's "17 loads totalling 6,608 MW" (20 August); not confirmed, and the 4 MW gap is unexplained.
- Release, "What's next": "ERCOT will discuss the reports with the PUCT at its December 17 open meeting. ERCOT will resume work on the Batch Zero study in January". Cover letter p. 3: a presentation "no later than Tuesday, December 15" with "a proposed Batch Zero interconnection study schedule"; entities notified "by no later than 5pm Monday, December 14, 2026". The 15 Dec presentation was not found (no Wayback copy, ercot.com 403).
- Approvals to energise: the report records the 3 August pause and ERCOT's August pledge not to approve "any authorization to energize data center Large Loads until the Batch Zero Verification was complete" (p. 8). Neither the report nor the release says approvals have resumed. Unknown until the 17 Dec meeting.
- Release, background: "approximately 474,000 MW of large loads" in the queue in June 2026, "Approximately 90 percent" data centres and crypto-mining. Same as the piece.

Touches (america-rations-the-plug):
- Line 68, "the gate is shut until the audit reports, due by 10 December 2026": **stale**. The audit has reported; whether the gate is open is not yet on the record. Suggested once 17 Dec is read: "the audit reported on 10 December 2026: 234 of 252 unenergised loads, 155.6 GW, passed; 18, 11.2 GW, were struck out" plus whatever the PUC decides on approvals.
- Line 298, "ERCOT's audit by 10 December": **stale** (it is now a reading taken, not one to come). The next Texas reading is the Batch Zero study, resuming January.
- Line 368 (fold), "verification report by 10 December 2026": **stale**; replace with the report's figures and source.
- Line 62 aria-label, line 66 ("about 205 GW eligible ... a preliminary figure"; "17 loads totalling 6,608 MW"): **still right** as dated. The final Batch Zero total is 191,309 MW (180,072 qualified plus 11,237 disqualified, my sum), below the preliminary 205 GW; optional to add.
- claims.ts line 264 watch ("ERCOT's audit reports (due by 10 December 2026) and the date approvals to energise resume"): not wrong; claims are never reworded. The second half is still open.
- power.ts lines 66 to 67 (6,608 MW basis, 20 August): still right as dated.

## 2. BLS producer prices, November release (15 Dec): READ; LINE 224 AND FOLD 388 NOW WRONG ON THE REVISION

Source: BLS public API v1, series PCU335311335311 (electric power and specialty transformer manufacturing) and PCU335313335313 (switchgear and switchboard apparatus), read 16 Dec 2026.

| Month | Transformers | Switchgear |
|---|---|---|
| 2020 average (my mean of 12 months) | 255.325 | 219.125 |
| December 2025 | 455.909 | 369.205 |
| September 2025 | 440.550 | 367.021 |
| August 2026 (P) | 477.750 | 410.083 |
| September 2026 (P) | **477.750** (was 478.291 on 7 and 10 Dec) | **412.073** (was 412.2) |
| October 2026 (P) | 482.427 (was 483.910) | 414.879 |
| November 2026 (P) | 482.724 | 414.894 |

My arithmetic: September 2026 transformers 87.1 per cent above 2020 (index 187.1); year to September 2026 **8.4 per cent** (477.750 over 440.550). November 2026: 89.1 per cent above 2020; 5.9 per cent above November 2025. Switchgear September index 188.1.

Touches (the-equipment-queue):
- Line 224, "By September 2026 it was 478.3, 87 per cent higher ... in the year to September 2026 they rose 8.6 per cent": **wrong** after the revision: 477.8 and 8.4 per cent. "87 per cent" still right. The last sentence ("It has done the opposite") still holds: the index rose to 482.7 by November.
- Line 388 (fold), "September 2026 478.3" and switchgear "412.2": **wrong**; now 477.8 and 412.1. "read 7 December 2026" would become the new read date.
- Line 220 (chart aria-label: 187 and 188 in September 2026, up 87 and 88 per cent): **still right** (187.1, 188.1).
- Option for Tommy: move the chart and text to November 2026 (482.7, up 89 per cent; 5.9 per cent in a year). That changes the year-on-year figure a lot (8.4 to 5.9), so it is a choice of month, not a fix; the minimum fix is the revision.

## 3. Hitachi Energy component page: UPDATED 10 Dec; FIVE LINES NOW STALE

Source: Hitachi Energy, "Delivery times for transformer components", https://www.hitachienergy.com/us/en/products-and-solutions/insulation-and-components/transformer-insulation-components/delivery-times-for-transformer-components , read 16 Dec 2026. Ludvika, Sweden: "Updated as of Dec 10, 2026".

| Ludvika item | 16 Nov 2026 (in the piece) | 10 Dec 2026 (now) |
|---|---|---|
| GSBK | 135 weeks | 110 weeks |
| ARF 245, 300, 362, 420 | 130 weeks | 110 weeks |
| ARF 550 | 135 weeks | 110 weeks |
| GSA-OA/ARF AF/ED ≤170 and 245; GSA-OO | 42 | 42 |
| GOH | 50 | 50 |
| GOB+ | 38 | 37 |
| GOE ≤1675, 1800, ≤1425, 1675 | 25 | 25 (GOE ≤2550 is listed at 60 weeks) |
| Tap changers UB, UZ, UCG, UCL, VUBB, VUCG, VUCL | 10 to 22 | 10 to 22 |

Hefei still "Aug 04, 2026" (ARF 245 and 420, 14 weeks; ARF 550, 16), unchanged. Zurich "April 22, 2026"; two others "November 6, 2026" and "August 14, 2026".

Touches (the-equipment-queue):
- Line 260, "On 16 November 2026 it gave 130 to 135 weeks for its GSBK and ARF high-voltage bushings": **stale** (true as dated, superseded): now 110 weeks, updated 10 December 2026.
- Line 265 (chart aria-label and bars: "updated 16 November 2026 ... 130 to 135 weeks; ... GOB plus and GSA bushings 38 to 42"): **stale**; bars to 110 and 37 to 42.
- Line 266 figcaption and line 52 figcaption ("16 November 2026"): **stale** date.
- Line 394 (fold, "130 weeks; GSBK and ARF 550 kV, 135; ... GOB+ 38"): **stale**.
- Line 263 chart title ("A high-voltage bushing from Sweden now waits longer than a whole transformer did in 2010"): **still right**; 110 weeks is over two years against the 2010 figure of five to 12 months (line 83).
- Line 256 ("some bushings now wait longer than a whole transformer did before the pandemic"): still right.
- Line 269 kill test ("Swedish bushing waits falling below a year would kill it"): **not met**, but the direction is now towards it: a cut of 20 to 25 weeks in one update. Worth saying plainly if the lines are refreshed.

## 4. Siemens Energy Annual Report 2026: READ; NO LINE WRONG

Source: Siemens Energy AG, Annual Report 2026, published 10 December 2026, https://assets.omterra.com/dam/291c5ae6-7070-4bb0-ae3b-b51c008ba5dc/2026-12-10_Siemens-Energy-Annual-Report-2026_EN-pdf_Original%20file.pdf (listed on omterra.com investor relations publications page, read 16 Dec).
- "Book-to-bill ratio and order backlog": "for GT, 1.70 (2025: 1.90)"; order backlog "€52 billion (2025: €42 billion) at GT". GT orders 23,979 and revenue 14,106 (€ millions, segment table). Same as the piece.
- Outlook: GT "revenue growth of between 22% and 24%" for fiscal 2027; same as line 181.
- GT capex "primarily related to the expansion of production capacity for certain products, particularly in North America and Western Europe". Consistent with line 17.
- Omterra: "The decision to change the company name to Omterra marks another milestone"; "Siemens Energy and Siemens Gamesa will be brought together under a single brand umbrella in the future"; outlook assumes special items for "the renaming of Siemens Energy to Omterra". Subsidiaries already renamed: "Siemens Energy Global GmbH & Co. KG (since November 18, 2026: Omterra Global GmbH & Co. KG)" and Siemens Energy Management GmbH "since November 20, 2026: Omterra Management GmbH". The listed parent is still Siemens Energy AG in this report; its Annual Shareholders' Meeting is February 2027 (compensation report section), the likely date for the AG's name change (my inference, not stated).

Touches: the-equipment-queue lines 5, 17, 96 to 122, 155 to 181, 275, 285 to 295, 306 to 360, 368 to 370, 382, 396, 407, 425 and power.ts lines 49, 108, 199 ("Siemens Energy"): **still right**. Lines 179 to 181, 342, 356, 360 figures: **confirmed** by the annual report; the source could cite it beside the 11 Nov release. Naming watch carries to February 2027; claim text is never reworded.

## 5. PJM 2029/30 base auction: WINDOW CLOSED; NO RESULTS (as scheduled)

Sources: PJM RPM page https://www.pjm.com/markets-and-operations/rpm (read 16 Dec): the 2029-2030 folder lists parameters, FRR list, existing resource list, credit calculator, MOPR values, winter CIRs and the transitional capability study; no results file. Auction schedule workbook, Last-Modified still 9 Nov 2026 (results 22 Dec 2026). PJM ELCC page (16 Dec): still only 29-30 files; no 2030/31 class ratings.
Touches: america-rations-the-plug lines 185 to 188 and 298 ("PJM's 2029/30 auction in December") and fold line 393: **still right**. solar-and-batteries and power.ts ELCC lines: unchanged.

## 6. FERC and the large-load dockets: NO ORDER ON ANY TIER

| Docket | Filed 10 to 16 Dec (titles read unless stated) |
|---|---|
| ER27-484 (ISO-NE) | Corporate Energy Buyers Association answer to the 4 Dec protests, 20261215-5346 |
| ER27-577, -578 (SPP) | Crusoe comments on both (20261210-5239, -5240); Type 3 (20261210-5035). EL26-68: nothing new |
| ER27-520 (PJM TOs) | Errata notice extending comment period, PECO (20261215-3013); Type 3 (20261211-5024) |
| ER27-526 (MISO) | MISO answer to the motion to consolidate and for paper hearing (20261214-5464); EEI (20261214-5419); Type 3; a public comment |
| ER27-517 (NYISO) | Comment deadline 14 Dec: protests by the Data Center Coalition (-5505), Vistra (-5497), EPSA et al. (-5421), Bayonne Energy Center (-5458), Public Interest Organizations (-5442); limited protests by NY PSC (-5487), CEBA (-5511), Voltus (-5514); comments by NVIDIA (-5504), Potomac Economics (-5475), LIPA, NYPA, City of New York, API, SEIA and others (all 20261214-). Not read |
| ER27-529 (NY transmission owners) | **Read p. 1 to 2.** 20261214-5309: amendment moving the TOs' Attachment LL effective date "from February 1, 2027 to April 1, 2027" for coordination with NYISO; "does not otherwise modify the November 16 Filing" |
| ER27-531, -532 | Svolgere, Type 3, ModsSys, NERC et al. comments (20261211-5073) |
| ER27-522 (PJM ride-through), ER27-527, ER27-559 | Out-of-time interventions only |
| ER26-3650 (MISO) | Service list update only; MISO's deficiency answer not yet filed |

Other primary items:
- **PJM reliability backstop under appeal (read, cover letter).** 20261210-5297: Maryland Office of People's Counsel, New Jersey Rate Counsel and DC People's Counsel petition the DC Circuit (No. 26-1352) for review of ER26-3380 and EL26-108; rehearing "was denied by operation of law" on 30 November 2026. East Kentucky Power Cooperative filed in the Sixth Circuit on 9 December (No. 26-4108; 20261211-0010, title only). Touches america-rations-the-plug lines 218 and 399: **still right**; optional "now under appeal" clause.
- **FERC open meeting 17 Dec (Sunshine notice 20261210-3081, read).** Item E-1: PJM, EL25-49-003 and -000, AD24-11-002 "Large Loads Co-Located at Generating Facilities", EL25-20-002, ER26-1479-001, ER26-1088-001 and -002. No large-load tier docket (ER27-) is on the agenda. The chapters do not quote co-location; watch only.
- NYISO line 88 ("the price cut from 1 June 2028") and ISO-NE line 89 ("awaits FERC"): **still right**.
- NERC: comments of the AI Infrastructure Association on NERC's petition for approval of standards for large loads (20261214-5164, title only). Line 174 still right; the petition docket was not traced.

## 7. Malaysia, Johor, Singapore: NOTHING THAT TOUCHES A LINE

- Dewan Rakyat Hansard DR-04122026 and DR-09122026 to DR-16122026: "File does not exist" (23-byte reply); not posted.
- Tenaga announcements: 10 Dec, "TNB, China's SGCC-CET Advance Collaboration To Modernise National Grid" (read): a memorandum of agreement with China Electric Power Equipment and Technology, a State Grid subsidiary, for "four technical projects" on grid modernisation; no figures, no data centres. Below the bar. Also 8 Dec Pantai substation fire. Nothing on data centre load.
- MIDA: 11 Dec (NIS 2026 business matching), 9 Dec (supplier access); not data centres.
- IMDA: 11 Dec robotics factsheet only. EMA media releases page renders by script (no list read). Energy Commission announcement page (st.gov.my/en/web/general/announcement) returned 404. A search found no December IMDA or EDB data centre call.
- the-queue-not-the-chip lines 62, 95, 201, 340, 348: unchanged and still right.

## 8. Solar and batteries: NOT LANDED
- PJM ELCC unchanged (item 5). EIA-860M due 23 Dec. Federal Register from 10 Dec: nothing on data centres, large loads or transformers beyond a FERC staff-attendance notice (2026-25207). solar-and-batteries and claims.ts lines 23 to 25 unchanged.

## 9. Other checks
- EDGAR 10 to 16 Dec: GE Vernova, Hubbell, Vertiv Form 4s only; Hubbell Form 144; Oncor S-4 (11 Dec, not read, likely a notes exchange); AEP Form 3; Sempra 8-K item 5.02. Eaton and Quanta nothing. No line touched.
- **S. 5653 lead looks wrong.** congress.gov API: S. 5653 is the "Bipartisan American Affordability and Jobs Act of 2026", latest action 30 September 2026, "Read twice and referred to the Committee on Energy and Natural Resources"; no law. The 10 Dec scout's lead (federal permitting law "signed 3 Dec") does not match this bill number. Drop the S. 5653 watch or find the right bill.

## Read and unread
- Read: ERCOT cover letter (3 pp.), Batch Zero report pp. 1 to 4, 8 to 9, 13, 23, release (all via Wayback); BLS API; Hitachi Energy page; Siemens Energy Annual Report 2026 (text search: backlog, book-to-bill, outlook, capex, Omterra, subsidiaries); PJM RPM and ELCC pages and workbook header; FERC Sunshine notice; DC Circuit petition cover letter; NYTO amendment pp. 1 to 2; TNB 10 Dec release; MIDA, IMDA lists; congress.gov S. 5653.
- Not reached: ercot.com and puc.texas.gov directly (403 to curl, WebFetch and the built-in browser); ERCOT's 15 Dec PUC presentation and proposed study schedule (no copy found); ERCOT Data Center State and Community Impact Report (not opened); PUC 17 Dec open meeting (tomorrow); EMA list; Energy Commission announcements (404); Hansard 4 and 9 to 16 Dec (not posted); all FERC comments listed as titles only.

## Recommended short list (if Tommy says go)
1. Equipment, fix in place: line 224 and fold line 388 to the revised September figures (477.8; 8.4 per cent; switchgear 412.1), read 16 December 2026. Or move to November (482.7, up 89 per cent, 5.9 per cent in a year): Tommy's choice.
2. Equipment, refresh: Hitachi Energy Ludvika to the 10 December 2026 update at lines 52, 260, 265 (redraw bars), 266, 394: high-voltage bushings 110 weeks, GOB+ 37. Keep the kill test; say the wait fell but is still over two years.
3. America, after the 17 Dec PUC meeting is readable: lines 68, 298, 368 to the audit result (234 of 252 loads, 155,555 MW, passed; 18, 11,237 MW, disqualified; study resumes January) and the PUC's word on approvals to energise. Do it in one pass with the PJM result on 22 Dec (lines 185 to 188, 298, 393).
4. Re-check next run: PUC 17 Dec and ERCOT's 15 Dec presentation (try Wayback again); FERC 17 Dec meeting (E-1 co-location); PJM results 22 Dec; EL26-68 answers 21 Dec; EIA-860M 23 Dec; Siemens Energy AG renaming (AGM February 2027); MISO deficiency answer (about 15 Jan); Hansard for December.
