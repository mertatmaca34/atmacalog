import {
  computeRankingSnapshots,
  computeValueRankings,
  formatPriceUsd,
  formatValueRatio,
  getLatestModelReleases,
  LATEST_MODELS_PAGE_COPY,
  MODEL_RELEASES,
  type RankedModelRow,
  type ValueRankedModelRow,
} from './model-rankings';
import { formatSignalDate, UI, type Lang, type ProfessionKey } from '../i18n/ui';
import { getSubtopicsForSignal, STRENGTH_RANK, type SignalData } from '../lib/signals';

export interface RightRailCopy {
  miniRanking: {
    eyebrow: string;
    title: string;
  };
  valueRanking: {
    eyebrow: string;
    title: string;
  };
  models: {
    eyebrow: string;
    title: string;
  };
  assistant: {
    title: string;
    allCaughtUp: string;
    markReadAria: string;
  };
  trustNote: {
    summary: string;
    transparencyLink: string;
  };
}

export const RIGHT_RAIL_COPY: Record<Lang, RightRailCopy> = {
  en: {
    miniRanking: {
      eyebrow: 'BEST AI MODELS',
      title: 'Top 5 AI Models',
    },
    valueRanking: {
      eyebrow: 'PRICE / PERFORMANCE',
      title: 'Best Value Models',
    },
    models: {
      eyebrow: 'NEW RELEASES',
      title: 'Latest Model Releases',
    },
    assistant: {
      title: 'Recommended',
      allCaughtUp: 'All 90+ priority signals caught up in this scope.',
      markReadAria: 'Mark as read',
    },
    trustNote: {
      summary: 'Primary-source verified · No ads',
      transparencyLink: 'AI Methodology',
    },
  },
  es: {
    miniRanking: {
      eyebrow: 'MEJORES MODELOS',
      title: 'Top 5 Modelos IA',
    },
    valueRanking: {
      eyebrow: 'CALIDAD / PRECIO',
      title: 'Modelos Calidad/Precio',
    },
    models: {
      eyebrow: 'ÚLTIMOS LANZAMIENTOS',
      title: 'Últimos Modelos',
    },
    assistant: {
      title: 'Recomendados',
      allCaughtUp: 'Todo al día en las señales 90+ de este filtro.',
      markReadAria: 'Marcar como leído',
    },
    trustNote: {
      summary: 'Fuentes primarias verificadas · Sin anuncios',
      transparencyLink: 'Metodología IA',
    },
  },
  de: {
    miniRanking: {
      eyebrow: 'BESTE KI-MODELLE',
      title: 'Top 5 KI-Modelle',
    },
    valueRanking: {
      eyebrow: 'PREIS / LEISTUNG',
      title: 'Top Preis-Leistung',
    },
    models: {
      eyebrow: 'NEUE RELEASES',
      title: 'Neueste KI-Modelle',
    },
    assistant: {
      title: 'Empfohlen',
      allCaughtUp: 'Alle 90+-Signale in diesem Bereich gelesen.',
      markReadAria: 'Als gelesen markieren',
    },
    trustNote: {
      summary: 'Primärquellen geprüft · Werbefrei',
      transparencyLink: 'KI-Methodik',
    },
  },
  fr: {
    miniRanking: {
      eyebrow: 'MEILLEURS MODÈLES',
      title: 'Top 5 Modèles IA',
    },
    valueRanking: {
      eyebrow: 'QUALITÉ / PRIX',
      title: 'Meilleurs Rapport Q/P',
    },
    models: {
      eyebrow: 'DERNIÈRES SORTIES',
      title: 'Derniers Modèles',
    },
    assistant: {
      title: 'Recommandés',
      allCaughtUp: 'Tous les signaux 90+ de ce filtre ont été lus.',
      markReadAria: 'Marquer comme lu',
    },
    trustNote: {
      summary: 'Sources primaires vérifiées · Sans pub',
      transparencyLink: 'Méthodologie IA',
    },
  },
  pt: {
    miniRanking: {
      eyebrow: 'MELHORES MODELOS',
      title: 'Top 5 Modelos IA',
    },
    valueRanking: {
      eyebrow: 'CUSTO / BENEFÍCIO',
      title: 'Top Custo-Benefício',
    },
    models: {
      eyebrow: 'LANÇAMENTOS',
      title: 'Modelos Recentes',
    },
    assistant: {
      title: 'Recomendados',
      allCaughtUp: 'Todos os sinais 90+ deste filtro foram lidos.',
      markReadAria: 'Marcar como lido',
    },
    trustNote: {
      summary: 'Fontes primárias verificadas · Sem anúncios',
      transparencyLink: 'Metodologia IA',
    },
  },
  tr: {
    miniRanking: {
      eyebrow: 'EN İYİ MODELLER',
      title: 'Güncel Top 5 Model',
    },
    valueRanking: {
      eyebrow: 'FİYAT / PERFORMANS',
      title: 'En F/P Modeller',
    },
    models: {
      eyebrow: 'SON ÇIKANLAR',
      title: 'Son Çıkan Modeller',
    },
    assistant: {
      title: 'Tavsiye Edilenler',
      allCaughtUp: 'Bu alandaki tüm 90+ kritik sinyalleri okudun.',
      markReadAria: 'Okundu işaretle',
    },
    trustNote: {
      summary: 'Birincil kaynak doğrulamalı · Reklamsız',
      transparencyLink: 'AI Şeffaflığı',
    },
  },
};

export interface RightRailModelDateItem {
  name: string;
  releaseDate: string;
  dateLabel: string;
  href: string;
  isExternal: boolean;
}

