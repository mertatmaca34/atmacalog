/**
 * Deterministic URL normalization, title similarity deduplication,
 * content inventory loader, and hourly cooldown/cap state helpers.
 */

import fs from 'node:fs';
import path from 'node:path';
import { LANGS, PROFESSIONS } from './editorial-rules.mjs';

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'into', 'over', 'under', 'how', 'why',
  'what', 'when', 'new', 'data', 'study', 'report', 'update', 'shows', 'finds', 'using', 'more',
  'less', 'than', 'about', 'after', 'before', 'across', 'their', 'your', 'will', 'does', 'not',
  'are', 'was', 'were', 'has', 'have', 'had', 'its', 'but', 'can', 'may', 'our', 'via',
]);

export function normalizeUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  try {
    const u = new URL(rawUrl.trim());
    u.hash = '';
    const dropParams = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'ref', 'source', 'fbclid', 'gclid'];
    for (const p of dropParams) u.searchParams.delete(p);
    const host = u.hostname.toLowerCase().replace(/^www\./, '');
    const pathname = u.pathname.replace(/\/+$/, '') || '/';
    const search = u.searchParams.toString();
    return `https://${host}${pathname}${search ? `?${search}` : ''}`;
  } catch {
    return rawUrl.trim().toLowerCase();
  }
}

