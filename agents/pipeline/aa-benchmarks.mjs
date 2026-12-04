/**
 * Live Artificial Analysis Intelligence Index v5 Leaderboard Fetcher & Parser.
 * Extracts verified composite Intelligence Index scores, blended prices,
 * latency, throughput, and context windows directly from artificialanalysis.ai.
 */

const AA_LEADERBOARD_URL = 'https://artificialanalysis.ai/leaderboards/models';
const USER_AGENT = 'AtmacaLog-Scout/2.0 (+https://atmacalog.com/en/legal/ai-transparency/)';

export function parseAaLeaderboardText(plainText) {
  const rows = [];
  const seen = new Set();

  // Pattern observed in AA leaderboard rendered text:
  // "<Model Name> <Effort?> <IndexScore> $<Price> <MedianTok/s> <TTFT> <Context> Model Providers"
  // or with "--" placeholders for missing price/speed/latency.
  const re =
    /([A-Za-z0-9][A-Za-z0-9.\-+: /(),]{1,56}?)\s+(\d{1,3}(?:\.\d+)?)\s+(\$\d+(?:\.\d+)?|--)\s+(\d+(?:\.\d+)?|--)\s+(\d+(?:\.\d+)?|--)\s+(\d+[kKmM])\s+Model Providers/g;

  for (const m of plainText.matchAll(re)) {
    const rawName = m[1].replace(/\s+/g, ' ').trim();
    // Strip leading "Model Providers" or table header artifacts if captured
    const cleanedName = rawName
      .replace(/^.*?\bModel Providers\b\s*/i, '')
      .replace(/^.*?\bFurther Analysis\b\s*/i, '')
      .trim();
    if (!cleanedName || cleanedName.length < 2) continue;

    const indexScore = Number(m[2]);
    if (!Number.isFinite(indexScore) || indexScore < 1 || indexScore > 120) continue;

    const key = cleanedName.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    let effortLabel = null;
    if (/\bxhigh\b/i.test(cleanedName)) effortLabel = 'xhigh';
    else if (/\bmax\b/i.test(cleanedName)) effortLabel = 'max';
    else if (/\bhigh\b/i.test(cleanedName)) effortLabel = 'high';

    const baseName = cleanedName
      .replace(/,\s*Default Fallback$/i, '')
      .replace(/\s+(?:Max|Xhigh|High|Medium|Low|Adaptive)$/i, '')
      .trim();

    rows.push({
      rawName: cleanedName,
      name: baseName,
      indexScore,
      effortLabel,
      blendedPriceUsd: m[3] === '--' ? null : Number(m[3].slice(1)),
      tokensPerSec: m[4] === '--' ? null : Number(m[4]),
      ttftSec: m[5] === '--' ? null : Number(m[5]),
      contextWindow: m[6],
    });
  }

  return rows;
}

export async function fetchAaLeaderboard({ timeoutMs = 12_000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(AA_LEADERBOARD_URL, {
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'text/html,application/xhtml+xml,*/*',
      },
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const html = await res.text();
    const plain = html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/\s+/g, ' ')
      .trim();
    return parseAaLeaderboardText(plain);
  } finally {
    clearTimeout(timer);
  }
}

export function normalizeModelKey(name) {
  return String(name || '')
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function findAaModelMatch(entries, modelName) {
  const target = normalizeModelKey(modelName);
  if (!target || !Array.isArray(entries)) return null;

  const exact = entries.find(
    (e) => normalizeModelKey(e.name) === target || normalizeModelKey(e.rawName) === target
  );
  if (exact) return exact;

  // Fallback: target words (including single digits like "4", "5") all present in entry name
  const tokens = target.split(' ').filter((w) => w.length >= 2 || /^\d+$/.test(w));
  if (!tokens.length) return null;

  const partialMatches = entries
    .filter((e) => {
      const hay = normalizeModelKey(e.name);
      return tokens.every((tok) => hay.includes(tok));
    })
    .sort((a, b) => b.indexScore - a.indexScore);

  return partialMatches[0] || null;
}
