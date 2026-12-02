# america-rations-the-plug: changes, 2 Dec 2026

Copy: research-build/deep-pieces/updates/america-rations-the-plug.md (live file untouched). Diff: america-rations-the-plug.diff.
Checker: 1 failure, the expected `updated:` one; 2 standing warnings (exposure map 157 words; sources line 168 words). Visible words 3,599 (live 3,597).
claims.ts, the claim box, the claims-record quotes, "What would prove me wrong", the charts and `date`: untouched. Summary unchanged, so src/data/bottom-lines.ts needs no change. Power page (src/data/power.ts): nothing made false. No twin *.src.md exists for this chapter.

## How the sources were read
FERC eLibrary public API (method in SCOUT-2DEC-A.md). Re-downloaded and read by me:
- SPP, "Response of Southwest Power Pool, Inc. to Order Instituting Proceeding under Section 206 ... and Responses to Briefing Questions", EL26-68-000, accession 20261120-5436, filed and dated 20 Nov 2026, postedDate 30 Nov 2026 (eLibrary index), 37 pp. Read pp. 1, 8, 10, 11, 25 to 28, 35 to 36. https://elibrary.ferc.gov/eLibrary/filelist?accession_number=20261120-5436
- FERC Notice Denying Extension of Time, ISO-NE ER27-484, 20261201-3099 (1 Dec 2026): deadline "remains 5pm ET December 4, 2026".
- FERC Notice of Extension of Time, SPP ER27-559, 20261201-3092 (1 Dec 2026): comments "extended to and including January 5, 2027".
- FERC Notice of Denial of Rehearing by Operation of Law, PJM ER26-3380, 20261130-3007: title confirmed in the file list only (body not opened).

## Changes in the body
- "Is any data centre actually running" section: after "...no signed CHILLS agreement is public." added "SPP's reply to FERC adds a catch: a CHILLS site must be backed by power stations already running." Source: response p. 26, "CHILLS also requires the load to be supported by Designated Resources or other accredited generation in commercial operation, so it does not add load without supply supporting it."
- Trim for length (repetition of the test in "What would prove me wrong"): "So the claim's test is still open. It needs real data centres on such a tier in two grids by the end of 2027, shown in filed agreements." became "So the claim's test, set out at the end, is still open."

## Changes in the evidence fold ("The tiers") and sources line
- "SPP's direct EL26-68-000 response was not public on eLibrary by 28 November; not read." became: SPP's EL26-68-000 response (filed 20 November, public on eLibrary 30 November 2026, accession 20261120-5436): CHILLS is its interim service and PALS its counterpart to PJM's non-firm contract demand service; it proposes no firm contract demand service, because PJM's rests on its capacity auction and "SPP has no centralized capacity market" (p. 28); it asks FERC to hold EL26-68 in abeyance until it rules on the three filings, then end it (pp. 35 to 36); it gives no count of CHILLS agreements.
- CHILLS entry: the docket (ER26-1323-000, response p. 10) and the generation condition (p. 26, quoted) now rest on SPP's own filing; added the one-year firm-request rule (p. 26); "the generation condition and docket number are from trade press" removed. 195 FERC ¶ 61,196 and 5 June 2026 confirmed (p. 5 fn. 19, p. 25). "Effective 1 July 2026" is not in the response; kept on its existing source.
- Abeyance letter order 196 FERC ¶ 61,128, 14 August 2026, 95 days: confirmed by the response (p. 1 fn. 2, p. 8).
- Sources line: added a linked "SPP's response to FERC (20 November 2026)" after the grids' large-load filings.

## Item 2, FERC notices of 30 Nov and 1 Dec: no text change
Nothing in the piece states a comment date. ISO New England "awaits FERC" stays true (comments close 4 Dec, extension denied). The backstop "suspended to 28 February 2027" line stays right; the rehearing deemed denied changes nothing in the text. Table date "at 28 November 2026" left, as the table was not touched.

## Not landed yet
- No FERC order on any ER27 large-load filing or on EL26-67 to 72.
- Comments: ISO-NE ER27-484 4 Dec; SPP ER27-559, -577, -578 5 Jan 2027; MISO GRITS ER27-527 15 Jan 2027; answers in EL26-68 21 Dec.
- No CHILLS or PALS service agreement public; the response gives no count.
- ERCOT Batch Zero audit by 10 Dec; PJM 2029/30 auction in December.

## LinkedIn post
Not substantial; no post.

## Fact-check (2 Dec)
Independent check. SPP EL26-68-000 response, accession 20261120-5436, re-downloaded from eLibrary (DownloadP8File, file ID 972F79B2-...), 37 pp., read pp. 1, 5, 8, 10, 25 to 28, 35 to 36.
- Body, "a CHILLS site must be backed by power stations already running": PASS (p. 26, "supported by Designated Resources or other accredited generation in commercial operation").
- Trimmed sentence "So the claim's test, set out at the end, is still open.": PASS. "What would prove me wrong" (first test: two of seven grids, 50 MW, filed agreement, end 2027) and the claim box still sit at the end; nothing else referred to the cut sentence.
- Fold, CHILLS interim service and PALS counterpart to non-firm contract demand service: PASS (pp. 25 to 26).
- Fold, no firm contract demand service, "SPP has no centralized capacity market" (p. 28): PASS, quote word for word.
- Fold, abeyance until FERC rules on the Section 205 filings, then terminate (pp. 35 to 36): PASS.
- Fold, "gives no count of CHILLS agreements": PASS (searched the full text; none).
- Fold, docket ER26-1323-000 (p. 10 table): PASS. Generation-condition quote (p. 26): PASS, word for word.
- Fold, one-year firm-request rule: FIXED. The response limits it to "A CHILLS customer whose delivery point was established under Attachment BC" (pp. 25 to 26); the draft applied it to every customer. Now "a customer whose delivery point was set under the CHILLS rules (Attachment BC) must ask..."; cite changed from "pp. 10 and 26" to "pp. 10 and 25 to 26". Attachment BC is the CHILLS tariff attachment (p. 5, "Tariff, Part VII and Attachment BC").
- Filed 20 November 2026: PASS (p. 36, "Dated: November 20, 2026"). Public on eLibrary 30 November: not re-confirmed (search API call returned nothing); rests on the scout's index read.
- Sources line: new source present: PASS. FIXED the double "and" ("filings (...) and SPP's response ... and PJM's ride-through filing") to a comma.
- House style in changed lines: no dashes, British spelling, no share views; claims, claim box and claims-record quotes untouched: PASS.
- Checker: 1 failure (the known `updated`), 2 standing warnings; no word-count warning (fold text does not count).
