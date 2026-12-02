# building-your-own-power: 2 Dec 2026 round (item 6, Texas permit pause)

## Result: NO COPY MADE. Press only; no primary source found.

The live piece is unchanged. The 28 Nov copy (updates/building-your-own-power.md) and its .diff were left as they were.

## What the original pause actually was (primary, read)

- Governor Abbott to TCEQ, 21 September 2026 (https://gov.texas.gov/uploads/files/press/TCEQ_Data_Center.pdf, read 2 Dec): directs TCEQ "to pause the issuance of all permits related to data center projects until ERCOT completes its review"; asks for a compliance update by 19 October 2026.
- TCEQ reply, 19 October 2026 (piece's source, https://www.tceq.texas.gov/downloads/response/tceq-response-gov-abbott-dc-directive.pdf): could not be reopened today (tceq.texas.gov returns DNS SERVFAIL, also via 8.8.8.8). Wording as recorded in own-power/FACTCHECK.md line 147: "has paused the issuance of all permits related to the construction or development of infrastructure directly supporting data centers", plus suspending, where possible, claimed authorisations that need no issued permit.
- So the pause had a stated end condition (ERCOT's review), not no end. The piece's "open-ended" is fair as written for 19 October.

## The resumption (press only)

- Texas Tribune, 17 Nov 2026; DCD; CBS Austin: TCEQ got notice from the governor's office on Friday 13 Nov that ERCOT had finished its review; TCEQ spokesperson: the agency "has resumed its normal permit review process". Press says a major air permit for a gas-powered data centre at Starbase followed.
- Primary trace, all negative: governor's news pages (gov.texas.gov/news, about 70 posts back to before 12 Nov) have no resumption post; the 13 Nov notice appears to be an unpublished letter. TCEQ newsroom: site down; the Wayback index of tceq.texas.gov/news/releases (captured 29 Nov) lists no data-centre release (playback offline, so only titles seen). PUC docket 59142 (ERCOT Batch Zero) search returned 403; the last filing found by search (4 Nov) says ERCOT was still finishing its review, with its report due to the PUC on 10 December 2026. TCEQ's permit database could not be reached.

## Recommended edits ONCE a primary is read (not made)

- Line 215: keep the 19 October sentence; change the close to say the pause ran until ERCOT's review, and that TCEQ resumed permits in mid-November 2026 (cite the TCEQ or governor document). Drop "open-ended in Texas".
- Line 258: replace "whether the Texas permit pause ends" with a live Texas signal (e.g. ERCOT's 10 December report to the PUC).
- src/data/power.ts line 436 (engine permitMonths basis): "Texas paused such permits for data-centre infrastructure on 19 October 2026" would need the end added. Note TCEQ reported the pause on 19 Oct; the governor ordered it on 21 Sep.
- src/pages/power.astro line 129 ("Texas froze switch-ons for big data centres in August 2026"): a DIFFERENT pause, ERCOT's approval to energise large loads. Not affected; no change.
- No twin src.md edit needed now (own-power/own-power.src.md line 237 carries the same sentence; edit in step when the primary is in hand).

## Not landed yet / to recheck next round
- TCEQ release or permit record showing resumption (retry tceq.texas.gov when DNS recovers; check its air permit database for the Starbase permit).
- ERCOT report to the PUC, 10 Dec 2026 (docket 59142).
