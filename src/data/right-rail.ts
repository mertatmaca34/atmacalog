import { computeRankingSnapshots, MODEL_RELEASES, type RankedModelRow } from './model-rankings';
import { formatSignalDate, UI, type Lang, type ProfessionKey } from '../i18n/ui';
import { STRENGTH_RANK, type SignalData } from '../lib/signals';

export interface RightRailCopy {
  miniRanking: {
    eyebrow: string;
    title: string;
  };
  assistant: {
    title: string;
    readProgressLabel: string;
    criticalUnreadLabel: string;
    savedCountLabel: string;
    priorityQueueTitle: string;
    structuralFallbackTitle: string;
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
      eyebrow: 'OVERALL RANKING',
      title: 'Top 5 AI Models',
    },
    assistant: {
      title: 'Reading Assistant',
      readProgressLabel: 'Read',
      criticalUnreadLabel: '3/3 Unread',
      savedCountLabel: 'Saved items',
      priorityQueueTitle: 'Recommended',
      structuralFallbackTitle: 'Next Unread',
      allCaughtUp: 'All 3/3 signals caught up in this scope.',
      markReadAria: 'Mark as read',
    },
    trustNote: {
      summary: 'Primary-source verified · No ads',
      transparencyLink: 'AI Methodology',
    },
  },
  es: {
    miniRanking: {
      eyebrow: 'RANKING GENERAL',
      title: 'Top 5 Modelos IA',
    },
    assistant: {
      title: 'Asistente de Lectura',
      readProgressLabel: 'Leído',
      criticalUnreadLabel: '3/3 Sin leer',
      savedCountLabel: 'Guardados',
      priorityQueueTitle: 'Recomendados',
      structuralFallbackTitle: 'Siguientes sin leer',
      allCaughtUp: 'Todo al día en las señales 3/3 de este filtro.',
      markReadAria: 'Marcar como leído',
    },
    trustNote: {
      summary: 'Fuentes primarias verificadas · Sin anuncios',
      transparencyLink: 'Metodología IA',
    },
  },
  de: {
    miniRanking: {
      eyebrow: 'GESAMTRANGLISTE',
      title: 'Top 5 KI-Modelle',
    },
    assistant: {
      title: 'Leseassistent',
      readProgressLabel: 'Gelesen',
      criticalUnreadLabel: '3/3 Offen',
      savedCountLabel: 'Gespeichert',
      priorityQueueTitle: 'Empfohlen',
      structuralFallbackTitle: 'Nächste ungelesen',
      allCaughtUp: 'Alle 3/3-Signale in diesem Bereich gelesen.',
      markReadAria: 'Als gelesen markieren',
    },
    trustNote: {
      summary: 'Primärquellen geprüft · Werbefrei',
      transparencyLink: 'KI-Methodik',
    },
  },
  fr: {
    miniRanking: {
      eyebrow: 'CLASSEMENT GÉNÉRAL',
      title: 'Top 5 Modèles IA',
    },
    assistant: {
      title: 'Assistant de Lecture',
      readProgressLabel: 'Lu',
      criticalUnreadLabel: '3/3 Non lus',
      savedCountLabel: 'Enregistrés',
      priorityQueueTitle: 'Recommandés',
      structuralFallbackTitle: 'Prochains non lus',
      allCaughtUp: 'Tous les signaux 3/3 de ce filtre ont été lus.',
      markReadAria: 'Marquer comme lu',
    },
    trustNote: {
      summary: 'Sources primaires vérifiées · Sans pub',
      transparencyLink: 'Méthodologie IA',
    },
  },
  pt: {
    miniRanking: {
      eyebrow: 'RANKING GERAL',
      title: 'Top 5 Modelos IA',
    },
    assistant: {
      title: 'Assistente de Leitura',
      readProgressLabel: 'Lido',
      criticalUnreadLabel: '3/3 Não lidos',
      savedCountLabel: 'Salvos',
      priorityQueueTitle: 'Recomendados',
      structuralFallbackTitle: 'Próximos não lidos',
      allCaughtUp: 'Todos os sinais 3/3 deste filtro foram lidos.',
      markReadAria: 'Marcar como lido',
    },
    trustNote: {
      summary: 'Fontes primárias verificadas · Sem anúncios',
      transparencyLink: 'Metodologia IA',
    },
  },
  tr: {
    miniRanking: {
      eyebrow: 'GENEL SIRALAMA',
      title: 'Güncel Top 5 Model',
    },
    assistant: {
      title: 'Okuma Asistanı',
      readProgressLabel: 'Okunan',
      criticalUnreadLabel: '3/3 Okunmamış',
      savedCountLabel: 'Kayıtlı içerikler',
      priorityQueueTitle: 'Tavsiye Edilenler',
      structuralFallbackTitle: 'Sıradaki Okunmamışlar',
      allCaughtUp: 'Bu alandaki tüm 3/3 kritik sinyalleri okudun.',
      markReadAria: 'Okundu işaretle',
    },
    trustNote: {
      summary: 'Birincil kaynak doğrulamalı · Reklamsız',
      transparencyLink: 'AI Şeffaflığı',
    },
  },
};

export interface RightRailPriorityPreview {
  translationKey: string;
  slug: string;
  title: string;
  dateLabel: string;
  readTimeLabel: string;
}

export interface RightRailPreparedData {
  top5Models: Array<{ row: RankedModelRow; href: string; pct: number }>;
  highUnreadDefault: RightRailPriorityPreview[];
  highTotalDefault: number;
  totalSignalCount: number;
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

  const top5Models = latestStandings.slice(0, 5).map((row) => {
    const slug = slugByTranslationKey.get(row.model.translationKey);
    return {
      row,
      href: slug ? `/${lang}/${slug}/` : `/${lang}/rankings/`,
      pct: Math.min(100, Math.round((row.model.indexScore / 68) * 100)),
    };
  });

  const formattedDates = signals.map((s) => formatSignalDate(s.publishedAt, lang));
  const highSignals = signals
    .map((s, idx) => ({ s, dateLabel: formattedDates[idx] }))
    .filter(({ s }) => s.signalStrength === 'high');

  const highUnreadDefault: RightRailPriorityPreview[] = highSignals
    .slice(0, 3)
    .map(({ s, dateLabel }) => ({
      translationKey: s.translationKey,
      slug: s.slug,
      title: s.title,
      dateLabel,
      readTimeLabel: t.readTimeLabel(s.readTimeMinutes),
    }));

  const assistantPayload = {
    lang,
    profLabels: t.professions as Record<ProfessionKey, string>,
    copy: copy.assistant,
    readTimeSuffix: lang === 'tr' ? 'dk' : lang === 'de' ? 'Min.' : 'min',
    items: signals.map((s, idx) => ({
      k: s.translationKey,
      t: s.title,
      s: s.slug,
      d: formattedDates[idx],
      m: s.readTimeMinutes,
      p: s.profession,
      sp: s.secondaryProfessions ?? [],
      sr: STRENGTH_RANK[s.signalStrength] ?? 1,
    })),
  };

  const result: RightRailPreparedData = {
    top5Models,
    highUnreadDefault,
    highTotalDefault: highSignals.length,
    totalSignalCount: signals.length,
    safeAssistantJson: JSON.stringify(assistantPayload).replace(/</g, '\\u003c'),
  };

  rightRailCache.set(cacheKey, result);
  return result;
}
