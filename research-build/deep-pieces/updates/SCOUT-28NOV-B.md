# Scout B, 28 Nov 2026 (window 17 to 28 Nov 2026)

Chapters: the-queue-not-the-chip, nuclear-for-ai, microreactors, and the Power page's reactor cards (src/data/power.ts).
Method: Federal Register API (NRC and DOE documents published 17 to 27 Nov, the public inspection list for 30 Nov, term searches), full texts from govinfo.gov, regulations.gov docket API (NRC-2025-0379), SEC EDGAR submissions API and filed documents, TNB's own investor-relations PDFs (tnb.com.my), energy.gov newsroom. Web searches as leads only. nrc.gov returned 403 again and was not read. Nothing in the repo was edited except this file.

## Headline

Three real finds, two of them large for the Johor chapter:

1. **BIS interim final rule, 19 Nov 2026 (91 FR 74970): a US licence is now needed to export advanced AI chips to Malaysia and Singapore, and remote access by Chinese-headquartered firms through overseas data centres is now controlled.** It makes two sentences in the-queue-not-the-chip wrong as they stand (lines 174 and 353), and it bears on the chip limb of the thesis. (Item 6)
2. **Tenaga 3QFY2026 analyst briefing, 27 Nov 2026: September 2026 data centre draw 1,493 MW against 6.11 GW "completed" (restated).** That is about 24 per cent, the next point on the piece's series and chart. (Item 3)
3. **Oklo's 8-K, 17 Nov 2026, files the Centrus HALEU Supply Agreement (dated 11 Nov).** It confirms the quantities are redacted. It adds new facts: take-or-pay for 2029 to 2031, US$35m of prepayments and a term to 2039. (Item 5a)

Part 57 did NOT land. The 50.43(f) rule took effect as published.

## 1. NRC Part 57 microreactor final rule: NOT LANDED

- Federal Register API, docket NRC-2025-0379: still only the proposed rule (91 FR 23628, 1 May 2026) and its correction (91 FR 27870, 15 May 2026). The 26 Oct 50.43(f) rule also lists that docket.
- Every NRC document published 17 to 27 Nov (20 in all) was checked, and none is Part 57. The public inspection list (filed for 30 Nov) has only NRC Sunshine Act, biweekly licence and Nine Mile Point notices.
- regulations.gov, docket NRC-2025-0379: the newest document was posted 25 Jun 2026 (comment-extension emails). There is no final rule.
- The 23 Nov EO 14300 deadline (press only) has passed with no publication.
- Microreactors line 182 ("an NRC final rule for microreactors, proposed in May 2026 ...") and power.ts line 1083 ("proposed in May 2026 ... but is not final") remain right.

## 2. NRC 50.43(f) rule: CONFIRMED, effective 25 Nov 2026, no delay

- API record for 91 FR 67195 (doc 2026-21801): `effective_on` 2026-11-25, DATES: "This final rule is effective on November 25, 2026.", `corrections: []`. No delay or correction notice in the window.
- New companion document: **Interim Staff Guidance DANU-ISG-2026-02, "NRC Application Pathway for Reactor Designs Previously Authorized by U.S. Department of Energy or Department of War"**, 91 FR 75567, 23 Nov 2026, doc 2026-23753, docket NRC-2026-0760, "effective on November 23, 2026". https://www.federalregister.gov/documents/2026/11/23/2026-23753/interim-staff-guidance-nrc-application-pathway-for-reactor-designs-previously-authorized-by-us . It gives "a roadmap to NRC requirements ... to support streamlined NRC reviews" for designs with prior DOE or DoW authorisations.
- Touches: none of the live text directly, since neither piece names 50.43(f). It is background for the microreactors "private lane" line 182. It does not clear the bar on its own.

## 3. Tenaga Nasional 3QFY2026: LANDED (primary)

