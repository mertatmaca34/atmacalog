import { computeRankingSnapshots, MODEL_RELEASES, type RankedModelRow } from './model-rankings';
import { formatSignalDate, UI, type Lang, type ProfessionKey } from '../i18n/ui';
import { STRENGTH_RANK, type SignalData } from '../lib/signals';

export interface RightRailCopy {
  miniRanking: {
    eyebrow: string;
    title: string;
    timelineLink: string;
    ceilingLabel: string;
    pointsSuffix: string;
  };
  assistant: {
    eyebrow: string;
    title: string;
    readProgressLabel: string;
    criticalUnreadLabel: string;
    savedCountLabel: string;
    priorityQueueTitle: string;
    structuralFallbackTitle: string;
    allCaughtUp: string;
    savedQueueTitle: string;
    savedEmptyHint: string;
    viewAllSaved: string;
    markReadAria: string;
    removeSavedAria: string;
  };
  trustNote: {
    summary: string;
    transparencyLink: string;
  };
}

export const RIGHT_RAIL_COPY: Record<Lang, RightRailCopy> = {
  en: {
    miniRanking: {
      eyebrow: 'FRONTIER OVERALL',
      title: 'Top 5 AI Models',
      timelineLink: 'Timeline',
      ceilingLabel: '#1 Ceiling',
      pointsSuffix: 'pts',
    },
    assistant: {
      eyebrow: 'PERSONAL WORKSPACE',
      title: 'Reading Assistant',
      readProgressLabel: 'Read',
      criticalUnreadLabel: '3/3 Unread',
      savedCountLabel: 'Saved',
      priorityQueueTitle: 'Must-Read (3/3 Signal)',
      structuralFallbackTitle: 'Next Unread Signals',
      allCaughtUp: 'All 3/3 signals caught up in this scope.',
      savedQueueTitle: 'Reading List',
      savedEmptyHint: 'Bookmark any card to pin it here for later.',
      viewAllSaved: 'All',
      markReadAria: 'Mark as read',
      removeSavedAria: 'Remove from saved',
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
      timelineLink: 'Cronología',
      ceilingLabel: 'Techo #1',
      pointsSuffix: 'pts',
    },
    assistant: {
      eyebrow: 'TU MESA PERSONAL',
      title: 'Asistente de Lectura',
      readProgressLabel: 'Leído',
      criticalUnreadLabel: '3/3 Sin leer',
      savedCountLabel: 'Guardados',
      priorityQueueTitle: 'Imprescindibles (3/3)',
      structuralFallbackTitle: 'Siguientes sin leer',
      allCaughtUp: 'Todo al día en las señales 3/3 de este filtro.',
      savedQueueTitle: 'Lista de lectura',
      savedEmptyHint: 'Usa el marcador en cualquier tarjeta para fijarla aquí.',
      viewAllSaved: 'Todos',
      markReadAria: 'Marcar como leído',
      removeSavedAria: 'Quitar de guardados',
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
      timelineLink: 'Zeitleiste',
      ceilingLabel: '#1-Spitze',
      pointsSuffix: 'Pkt',
    },
    assistant: {
      eyebrow: 'DEIN ARBEITSBEREICH',
      title: 'Leseassistent',
      readProgressLabel: 'Gelesen',
      criticalUnreadLabel: '3/3 Offen',
      savedCountLabel: 'Gespeichert',
      priorityQueueTitle: 'Pflichtlektüre (3/3)',
      structuralFallbackTitle: 'Nächste ungelesene Signale',
      allCaughtUp: 'Alle 3/3-Signale in diesem Bereich gelesen.',
      savedQueueTitle: 'Leseliste',
      savedEmptyHint: 'Lesezeichen setzen, um Beiträge hier zu pinnen.',
      viewAllSaved: 'Alle',
      markReadAria: 'Als gelesen markieren',
      removeSavedAria: 'Aus Gespeicherten entfernen',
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
      timelineLink: 'Chronologie',
      ceilingLabel: 'Plafond #1',
      pointsSuffix: 'pts',
    },
    assistant: {
      eyebrow: 'ESPACE PERSONNEL',
      title: 'Assistant de Lecture',
      readProgressLabel: 'Lu',
      criticalUnreadLabel: '3/3 Non lus',
      savedCountLabel: 'Enregistrés',
      priorityQueueTitle: 'À ne pas manquer (3/3)',
      structuralFallbackTitle: 'Prochains non lus',
      allCaughtUp: 'Tous les signaux 3/3 de ce filtre ont été lus.',
      savedQueueTitle: 'Liste de lecture',
      savedEmptyHint: 'Cliquez sur le signet d’une carte pour l’épingler ici.',
      viewAllSaved: 'Tous',
      markReadAria: 'Marquer comme lu',
      removeSavedAria: 'Retirer des favoris',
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
      timelineLink: 'Linha do tempo',
      ceilingLabel: 'Teto #1',
      pointsSuffix: 'pts',
    },
    assistant: {
      eyebrow: 'SUA MESA DE LEITURA',
      title: 'Assistente de Leitura',
      readProgressLabel: 'Lido',
      criticalUnreadLabel: '3/3 Não lidos',
      savedCountLabel: 'Salvos',
      priorityQueueTitle: 'Leitura Prioritária (3/3)',
      structuralFallbackTitle: 'Próximos não lidos',
      allCaughtUp: 'Todos os sinais 3/3 deste filtro foram lidos.',
      savedQueueTitle: 'Lista de leitura',
      savedEmptyHint: 'Salve qualquer cartão para fixá-lo aqui.',
      viewAllSaved: 'Todos',
      markReadAria: 'Marcar como lido',
      removeSavedAria: 'Remover dos salvos',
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
      timelineLink: 'Zaman çizelgesi',
      ceilingLabel: '#1 Tavanı',
      pointsSuffix: 'puan',
    },
    assistant: {
      eyebrow: 'KİŞİSEL MASAN',
      title: 'Okuma Asistanı',
      readProgressLabel: 'Okunan',
      criticalUnreadLabel: '3/3 Okunmamış',
      savedCountLabel: 'Kayıtlı',
      priorityQueueTitle: 'Kaçırmaman Gerekenler (3/3)',
      structuralFallbackTitle: 'Sıradaki Okunmamışlar',
      allCaughtUp: 'Bu alandaki tüm 3/3 kritik sinyalleri okudun.',
      savedQueueTitle: 'Okuma Listen',
      savedEmptyHint: 'Daha sonra okumak için kartlardaki yer imine tıkla.',
      viewAllSaved: 'Tümü',
      markReadAria: 'Okundu işaretle',
      removeSavedAria: 'Kayıttan çıkar',
    },
    trustNote: {
      summary: 'Birincil kaynak doğrulamalı · Reklamsız',
      transparencyLink: 'AI Şeffaflığı',
    },
  },
};

