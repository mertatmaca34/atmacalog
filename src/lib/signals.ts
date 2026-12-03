import { getCollection, type CollectionEntry } from 'astro:content';
import { SUPPORTED_LANGS, type Lang, type ProfessionKey } from '../i18n/ui';

export type SignalEntry = CollectionEntry<'signals'>;
export type SignalData = SignalEntry['data'];

export const STRENGTH_RANK: Record<SignalData['signalStrength'], number> = {
  high: 3,
  structural: 2,
  emerging: 1,
};

export async function getAllSignals(): Promise<SignalData[]> {
  const entries = await getCollection('signals');
  return entries
    .map((entry) => entry.data)
    .sort(
      (a, b) =>
        b.publishedAt.localeCompare(a.publishedAt) ||
        b.importanceScore - a.importanceScore ||
        STRENGTH_RANK[b.signalStrength] - STRENGTH_RANK[a.signalStrength] ||
        a.id.localeCompare(b.id)
    );
}

export async function getSignalsByLang(lang: Lang): Promise<SignalData[]> {
  const all = await getAllSignals();
  return all.filter((signal) => signal.lang === lang);
}

export function getGundemSignals(signals: SignalData[]): SignalData[] {
  return [...signals].sort(
    (a, b) =>
      b.publishedAt.localeCompare(a.publishedAt) ||
      b.importanceScore - a.importanceScore ||
      STRENGTH_RANK[b.signalStrength] - STRENGTH_RANK[a.signalStrength] ||
      a.id.localeCompare(b.id)
  );
}

export function buildStaticLangLinks(suffix = ''): Record<Lang, string> {
  const clean = suffix.replace(/^\/+|\/+$/g, '');
  const entries = SUPPORTED_LANGS.map((lang) => [
    lang,
    clean ? `/${lang}/${clean}/` : `/${lang}/`,
  ] as const);
  return Object.fromEntries(entries) as Record<Lang, string>;
}

export function buildLanguageSwitchMap(
  allSignals: SignalData[],
  translationKey?: string
): Record<Lang, string> {
  const map = buildStaticLangLinks();

  if (!translationKey) return map;

  for (const lang of SUPPORTED_LANGS) {
    const match = allSignals.find(
      (s) => s.lang === lang && s.translationKey === translationKey
    );
    if (match) {
      map[lang] = `/${lang}/${match.slug}/`;
    }
  }

  return map;
}

export function countSignalsByProfession(
  signals: SignalData[]
): Record<ProfessionKey, number> {
  const counts: Record<ProfessionKey, number> = {
    all: signals.length,
    software: 0,
    medicine: 0,
    law: 0,
    design: 0,
    psychology: 0,
    student: 0,
  };

  for (const signal of signals) {
    counts[signal.profession] += 1;
    for (const secondary of signal.secondaryProfessions ?? []) {
      if (secondary !== signal.profession) {
        counts[secondary] += 1;
      }
    }
  }

  return counts;
}
