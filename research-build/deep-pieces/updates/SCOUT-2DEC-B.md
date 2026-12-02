# Scout B, 2 Dec 2026 (window 28 Nov to 2 Dec 2026)

Chapters: building-your-own-power, nuclear-for-ai, microreactors, and the Power page (src/data/power.ts) where it quotes them. Nothing in src/ was edited. Line numbers are the live files at commit f2ba5de.

Method. Federal Register API (NRC, DOE, EPA and FERC documents published 27 Nov to 1 Dec; the public inspection list for 2 Dec; docket NRC-2025-0379; term search "microreactor"), full texts from govinfo.gov and public-inspection.federalregister.gov PDFs (federalregister.gov HTML pages now return a CAPTCHA wall to scripts, so I used the API and govinfo only). regulations.gov API for docket NRC-2025-0379. SEC EDGAR submissions JSON for 25 companies (Constellation, Talen, Vistra, NextEra, Oklo, Centrus, X-energy, NuScale, BWXT, Standard Nuclear, GE Vernova, Bloom, Solaris, Caterpillar, Williams, ASP Isotopes, Howmet, Kinder Morgan, Entergy, Duke, ProPetro, Energy Transfer, Fermi, Nano Nuclear, EQT), filings dated 26 Nov onward. Company newsrooms by curl: Holtec (WordPress API), X-energy, BWXT, GE Vernova, Wärtsilä, Mitsubishi Heavy, Westinghouse, Centrus, NextEra, energy.gov, Savannah River Site. Web searches as leads only. nrc.gov (news, ADAMS) returned 403 again and was not read; reginfo.gov did not respond; opg.com, radiantnuclear.com and inl.gov returned 403.

## Headline

A quiet window. Two primary finds touch live text, one outside-window miss is flagged, and Part 57 did not land.

1. **Holtec, 30 Nov 2026: Palisades fuel loading is complete, the head is on, and the plant is in Mode 5 (cold shutdown). Still no restart date.** Nuclear-for-ai line 106 ("loading stopped") and the Power page's three "no date since fuel loading stopped" lines are now stale. (Item 2)
2. **Savannah River Site, 1 Dec 2026: H Canyon is ready to start the HALEU process, aiming at "up to 22.8 metric tons" recovered from used fuel.** It bears on the government-stock figure (about 21.2 t by 2028) in both nuclear pieces; whether it is inside or on top of that figure is not knowable from the release. (Item 3)
3. **Outside the window, missed by the 28 Nov scouts: Texas resumed data centre permitting around 13 Nov 2026 (press only; primary NOT READ).** Building-your-own-power line 215 ("has paused the issuance of all permits") is likely out of date. (Item 6)

Part 57: NOT LANDED. A company filing (Nano Nuclear 10-K, 30 Nov) now says the final rule "is expected ... in 1Q 2027".

## 1. NRC Part 57 microreactor final rule: NOT LANDED

