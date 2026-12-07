# Scout A, 7 Dec 2026 (window 2 Dec to 7 Dec 2026)

Chapters: the-queue-not-the-chip (Johor and Singapore), america-rations-the-plug, the-equipment-queue, solar-and-batteries; Power page (src/data/power.ts) where it quotes them. Nothing below has been added to any piece. Line numbers are the live files in src/ on 7 Dec 2026.

Method. FERC eLibrary public API as in SCOUT-2DEC-A (AdvancedSearch by docket, filed 2 to 7 Dec; DownloadP8File with the `fileidLst` body, which still works); eLibrary had postings only to 4 Dec at the time of the search (5 and 6 Dec a weekend). Also a full-text search of FERC issuances 2 to 7 Dec for "large load", "co-located" and "data center". GE Vernova investor events page by curl: the Goldman Sachs transcript is posted at gevernova.com/sites/default/files/goldman-sachs-industrials-and-materials-conference-2026-ge-vernova-transcript.pdf (read in full, 3 Dec 2026). EDGAR submissions JSON (GE Vernova, Eaton, Hubbell, Vertiv, Quanta). Federal Register API (BIS from 2 Dec). BLS public API v1 for the two PPI series, and the BLS release schedule. Hitachi Energy component page and PJM ELCC and RPM pages by curl (with Last-Modified headers on the 2029/2030 files). Dewan Rakyat Hansard PDFs (2 and 3 Dec read by text search; 27 Nov, 4 Dec and 7 Dec not posted, the server returns an HTML page). TNB announcements and MIDA media release pages by curl. ercot.com and puc.texas.gov (including the Interchange) returned 403. Search engines for leads only.

## Headline

