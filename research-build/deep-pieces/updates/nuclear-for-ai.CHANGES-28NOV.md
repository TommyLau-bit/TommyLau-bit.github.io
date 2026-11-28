# nuclear-for-ai: changes, 28 Nov 2026 (window 17 to 28 Nov)

Copy: research-build/deep-pieces/updates/nuclear-for-ai.md (fresh copy of the live file). Diff: nuclear-for-ai.diff. Live file untouched. `date` unchanged; no claims.ts or claims-record text touched.

## What landed (primary)

Oklo 8-K, Item 1.01, filed 17 Nov 2026 (accession 0001849056-26-000055), reopened on SEC EDGAR:
https://www.sec.gov/Archives/edgar/data/1849056/000184905626000055/oklo-20261111.htm
Exhibit 10.1 (redacted): https://www.sec.gov/Archives/edgar/data/1849056/000184905626000055/redacted-oklohaleusupply.htm

- HALEU Supply Agreement between Oklo Power SODI LLC and Centrus, dated 11 Nov 2026.
- "specified quantities of enrichment services for deliveries during 2029 through 2031 on a take-or-pay basis".
- Two prepayments totalling US$35m (one on a date, one on a Centrus milestone), credited against purchases; term to the later of 31 Dec 2039 and completion of obligations.
- Exhibit Table 1, "Firm Commitment Years, 2029-2031" (page 9, read as the filed image): every cell, LEU SWU, HALEU SWU and kgU for 2029-2030, 2031 and Total, is "***".
- Section 3.1.3.4: the Minimum Purchase Obligation "is on a take-or-pay basis and is an absolute and unconditional obligation of Customer"; a shortfall is paid as liquidated damages at the year's highest unit price.
- The 8-K says it is separate from the 30 Sep 2026 Meta-linked HALEU agreement.

Why it clears the bar: the piece said Oklo "publish[ed] no tonnage"; the filed contract now shows a firm, take-or-pay obligation with the quantities deliberately blacked out. A PM learns that Oklo is a committed (not optional) Centrus customer for 2029 to 2031, and that the volume is still hidden by redaction, not merely unannounced.

## Edits in the copy

1. Fuel section (the "first cracks" paragraph). Was: "...for up to five Aurora reactors, publishing no tonnage. Deliveries are scheduled to begin in 2029, so the crack moves fuel only at the decade's end." Now: "...for up to five Aurora reactors. The one it filed is take-or-pay: Oklo pays for a yearly minimum from 2029 to 2031, delivered or not. Every quantity is blacked out, and the crack moves fuel only at the decade's end." "The one it filed" is exact: Centrus announced multiple contracts on 12 Nov; Oklo filed one.
2. Evidence fold (HALEU): added "Oklo 8-K (17 November 2026): take-or-pay for 2029 to 2031, quantities redacted."
3. Sources line: "Oklo (6 November 2026)" to "Oklo (6 and 17 November 2026)".

Trims to stay within 3,600 (the live file was already 3,611):
4. Clocks paragraph after the first illustration: "A restart or an uprate is left with repair work and paperwork. A new build starts three clocks at zero, and for most advanced designs the fuel clock runs years behind." to "A restart or uprate is left with repairs and paperwork, while a new build starts three clocks at zero." (the fuel lag is argued at length in the fuel section).
5. Susquehanna: cut ", delivered through the grid" (repeats "in front of the meter").
6. Deals close: "The split follows the clocks. A firm 20-year price needs a reactor with a licence, a grid place and fuel; for one that does not yet exist, a buyer pays for development, not power." to "The split follows the clocks: a firm 20-year price needs a licensed, connected and fuelled reactor, so for a new one a buyer funds development."

Not changed: the watch list ("since Oklo published no tonnage") and the "partial" falsifier line on Centrus firm customers stay right; the Oklo "Where later evidence bears on it" line was left as is (claims-record block). The US$35m and 2039 term were left out of the text for words; they are in this log.