export interface RightRailSparkPoint {
  x: number;
  y: number;
  score: number;
  color: string;
  name: string;
  date: string;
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
  sparkW: number;
  sparkH: number;
  sparkPoints: RightRailSparkPoint[];
  sparkLinePath: string;
  sparkAreaPath: string;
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
  const crownSteps = snapshots.filter((s) => s.isNewLeader);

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

  const sparkW = 228;
  const sparkH = 44;
  const sparkPadX = 12;
  const sparkPadY = 9;
  const sparkMin = 20;
  const sparkMax = 68;

  const sparkPoints: RightRailSparkPoint[] = crownSteps.map((snap, idx) => {
    const x =
      crownSteps.length <= 1
        ? sparkW / 2
        : Number(
            (sparkPadX + (idx / (crownSteps.length - 1)) * (sparkW - sparkPadX * 2)).toFixed(1)
          );
    const clamped = Math.max(sparkMin, Math.min(sparkMax, snap.leaderScore));
    const y = Number(
      (
        sparkPadY +
        (sparkH - sparkPadY * 2) -
        ((clamped - sparkMin) / (sparkMax - sparkMin)) * (sparkH - sparkPadY * 2)
      ).toFixed(1)
    );
    return {
      x,
      y,
      score: snap.leaderScore,
      color: snap.leader.labColor,
      name: snap.leader.shortName,
      date: formatSignalDate(snap.date, lang),
    };
  });

  const sparkLinePath = sparkPoints
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`)
    .join(' ');
  const sparkAreaPath =
    sparkPoints.length > 0
      ? `${sparkLinePath} L ${sparkPoints[sparkPoints.length - 1].x} ${sparkH - 2} L ${sparkPoints[0].x} ${sparkH - 2} Z`
      : '';

  const formattedDates = signals.map((s) => formatSignalDate(s.publishedAt, lang));
  const highSignals = signals
    .map((s, idx) => ({ s, dateLabel: formattedDates[idx] }))
    .filter(({ s }) => s.signalStrength === 'high');

  const highUnreadDefault: RightRailPriorityPreview[] = highSignals.slice(0, 3).map(({ s, dateLabel }) => ({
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
    sparkW,
    sparkH,
    sparkPoints,
    sparkLinePath,
    sparkAreaPath,
    highUnreadDefault,
    highTotalDefault: highSignals.length,
    totalSignalCount: signals.length,
    safeAssistantJson: JSON.stringify(assistantPayload).replace(/</g, '\\u003c'),
  };

  rightRailCache.set(cacheKey, result);
  return result;
}