Source: TNB, "Analyst Briefing 3QFY2026", dated 27 November 2026. https://www.tnb.com.my/assets/quarterly_results/Analyst_Briefing_-_3QFY2026.pdf (linked from tnb.com.my/suppliers-investors-media-relations/financial-info). I read slides 3, 4 and 9 as rendered images, not only the text layer. The unaudited results PDF (Financial_Unaudited_Results_-_3QFY2026.pdf) is a scan with no text layer, and I did not read it. Press (minichart.com.sg, 27 Nov) reports Q3 profit attributable of RM864.0m. That is not needed for any sentence.

**Slide 3, "Load Utilisation (MW)":** Sep'25 710, Dec'25 850, Mar'26 1,054, Jun'26 1,256, **Sep'26 1,493** (+237 on the quarter). Data centre energy consumption was 7.3 TWh in 9MFY2026 against 3.1 TWh in 9MFY2025 ("132.9%", "2.4x"). Data centres are 6.8 per cent of sales.

**Slide 4, "DC projects with executed ESA as at September 2026":**
- **Completed\*: 55 projects, 6.11GW.**
- Under construction: 14 projects, 2.23GW.
- ESA signed: 4 projects, 1.36GW.
- Total as at September 2026: 73 projects, 9.70GW.
- "Actual Load Utilisation 1,493MW for September 2026".
- "YTD Progress: 8 ESAs signed with a total capacity of ~2.2GW" (the June deck said 5 ESAs, ~0.9GW).
- Total DC projects approved: 117 projects, ~23.5GW, with "Balance 13.8GW @ 44 projects at various stages including 17 approved as 'self-generation'".
- The footnote reads "\*Restated numbers".

**Arithmetic (mine):** 1,493 / 6,110 is about 24.4%. Against all 9.70 GW it is about 15.4%.

**Definition caution.** The June deck labelled the base "In System @ June 2026, 42 projects @ 5.65GW" (35 completed before FY2026 plus 7 in FY2026). September says "Completed\*" with 55 projects and "Restated numbers". The project count jumped by 13 while GW rose only 0.46. So the September base is restated and may not be like-for-like with "in system". The piece already flags a similar break for December 2025 ("in operation"). A fact-check should decide whether the September point goes in the same series with a note.

**Lines it touches in the-queue-not-the-chip:**
- Line 15 and line 96 ("In June 2026 ... 5.65 gigawatts ... drew 1.26"; "At June 2026, 42 data centre projects were 'in system' ..."): there is now a newer quarter.
- Line 94 ("in June 2026 Malaysia's data centres drew about 22 per cent").
- Line 117 (share crept from about 17 to about 22 per cent). It now reads about 24 per cent at September on the restated base. That is still well under the 40 per cent test.
- Chart at lines 100 to 114 and figcaption 114 ("latest 28 August 2026"). The bar chart at 141/155 uses June.
- Evidence table at lines 328 to 335: a September 2026 row (1,493 MW; 6.11 GW completed, 55 projects, restated; about 24%; Tenaga briefing 27 November 2026). The September 2025 row "not given" can stay.
- Line 339 (June pipeline 8.35 GW across 61 projects; Johor "5.6GW out of 8.3GW"). The September deck has **no Johor split** on slide 4. I found no "Johor" anywhere in the deck text.
- Line 194 ("Of the 117 data centres Malaysia has approved, 27 will take their power that way"). TNB's slide says "17 approved as 'self-generation'" within the 44-project balance. The counts differ (27 against 17, different scopes). Flag for fact-check; do not reconcile by guesswork.
- Claim: does not break. The test is June 2027 at 40%, and September is about 24%.

**Also on the deck (slide 9, and the October 2026 investor deck slide 17): "~7.3GW Plant retirement by 2030"** (638 MW 2027, 2,200 MW 2029, 4,440 MW 2030). Line 205 says "Tenaga is retiring 6.6 gigawatts of its own power stations by 2030 ... according to grid operator data reported by The Edge." Tenaga's own decks give about 7.3 GW. That is not new in the window (it was already in the October deck the piece cites), but it is a fact to check and fix in place.

