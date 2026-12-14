import type { APIRoute } from 'astro';
import { SITE_LEGAL_META } from '../data/legal';
import { getAllSignals } from '../lib/signals';

function escapeXml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async ({ site }) => {
  const siteBase = (site?.toString() ?? SITE_LEGAL_META.siteUrl).replace(/\/$/, '');
  const allSignals = await getAllSignals();
  const latestDate = allSignals[0]?.publishedAt ?? SITE_LEGAL_META.lastUpdatedIso;
  const latestTs = Date.parse(`${latestDate}T00:00:00Z`);

  // Google News sitemaps highlight the most recent ~48-72h of articles (max 1,000 URLs).
  let recentSignals = allSignals.filter((s) => {
    const ts = Date.parse(`${s.publishedAt}T00:00:00Z`);
    if (Number.isNaN(ts) || Number.isNaN(latestTs)) return false;
    return latestTs - ts <= 3 * 86400 * 1000;
  });

  if (recentSignals.length === 0) {
    recentSignals = allSignals.slice(0, 60);
  }

  const capped = recentSignals.slice(0, 1000);

  const itemsXml = capped.map((s) => {
    const loc = `${siteBase}/${s.lang}/${s.slug}/`;
    const pubDate = `${s.publishedAt}T00:00:00Z`;
    return [
      '  <url>',
      `    <loc>${escapeXml(loc)}</loc>`,
      '    <news:news>',
      '      <news:publication>',
      `        <news:name>${escapeXml(SITE_LEGAL_META.siteName)}</news:name>`,
      `        <news:language>${escapeXml(s.lang)}</news:language>`,
      '      </news:publication>',
      `      <news:publication_date>${escapeXml(pubDate)}</news:publication_date>`,
      `      <news:title>${escapeXml(s.title)}</news:title>`,
      '    </news:news>',
      '  </url>',
    ].join('\n');
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">',
    ...itemsXml,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