- Federal Register API, docket NRC-2025-0379, newest first: only the proposed rule (91 FR 23628, doc 2026-08550, 1 May 2026) and its correction (C1-2026-08550, 15 May 2026).
- Every NRC document published 27 Nov to 1 Dec (7 in all) was checked; none is Part 57. The public inspection list for 2 Dec has three NRC items (an advisory panel charter, a Duke licence transfer, a Blue Energy docketing notice); none is Part 57. Term search "microreactor" on public inspection: 0 results. No public inspection items yet for 3 or 4 Dec at 07:46 UTC on 2 Dec.
- regulations.gov, NRC-2025-0379: newest document still posted 25 Jun 2026 (comment-extension email). No final rule.
- New, company source only: **Nano Nuclear Energy Form 10-K for the year to 30 Sep 2026, filed 30 Nov 2026** (accession 0001493152-26-054644, https://www.sec.gov/Archives/edgar/data/1923891/000149315226054644/form10-k.htm), Business, regulatory pathways section: "The NRC has released a draft rule in 10 CFR Part 57 that provides an expedited pathway for low-consequence reactors focused on rapid high-volume deployment. 10 CFR Part 57 is expected to be provided as a final rule in 1Q 2027". This is the company's expectation, not an NRC schedule. Page number not given in the HTML filing.
- Touches: microreactors line 183 ("an NRC final rule for microreactors, proposed in May 2026 ... would open the private lane") and power.ts line 1083 ("proposed in May 2026 ... but is not final") stay right. No edit needed. Recheck in the next round; the 1Q 2027 line can sit in the HANDOVER as a watch date, not in the piece.

## 2. Palisades: LANDED (primary), fuel loading complete, Mode 5, no date

Source: Holtec International release "With Its Core Loaded and Reactor Head Installed, Palisades Enters Mode 5 - a Major Milestone Toward Historic Restart", dated Covert Township, Michigan, 30 November 2026. https://holtecinternational.com/hh-41-26/ (read in full through the site's WordPress API, post dated 2026-11-30T08:50).

Verbatim:
- "successfully completing nuclear fuel loading, reassembling the reactor head, and entering Mode 5 (Cold Shutdown) at the Palisades Nuclear Power Plant."
- "All 204 fuel assemblies now loaded into the Palisades reactor"; "completed placement and full tensioning of the reactor vessel head."
- Next phase: "completion of remaining work activities and comprehensive testing and verification of reactor control and safety systems ... gradually increasing reactor coolant system temperature and pressure to normal operating conditions, achieving initial reactor criticality, synchronizing the generator to the electrical grid, and advancing through power ascension."
- "Upon its return to service, Palisades will become America's 95th operating commercial nuclear reactor".
- **No restart, criticality or grid date is given anywhere in the release.**

Background, before the window (not new): Holtec's 21 Oct 2026 release "Holtec's Engineering and Manufacturing Prowess Delivers Breakthrough Fuel Assembly Recovery at Palisades" (https://holtecinternational.com/hh-41-24/, title read, body not read). The 28 Nov scout flagged that "loading stopped" might need "and resumed"; this release settles it.

Touches nuclear-for-ai:
- **Line 106, stale:** "Loading fuel began on 30 August 2026. Then a fuel assembly tilted about 30 degrees after it was placed, and loading stopped. Holtec has given no new restart date." Should say, in substance: loading began 30 August, stopped after an assembly tilted, then resumed, and on 30 November Holtec said all 204 assemblies were in, the head was on and the plant was in cold shutdown; it still gives no restart date.
- **Table line 321, "Date given" column:** "None since fuel loading stopped (21 September 2026)" should read along the lines of "None; fuel loaded and in cold shutdown (30 November 2026)".
- **Chart line 113 to 116 and the ladder chart line 252:** title "Palisades won its approvals first and still has no date" stays right. The ladder label "no date since September 2026" stays literally true (no date has been given since), but a fact-checker may prefer "no date given".
- **Line 98 to 100 ("why is Palisades late?"), line 270 ("a second restart stalling as Palisades has"), line 299 ("held back by reactor work"):** still right; Palisades has no date and the reactor work set the pace. Fuel in the core is progress, not a date.
- **Line 108 and watch line 264 (March 2027 contract deadline):** unchanged; the next steps listed (heat-up, criticality, grid sync, power ascension) all still lie ahead of a 1 March 2027 deadline (my reading, no Holtec date).
- **Line 42 and the capacity factor figures ("94 reactors"):** Holtec's "95th operating" counts Palisades on top of a 94 that excludes it, while the piece's 94 is the EIA's count that includes Palisades and Crane as out of service. Different bases; do not swap the piece's number.

Touches power.ts (restart card):
- Line 804 basis: "Palisades, further along, has no date since its fuel loading stopped."
- Line 842 basis: "(Palisades has none since fuel loading stopped)."
- Line 860 weakness: "Only three restarts exist, and Palisades has no date since fuel loading stopped."
- All three should drop "since fuel loading stopped" (e.g. "Palisades, with its fuel loaded, still has no date"). The "no date" part stays right.

Claim: does not break. The test is two of three restarts on the grid by 31 Dec 2029.

Quality bar: primary, dated, and it corrects a stale sentence. A small fix in place, not new content.

## 3. Savannah River Site HALEU (H Canyon): LANDED (primary), fact-check flag

Source: Savannah River Site (DOE Savannah River Operations Office and Savannah River Nuclear Solutions), "SRS clears key milestone toward producing HALEU for next-generation reactors", published 1 December 2026 (page metadata 2026-12-01T16:45Z). https://public.srs.gov/2026/12/srs-clears-key-milestone-toward-producing-haleu-for-next-generation-reactors/

Verbatim:
- SRS "is ready to begin chemical and mechanical preparations for operations in H Canyon, a critical milestone to produce high-assay low-enriched uranium (HALEU)".
- "SRS will recover uranium from used nuclear fuel stored in L Basin ... and produce up to 22.8 metric tons of HALEU".
- "the recovered uranium will be blended with natural uranium to produce HALEU suitable for transfer to commercial industry partners".
- "During this fiscal year, which began Oct. 1, the H Canyon team is preparing to begin first-cycle operations." "This is the first system in what will be a multiyear effort to produce HALEU."
- It builds on "the February decision by DOE's Office of Environmental Management (EM) to restart uranium recovery operations at H Canyon".
- No delivery dates by year.

Touches:
- **Microreactors line 123:** the government's HALEU is "recovered from the spent fuel of an old Idaho test reactor and blended down from surplus highly enriched uranium. The DOE told GAO it expects to provide about 21.2 tonnes by 2028." SRS is a further source by a different route (recovery from used fuel in L Basin). Whether the 22.8 t is already inside GAO's 21.2 t (2028) and 23.4 t (2030) figures, or on top of them, **the release does not say**, and I did not re-read GAO-26-107385 to check. Do not add it to the chart total by guesswork. The chart (line 128) and figures note (line 211) stand until a fact-check settles it.
- **Nuclear-for-ai line 205** ("Its own stock should reach about 21 tonnes by 2028") and **power.ts line 1014** ("its own stock reaches about 21.2 tonnes by 2028"): same flag.
- Claims: no effect. "Up to 22.8 t" over a "multiyear effort" that has not started first-cycle operations does not change either piece's HALEU test.
- Quality bar: primary, but a readiness step, not production. Worth one clause only if the GAO question is settled.

## 4. Other nuclear and microreactor items

### 4a. BWXT and Natura Resources, 1 Dec 2026: LANDED (company release), optional
- Joint release, PR Newswire, "Natura Resources Signs Contract with BWXT to Process HALEU Fuel for MSR-1 Reactor", Abilene, Texas, 1 Dec 2026: https://www.prnewswire.com/news-releases/natura-resources-signs-contract-with-bwxt-to-process-haleu-fuel-for-msr-1-reactor-302953635.html (read). It is not on BWXT's own news page, and BWXT filed no 8-K.
- "Subject to the successful execution of a HALEU lease agreement with the U.S. Department of Energy (DOE), the HALEU material will be obtained through DOE's HALEU Availability Program". BWXT "will convert and fabricate DOE-supplied HALEU into the fuel form specified for Natura's MSR-1". No quantity, value or schedule.
- Touches microreactors table line 145 (round 2: "Abilene Christian University with Natura Resources ... a molten-salt research reactor"): stands. It confirms the round 2 allocation is still conditional on a lease not yet signed, which supports line 140 ("All allocations are conditional"). No edit needed.

### 4b. Blue Energy BWRX-300, Port of Victoria, Texas: docketed (primary), minor
- NRC notice, public inspection 1 Dec, for publication 2 Dec 2026, doc 2026-24422, docket 50-620 / NRC-2026-4654 (PDF read): "accepted for review and docketed the first part of a phased construction permit (CP) application, including a Limited Work Authorization (LWA) request ... dated September 15, 2026 ... for a single-unit BWRX-300 plant to be located in Victoria County, Texas." "This action became effective on November 13, 2026."
- Touches nuclear-for-ai line 187 ("none of the commercial designs will send power to an American grid before 2030"): supports it; a docketing is years from power. No edit.

### 4c. Holtec Pioneer 1 and 2 (SMR-300 at Palisades): repeat notice, no new fact
- 91 FR 77491, 1 Dec 2026, doc 2026-24350, dockets 50-616 and 50-617: "the fourth of four consecutive weekly notifications" of Part 2 of a construction permit application "received on September 30, 2026". Not new evidence; not in either piece.

### 4d. Kewaunee licence termination plan (30 Nov): supports a line, no edit
- 91 FR 77222, doc 2026-24217: Kewaunee Solutions (EnergySolutions) amendment application of 30 Jun 2026 "would incorporate the Kewaunee Power Station License Termination Plan". A closed reactor heading to unrestricted release, not restart. Consistent with nuclear-for-ai line 73 ("Apart from the three, no closed American reactor has a restart application at the NRC").

### 4e. X-energy 8-K, 1 Dec 2026 (Items 5.02, 7.01): board appointment only
- https://www.sec.gov/Archives/edgar/data/2088896/000208889626000008/xe-20261130.htm . Carlos F. Aguilar appointed a director on 30 Nov. Nothing on Long Mott, fuel or dates. No touch.

### 4f. ASP Isotopes 8-K and 425, 1 Dec 2026: no uranium content
- https://www.sec.gov/Archives/edgar/data/1921865/000119312526483013/aspi-20261201.htm . Renergen management appointments and an executive pay programme. No mention of uranium or enrichment. Nuclear-for-ai line 214 ("had still not applied its technology to uranium-235", 15 Oct) stands.

### 4g. NOT LANDED (28 Nov to 2 Dec)
- **Crane / Constellation:** no 8-K or other non-insider SEC filing; nothing in the window on its newsroom; no NRC Federal Register notice. "Second half of 2027" and the 4 Mar 2027 NRC target stand.
- **Talen, Vistra, NextEra (Duane Arnold):** insider forms only (Talen 4, Vistra 1). NextEra's newsroom's latest is an FPL item of 23 Nov. Nothing touches a sentence.
- **Oklo:** 13 insider forms, no 8-K. Groves reached criticality in August and DOE later cleared its final operations hold point (press, before the window). Not in the window.
- **Centrus:** no filing. Investor Day is 7 Dec. Piketon lease (DOE target 31 Dec 2026): not found.
- **TerraPower, Kairos, Westinghouse (eVinci), OPG Darlington:** nothing found in the window. TerraPower's newsroom shows nothing after 31 Aug; Westinghouse's latest is 9 Nov; OPG's site returned 403 (NOT READ). Lead only, before the window: Bechtel left the Kemmerer 1 EPC role in September 2026 and TerraPower says 2030 completion and 2031 commercial operation are unaffected (press: ANS, Power Engineering). The piece says Kemmerer 1 "targets 2030" (line 214) and the ladder chart says 2030. If TerraPower's own words are "construction completion in 2030 and commercial operation by 2031", that bears on the HALEU test (Kemmerer 1 is the reactor that could break it by end 2030). **Primary not read; fact-check against a TerraPower release before any change.**
- **DOE HALEU allocations, reactor pilot programme:** energy.gov press releases in the window are a Florida coal 202(c) order (30 Nov) and Corpus Christi LNG exports (1 Dec). No fourth HALEU round, no new criticality.
- **Standard Nuclear (DSA approvals), Radiant (Kaleidos fuel load), Orano:** no 8-K from Standard Nuclear; Radiant's site 403; Orano's news page nothing in window. Microreactors lines 132, 158 and 183 stand.
- **BWXT:** releases in the window are the medical business sale (1 Dec) and, just before, Westinghouse Canada AP1000 qualification contracts (23 Nov). No TRISO capacity news.
- **First AI-funded extended uprate at the NRC:** not in the 30 Nov biweekly amendment notice or any other NRC notice in the window.

## 5. Building your own power: nothing primary in the window

- **GE Vernova:** no 8-K; newsroom in the window has only a 1 Dec community event. Its CEO speaks at the Goldman Sachs conference on 3 Dec (after the window): watch for any update to "at least 130 GW" by year end.
- **Siemens Energy:** press page did not render; no ADR filing. NOT READ.
- **Mitsubishi Heavy:** 1 Dec items are its integrated "MHI REPORT 2026" and an industrial award. The report was NOT READ; it may repeat the 6 Nov gas turbine backlog but is unlikely to be new.
- **Caterpillar, Bloom Energy, Solaris, ProPetro:** insider forms only (Solaris filed a Form 4/A). No new primary. Bloom's 5 Nov NTT DATA 900 MW deal is before the window and outside the piece.
- **Wärtsilä:** 1 Dec release is a 100 MW engine plant in Sabah, Malaysia, for grid demand, not a data centre. 25 Nov and earlier: nothing for US data centres since the 5 Oct order the piece cites. Line 159 stands.
- **Williams (Socrates North), Kinder Morgan, Energy Transfer, Entergy, Duke:** no filing touching the piece. Duke's 8-K of 30 Nov is a Duke Energy Indiana rate plan (US$431m over four steps from October 2027); not in the piece. Watch: Louisiana PSC vote on Entergy's second Hyperion agreement, "set for December 2026" (line 223); not yet held.
- **xAI / SpaceX Southaven:** nothing primary in the window. Leads (press, before the window): Mississippi's Permit Board upheld the 41-turbine permit after a 9 to 10 Nov hearing; the federal NAACP Clean Air Act case continues after the 30 Oct ruling. Court docket (N.D. Miss.) not read; CourtListener API needs credentials. The piece cites only the Earthjustice release of 30 Oct (line 343), which stands.
- **EPA:** nothing in the window on stationary turbines or data centres.
- **EIA:** 860M next release 23 Dec; Electric Power Monthly not due. Nothing.

## 6. Outside the window, missed earlier: Texas permit pause appears lifted (press only, primary NOT READ)

- Texas Tribune, 17 Nov 2026 (https://www.texastribune.org/2026/11/17/tceq-environmental-data-center-permits-resume/): TCEQ "received notice on Friday from Abbott's office" that ERCOT had finished its information gathering; TCEQ spokesperson: "The agency has resumed its normal permit review process". "Friday" is most likely 13 Nov. Other press says TCEQ then issued a major air permit for a gas-powered data centre at Starbase. The governor's original letter to TCEQ is at https://gov.texas.gov/uploads/files/press/TCEQ_Data_Center.pdf (not read this round). **I found no published resumption letter or TCEQ notice; primary NOT READ.**
- Touches building-your-own-power:
  - **Line 215:** "the state's air regulator wrote on 19 October 2026 that it 'has paused the issuance of all permits' ... So the permit is a clock of its own: quick on an old coal site, open-ended in Texas." If confirmed, the pause ended in mid-November after about two months, and "open-ended in Texas" is no longer right as a present-tense statement.
  - **Line 258 watch list:** "whether the Texas permit pause ends." If confirmed, it has.
  - Press also says the governor-elect pledged to keep approvals paused until new laws pass; that is a statement of intent, not a rule, and should not go in.
- Action: trace to a TCEQ or governor's office document before any edit. This is a fact likely wrong in the live text, so it is worth the trace.

## Recommended for Tommy (short list)

1. **Palisades (item 2):** fix nuclear-for-ai line 106 and table line 321, and power.ts lines 804, 842 and 860, in place: fuel is loaded and the plant is in cold shutdown (Holtec, 30 Nov); still no restart date. Small, primary, no claim effect.
2. **Texas permits (item 6):** trace the mid-November resumption to a TCEQ or governor document, then fix building-your-own-power line 215 and the line 258 watch item.
3. **Fact-check only:** whether SRS's "up to 22.8 t" of HALEU sits inside GAO's 21.2 t (by 2028) figure (item 3), and TerraPower's own wording on Kemmerer 1 (2030 construction, 2031 operation?) after Bechtel's exit (item 4g).
4. **Recheck next round:** Part 57 (Nano Nuclear now says 1Q 2027), GE Vernova at Goldman Sachs (3 Dec), Centrus Investor Day (7 Dec), the Louisiana PSC Hyperion vote (December), the Piketon lease (31 Dec), Kaleidos fuel load, Standard Nuclear's DSA approvals, and EIA 860M (23 Dec).