Peak demand on slide 25: "22,014" MW "Recorded on 6 Aug 2026", which matches line 196.

## 4. Malaysia Energy Commission / government, Singapore EMA/IMDA: NOTHING PRIMARY

- **Written parliamentary reply, 13 Nov 2026 (press only, The Star, https://www.thestar.com.my/news/nation/2026/11/13/11-data-centre-projects-approved-as-of-october-nine-already-operational-says-digital-ministry).** The Digital Ministry answered Onn Abu Bakar (Batu Pahat). The reply says the National Energy Council "had allocated 4,272MW for data centre power supply until 2030". It repeats 1,370 MW actual against 2,346 MW contracted (August). The "11 projects approved" refers to Kuala Lumpur only.
  - The 4,272 MW figure is not in the piece. It is a ration number that would sit beside line 194 (the spare-margin rule).
  - **I could not find the primary written answer** (parlimen.gov.my not reached). Lead only. It needs the Dewan Rakyat written reply before use.
- A search lead says a 26 Nov written answer moved the "21% of demand" data centre share from 2030 to 2050. That is a single secondary site, and I did not verify it. The piece does not use the 21% figure.
- Energy Commission data centre framework (30% renewables, "user-pays" pricing): press reports of drafting only (The Edge, Oct 2026). No published Energy Commission paper found.
- Singapore: no new IMDA/EDB call or EMA release found. The DC-CFA2 allocation of 21 Aug 2026 is the latest, and the next call is "18 to 24 months" away.
- From the TNB deck (slide 6), not in the window as an event: EMA's conditional approval of Sembcorp as importer for the Vietnam-Malaysia-Singapore 1.3 GW corridor. Not relevant to any sentence.

## 5. Nuclear companies and DOE

### 5a. Oklo 8-K, Item 1.01, filed 17 Nov 2026: LANDED (primary), the filed Centrus contract
- 8-K: https://www.sec.gov/Archives/edgar/data/1849056/000184905626000055/oklo-20261111.htm . Exhibit 10.1 (redacted): https://www.sec.gov/Archives/edgar/data/1849056/000184905626000055/redacted-oklohaleusupply.htm
- Verbatim from the 8-K:
  - "On November 11, 2026, Oklo Power SODI LLC ... entered into a HALEU Supply Agreement ... with Centrus Energy Corp."
  - "Oklo has committed, subject to certain conditions, to purchase specified quantities of enrichment services for deliveries during 2029 through 2031 on a take-or-pay basis."
  - "two prepayments to Centrus in an aggregate amount of $35 million, with one prepayment due on a specified date and the other upon Centrus achieving a specified commercial milestone."
  - Oklo has "rights to suspend prepayments not yet due or terminate the agreement in specified circumstances relating to Centrus's development milestones".
  - The agreement "continues until the later of December 31, 2039".
  - "This Fuel Supply Agreement is separate from the HALEU supply agreement entered into with Centrus on September 30, 2026, in connection with ... Meta".
- Exhibit: "Table 1: Firm Commitment Years, 2029-2031", with columns LEU (SWU), HALEU (SWU) and kgU (EUP), and **every quantity redacted ("\*\*\*")**. The 19.75% product is enriched from LEU at 4.95%. The recital says Customer agrees to buy SWU "that Supplier would provide should it succeed in deploying the Enrichment Facility". The Minimum Purchase Obligation "is on a take-or-pay basis and is an absolute and unconditional obligation of Customer". A shortfall is paid as liquidated damages at the highest unit price that year.
- Touches nuclear-for-ai:
  - Line 219 ("On 12 November 2026 Oklo announced definitive contracts ... publishing no tonnage. Deliveries are scheduled to begin in 2029"): stays right. The filed contract confirms the tonnage is redacted. It adds a signing date (11 Nov) and "take-or-pay" for 2029 to 2031.
  - Watch-list line 265 ("How much of its 12 tonnes a year is contracted, since Oklo published no tonnage"): right. The redaction is now the primary proof.
  - Line 269 ("Centrus contracting its 12 tonne a year build-out with firm customers"): Oklo is now a firm, take-or-pay customer for 2029 to 2031. The volume is still unpublished, so it remains a partial match.
  - The Oklo "Where later evidence bears on it" line: "definitive multi-year contracts" stays right. A fact-checker may add "take-or-pay, 2029 to 2031" if Tommy wants.
- Quality bar: primary, and it hardens the 17 Nov update. A small fact add, not new content.

### 5b. Centrus 8-K, 24 Nov 2026 (Item 7.01): Investor Day on 7 Dec 2026 at Piketon
https://www.sec.gov/Archives/edgar/data/1065059/000162828026075756/centrusenergytohostinves.htm . This is an announcement only. **Watch 7 Dec**: presentation materials may give Piketon capacity, HALEU contract volumes or the DOE lease. Nuclear-for-ai watch list: "the longer Piketon lease the Energy Department says it will work to agree by 31 December 2026". No Piketon lease found in the window.

### 5c. Standard Nuclear 8-K, 23 Nov 2026 (Item 8.01): DSAs submitted for both plants
https://www.sec.gov/Archives/edgar/data/2086716/000162828026075381/pr_dsa-submissionx11x23x20.htm
- "submitted the DSA for SN-TN on November 6, 2026 ... and submitted the DSA for SN-ID on November 12, 2026. Both submissions remain subject to review and approval by DOE."
- "Securing DSA approval would ... position the Company to fulfill existing 2027 fuel production orders."
- No February 2027 date restated here, and there is no DOE approval.
- Microreactors line 131 (targeting DOE approval February 2027) and line 182 (DOE approving the two plants) stand. NOT LANDED: the approval.

### 5d. Orano draft EIS, 25 Nov 2026: possible fact issue in microreactors line 105
- 91 FR 76279, doc 2026-24019, docket NRC-2026-2906, comments by 11 Jan 2027: https://www.federalregister.gov/documents/2026/11/25/2026-24019/orano-enrichment-usa-llc-uranium-enrichment-facility-draft-environmental-impact-statement . Full text read via govinfo.
- It says: "The facility would be authorized to produce uranium enriched up to 10 percent by weight in the isotope uranium-235".
- Microreactors line 105 says "Orano ... has applied to enrich up to 8 per cent in Tennessee". The NRC's own notices conflict:
  - The 12 Aug 2026 receipt notice (91 FR 52088, doc 2026-16372) says "a maximum of 8-weight percent uranium-235".
  - The 11 Jun 2026 scoping notice (91 FR 35584) and this 25 Nov draft EIS say up to 10 weight percent.
- **Fact-check needed:** both numbers are "far below 19.75", so the point of the sentence survives either way. Nuclear-for-ai uses Orano only for SWU (4 million, early 2030s), which is unaffected.

### 5e. General Matter, 27 Nov 2026: NRC EIS scoping for Paducah enrichment plant
- 91 FR 76798, doc 2026-24127, docket 70-7040 / NRC-2026-5446: https://www.federalregister.gov/documents/2026/11/27/2026-24127/general-matter-inc-general-matter-paducah-enrichment-facility-notice-of-intent-to-conduct-scoping
- Licence application dated 27 Sep 2026, accepted for review 29 Oct 2026, on 107 acres leased from DOE at Paducah. No enrichment level or capacity in the notice. Comments by 28 Dec 2026.
- Microreactors line 105 ("General Matter aims to enrich by the end of the decade") stands. This is an optional clause only, and it does not clear the bar.

### 5f. Radiant fuel packing facility, 23 Nov 2026: EA and FONSI
- 91 FR 75569, doc 2026-23754, docket 70-07045: https://www.federalregister.gov/documents/2026/11/23/2026-23754/radiant-industries-inc-special-nuclear-materials-license-application-for-a-fuel-packing-facility
- An NRC special nuclear material licence for an Oak Ridge facility to receive TRISO and package "TRISO compacts into monoliths" for Kaleidos. The licence is not yet granted.
- Kaleidos at power: NOT LANDED. There is no report of fuel load or criticality. Microreactors line 157 ("has not yet run at power ... A readiness review comes before any fuel is loaded") and power.ts line 1062 stand.

### 5g. Long Mott construction permit (9 Nov, published 12 Nov; before the window, worth noting)
- 91 FR 72925, doc 2026-23029: "Construction Permit No. CPAR-3 was issued on November 9" (immediately effective).
- The nuclear-for-ai illustration (line 209) is captioned "at 7 November 2026" and says "NRC safety review finished October 2026, not yet built". That is true at its stated date. An optional refresh would read "construction permit 9 November 2026". The 17 Nov scout saw this only through the X-energy 10-Q.

### 5h. NOT LANDED (window 17 to 28 Nov)
- **Crane:** no Constellation 8-K (only Form 144s), no NRC Federal Register notice, no new primary. "Second half of 2027" rests on the 31 Mar 2026 FERC waiver request. power.ts line 805 already cites it, so the 17 Nov flag is closed. NRC target decision 4 Mar 2027 unchanged.
- **Palisades:** no Holtec SEC filing since the 25 Sep RW. There is no primary on a restart date. Press (Michigan Public, 22 Oct) says Holtec retrieved the tilted assembly and loading could resume. That is before the window and press only. Line 105 ("loading stopped. Holtec has given no new restart date") is still literally true on the restart date. A fact-checker may want to check whether "loading stopped" needs "and resumed" from a Holtec release.
- **Duane Arnold:** nothing new. The 27 Oct DOE fact sheet says "$1.9 billion in financing to NextEra", which is consistent with power.ts line 811's "up to about US$3,100" per kW.
- **TerraPower, Kairos, X-energy, NuScale, BWXT:** no 8-K or release in the window touching a sentence. BWXT, NuScale and X-energy filed only Forms 4, 144 and 13G.
- **ASP Isotopes:** a DEF 14A (24 Nov) and a 425 (20 Nov), not read. The 10-Q of 16 Nov was covered last round. There is no uranium-235 enrichment.
- **DOE HALEU allocation round 4:** none found. The microreactors three-round table stands.
- **DOE reactor pilot programme:** nothing new in the window. The DOE fact sheet (25 Jul 2026) lists four criticalities by 4 July (Antares 4 Jun, Valar 18 Jun, Deployable Energy 30 Jun, Aalo 4 Jul). That matches nuclear-for-ai line 217 and microreactors line 12.
- **Piketon lease (DOE target 31 Dec 2026):** not found.
- **First AI-funded extended uprate filed at the NRC:** not found in the Federal Register.

## 6. BIS rule on chips for Malaysia and Singapore: LANDED (primary), touches the-queue-not-the-chip

"Addressing Remote Access to Advanced Semiconductors", interim final rule, BIS, **91 FR 74970 to 74999, 19 Nov 2026, doc 2026-23529, RIN 0694-AK50, docket BIS-2026-0628. "This rule is effective November 19, 2026."** Comments are due by 19 Jan 2027.
https://www.federalregister.gov/documents/2026/11/19/2026-23529/addressing-remote-access-to-advanced-semiconductors . Full text read via govinfo (https://www.govinfo.gov/content/pkg/FR-2026-11-19/html/2026-23529.htm).

What it says (verbatim):
- "a license will be required to export, reexport, or transfer (in-country) advanced semiconductors to Indonesia, Malaysia, Singapore, Thailand, or Brazil". The exception is end users "headquartered in, or whose ultimate parent company is headquartered in, the United States, provided the exporter ... follows the reporting requirements in Sec. 743.10".
- Review policy for these five: "case-by-case basis ... to include the effectiveness of a destination's export control regimes and coordination with BIS on the enforcement of export controls."
- Remote access: a licence is needed when items are "destined for use in data centers, wherever located, that will provide direct or indirect access to a significant volume of computing power to or for an entity headquartered in, or whose ultimate parent company is headquartered in, Macau or destination specified in Country Group D:5". Review is case-by-case. The threshold for later changes in end use is "more than 12,000,000 'aggregate TPP' either at one data center or through 'linked data centers'".
- Existing services: "Any data center providing significant volume of compute power to companies headquartered ... in Macau or Country Group D:5 prior to the publication date of this rule that wishes to continue providing these services must obtain a license with 90 days of the effective date". That is about 17 Feb 2027.
- Exemption: the licence requirement "will not apply to 'commercial recommender systems,' such as those used by online retailers and social media companies". The definition covers only systems "exclusively designed and exclusively used to rank, filter, or suggest". It "does not include any SI system designed or used to generate novel text, image, audio, video, software, or other content".
- It formally rescinds the AI Diffusion Rule and removes the Data Center VEU authorisation.

Lines it touches:
- **Line 174, wrong as it stands:**
  - "A Chinese firm renting computing from a non-Chinese owner receives no export and needs no licence; the Remote Access Security Act, which would close that gap, has passed the US House but not the Senate." From 19 Nov a data centre giving a D:5-headquartered firm access to significant compute needs a BIS licence (case-by-case), and existing providers must apply within 90 days. The gap is closed by regulation, not by the Act.
  - "And the stricter rule for all of Malaysia and Thailand announced in May 2025 had not been published as a regulation by 7 November 2026." It is now published and in force, and it covers Singapore too.
- **Line 353 (sources):** "Federal Register search to 7 November 2026 found no Malaysia or Thailand rule" is now superseded.
- **Line 172:** "A Chinese-owned tenant in Johor therefore needs a licence for every new shipment of top chips" stands. Now every non-US-headquartered buyer in Malaysia or Singapore needs one too.
- **Line 176 and the thesis ("the plug, not the chip, decides who gets to build"; "the chip sets how fast a hall already built and let can fill"):** this does not break the dated tests in claims.ts (40% draw at June 2027; the spare-margin rule at end 2027). But it widens the chip gate in both Johor and Singapore, and it adds a licence window ending about 17 Feb 2027 for halls already serving Chinese-headquartered tenants. Whether a recommender-only carve-out covers a tenant like the one at line 172 is not knowable from the rule, and the piece should not guess.
- **Line 264 watch list ("any change in the American chip rules, above all a law reaching remote access"):** this is that change, made by rule rather than law.
- **Line 252 (Hong Kong):** the IFR restates a D:5 case-by-case policy for chips with TPP under 21,000 and DRAM bandwidth under 6,500 GB/s to China and Macau. I did not check it against the 15 Jan 2026 rule the piece cites, so that is for the fact-check.
- Quality bar: primary (Federal Register rule), it changes facts in the piece, and a PM would learn from it. This is the strongest update candidate this round. It needs Tommy's word, because it touches the chip half of the title.

## Recommended for Tommy (short list)

1. **BIS rule of 19 Nov (item 6):** fix lines 174 and 353 in place (they are now wrong), and decide how the piece frames the chip limb. This is the top priority.
2. **Tenaga September 2026 point (item 3):** 1,493 MW against 6.11 GW restated "completed", about 24%. Add it to the series, chart and table with a definition note. Fact-check the 17 against 27 self-generation counts and the 6.6 against about 7.3 GW retirement figure (line 205).
3. **Fact-check only:** Orano 8% against 10% (microreactors line 105). Optionally add Oklo take-or-pay 2029 to 2031 (nuclear-for-ai) and the Long Mott permit of 9 Nov (illustration).
4. **Recheck:** Part 57 (Federal Register public inspection list), Centrus Investor Day on 7 Dec, the Piketon lease by 31 Dec, and Kaleidos fuel load.