export function slugifyAscii(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

export function tokenizeTitle(title) {
  const words = String(title || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
  return new Set(words);
}

export function jaccardSimilarity(setA, setB) {
  if (!setA.size || !setB.size) return 0;
  let intersection = 0;
  for (const token of setA) {
    if (setB.has(token)) intersection += 1;
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

export function isDuplicateCandidate(candidate, inventory, threshold = 0.45) {
  const urls = Array.isArray(candidate.primaryUrls)
    ? candidate.primaryUrls
    : candidate.url
      ? [candidate.url]
      : [];

  for (const rawUrl of urls) {
    const norm = normalizeUrl(rawUrl);
    if (norm && inventory.existingUrlsSet.has(norm)) {
      return { duplicate: true, reason: `Primary URL already covered: ${norm}` };
    }
  }

  const candTokens = tokenizeTitle(candidate.title);
  for (const existing of inventory.existingTitleTokens) {
    const sim = jaccardSimilarity(candTokens, existing.tokens);
    if (sim >= threshold) {
      return {
        duplicate: true,
        reason: `Title overlaps existing signal (${(sim * 100).toFixed(0)}% >= ${(threshold * 100).toFixed(0)}%): "${existing.title}"`,
      };
    }
  }

  return { duplicate: false, reason: '' };
}

export function loadInventory(contentDir) {
  const existingKeys = new Set();
  const existingTitles = [];
  const recentHighTitles = [];
  const existingTitleTokens = [];
  const existingUrlsSet = new Set();
  const professionCounts = Object.fromEntries(PROFESSIONS.map((p) => [p, 0]));
  const publishedDates = [];
  let maxSeq = 0;
  const currentYear = new Date().getUTCFullYear();

  for (const lang of LANGS) {
    const dir = path.join(contentDir, lang);
    if (!fs.existsSync(dir)) continue;

    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.json'))) {
      let j;
      try {
        j = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
      } catch {
        continue;
      }

      if (lang === 'en') {
        existingKeys.add(j.translationKey);
        existingTitles.push(`${j.publishedAt} [${j.profession}] ${j.title}`);
        if (j.signalStrength === 'high') {
          recentHighTitles.push({ publishedAt: j.publishedAt || '', label: `${j.publishedAt} [${j.profession}] ${j.title}` });
        }
        existingTitleTokens.push({ title: j.title, tokens: tokenizeTitle(`${j.title} ${j.gundemTitle || ''}`) });
        if (professionCounts[j.profession] !== undefined) professionCounts[j.profession] += 1;
        if (j.publishedAt) publishedDates.push(j.publishedAt);
        const m = String(j.id || '').match(/^SIG-(\d{4})-(\d+)$/);
        if (m && Number(m[1]) === currentYear) {
          maxSeq = Math.max(maxSeq, Number(m[2]));
        }
      }

      for (const s of j.sources || []) {
        if (s?.url) existingUrlsSet.add(normalizeUrl(s.url));
      }
    }
  }

  const todayIso = new Date().toISOString().slice(0, 10);
  const publishedTodayCount = publishedDates.filter((d) => d === todayIso).length;
  const nextId = `SIG-${currentYear}-${String(maxSeq + 1).padStart(3, '0')}`;
  const underCovered = [...PROFESSIONS].sort((a, b) => professionCounts[a] - professionCounts[b]);

  const topRecentHigh = recentHighTitles
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 6)
    .map((x) => x.label);

  return {
    nextId,
    todayIso,
    publishedTodayCount,
    existingKeys: Array.from(existingKeys),
    existingTitles,
    recentHighTitles: topRecentHigh,
    existingTitleTokens,
    existingUrls: Array.from(existingUrlsSet),
    existingUrlsSet,
    professionCounts,
    priorityProfessions: underCovered.slice(0, 3),
  };
}

export function checkCadenceGate({ inventory, maxPerDay = 24, cooldownHours = 0, lastPublishedIso = null, force = false }) {
  if (force) {
    return { allowed: true, reason: 'Forced override enabled.' };
  }
  if (inventory.publishedTodayCount >= maxPerDay) {
    return {
      allowed: false,
      reason: `Daily cap reached (${inventory.publishedTodayCount}/${maxPerDay} signals published on ${inventory.todayIso}).`,
    };
  }
  if (lastPublishedIso && cooldownHours > 0) {
    const elapsedMs = Date.now() - Date.parse(lastPublishedIso);
    const minMs = cooldownHours * 3600 * 1000;
    if (!Number.isNaN(elapsedMs) && elapsedMs < minMs) {
      const remainingMin = Math.ceil((minMs - elapsedMs) / 60000);
      return {
        allowed: false,
        reason: `Cooldown active (${remainingMin}m remaining before next publish window).`,
      };
    }
  }
  return { allowed: true, reason: '' };
}

/**
 * Updates an in-memory inventory object after publishing (or dry-running) a signal
 * so subsequent signals in the same hourly batch receive sequential IDs and dedupe state.
 */
export function recordSignalInInventory(inventory, signal, extraUrls = []) {
  const yearMatch = String(signal?.id || inventory.nextId || '').match(/^SIG-(\d{4})-(\d+)$/);
  const currentYear = yearMatch ? Number(yearMatch[1]) : new Date().getUTCFullYear();
  const currentSeq = yearMatch ? Number(yearMatch[2]) : 0;
  inventory.nextId = `SIG-${currentYear}-${String(currentSeq + 1).padStart(3, '0')}`;

  if (signal?.translationKey && !inventory.existingKeys.includes(signal.translationKey)) {
    inventory.existingKeys.push(signal.translationKey);
  }
  if (signal?.title) {
    inventory.existingTitles.push(`${signal.publishedAt || inventory.todayIso} [${signal.profession}] ${signal.title}`);
    inventory.existingTitleTokens.push({
      title: signal.title,
      tokens: tokenizeTitle(`${signal.title} ${signal.gundemTitle || ''}`),
    });
  }

  const urls = [
    ...(signal?.sources || []).map((s) => s?.url),
    ...(Array.isArray(extraUrls) ? extraUrls : []),
  ];
  for (const rawUrl of urls) {
    const norm = normalizeUrl(rawUrl);
    if (norm && !inventory.existingUrlsSet.has(norm)) {
      inventory.existingUrlsSet.add(norm);
      inventory.existingUrls.push(norm);
    }
  }

  if (signal?.profession && inventory.professionCounts[signal.profession] !== undefined) {
    inventory.professionCounts[signal.profession] += 1;
    inventory.priorityProfessions = [...PROFESSIONS]
      .sort((a, b) => inventory.professionCounts[a] - inventory.professionCounts[b])
      .slice(0, 3);
  }
  if (signal?.publishedAt === inventory.todayIso) {
    inventory.publishedTodayCount += 1;
  }

  return inventory;
}

/**
 * Resolves the accurate publishedAt date (YYYY-MM-DD) for a signal.
 * If the primary source is from an earlier date within the lookback window (default 180 days / 6 months),
 * preserves the story's original publication date so historical/backfill items appear at their real date.
 */
export function resolveSignalPublishedDate(candidateDate, todayIso, maxAgeDays = 180) {
  const safeToday = /^\d{4}-\d{2}-\d{2}$/.test(todayIso || '')
    ? todayIso
    : new Date().toISOString().slice(0, 10);

  if (!/^\d{4}-\d{2}-\d{2}$/.test(candidateDate || '')) {
    return safeToday;
  }

  const candTs = Date.parse(`${candidateDate}T00:00:00Z`);
  const todayTs = Date.parse(`${safeToday}T00:00:00Z`);
  if (Number.isNaN(candTs) || Number.isNaN(todayTs)) {
    return safeToday;
  }

  if (candTs > todayTs) {
    return safeToday;
  }

  const ageDays = (todayTs - candTs) / (86400 * 1000);
  if (ageDays <= maxAgeDays) {
    return candidateDate;
  }

  return safeToday;
}
