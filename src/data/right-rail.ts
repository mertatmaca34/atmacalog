import { computeRankingSnapshots, MODEL_RELEASES, type RankedModelRow } from './model-rankings';
import { formatSignalDate, UI, type Lang, type ProfessionKey } from '../i18n/ui';
import { getSubtopicsForSignal, STRENGTH_RANK, type SignalData } from '../lib/signals';

export interface RightRailCopy {
  miniRanking: {
    eyebrow: string;
    title: string;
  };
  models: {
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
      eyebrow: 'OVERALL RANKING',
      title: 'Top 5 AI Models',
    },
    models: {
      title: 'AI Models',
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
      eyebrow: 'RANKING GENERAL',
      title: 'Top 5 Modelos IA',
    },
    models: {
      title: 'Modelos de IA',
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
      eyebrow: 'GESAMTRANGLISTE',
      title: 'Top 5 KI-Modelle',
    },
    models: {
      title: 'KI-Modelle',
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
      eyebrow: 'CLASSEMENT GÉNÉRAL',
      title: 'Top 5 Modèles IA',
    },
    models: {
      title: 'Modèles IA',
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
      eyebrow: 'RANKING GERAL',
      title: 'Top 5 Modelos IA',
    },
    models: {
      title: 'Modelos de IA',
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
      eyebrow: 'GENEL SIRALAMA',
      title: 'Güncel Top 5 Model',
    },
    models: {
      title: 'Yapay Zeka Modelleri',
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
}

const AI_MODEL_DATE_ENTRIES: ReadonlyArray<{
  name: string;
  releaseDate: string;
  translationKey: string;
}> = [
  { name: 'Gemini 4 Live', releaseDate: '2026-12-02', translationKey: 'deepmind-gemini-4-live-translate-launch' },
  { name: 'Amazon Ergo', releaseDate: '2026-12-01', translationKey: 'amazon-ergo-open-weights-launch' },
  { name: 'GLM-5.4', releaseDate: '2026-11-23', translationKey: 'zai-glm-5-4-loop-transformer-launch' },
  { name: 'Gemini 4 Neon', releaseDate: '2026-11-18', translationKey: 'deepmind-gemini-4-neon-launch' },
  { name: 'GPT-6.2 Astra & Sol', releaseDate: '2026-11-17', translationKey: 'openai-gpt-6-2-astra-sol-launch' },
  { name: 'Qwen4-Max', releaseDate: '2026-11-16', translationKey: 'alibaba-qwen4-max-launch' },
  { name: 'Gemini 4 Hydrogen', releaseDate: '2026-11-12', translationKey: 'deepmind-gemini-4-hydrogen-launch' },
  { name: 'Claude Fable 5.2', releaseDate: '2026-11-09', translationKey: 'anthropic-claude-fable-5-2-launch' },
  { name: 'Gemini 4 Carbon', releaseDate: '2026-10-28', translationKey: 'deepmind-gemini-4-carbon-launch' },
  { name: 'GPT-6.1 Terra', releaseDate: '2026-10-26', translationKey: 'openai-gpt-6-1-terra-launch' },
  { name: 'Gemini 4 Argon', releaseDate: '2026-10-13', translationKey: 'deepmind-gemini-4-argon-launch' },
  { name: 'Claude Haiku 5.5', releaseDate: '2026-10-07', translationKey: 'anthropic-claude-haiku-5-5-launch' },
  { name: 'Mistral Large 4', releaseDate: '2026-10-06', translationKey: 'mistral-large-4-launch' },
  { name: 'GPT-6.1 Sol', releaseDate: '2026-09-29', translationKey: 'openai-gpt-6-1-sol-launch' },
  { name: 'Claude Sonnet 5.5', releaseDate: '2026-09-28', translationKey: 'anthropic-claude-sonnet-5-5-launch' },
  { name: 'GPT-6 Sol & Luna', releaseDate: '2026-09-22', translationKey: 'openai-gpt-6-sol-luna-launch' },
  { name: 'Claude Opus 5.5', releaseDate: '2026-09-22', translationKey: 'anthropic-claude-opus-5-5-launch' },
  { name: 'Grok 4.7', releaseDate: '2026-09-21', translationKey: 'xai-grok-4-7-launch' },
  { name: 'GPT-6 Astra', releaseDate: '2026-09-03', translationKey: 'openai-gpt-6-astra-launch' },
  { name: 'DeepSeek-V4-Pro', releaseDate: '2026-08-13', translationKey: 'deepseek-v4-pro-ga-launch' },
  { name: 'Grok 4.6', releaseDate: '2026-08-12', translationKey: 'xai-grok-4-6-launch' },
  { name: 'Qwen3.8-Max', releaseDate: '2026-08-03', translationKey: 'alibaba-qwen3-8-max-launch' },
  { name: 'Claude Opus 5', releaseDate: '2026-07-24', translationKey: 'anthropic-claude-opus-5-launch' },
  { name: 'Kimi K3', releaseDate: '2026-07-16', translationKey: 'moonshot-kimi-k3-launch' },
  { name: 'Kimi K2.7 Code', releaseDate: '2026-06-12', translationKey: 'moonshot-kimi-k2-7-code-launch' },
  { name: 'Claude Fable 5', releaseDate: '2026-06-09', translationKey: 'anthropic-claude-fable-5-mythos-5-launch' },
  { name: 'DeepSeek-V4', releaseDate: '2026-04-24', translationKey: 'deepseek-v4-architecture-preview-launch' },
  { name: 'GLM-5', releaseDate: '2026-02-11', translationKey: 'zai-glm-5-open-weights-launch' },
  { name: 'Llama 4', releaseDate: '2025-04-05', translationKey: 'meta-llama-4-scout-maverick-launch' },
];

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

  const top5Models = latestStandings.slice(0, 5).map((row) => {
    const slug = slugByTranslationKey.get(row.model.translationKey);
    return {
      row,
      href: slug ? `/${lang}/${slug}/` : `/${lang}/rankings/`,
      pct: Math.min(100, Math.round((row.model.indexScore / 68) * 100)),
    };
  });

  const modelTimeline: RightRailModelDateItem[] = AI_MODEL_DATE_ENTRIES.map((entry) => {
    const slug = slugByTranslationKey.get(entry.translationKey);
    return {
      name: entry.name,
      releaseDate: entry.releaseDate,
      dateLabel: formatModelReleaseDate(entry.releaseDate, lang),
      href: slug ? `/${lang}/${slug}/` : `/${lang}/rankings/`,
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
      st: getSubtopicsForSignal(s),
      sr: STRENGTH_RANK[s.signalStrength] ?? 1,
      sc: s.importanceScore,
    })),
  };

  const result: RightRailPreparedData = {
    top5Models,
    modelTimeline,
    highUnreadDefault,
    safeAssistantJson: JSON.stringify(assistantPayload).replace(/</g, '\\u003c'),
  };

  rightRailCache.set(cacheKey, result);
  return result;
}
