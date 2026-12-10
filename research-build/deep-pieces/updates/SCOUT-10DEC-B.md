# Scout B, 10 Dec 2026 (window 7 Dec to 10 Dec 2026)

Chapters: building-your-own-power, nuclear-for-ai, microreactors, and the Power page (src/data/power.ts) where it quotes them. Nothing in src/ was edited. Line numbers are the live files at commit 0433bfc (building-your-own-power and microreactors `updated: 2026-11-28`, nuclear-for-ai `updated: 2026-12-02`).

Method. Same as SCOUT-7DEC-B. Federal Register API (NRC, DOE including FERC, and EPA documents published 7 to 9 Dec; the current public inspection list for 10 and 11 Dec), with the NRC biweekly notice (2026-24880) and the NRC Sunshine Act notice (2026-25258) read in full. SEC EDGAR submissions JSON for Centrus and 26 others (Constellation, Talen, Vistra, NextEra, Oklo, Nano Nuclear, NuScale, BWXT, GE Vernova, Bloom, Solaris, Caterpillar, Williams, ASP Isotopes, Kinder Morgan, Entergy, Duke, Energy Transfer, EQT, ProPetro, Fermi, X-energy, Howmet, T1 Energy, Power Solutions, Dominion), non-insider filings dated 7 Dec onward. Centrus 8-K of 7 Dec read in full: the cover, exhibit 99.2 (press release) and exhibit 99.1 (95-slide investor presentation, text layer read in full; slides 22, 37, 57 and 58 also checked as images). Newsrooms by curl: Holtec, TerraPower, X-energy, NuScale, Bloom, BWXT, Centrus, energy.gov (newsroom, HALEU Availability Program page, HALEU allocation page), gov.texas.gov/news, tceq.texas.gov, lpsc.louisiana.gov. govinfo public-law feed and BILLS-119s5653 packages. Web searches as leads only. Not reachable: interchange.puc.texas.gov (Cloudflare 403), ercot.com (403), nrc.gov (403), congress.gov (403); GE Vernova, Oklo and Kairos newsrooms load their lists by script (no dates in the page), so EDGAR stood in for them.

Time note: run on 10 Dec at about 12:50 MYT, which is the night of 9 Dec in the US. ERCOT's report to the PUC (due 10 Dec) may not have been filed yet.

## Headline