1. **GE Vernova at Goldman Sachs, 3 Dec 2026 (company transcript, read in full).** Gas: 15 to 20 GW of new contracts in the fourth quarter; "north of 130 gigawatts" contracted by the end of 2026; "at least 150 gigawatts on contract by the end of next year", about two thirds firm backlog; "we'll be sold out through '32 by the end of next year"; customers pay "on average 20% of the Gas contract 6 years before delivery". Grid: Trench is "the only 765 kV bushing factory in the country", and Prolec customers were "requiring Trench bushings". Nothing in my four chapters is made wrong. The gas figures bear on building-your-own-power and power.ts (Scout B's chapter). (Item 1)
2. **BLS producer prices (found now; released 13 Nov, after the piece's 7 Nov reading).** Transformer index: September revised from 475.1 to 478.3; October 483.9 (preliminary), about 90 per cent above 2020. Year to September is now 8.6 per cent, not "nearly 8". the-equipment-queue line 224, chart 220 and fold 388 are slightly stale. (Item 4)
3. **ISO New England's large-load comments closed 4 Dec.** The six New England states (NESCOE) support the filing; consumer advocates protest only the transmission owners' cost recovery agreement. ISO-NE's own testimony says a load cut above $250/MWh "can expect to consume system energy in 99% of hours". No FERC order on any tier. Nothing made wrong; one possible addition in america-rations-the-plug line 106. (Item 2)
4. **Tenaga and Google MoU, 30 Nov 2026** (missed by the 2 Dec scout): they will study on-site and off-grid power for Google's future data centres in Malaysia. A second example for the-queue-not-the-chip line 223; nothing made wrong. (Item 3)
5. Hitachi Energy Ludvika page unchanged since 16 Nov. PJM: nothing new before the 9 Dec auction; no 2030/31 ELCC ratings. ERCOT: 403. (Items 4 and 5)

## 1. GE Vernova, Goldman Sachs Industrials and Materials Conference: LANDED (transcript read in full)

Source: GE Vernova, transcript, 3 December 2026, 08:00 EST, Scott Strazik (CEO) with Joe Ritchie (Goldman Sachs), pp. 1 to 7. https://www.gevernova.com/sites/default/files/goldman-sachs-industrials-and-materials-conference-2026-ge-vernova-transcript.pdf . No 8-K filed: GE Vernova's EDGAR filings in the window are two Form 4s (2 Dec).

What it says:
- Gas orders: "At October earnings, we talked about doing at least 13 gigawatts of new contracts in the fourth quarter. Sitting here today, we'll do somewhere between 15 and 20 gigawatts" (p. 1).
- Backlog: "at least $250 billion" by the end of 2027, from "$197 billion backlog" at the end of the third quarter (p. 2).
- Gigawatts: "at least 150 gigawatts on contract by the end of next year ... at least 90 gigawatts of that will be in backlog"; "directionally two-thirds ... in backlog and one-third ... in our slot reservation agreements" (p. 2). The end of 2026: "north of 130 gigawatts of backlog or contracted gas by the end of the year" (p. 3).
- Slots: "we're sitting here selling a number of slots for really '30 and '31 and multiple slots into '32 ... we'll be sold out through '32 by the end of next year" (p. 4). "customers paying on average 20% of the Gas contract 6 years before delivery is a lot" (p. 4).
- Capacity: "80% of what we believe needs to be added into the supply chain will be installed" by the end of 2027, then "6 to 12 months" to full output; the 30 GW by 2030 plan stands; "no new cranes, no new concrete ... add machines, but not new factories" (pp. 4 to 5).
- SoftBank: "a little bit less than 8 gigawatts in contracted demand ... all for one project site in Ohio"; more than 50 per cent of the contract cash collected; shipments ramp in "'28 and '29" (p. 3).
- Electrification: the fourth quarter will be its largest orders quarter of 2026; orders price index "up high single digits for the year" (p. 1); HVDC backlog "north of $10 billion" (p. 5).
- Trench: close expected "in the second half of 2027"; "the only 765 kV bushing factory in the country that we're acquiring"; "many customers were requiring Trench bushings into their transformers, to which Prolec wasn't buying from Trench" (p. 5).
- Prolec: factory investment "to materially increase output in '28" (p. 2).
- Strazik also says "the permitting bill getting signed today" (p. 1). See item 6.

Touches:
- the-equipment-queue line 269 ("GE Vernova agreed to pay about $9.0bn for Trench ... 'vertically integrating an existing supplier'") and fold line 394 ("closing expected late 2027"): both still right; "second half of 2027" agrees. **Possible addition** if Tommy wants it: the CEO's own reason, that transformer customers specified Trench bushings and Trench has "the only 765 kV bushing factory in the country". That supports the "parts are binding" hypothesis. It is a CEO's spoken claim, so it would need to be attributed.
- the-equipment-queue lines 122, 277, 295, 358 (Electrification backlog $42.2bn at 30 Sep, book-to-bill about 1.4): no new figure, so nothing made wrong. The "high single digits" orders price index is spoken, with no number; it is below the bar for line 277.
- solar-and-batteries line 33 ("the gas turbine makers selling places for 2032"): still right ("multiple slots into '32").
- **For Scout B (building-your-own-power) and power.ts, not my chapters:** power.ts lines 135, 189, 227 and 263 ("a slot sold ... ships in 2032"): still right. Line 168 (contracted GW at 30 Sep, "in years of its 20 GW a year output"): no new quarter-end figure. claims.ts line 280 watch ("at least 130 GW expected at 31 December 2026"): restated as "north of 130"; the new guide is at least 150 GW at the end of 2027. claims.ts line 191 (breaks if "GE Vernova announces a new heavy-duty turbine factory"): reinforced, "not new factories".

## 2. FERC and the large-load dockets: COMMENTS LANDED; NO ORDER ON ANY TIER

### ISO New England, ER27-484: comment deadline 4 Dec passed (filings read in part)
| Filer | Accession | Position (read) |
|---|---|---|
| New England States Committee on Electricity (NESCOE), for the six states | 20261204-5193 | "supports the Filing" (p. 2). Notes NEPOOL backed it except the transmission owners' Large Load Cost Recovery Agreement (Attachment V), which NEPOOL did not join (p. 1 fn. 3) |
| Massachusetts Attorney General and other consumer advocates | 20261204-5233 | Partial protest, of the cost recovery agreement only: asks FERC to "reject the PTO AC proposed cost allocation framework" (conclusion) |
| Conservation Law Foundation and other public interest groups | 20261204-5234 | Protest; but calls the $250/MWh re-dispatch price for non-firm loads "just and reasonable" (section heading and pp. 17 to 18); asks for protections on data centres over 20 MW |
| Maine Office of the Public Advocate | 20261204-5066 | Partial protest; says the $250/MWh cut and "Bring Your Own New Capacity" give "no meaningful relief" from energy price rises (p. 7) |
| EEI, Plus Power, Comity, Base Power | 20261204-5184, -5228, -5089, 20261203-5018 | Comments (not read beyond the first pages) |

The useful primary is ISO-NE's own testimony, which the CLF protest quotes: Dennis Cakert, Testimony on behalf of ISO New England, ER27-484-000, in the 13 Nov filing (accession 20261113-5007), pp. 16 to 17 (read): "ISO-NE's Real-Time Hub LMP exceeded $250/MWh in 1% of intervals from January 2021 to February 2026 ... a Large Load Transmission Customer receiving Interim Contract Demand Service and/or Non-Firm Contract Demand Service on behalf of a Large Load can expect to consume system energy in 99% of hours." It says historical results are "not necessarily indicative of future outcomes" and that the price is "implementable by June 1, 2028" (p. 17).

Touches (america-rations-the-plug):
- Line 89 (ISO New England, "Filed 13 November 2026; awaits FERC"): still right.
- Line 106 ("MISO says past prices would have left its non-firm service running in more than 95% of hours. SPP's $25 cap is far tighter"): nothing wrong. **Possible addition:** ISO New England's own testimony puts it at 99% of hours, because its hub price passed $250/MWh in 1% of intervals from January 2021 to February 2026. That would sit with MISO's figure.
- power.ts line 74 ("Cut-first tiers state no hours either"): still true. ISO-NE gives an expectation from past prices, not a guaranteed number of hours, as MISO does.
- Fold line 370 (ISO-NE tier described): nothing made wrong.

### Other dockets, 2 to 4 Dec
- SPP ER27-559, -577, -578; EL26-68: interventions, plus comments by Persistence Analytics (2 Dec), Base Power (3 Dec) and Svolgere Group (4 Dec, ER27-577). No SPP answer and no FERC notice. Comments due 5 Jan 2027 and EL26-68 answers 21 Dec, unchanged.
- PJM ER27-520 (transmission owners): amendment filed 4 Dec, accession 20261204-5136 (transmittal read). It restores two omitted Schedule 12 subsections on a "Generator Reliability Reinforcement Fee" and asks FERC to keep the 15 January 2027 comment date. Below the bar; no line touched.
- PJM ER27-522 (ride-through), ER27-531; MISO ER27-526, ER27-527 (GRITS); NYISO ER27-517; CAISO ER27-532: interventions and Base Power comments only.
- FERC issuances 2 to 4 Dec on large loads: two notices on transmission owner companion dockets (ER27-512 and -523, extension granted, 20261204-3068; ER27-499 to -501, extension denied, 20261204-3066). Not read; no tier order.
- Line 298 watch ("FERC's orders on the new tiers, asked for early in 2027") and claims.ts line 264: unchanged.

## 3. Malaysia, Johor, Singapore: ONE ITEM (Tenaga and Google, 30 Nov); nothing in the window from the Energy Commission, MIDA, BIS, EMA or IMDA

### Tenaga and Google MoU, 30 Nov 2026: LANDED (read)
Source: TNB announcement, "TNB and Google Partner to Power Malaysia's Digital Future with Clean Energy and AI", 30/11/2026. https://www.tnb.com.my/announcements/tnb-and-google-partner-to-power-malaysias-digital-future-with-clean-energy . Dated two days before the window, after the 2 Dec scout's search, which did not list it.
- A memorandum of understanding. "TNB aims to develop new off-site renewable energy generation capacity through Malaysia's Corporate Renewable Energy Supply Scheme (CRESS) to meet Google's growing clean energy requirements."
- "TNB and Google will also evaluate power generation solutions located within or adjacent to potential future Google facilities in Malaysia, including on-site and off-grid configurations."
- No megawatts, no site and no date are given.

Touches (the-queue-not-the-chip):
- Line 223 ("Even the way round runs through Tenaga. On 7 August 2026 ... TNB GenCo signed a memorandum with DayOne to study up to 1.5 gigawatts of on-site power"): nothing made wrong. **Possible addition:** a second, larger-name example. On 30 November 2026 Tenaga signed a memorandum with Google to study on-site and off-grid power for Google's future Malaysian data centres. It is a study, with no size, so it is weaker than the DayOne line.

### Dewan Rakyat, 2 and 3 Dec 2026 (read by text search)
- 2 Dec, pp. 30 to 34 (DR-02122026.pdf): a question on a second electricity company. The deputy energy minister says the amended Electricity Supply Act provides for a market operator (p. 31). Bill protection for 2027 is still under study (p. 32). Nothing on data centres, Johor or chips.
- 3 Dec: no mention of data centres, Tenaga, chips or GPUs.
- 27 Nov, 4 Dec, 7 Dec: not posted.

### Not landed
- Tenaga: no announcement 2 to 7 Dec (the list runs to 30 Nov). The September 2026 series (6.11 GW, 1,493 MW, about 24 per cent) stands.
- MIDA: the only media release in the window is 1 Dec (Miyoshi Oil & Fat, Johor), not data centres. Energy Commission: press page 404.
- BIS: Federal Register from 2 Dec has three BIS documents, none on chips (two Russian airline denial orders; a polysilicon tariff notice, see item 6). No FAQ or amendment to 91 FR 74970 was found.
- Singapore EDB, IMDA, EMA, MDDI: nothing dated in the window was found by search. The Digital Infrastructure Bill (line 85) has no new step found.

## 4. Equipment queue: ONE ITEM (BLS prices, found now); Hitachi page unchanged; no filings

### BLS producer price indexes: October released 13 Nov; September revised (read via BLS API, 7 Dec)
Source: BLS series PCU335311335311 and PCU335313335313 (api.bls.gov v1, read 7 Dec 2026). The October PPI release was 13 November 2026 (USDL 26-1687); the November release is due 15 December 2026.

| Series | Piece (read 7 Nov) | Now (read 7 Dec) |
|---|---|---|
| Transformers, Sep 2026 | 475.1 (P) | 478.291 (P), revised |
| Transformers, Oct 2026 | n/a | 483.910 (P) |
| Transformers, Oct 2026 vs 2020 average 255.3 | 86% (Sep) | 89.5% (Oct); 87.3% (Sep, revised) |
| Transformers, year to Sep | "nearly 8 per cent" (475.1 / 440.55) | 8.6% (478.291 / 440.55) |
| Transformers, year to Oct | n/a | 5.6% (483.910 / 458.356; Oct 2025 was a jump) |
| Switchgear, Sep 2026 | 412.2 | 412.180 |
| Switchgear, Oct 2026 | n/a | 413.606 (P), 88.8% above 219.1 |

Touches (the-equipment-queue):
- Line 224: "By September 2026 it was 475.1, 86 per cent higher ... in the year to September 2026 nearly 8 per cent." Now stale. Either re-date to October (483.9, about 90 per cent higher; but the year to October is only 5.6 per cent, because October 2025 jumped), or keep September at the revised 478.3, 87 per cent higher, up 8.6 per cent in a year. The point (no flattening) holds either way.
- Chart line 220 aria-label and points ("186 in September 2026, up 86 per cent"; switchgear "188, up 88 per cent") and figcaption line 222 ("read 7 November 2026; September 2026 is preliminary"); fold line 388 ("September 2026 475.1"). The switchgear figure is unchanged at 412.2.
- Line 277 ("Transformer prices are rising faster than in 2023 and 2024"): still right on either reading.
- power.ts: no line quotes the PPI.

### Hitachi Energy component page: UNCHANGED
https://www.hitachienergy.com/us/en/products-and-solutions/insulation-and-components/transformer-insulation-components/delivery-times-for-transformer-components , read 7 Dec 2026. Ludvika still "Updated as of Nov 16, 2026" with the same figures as the 2 Dec refresh (GSBK 135, ARF 245 to 420 130, ARF 550 135, GSA 42, GOH 50, GOB+ 38, GOE 25, tap changers 10 to 22). Lines 52, 260, 265, 266 and 394 stay right. Kill test line 269 not met.

### Not landed
- EDGAR, 1 to 7 Dec: GE Vernova two Form 4s; Eaton none; Hubbell an 8-K (4 Dec, 0001193125-26-488507) on a management change, with no lead-time or backlog figure; Vertiv a Form 4 and a Form 144; Quanta none.
- Siemens Energy annual report due 10 Dec; nothing earlier.

## 5. Solar and batteries: NOT LANDED

- PJM ELCC page, 7 Dec: newest class ratings file is still "29-30-bra-elcc-class-ratings.pdf"; no 2030/31 file. solar-and-batteries lines 155, 166, 168 and claims.ts lines 23 to 25: unchanged.
- PJM RPM 2029/2030 page: no file changed in the window (Last-Modified: FRR list 13 Nov; transitional capability study 11 Nov; planning parameters report 3 Sep). The auction opens 9 Dec. america-rations-the-plug lines 185, 187 ("held in December 2026, has a cap of 337.83") and 298 stay right.
- Federal Register, 7 Dec: "Notice of Clarifications to the Harmonized Tariff Schedule ... Proclamation 11052" (91 FR 79933, doc 2026-24712; abstract read). It sets HTS headings for the 6 August 2026 polysilicon tariffs. The solar piece does not mention polysilicon or tariffs; below the bar on its own.
- EIA: nothing due (860M on 23 Dec).

## 6. Leads, not primary yet
- **Federal permitting law, "Bipartisan American Affordability and Jobs Act" (S. 5653), reported signed on 3 Dec 2026.** GE Vernova's CEO said it was being signed that day (transcript p. 1); Axios, Al Jazeera and S&P Global report the signing. The enrolled text is not yet on govinfo (only the introduced version, BILLS-119s5653is), and congress.gov and whitehouse.gov return 403. CRS Insight IN12746 (updated 9 Nov 2026, read) says Section 2101 would let FERC use its backstop siting power across most of the country, not just in DOE corridors (ERCOT exempt), and would repeal DOE's power to designate corridors. Lines of 230 kV or more would qualify, and owners would have to file cost allocation with FERC. No piece mentions federal siting or corridors (america-rations-the-plug line 47 says only that "the upgrades are steel, copper and factory slots"). If Tommy wants it, it belongs with "build the upgrades", but only once the enacted text is read.
- ERCOT: the 10 Dec audit and Batch Zero report cannot be checked (403). A Foley note says a new standard interconnection agreement is "open for comment" (undated in the result). Lead only.

## Read and unread
- Read: GE Vernova Goldman transcript (full); ISO-NE Cakert testimony pp. 16 to 17; NESCOE comments pp. 1 to 3; MA AG protest (summary and conclusion); CLF protest pp. 17 to 18; Maine OPA p. 7; PECO/PJM TOs amendment transmittal (full); Hubbell 8-K; TNB Google release; Hansard 2 and 3 Dec (text search, passages read); Hitachi Energy page; PJM ELCC and RPM pages; BLS API; CRS IN12746; FR 2026-24712 abstract.
- Not read: EEI, Plus Power, Comity, Base Power and Persistence Analytics comments; Svolgere comments on ER27-577; FERC notices 20261204-3066 and -3068; ercot.com; puc.texas.gov; the enacted S. 5653.

## For the update round (if Tommy says go)
1. Equipment: refresh the PPI (line 224, chart 220, caption 222, fold 388) to the revised September or to October 2026; take care with the year-on-year figure (8.6 per cent to September, 5.6 per cent to October).
2. America: optional, one clause in line 106 from ISO-NE's testimony (99 per cent of hours at a $250/MWh cut, from 2021 to 2026 prices).
3. Johor: optional, Tenaga and Google's 30 Nov memorandum beside the DayOne line 223.
4. Equipment: optional, the CEO's reason for Trench (customers specified its bushings; "the only 765 kV bushing factory in the country") at line 269, attributed.
5. Scout B / power.ts: GE Vernova's "sold out through '32 by the end of next year" and "at least 150 GW" by end 2027; nothing in power.ts made wrong.
6. Watch: PJM 2029/30 auction (opens 9 Dec); Siemens Energy annual report and ERCOT audit (10 Dec); BLS November PPI (15 Dec); EL26-68 answers (21 Dec); EIA 860M (23 Dec); S. 5653 enrolled text; SPP comments (5 Jan); MISO GRITS and PJM TO comments (15 Jan); PJM 2030/31 ELCC ratings.
