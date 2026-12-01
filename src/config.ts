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

// The paid Briefs page (Tommy, 29 Nov 2026). LIVE from Tue 1 Dec 2026 on his word: journal-first home page,
// one Briefs item in the menu, one price line (no price table). To hide again: set false. Since 30 Nov the page
// links the free notes at /briefs/kulai/ and /briefs/johor/ (old 7-page PDF retired).
// src/pages/briefs.astro is the page; the notes are static files in public/briefs/kulai/ and public/briefs/johor/.
export const BRIEFS_LIVE = true;