1. **Centrus Investor Day, 7 Dec (8-K, slides and release): the buildout is pulled forward to "96 cascades by 2033" from 2046, first full cascade still 2029, and the existing Piketon buildings "can host approximately 3.5 million SWU per year".** This makes one caption in nuclear-for-ai stale: **line 232** (and the chart's aria-label, **line 231**) says Centrus "publishes no SWU figure". Nothing about HALEU in the chapters is made wrong: no HALEU tonnage, no lease news, no new DOE order, no firm customer named. (Item 1)
2. **Texas TCEQ: primary STILL NOT READ.** tceq.texas.gov is still the cyber-incident holding page; no resumption notice from TCEQ or the governor. None of the CHANGES-2DEC edits applies yet. (Item 2)
3. **Texas Advanced Nuclear Development Fund, 9 Dec (governor's release): up to $116 million to Dow for Long Mott.** Optional only; nothing made wrong. (Item 3)

Part 57: NOT LANDED (no Commission meeting set to 18 Jan 2027). Palisades, Crane, Kemmerer, X-energy, Oklo, Radiant, Kairos: nothing new primary. GE Vernova, Bloom: no filing. Louisiana PSC Hyperion vote: no evidence held. S. 5653: no enrolled text or public law on govinfo yet.

## 1. Centrus Investor Day, 7 Dec 2026: LANDED (8-K), one stale caption

Source: Centrus Energy Corp., 8-K dated 7 December 2026, Items 7.01 and 9.01, accession 0001628280-26-077542. https://www.sec.gov/Archives/edgar/data/1065059/000162828026077542/ (cover leu-20261207.htm; exhibit 99.1 ex991_investordaypresent.htm, 95 slides; exhibit 99.2 ex992_12072026finalpress.htm). Read 10 Dec. Furnished, not filed; all forward-looking.

What it says (verbatim, slide numbers as printed):
- Release headline: "Centrus Accelerates Uranium Enrichment Buildout, Targets Deployment of Cascades 13 Years Ahead of Schedule"; "targeting a deployment of its potential 96 cascades by 2033, 13 years ahead of prior conceptual estimates". "Deployment of 96 cascades is subject to additional investments".
- Slide 58 (image checked): "Same plant, same 96 cascades. Centrus pulled in its buildout from 2046 to 2033." Cumulative cascades on the accelerated line: 8 (2029), 26 (2030), 50 (2031), 74 (2032), 96 (2033). Footnotes: "Potential buildout"; acceleration "expected to be achieved primarily through continuous improvement, process efficiencies, digital tools, and AI".
- Slide 37 (image checked): "Existing process buildings can host approximately 3.5 million SWU per year", footnote "Any combination of LEU, LEU+ or HALEU"; "Current facility capable of holding 96 cascades"; "EIS completed to expand to 7 million SWU per year"; "Demonstration cascade: 16 AC-100M centrifuges"; "Program output to date: >2MT HALEU UF6".
- Slide 27: "First full cascade of centrifuges expected to come online in 2029 in Piketon, Ohio". Slide 57 (image checked): "Centrus Today: Building now; production 2029"; "construction started Nov 2026; ~150 on site". Slide 61: "2029 First production targeted".
- Slide 53: manufacturing ramp to 250 centrifuges a month, "250/month = ~1M SWU of new capacity added per year", that rate "Planned for 2031". Glossary: "Cascade Group of 120 centrifuges".
- Slide 12 and 22: "Committed $5.4 billion backlog", footnote "Certain contingencies remain"; "85% LEU makeup of $5.4B backlog". Slide 23: "~2MT HALEU UF6 produced for DOE since 2023".
- Slide 72: DOE award "$900 million, up to $1.07 billion" with all options, paid on milestones; "Q4 2026: First milestone reached".
- Slide 65, 2027 milestones: Q2 "Submission of the Safety Analysis Report to NRC for HALEU Transportation Package"; Q4 "Cascade 1 manufacturing complete (Oak Ridge, TN)".
- Release: 2026 revenue guidance raised to $500 million to $550 million (from $450 million to $500 million); capital deployment $500 million to $650 million (from $350 million to $500 million).
- Not in the deck or release (searched the full text): any HALEU tonnes a year figure, the Piketon lease or its extension, any new DOE HALEU order, any named HALEU customer or tonnage.

Touches:
- **nuclear-for-ai line 232** (figcaption): "Centrus starts new capacity at Piketon in 2029 and publishes no SWU figure, so it is not shown." **Now stale**: Centrus has published about 3.5 million SWU a year for the existing buildings (96 cascades), targeted by 2033. The same wording sits in the chart's **aria-label, line 231** ("Centrus's Piketon expansion starts in 2029 with no capacity figure published"). Fix options: (a) change the caption to say Centrus targets up to about 3.5 million SWU a year (96 cascades, any mix of LEU and HALEU) by 2033, subject to investment, and leave it off the chart because it is a target, not a schedule tied to financing; or (b) add a Centrus bar (3.5m SWU, 2029 to 2033). (a) is the smaller edit and keeps the chart's honesty. Chart title ("most replacements arrive in the 2030s") stands either way.
- **nuclear-for-ai line 235** ("The replacements arrive slowly. Urenco ... Orano ..."): not wrong; a writer could add Centrus's 96-cascade target as one dated clause if (b) is taken.
- **nuclear-for-ai lines 201, 203, 332** (16 machines; 1,900 kg by mid-June 2026; first new capacity 2029; 12 tonnes a year build-out): all stand. 2029 is confirmed. The deck neither repeats nor changes the 12 tonnes a year. Its ">2MT HALEU UF6" is a later cumulative than the dated 1,900 kg; no edit needed.
- **nuclear-for-ai line 262** (longer Piketon lease by 31 December 2026) and **line 268** (12 tonne build-out contracted with firm customers would "move me"): nothing new. The backlog is still $5.4bn with "certain contingencies", 85 per cent LEU. Neither event has happened.
- **microreactors lines 102, 106, 185** (sixteen centrifuges, 1,900 kg by mid-June, $900 million mainly builds capacity, one tonne by July 2032): stand. The "up to $1.07 billion with options" is consistent with the options already noted (line 332 "two options of 5 tonnes").
- **microreactors line 108 and nuclear-for-ai line 241** (only one HALEU package approved, not yet manufactured): stand. Centrus's own HALEU package SAR goes to the NRC in Q2 2027, a future item for the watch list only.
- **microreactors HALEU chart (lines 126 to 129, 211), power.ts lines 1013, 1014, 1026**: stand. Nothing on HALEU tonnage or the 21.2 t government figure.
- **claims.ts**: no change (microreactors watch item "Centrus HALEU volumes" still has no volume).
- Quality bar: company primary, dated, but a target "subject to additional investments". Fix the caption; do not build a new claim on it.

## 2. Texas TCEQ data-centre permits: primary NOT READ (no CHANGES-2DEC edit applies)

- tceq.texas.gov (read 10 Dec): unchanged holding page: "TCEQ is working closely with the Texas Cyber Command and the Texas Department of Information Resources in response to a cyber incident ... Core functions, including investigations and permit review, continue." Contact PDFs still dated 4 Dec 2026. /news/releases returns 404.
- gov.texas.gov/news (first page, read 10 Dec): no data-centre or TCEQ post.
- ERCOT and PUC (docket 59142): both 403. Press (leads only; DCD, CBS Austin, News 4 San Antonio, Blockspace) repeats the mid-November resumption and says ERCOT's full report goes to the PUC on 10 Dec with discussion at the PUC's 17 Dec open meeting. Not read at primary.
- Public Citizen, "Summary: Data Center Permits Issued by TCEQ After 9/21/2026" (citizen.org PDF, 4 pages): an advocacy summary saying TCEQ kept processing data-centre permits during the pause. Not primary; not used.
- Live lines unchanged: building-your-own-power **line 215** ("open-ended in Texas"), **line 258** ("whether the Texas permit pause ends"), power.ts **line 436** ("Texas paused such permits for data-centre infrastructure on 19 October 2026"). They stay fair for their dates until a primary is read.
- Next primary chance: ERCOT's report in PUC docket 59142 (10 Dec) and the PUC's 17 Dec open meeting; TCEQ's permit records when its systems return.

## 3. Texas Advanced Nuclear Development Fund, 9 Dec: LANDED (governor's release), optional

Source: Office of the Texas Governor, "Governor Abbott Announces Up To $345 Million In Advanced Nuclear Awards", 9 December 2026. https://gov.texas.gov/news/post/governor-abbott-announces-up-to-345-million-in-advanced-nuclear-awards (read 10 Dec).
- "grants of up to $345 million have been extended to 14 projects in the first round". Construction programme (needs a "docketed" NRC application): "Up to $116 million to The Dow Chemical Company in Calhoun County for the Long Mott Generating Station"; up to $110 million to Blue Energy and Brother 1 (Port of Victoria); up to $50 million to Fermi America for Project Matador.
- Smaller grants include up to $7,873,700 to Antares for "a microreactor deployment at Joint Base San Antonio", up to $7,873,700 to Deployable Energy at the Port of Corpus Christi, up to $7,873,700 to Aalo for a reactor factory, and up to $6,307,533 to General Matter "for early development of a Texas Uranium Enrichment Facility".
- Touches: nothing made wrong. Long Mott sits in the nuclear-for-ai gate chart (**line 208**, dated "at 7 November 2026"); a state grant is money, not a gate. Antares at a military base fits microreactors' claim that the first units serve military and government sites (claim, **line 192**); it is a grant for a planned deployment, not power delivered. Not recommended unless those sections are being touched anyway.

## 4. Nuclear and microreactors: other checks

### 4a. NRC Part 57: NOT LANDED
- Federal Register, NRC, 7 to 9 Dec (16 documents) and public inspection for 10 and 11 Dec: regulatory guides, information collections, Vallecitos EA, Prairie Island and Brunswick licence renewals, a licensing board, two Sunshine notices. None is Part 57.
- NRC Sunshine Act notice (2026-25258, publication 11 Dec, read in full): weeks of 14 Dec to 18 Jan list only the 15 Dec EEO briefing; "no meetings scheduled" otherwise. No Part 57 affirmation.
- Microreactors **line 183** and power.ts **line 1083** ("not final") stand.

### 4b. NRC biweekly notice, 8 Dec (2026-24880): nothing
- Read in full. Amendments for Palo Verde, Braidwood and Byron, Hatch, Davis-Besse, Salem and Hope Creek, Susquehanna, Browns Ferry: technical specification changes (TSTF-596 and others). No power uprate, no Palisades, Crane or Duane Arnold item. Nuclear-for-ai uprate lines stand.

### 4c. Palisades, Crane, Duane Arnold: nothing
- Holtec newsroom newest is still 30 Nov (Mode 5, already in the live text). Constellation 8-K, 9 Dec (0001868275-26-000125): Item 5.02 only (Daniel Eggers to President and COO from 1 Jan 2027). No Talen or Vistra filing. Nuclear-for-ai lines 106 to 116 and power.ts lines 804, 842, 860 stand.

### 4d. TerraPower, X-energy, Oklo, Kairos, Radiant, NuScale, BWXT, ASP Isotopes: no touch
- TerraPower newsroom newest 31 Aug 2026. X-energy 8-K, 9 Dec (0002088896-26-000012): Item 5.02, a director (Mr. Aguilar) resigned, "not the result of any disagreement". X-energy newsroom newest 3 Dec (UK pipeline, before window). No Oklo, NuScale or Nano Nuclear filing; NuScale newsroom newest 4 Dec. BWXT newsroom: 9 Dec soil-sampling report (Peterborough, Canada); no touch.
- ASP Isotopes Rule 425, 8 Dec (0001477932-26-007467): transcript of a 7 Dec webinar about Renergen (helium) and the ENDRA merger; the word "uranium" does not appear. Nuclear-for-ai line 212 stands.
- DOE: no fourth HALEU allocation round (HALEU Availability Program page lists the allocation process at 23 July 2026). energy.gov newsroom 7 to 9 Dec: National Petroleum Council gas-storage reports (7 Dec) and a $3 billion conditional loan to Hawaiian Electric (9 Dec). Nothing on reactor pilot criticalities or microreactors in the window. The Project UPRISE fact sheet shown on the newsroom is dated 27 October 2026 (not new).

## 5. Building your own power: other checks

- GE Vernova, Bloom, Caterpillar, Solaris, Williams, Kinder Morgan, Entergy, Duke, Energy Transfer, Howmet: no non-insider filing since 7 Dec. Bloom newsroom newest 25 Nov. Fermi 8-K, 7 Dec: Item 5.02 (new COO, Carlos Aguilar, from 9 Dec). ProPetro and Power Solutions 8-Ks, 7 Dec: Item 5.02 only. No touch.
- EPA, 7 Dec (91 FR 79918, 2026-24778): proposed "Additional Reconsideration" of oil and gas sector NSPS and emissions guidelines. Not the turbine standard or data-centre air permits; touches nothing in lines 207 to 215.
- Louisiana PSC Hyperion vote (**line 223**, "Its vote is set for December 2026"): no evidence it has been held (LPSC home page read; press search finds nothing after August). Line stands.
- S. 5653 (permitting law, reported signed 3 Dec in SCOUT-7DEC-A): govinfo has only the introduced text (BILLS-119s5653is); no enrolled text and no matching public law in the govinfo public-law feed (newest listed P.L. 119-151). Not read. Belongs to Scout A's chapters in any case.
- Dominion 8-K, 9 Dec: South Carolina settlement on the NextEra combination. Out of scope.

## Not landed yet (7 to 10 Dec)

- Texas TCEQ resumption primary (TCEQ site still down; governor silent); ERCOT's report in PUC docket 59142 (10 Dec, unreachable) and the PUC's 17 Dec meeting.
- NRC Part 57 final rule (no Commission meeting set to 18 Jan 2027).
- Centrus Piketon lease extension (aim 31 Dec) and any HALEU tonnage or firm HALEU customer.
- Palisades restart or grid date; TerraPower's own wording on Kemmerer 1.
- Louisiana PSC Hyperion vote (December).
- S. 5653 enrolled text; GE Vernova year-end results (January); EIA 860M (23 Dec); fourth DOE HALEU round; Standard Nuclear DOE approvals; Kaleidos fuel load.

## Recommended for Tommy (short list)

1. **Fix one stale caption (item 1):** nuclear-for-ai line 232 and the aria-label on line 231 say Centrus "publishes no SWU figure". Since 7 Dec it targets 96 cascades, about 3.5 million SWU a year in its existing buildings, by 2033, "subject to additional investments" (8-K, 0001628280-26-077542). Smallest fix: reword the caption to say that and why it is left off the chart. Needs a fact-check and Tommy's OK.
2. **No other fix.** Nothing else in the window makes a live sentence wrong in the three chapters or power.ts. The HALEU lines (2029 start, 12 t a year, 1 t by 2032, 21.2 t by 2028) all stand.
3. **Texas (item 2):** still waiting on a primary. Recheck docket 59142 and the PUC's 17 Dec meeting.
4. **Optional, low priority:** the Texas grant to Long Mott (up to $116 million) and Antares at Joint Base San Antonio (item 3). Neither changes a mechanism; skip unless the gate chart or microreactor buyers section is being redone.
