import type { APIRoute } from 'astro';
import { SITE_LEGAL_META } from '../data/legal';
import { LANG_META, PROFESSION_ORDER, SUPPORTED_LANGS, UI, type Lang } from '../i18n/ui';
import { getAllSignals, type SignalData } from '../lib/signals';

function formatSignalBullet(siteBase: string, lang: Lang, signal: SignalData): string {
  const url = `${siteBase}/${lang}/${signal.slug}/`;
  const platforms = signal.sourcePlatforms.slice(0, 2).join(', ');
  return `- [${signal.title}](${url}): ${signal.subtitle} (${signal.publishedAt} · ${UI[lang].professions[signal.profession]} · ${signal.importanceScore}/100${platforms ? ` · ${platforms}` : ''})`;
}

export const GET: APIRoute = async ({ site }) => {
  const siteBase = (site?.toString() ?? SITE_LEGAL_META.siteUrl).replace(/\/$/, '');
  const allSignals = await getAllSignals();
  const enSignals = allSignals.filter((s) => s.lang === 'en');
  const trSignals = allSignals.filter((s) => s.lang === 'tr');
  const professions = PROFESSION_ORDER.filter((p) => p !== 'all');

  const lines: string[] = [
    '# AtmacaLog',
    '',
    '> Independent multilingual AI editorial & primary-source technology intelligence network covering Software, Medicine, Law, Design, Psychology, and Education/Student research across 6 languages (EN, ES, DE, FR, PT, TR). Every brief is traced to verified primary sources (official lab releases, peer-reviewed journals, enacted statutes/rulings, or reproducible benchmarks).',
    '',
    '## Core Feeds & Indexes',
    `- [English Edition](${siteBase}/en/): Canonical English research stream`,
    `- [Türkçe Sürüm](${siteBase}/tr/): Canonical Turkish research stream`,
    `- [AI Model Benchmarks & Rankings (EN)](${siteBase}/en/rankings/): Latest frontier and open-weight AI model rankings, pricing, and benchmark index`,
    `- [En İyi Yapay Zeka Modelleri Sıralaması (TR)](${siteBase}/tr/rankings/): Güncel yapay zeka modelleri benchmark sıralaması ve fiyat karşılaştırması`,
    `- [Latest AI Model Releases (EN)](${siteBase}/en/models/): Chronological release directory of frontier text, video, image, audio, and decision models`,
    `- [Son Çıkan Yapay Zeka Modelleri (TR)](${siteBase}/tr/models/): En son çıkan dil, video, görsel, ses ve karar modelleri`,
    `- [Primary RSS Feed (EN)](${siteBase}/rss.xml): Full English RSS 2.0 feed`,
    ...SUPPORTED_LANGS.map(
      (lang) => `- [RSS Feed (${LANG_META[lang].nativeName})](${siteBase}/${lang}/rss.xml): ${LANG_META[lang].nativeName} signal stream`
    ),
    `- [XML Sitemap](${siteBase}/sitemap.xml): Complete multilingual article & topic index`,
    `- [Google News Sitemap](${siteBase}/news-sitemap.xml): Recent 72-hour published signal URLs`,
    '',
    '## Topic Hubs',
    ...professions.map(
      (prof) =>
        `- [${UI.en.professions[prof]} (EN)](${siteBase}/en/topic/${prof}/) · [${UI.tr.professions[prof]} (TR)](${siteBase}/tr/topic/${prof}/)`
    ),
    '',
    '## Editorial Methodology & Transparency',
    `- [AI Transparency & Primary-Source Policy (EN)](${siteBase}/en/legal/ai-transparency/): 5-stage Scout -> Skeptic -> Synthesizer -> Humanizer -> Localizer verification methodology`,
    `- [Yapay Zeka Şeffaflık ve Doğrulama Politikası (TR)](${siteBase}/tr/legal/ai-transparency/): 5 aşamalı birincil kaynak doğrulama metodolojisi`,
    `- [Developer & Architecture Profile](${siteBase}/en/developer/): Technical stack and editorial infrastructure`,
    '',
    '## Latest English Signals',
    ...enSignals.slice(0, 20).map((signal) => formatSignalBullet(siteBase, 'en', signal)),
    '',
    '## Son Türkçe Analizler',
    ...trSignals.slice(0, 15).map((signal) => formatSignalBullet(siteBase, 'tr', signal)),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
