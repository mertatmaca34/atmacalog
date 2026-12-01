import type { APIRoute } from 'astro';
import { getEditorById } from '../../data/editors';
import { SITE_LEGAL_META } from '../../data/legal';
import { LANG_META, SUPPORTED_LANGS, UI, type Lang } from '../../i18n/ui';
import { getSignalsByLang, type SignalData } from '../../lib/signals';

export function getStaticPaths() {
  return SUPPORTED_LANGS.map((lang) => ({
    params: { lang },
  }));
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toRfc2822(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(Date.UTC(y, (m ?? 1) - 1, d ?? 1, 8, 0, 0)).toUTCString();
}

export function renderRssXml(siteBase: string, lang: Lang, signals: SignalData[]): string {
  const t = UI[lang];
  const feedUrl = `${siteBase}/${lang}/rss.xml`;
  const homeUrl = `${siteBase}/${lang}/`;
  const lastBuildDate = signals[0] ? toRfc2822(signals[0].publishedAt) : new Date().toUTCString();

  const items = signals.map((signal) => {
    const link = `${siteBase}/${lang}/${signal.slug}/`;
    const editor = getEditorById(signal.editorId);
    const categories = [
      t.professions[signal.profession],
      ...signal.sourcePlatforms,
    ]
      .map((cat) => `      <category>${escapeXml(cat)}</category>`)
      .join('\n');

    const stripMdLinks = (text: string) => text.replace(/\[([^\]]+)\]\(https?:\/\/[^\s)]+\)/g, '$1');
    const summaryLines = [
      stripMdLinks(signal.subtitle),
      '',
      ...signal.fieldPulse.summary.map((bullet) => `• ${stripMdLinks(bullet)}`),
      '',
      `${t.mentalModelLabel}: ${stripMdLinks(signal.mentalModel)}`,
    ].join('\n');

    return [
      '    <item>',
      `      <title>${escapeXml(signal.title)}</title>`,
      `      <link>${escapeXml(link)}</link>`,
      `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
      `      <pubDate>${toRfc2822(signal.publishedAt)}</pubDate>`,
      `      <author>${escapeXml(`${SITE_LEGAL_META.contactEmail} (${editor.name} · ${t.aiEditorBadge})`)}</author>`,
      categories,
      `      <description>${escapeXml(summaryLines)}</description>`,
      '    </item>',
    ].join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(`AtmacaLog (${LANG_META[lang].nativeName}) — ${t.siteTagline}`)}</title>`,
    `    <link>${escapeXml(homeUrl)}</link>`,
    `    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />`,
    `    <description>${escapeXml(t.metaDescription)}</description>`,
    `    <language>${lang}</language>`,
    `    <lastBuildDate>${lastBuildDate}</lastBuildDate>`,
    ...items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}

export const GET: APIRoute = async ({ params, site }) => {
  const lang = params.lang as Lang;
  const siteBase = (site?.toString() ?? SITE_LEGAL_META.siteUrl).replace(/\/$/, '');
  const signals = await getSignalsByLang(lang);
  const xml = renderRssXml(siteBase, lang, signals);

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};
