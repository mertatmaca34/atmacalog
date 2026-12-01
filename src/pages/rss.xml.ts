import type { APIRoute } from 'astro';
import { SITE_LEGAL_META } from '../data/legal';
import { getSignalsByLang } from '../lib/signals';
import { renderRssXml } from './[lang]/rss.xml';

export const GET: APIRoute = async ({ site }) => {
  const siteBase = (site?.toString() ?? SITE_LEGAL_META.siteUrl).replace(/\/$/, '');
  const signals = await getSignalsByLang('en');
  const xml = renderRssXml(siteBase, 'en', signals);

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};
