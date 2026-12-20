import type { APIRoute } from 'astro';
import { formatSignalDate, SUPPORTED_LANGS, UI, type Lang } from '../../i18n/ui';
import {
  getAllSignals,
  getSignalSeq,
  getSignalsByLang,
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
  const langSignals = await getSignalsByLang(lang);
  const subtopicsMap = getSubtopicsByTranslationKey(allSignals);

  const items = langSignals.map((s) => ({
    k: s.translationKey,
    seq: getSignalSeq(s.id),
    s: s.slug,
    t: s.title,
    sub: s.subtitle,
    d: formatSignalDate(s.publishedAt, lang),
    dt: s.publishedAt,
    sc: Math.min(100, Math.max(0, Math.round(s.importanceScore))),
    sr: s.signalStrength,
    srRank: STRENGTH_RANK[s.signalStrength] ?? 1,
    srLbl: t.signalStrength[s.signalStrength],
    p: s.profession,
    sp: s.secondaryProfessions ?? [],
    st: subtopicsMap.get(s.translationKey) ?? [],
    bl: t.bylineIn(t.professions[s.profession]),
    meta: `${t.sourcesScanned(s.sourcePlatforms.length)} · ${t.readTimeLabel(s.readTimeMinutes)}`,
  }));

  const payload = {
    lang,
    labels: {
      aiEditorBadge: t.aiEditorBadge,
      transparencyHref: `/${lang}/legal/ai-transparency/`,
      importanceLabel: t.importanceLabel,
      readBadge: t.readState.readBadge,
      markRead: t.readState.markRead,
      markUnread: t.readState.markUnread,
      save: t.actions.save,
      share: t.actions.share,
      copied: t.actions.copied,
    },
    items,
  };

  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
