# Light redesign, 29 Nov 2026 (Tommy: "Yes, that mix")

The Physical Layer now serves two purposes: the journal (his research) and a paid service (commissioned briefs). Lau Research is retired; the business trades as The Physical Layer. Tommy picked the references from real sites: SemiAnalysis for the front page, Ember for the reading pages. Branch `redesign-briefs`. Nothing goes live without his yes.

**What changes**
- Type: IBM Plex Sans for everything (headings and body), IBM Plex Mono for small labels. No serif.
- Colour: white page, near-black ink, one orange accent (#e2580f light, #ff6a2b dark), blue kept for compute. The cream and amber go.
- Labels: sentence case in small mono, never all caps.
- Front page (SemiAnalysis): a full-width dark band with a faint grid, a short mono line, the big name, the existing intro, two buttons ("Read the journal", "Commissioned briefs") and a strip of three offerings (Journal, Power map, Briefs). The seven chapters follow on white, then the descent.
- Article pages (Ember): breadcrumb (Journal / Chapter n of 7), large title, the summary as the lead paragraph, an author and reading-time bar between two rules, the contents in a grey panel. Body text in Plex Sans.
- New page /briefs: the schedule of briefs (prices from 1 December 2026) and the sample note PDF (rebranded). Linked from the front-page button and the footer. Not in the top nav (quiet).

**What does not change**
- No chapter text is rewritten. No new claims. No share price, valuation, target or rating anywhere.
- The descent widget, the power page, the claims, the URLs and the dark-mode toggle all stay.

**Files**
- src/styles/redesign.css (loaded after global.css; overrides only)
- src/layouts/Base.astro (font link, body class on the home page, theme colours, footer link)
- src/pages/index.astro (the dark band)
- src/pages/journal/[id].astro (breadcrumb and author bar)
- src/pages/briefs.astro, public/briefs/johor-real-vs-announced-mw.pdf
