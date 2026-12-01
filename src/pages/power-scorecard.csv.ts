// The Power scorecard as a CSV (1 Dec 2026, after Our World in Data and Ember: the data behind
// every chart can be downloaded). One row per option and rating: grade, figure, source.
import { CARDS, GROUPS } from '../data/power';
import { RATINGS, gradeOf } from '../data/power-ratings';

const q = (v: unknown) => {
  const s = v === undefined || v === null ? '' : Array.isArray(v) ? v.join(' to ') : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

const srcName = (x?: string) => x ? x.replace(/,?\s*as cited in the piece$/i, '').replace(/^Piece\b/, 'Our chapter') : x;

export function GET() {
  const head = ['option', 'group', 'role', 'rating', 'grade', 'figure', 'value_read', 'measures', 'source', 'source_url', 'source_date', 'company_claim'];
  const rows = [head.join(',')];
  for (const c of CARDS.filter((c) => c.id !== 'grid')) {
    const g = GROUPS.find((x) => x.id === c.group)?.name ?? c.group;
    for (const R of RATINGS) {
      const s = c.stats[R.input];
      rows.push([c.name, g, c.role, R.name, gradeOf(R, s), s?.display, s?.value, s?.basis, srcName(s?.source), s?.url, s?.date, s?.claim].map(q).join(','));
    }
  }
  const body = '﻿' + rows.join('\r\n') + '\r\n';
  return new Response(body, { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
}
