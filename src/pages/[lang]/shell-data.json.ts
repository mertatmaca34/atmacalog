import type { APIRoute } from 'astro';
import { formatSignalDate, SUPPORTED_LANGS, UI, type Lang } from '../../i18n/ui';
import {
  getAllSignals,
  getGundemSignals,
  getSubtopicsByTranslationKey,
  STRENGTH_RANK,
} from '../../lib/signals';

export function getStaticPaths() {
  return SUPPORTED_LANGS.map((lang) => ({
    params: { lang },
  }));
}

export const GET: APIRoute = async ({ params }) => {
  const lang = params.lang as Lang;
  const t = UI[lang];
  const allSignals = await getAllSignals();
  const langSignals = allSignals.filter((s) => s.lang === lang);
  const sorted = getGundemSignals(langSignals);
  const subtopicsMap = getSubtopicsByTranslationKey(allSignals);

  const formattedDates = sorted.map((s) => formatSignalDate(s.publishedAt, lang));

  const gundem = sorted.map((s, idx) => ({
    k: s.translationKey,
    s: s.slug,
    t: s.gundemTitle,
    d: formattedDates[idx],
    dt: s.publishedAt,
    sc: Math.min(100, Math.max(0, Math.round(s.importanceScore))),
    sr: s.signalStrength,
    lb: t.signalStrength[s.signalStrength],
  }));

  const assistant = sorted.map((s, idx) => ({
    k: s.translationKey,
    t: s.title,
    s: s.slug,
    d: formattedDates[idx],
    m: s.readTimeMinutes,
    p: s.profession,
    sp: s.secondaryProfessions ?? [],
    st: subtopicsMap.get(s.translationKey) ?? [],
    sr: STRENGTH_RANK[s.signalStrength] ?? 1,
    sc: s.importanceScore,
  }));

  return new Response(JSON.stringify({ gundem, assistant }), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
