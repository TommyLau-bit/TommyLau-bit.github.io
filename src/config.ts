// ── ONE PLACE TO CHANGE THE NAME, TAGLINE AND LINKS ──────────────────────────
export const SITE = {
  name: 'The Physical Layer',
  tagline: 'Power for AI data centres',
  description:
    'A journal on one question: what decides how fast an AI data centre gets its power. The grid connection, the equipment, gas, solar and batteries, and nuclear, in seven chapters from primary sources and written to be understood by anyone.',
  author: 'Tommy Lau',
  email: 'tommy@thephysicallayer.fyi',
  linkedin: 'https://www.linkedin.com/in/tommy-lau-170364253',
  linkedinPage: 'https://www.linkedin.com/company/143897682/',
  url: 'https://thephysicallayer.fyi',
  locale: 'en-GB',
};

export const OG_VERSION = 'v12';

// The paid Briefs page (Tommy, 29 Nov 2026). LIVE again from 1 Dec 2026 evening with the redesigned page (his "Looks good"
// and "put this live"). Journal-first home page; Briefs in the menu. Page: src/pages/briefs.astro; notes and sample
// page: public/briefs/. To hide: set false, rename to _briefs.astro, move public/briefs to research-build/briefs-offline.
export const BRIEFS_LIVE = true;

// Email sign-up (built 1 Dec 2026, held). One plain line at the end of each chapter and on /journal/; no pop-ups.
// Service: Buttondown (free to 100 subscribers, then about US$9 a month; check at sign-up). Goes live only when Tommy
// has created the account himself and said yes. Account created by Tommy 1 Dec 2026 (buttondown.com/thephysicallayer, business email).
// The privacy page shows its sign-up section only while live is true.
// 1 Dec 2026: moved to Substack (free), thephysicallayerfyi.substack.com. Buttondown no longer used.
export const SIGNUP: { live: boolean; pub: string; mode: 'form' | 'link' } = { live: true, pub: 'thephysicallayerfyi', mode: 'link' };