function formatModelReleaseDate(isoDate: string, lang: Lang): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(Date.UTC(year, (month ?? 1) - 1, day ?? 1));
  return new Intl.DateTimeFormat(UI[lang].dateLocale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export interface RightRailPriorityPreview {
  translationKey: string;
  slug: string;
  title: string;
  dateLabel: string;
  readTimeLabel: string;
}

export interface RightRailPreparedData {
  top5Models: Array<{ row: RankedModelRow; href: string; pct: number }>;
  top5ValueModels: Array<{
    row: ValueRankedModelRow;
    href: string;
    priceLabel: string;
    ratioLabel: string;
    pct: number;
  }>;
  modelTimeline: RightRailModelDateItem[];
  highUnreadDefault: RightRailPriorityPreview[];
  safeAssistantJson: string;
}

const rightRailCache = new Map<string, RightRailPreparedData>();

export function getPreparedRightRailData(
  lang: Lang,
  signals: SignalData[]
): RightRailPreparedData {
  const cacheKey = `${lang}:${signals.length}`;
  const cached = rightRailCache.get(cacheKey);
  if (cached) return cached;

  const t = UI[lang];
  const copy = RIGHT_RAIL_COPY[lang];
  const snapshots = computeRankingSnapshots(MODEL_RELEASES);
  const latestStandings = snapshots[snapshots.length - 1]?.standings ?? [];

  const slugByTranslationKey = new Map<string, string>(
    signals.map((s) => [s.translationKey, s.slug])
  );

  const leaderScore = Math.max(latestStandings[0]?.model.indexScore ?? 68, 68);

  const top5Models = latestStandings.slice(0, 5).map((row) => {
    const slug = slugByTranslationKey.get(row.model.translationKey);
    return {
      row,
      href: slug ? `/${lang}/${slug}/` : `/${lang}/rankings/`,
      pct: Math.min(100, Math.round((row.model.indexScore / leaderScore) * 100)),
    };
  });

  const valueStandings = computeValueRankings();
  const topValueRatio = Math.max(valueStandings[0]?.valueRatio ?? 1, 1);
  const top5ValueModels = valueStandings.slice(0, 5).map((row) => {
    const slug = slugByTranslationKey.get(row.model.translationKey);
    // Log-compressed bar width so both 530x and 45x remain readable visually
    const pct = Math.max(
      18,
      Math.min(100, Math.round((Math.log10(row.valueRatio + 1) / Math.log10(topValueRatio + 1)) * 100))
    );
    return {
      row,
      href: slug ? `/${lang}/${slug}/` : `/${lang}/rankings/?tab=value`,
      priceLabel: formatPriceUsd(row.blendedPriceUsd),
      ratioLabel: `${formatValueRatio(row.valueRatio)} pt/$`,
      pct,
    };
  });

  const modelTimeline: RightRailModelDateItem[] = getLatestModelReleases(lang, signals)
    .slice(0, 14)
    .map((item) => {
      const internalHref = item.articleHref;
      const fallbackHref = item.publisherUrl || `/${lang}/${LATEST_MODELS_PAGE_COPY[lang] ? 'models' : 'rankings'}/`;
      return {
        name: item.name,
        releaseDate: item.releaseDate,
        dateLabel: formatModelReleaseDate(item.releaseDate, lang),
        href: internalHref || fallbackHref,
        isExternal: !internalHref && Boolean(item.publisherUrl),
      };
    });

  const formattedDates = signals.map((s) => formatSignalDate(s.publishedAt, lang));
  const highSignals = signals
    .map((s, idx) => ({ s, dateLabel: formattedDates[idx] }))
    .filter(({ s }) => s.importanceScore >= 90 || s.signalStrength === 'high');

  const highUnreadDefault: RightRailPriorityPreview[] = highSignals
    .slice(0, 3)
    .map(({ s, dateLabel }) => ({
      translationKey: s.translationKey,
      slug: s.slug,
      title: s.title,
      dateLabel,
      readTimeLabel: t.readTimeLabel(s.readTimeMinutes),
    }));

  const previewItemsMap = new Map<string, number>();
  const previewSignals: Array<{ s: SignalData; dateLabel: string }> = [];
  for (const item of highSignals.slice(0, 18)) {
    previewItemsMap.set(item.s.translationKey, 1);
    previewSignals.push(item);
  }
  for (let i = 0; i < signals.length && previewSignals.length < 24; i += 1) {
    const s = signals[i];
    if (!previewItemsMap.has(s.translationKey)) {
      previewItemsMap.set(s.translationKey, 1);
      previewSignals.push({ s, dateLabel: formattedDates[i] });
    }
  }

  const assistantPayload = {
    lang,
    dataUrl: `/${lang}/shell-data.json`,
    profLabels: t.professions as Record<ProfessionKey, string>,
    copy: copy.assistant,
    readTimeSuffix: lang === 'tr' ? 'dk' : lang === 'de' ? 'Min.' : 'min',
    items: previewSignals.map(({ s, dateLabel }) => ({
      k: s.translationKey,
      t: s.title,
      s: s.slug,
      d: dateLabel,
      m: s.readTimeMinutes,
      p: s.profession,
      sp: s.secondaryProfessions ?? [],
      st: getSubtopicsForSignal(s),
      sr: STRENGTH_RANK[s.signalStrength] ?? 1,
      sc: s.importanceScore,
    })),
  };

  const result: RightRailPreparedData = {
    top5Models,
    top5ValueModels,
    modelTimeline,
    highUnreadDefault,
    safeAssistantJson: JSON.stringify(assistantPayload).replace(/</g, '\\u003c'),
  };

  rightRailCache.set(cacheKey, result);
  return result;
}
