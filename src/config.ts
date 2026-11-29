// ── ONE PLACE TO CHANGE THE NAME, TAGLINE AND LINKS ──────────────────────────
export const SITE = {
  name: 'The Physical Layer',
  tagline: 'Power for AI data centres',
  description:
    'A journal on one question: what decides how fast an AI data centre gets its power. The grid connection, the equipment, gas, solar and batteries, and nuclear, in seven chapters from primary sources and written to be understood by anyone.',
  author: 'Tommy Lau',
  email: 'tommyllk2003@gmail.com',
  linkedin: 'https://www.linkedin.com/in/tommy-lau-170364253',
  linkedinPage: 'https://www.linkedin.com/company/143897682/',
  url: 'https://thephysicallayer.fyi',
  locale: 'en-GB',
};

export const OG_VERSION = 'v12';

// The paid Briefs page (Tommy, 29 Nov 2026). Hidden until late December, after the
// scheduled job-hunt emails finish (14 Dec). To switch on: set true, and move
// research-build/held-briefs/johor-real-vs-announced-mw.pdf back to public/briefs/.
// src/pages/_briefs.astro is the page (the underscore keeps Astro from building it):
// rename it to briefs.astro at the same time.
export const BRIEFS_LIVE = false;