## Checker

`python3 brand/check-piece.py research-build/deep-pieces/updates/nuclear-for-ai.md`: 0 failures, 1 warning (sources line 200 words, as before). Visible words at or under 3,600 (no length warning; live file was 3,611). No em or en dashes.

## Not landed yet (checked 28 Nov)

- First AI-funded extended uprate filed at the NRC: none in the Federal Register since 17 Nov (searched "uprate"; the 24 Nov biweekly notice, 2026-23827, read on govinfo, has only routine amendments).
- Crane NRC decision (target 4 Mar 2027): no NRC notice; no Constellation 8-K since 17 Nov (EDGAR).
- Palisades restart date: no Holtec filing. The only NRC Palisades notices (17 and 24 Nov) are the Pioneer Units 1 and 2 SMR construction permit application receipt, a new build not covered by this piece and not an AI deal.
- Piketon long-term lease (DOE target 31 Dec 2026): not found. Centrus's only 8-K in the window (24 Nov) announces an Investor Day on 7 Dec 2026; watch it.
- ASP Isotopes first uranium-235 enrichment: not found (scout; no 8-K read this round).
- A published HALEU tonnage under any Centrus commercial contract: still none; the Oklo contract redacts it.

## Could not verify at a primary source

- nrc.gov not opened. ASP Isotopes' 20 and 24 Nov filings (425, DEF 14A) not read.

## LinkedIn

Small fact add; no post drafted.

## Fact-check (28 Nov)

Reopened on EDGAR: Oklo 8-K (accession 0001849056-26-000055, signed 17 Nov 2026) and exhibit 10.1 (redacted HALEU Supply Agreement, 11 Nov 2026).

- Take-or-pay sentence: FIXED. "Oklo pays for a yearly minimum from 2029 to 2031, delivered or not" was looser than the contract. Section 3.1.3.4: Oklo "shall purchase, and take Delivery of" each Commitment Year's minimum; if it takes less, it pays the Shortfall as liquidated damages at the year's highest unit price. "Delivered or not" could read as Oklo paying even when Centrus fails to deliver, which the contract does not say (supplier default, section 15.1.4, and delivery delay, section 6.6, carve this out). The 8-K says "subject to certain conditions"; section 3.2.1 lets Oklo suspend the prepayment or terminate if a Centrus Material Milestone slips more than 12 months or is abandoned. Now: "The filed contract is take-or-pay: Oklo takes a yearly minimum in 2029 to 2031 or pays the shortfall, unless Centrus's build slips." Also dropped "The one it filed", which implied only one Oklo-Centrus contract is filed (the 30 Sep 2026 agreement is separate and described in the 10-Q).
- "Every quantity is blacked out": PASS. Table 1, "Firm Commitment Years, 2029-2031", rows 2029-2030, 2031 and Total, every cell "***".
- "the crack moves fuel only at the decade's end": PASS (reworded to "fuel moves only at the decade's end" for words; deliveries 2029 to 2031).
- Evidence fold line: PASS, kept as "Oklo 8-K (17 November 2026): take-or-pay minimum, 2029 to 2031; quantities redacted."
- Sources line "Oklo (6 and 17 November 2026)": PASS.
- Cut 4 (clocks): PASS. "Three clocks at zero" still agrees with "the other three clocks" (line 186) and the figure; the HALEU fuel lag is argued in the fuel section. Mildly less explicit; restoring cost words over 3,600.
- Cut 5 ("delivered through the grid"): PASS; "in front of the meter" and the illustration title carry it.
- Cut 6 (deals close): PASS; "licensed, connected and fuelled" keeps the three clocks; nothing later refers to "pays for development, not power".
- House style: no em or en dashes; British spelling; no share views; no update language; claims and claims-record untouched.
- Checker: 0 failures, 1 warning (sources line length, as before); visible words at or under 3,600.
