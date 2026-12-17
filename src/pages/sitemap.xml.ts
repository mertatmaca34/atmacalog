import type { APIRoute } from 'astro';
import { LEGAL_PAGE_KEYS, SITE_LEGAL_META } from '../data/legal';
import { PROFESSION_ORDER, SUPPORTED_LANGS, type Lang } from '../i18n/ui';
import { buildLanguageSwitchMap, buildStaticLangLinks, getAllSignals } from '../lib/signals';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

interface SitemapEntry {
  loc: string;
  lastmod?: string;
  changefreq: 'hourly' | 'daily' | 'weekly' | 'monthly';
  priority: string;
  alternates: Record<Lang, string>;
}

function renderUrlEntry(siteBase: string, entry: SitemapEntry): string {
  const altLines = SUPPORTED_LANGS.map(
    (code) =>
      `    <xhtml:link rel="alternate" hreflang="${code}" href="${escapeXml(`${siteBase}${entry.alternates[code]}`)}" />`
  );
  altLines.push(
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(`${siteBase}${entry.alternates.en}`)}" />`
  );

  return [
    '  <url>',
    `    <loc>${escapeXml(`${siteBase}${entry.loc}`)}</loc>`,
    ...(entry.lastmod ? [`    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`] : []),
    `    <changefreq>${entry.changefreq}</changefreq>`,
    `    <priority>${entry.priority}</priority>`,
    ...altLines,
    '  </url>',
  ].join('\n');
}

export const GET: APIRoute = async ({ site }) => {
  const siteBase = (site?.toString() ?? SITE_LEGAL_META.siteUrl).replace(/\/$/, '');
  const allSignals = await getAllSignals();
  const latestDate = allSignals[0]?.publishedAt ?? SITE_LEGAL_META.lastUpdatedIso;

  const entries: SitemapEntry[] = [];

  // 1. Localized home feeds
  const homeAlternates = buildStaticLangLinks();
  for (const lang of SUPPORTED_LANGS) {
    entries.push({
      loc: homeAlternates[lang],
      lastmod: latestDate,
      changefreq: 'hourly',
      priority: '1.0',
      alternates: homeAlternates,
    });
  }

  // 1b. Localized AI model ranking evolution pages & latest releases directory
  const rankingsAlternates = buildStaticLangLinks('rankings');
  for (const lang of SUPPORTED_LANGS) {
    entries.push({
      loc: rankingsAlternates[lang],
      lastmod: latestDate,
      changefreq: 'weekly',
      priority: '0.8',
      alternates: rankingsAlternates,
    });
  }

  const modelsAlternates = buildStaticLangLinks('models');
  for (const lang of SUPPORTED_LANGS) {
    entries.push({
      loc: modelsAlternates[lang],
      lastmod: latestDate,
      changefreq: 'daily',
      priority: '0.8',
      alternates: modelsAlternates,
    });
  }

  // 1c. Localized topic / profession hub pages
  for (const prof of PROFESSION_ORDER.filter((p) => p !== 'all')) {
    const topicAlternates = buildStaticLangLinks(`topic/${prof}`);
    for (const lang of SUPPORTED_LANGS) {
      entries.push({
        loc: topicAlternates[lang],
        lastmod: latestDate,
        changefreq: 'daily',
        priority: '0.85',
        alternates: topicAlternates,
      });
    }
  }

  // 2. All signal articles across 6 languages with translationKey hreflang parity
  for (const signal of allSignals) {
    const alternates = buildLanguageSwitchMap(allSignals, signal.translationKey);
    entries.push({
      loc: `/${signal.lang}/${signal.slug}/`,
      lastmod: signal.publishedAt,
      changefreq: 'weekly',
      priority: '0.9',
      alternates,
    });
  }

  // 3. Legal & transparency center pages
  for (const page of LEGAL_PAGE_KEYS) {
    const alternates = buildStaticLangLinks(`legal/${page}`);
    for (const lang of SUPPORTED_LANGS) {
      entries.push({
        loc: alternates[lang],
        lastmod: SITE_LEGAL_META.lastUpdatedIso,
        changefreq: 'monthly',
        priority: '0.4',
        alternates,
      });
    }
  }

  // 5. Developer profile pages
  const devAlternates = buildStaticLangLinks('developer');
  for (const lang of SUPPORTED_LANGS) {
    entries.push({
      loc: devAlternates[lang],
      lastmod: SITE_LEGAL_META.lastUpdatedIso,
      changefreq: 'monthly',
      priority: '0.4',
      alternates: devAlternates,
    });
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries.map((entry) => renderUrlEntry(siteBase, entry)),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
