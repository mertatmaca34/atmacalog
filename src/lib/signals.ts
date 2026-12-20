import { getCollection, type CollectionEntry } from 'astro:content';
import {
  classifySignalSubInterests,
  INTEREST_CATEGORIES,
  type InterestSelectionId,
  type SubInterestId,
} from '../data/interests';
import { SUPPORTED_LANGS, type Lang, type ProfessionKey } from '../i18n/ui';

export type SignalEntry = CollectionEntry<'signals'>;
export type SignalData = SignalEntry['data'];

export const STRENGTH_RANK: Record<SignalData['signalStrength'], number> = {
  high: 3,
  structural: 2,
  emerging: 1,
};

let cachedSubtopicsMap: Map<string, SubInterestId[]> | null = null;

export function getSubtopicsByTranslationKey(allSignals: SignalData[]): Map<string, SubInterestId[]> {
  if (cachedSubtopicsMap && cachedSubtopicsMap.size > 0) return cachedSubtopicsMap;
  const enByKey = new Map<string, SignalData>();
  const fallbackByKey = new Map<string, SignalData>();
  for (const s of allSignals) {
    if (!fallbackByKey.has(s.translationKey)) fallbackByKey.set(s.translationKey, s);
    if (s.lang === 'en') enByKey.set(s.translationKey, s);
  }
  const map = new Map<string, SubInterestId[]>();
  for (const [key, fallback] of fallbackByKey.entries()) {
    const source = enByKey.get(key) ?? fallback;
    map.set(key, classifySignalSubInterests(source));
  }
  cachedSubtopicsMap = map;
  return map;
}

export function getSubtopicsForSignal(signal: SignalData): SubInterestId[] {
  return cachedSubtopicsMap?.get(signal.translationKey) ?? classifySignalSubInterests(signal);
}

export function countSignalsByInterest(
  signals: SignalData[],
  subtopicsMap: Map<string, SubInterestId[]>
): Record<InterestSelectionId, number> {
  const counts = {} as Record<InterestSelectionId, number>;
  for (const cat of INTEREST_CATEGORIES) {
    counts[cat.id] = 0;
    for (const sub of cat.subInterests) {
      counts[sub.id] = 0;
    }
  }
  for (const s of signals) {
    const profs = new Set([s.profession, ...(s.secondaryProfessions ?? [])]);
    for (const p of profs) {
      if (p in counts) counts[p] += 1;
    }
    const subs = subtopicsMap.get(s.translationKey) ?? classifySignalSubInterests(s);
    for (const sub of subs) {
      counts[sub] = (counts[sub] ?? 0) + 1;
    }
  }
  return counts;
}

let cachedAllSignals: SignalData[] | null = null;
let cachedSignalsByLang: Map<Lang, SignalData[]> | null = null;
let cachedLangSwitchByKey: Map<string, Record<Lang, string>> | null = null;

export function getSignalSeq(id: string): number {
  const m = /^SIG-(\d{4})-(\d+)$/i.exec(String(id || '').trim());
  if (!m) return 0;
  return Number(m[1]) * 1_000_000 + Number(m[2]);
}

export async function getAllSignals(): Promise<SignalData[]> {
  if (import.meta.env.PROD && cachedAllSignals) return cachedAllSignals;
  const entries = await getCollection('signals');
  const sorted = entries
    .map((entry) => entry.data)
    .sort(
      (a, b) =>
        b.publishedAt.localeCompare(a.publishedAt) ||
        getSignalSeq(b.id) - getSignalSeq(a.id) ||
        b.importanceScore - a.importanceScore ||
        STRENGTH_RANK[b.signalStrength] - STRENGTH_RANK[a.signalStrength]
    );
  if (import.meta.env.PROD) {
    cachedAllSignals = sorted;
  }
  return sorted;
}

export async function getSignalsByLang(lang: Lang): Promise<SignalData[]> {
  if (import.meta.env.PROD && cachedSignalsByLang) {
    return cachedSignalsByLang.get(lang) ?? [];
  }
  const all = await getAllSignals();
  if (import.meta.env.PROD) {
    const byLang = new Map<Lang, SignalData[]>();
    for (const l of SUPPORTED_LANGS) byLang.set(l, []);
    for (const s of all) {
      byLang.get(s.lang as Lang)?.push(s);
    }
    cachedSignalsByLang = byLang;
    return byLang.get(lang) ?? [];
  }
  return all.filter((signal) => signal.lang === lang);
}

export function getGundemSignals(signals: SignalData[]): SignalData[] {
  return [...signals].sort(
    (a, b) =>
      b.publishedAt.localeCompare(a.publishedAt) ||
      b.importanceScore - a.importanceScore ||
      STRENGTH_RANK[b.signalStrength] - STRENGTH_RANK[a.signalStrength] ||
      getSignalSeq(b.id) - getSignalSeq(a.id)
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
  if (!translationKey) return buildStaticLangLinks();

  if (import.meta.env.PROD && cachedLangSwitchByKey) {
    return cachedLangSwitchByKey.get(translationKey) ?? buildStaticLangLinks();
  }

  if (import.meta.env.PROD) {
    const byKey = new Map<string, Record<Lang, string>>();
    for (const s of allSignals) {
      let rec = byKey.get(s.translationKey);
      if (!rec) {
        rec = buildStaticLangLinks();
        byKey.set(s.translationKey, rec);
      }
      rec[s.lang as Lang] = `/${s.lang}/${s.slug}/`;
    }
    cachedLangSwitchByKey = byKey;
    return byKey.get(translationKey) ?? buildStaticLangLinks();
  }

  const map = buildStaticLangLinks();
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

export function getRelatedSignals(
  signal: SignalData,
  langSignals: SignalData[],
  allSignals: SignalData[],
  limit = 3
): SignalData[] {
  const subtopicsMap = getSubtopicsByTranslationKey(allSignals);
  const currentSubs = new Set(subtopicsMap.get(signal.translationKey) ?? []);
  const currentProfs = new Set([signal.profession, ...(signal.secondaryProfessions ?? [])]);

  const scored = langSignals
    .filter((candidate) => candidate.translationKey !== signal.translationKey)
    .map((candidate) => {
      const candidateSubs = subtopicsMap.get(candidate.translationKey) ?? [];
      let overlap = 0;
      for (const sub of candidateSubs) {
        if (currentSubs.has(sub)) overlap += 1;
      }

      let matchScore = overlap * 10;
      if (candidate.profession === signal.profession) {
        matchScore += 5;
      } else if (
        currentProfs.has(candidate.profession) ||
        (candidate.secondaryProfessions ?? []).some((p) => currentProfs.has(p))
      ) {
        matchScore += 2;
      }

      return { candidate, matchScore };
    })
    .filter((entry) => entry.matchScore > 0)
    .sort(
      (a, b) =>
        b.matchScore - a.matchScore ||
        b.candidate.publishedAt.localeCompare(a.candidate.publishedAt) ||
        b.candidate.importanceScore - a.candidate.importanceScore ||
        a.candidate.id.localeCompare(b.candidate.id)
    );

  return scored.slice(0, limit).map((entry) => entry.candidate);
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
