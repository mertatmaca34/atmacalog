/**
 * Live Artificial Analysis Intelligence Index v5 Leaderboard Fetcher & Parser.
 * Extracts verified composite Intelligence Index scores, blended prices,
 * latency, throughput, and context windows directly from artificialanalysis.ai.
 */

const AA_LEADERBOARD_URL = 'https://artificialanalysis.ai/leaderboards/models';
const AA_MEDIA_ARENA_URLS = {
  video: {
    name: 'AA-Video-T2V v2.1 (Elo)',
    sourceUrl: 'https://artificialanalysis.ai/video/leaderboard/text-to-video',
  },
  image: {
    name: 'AA-Image-T2I v2.1 (Elo)',
    sourceUrl: 'https://artificialanalysis.ai/image/leaderboard/text-to-image',
  },
  speech: {
    name: 'AA Speech to Speech Index v2',
    sourceUrl: 'https://artificialanalysis.ai/speech-to-speech',
  },
  audio: {
    name: 'AA Provider Voice Arena (Elo)',
    sourceUrl: 'https://artificialanalysis.ai/text-to-speech/leaderboard',
  },
  decision: {
    name: 'AA Decision Index v2.1',
    sourceUrl: 'https://artificialanalysis.ai/evaluations/artificial-analysis-decision-index',
  },
};
const USER_AGENT = 'AtmacaLog-Scout/2.0 (+https://atmacalog.com/en/legal/ai-transparency/)';

export function stripHtmlToPlain(html) {
  return String(html || '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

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
    return parseAaLeaderboardText(stripHtmlToPlain(html));
  } finally {
    clearTimeout(timer);
  }
}

export function parseAaArenaTable(plainText, limit = 15) {
  const m = String(plainText || '').match(
    /Range Model Elo Samples (?:Arena Voices )?Released Pricing\s+([\s\S]*)/
  );
  if (!m) return [];
  const rows = [];
  const rowRx =
    /\b(\d{1,2})\s+(?:\d{1,2}\s+)?\d{1,2}(?:-\d{1,2})?\s+([A-Za-z0-9][A-Za-z0-9 .\-+/()]{1,48}?)\s+(\d{3,4})\s+±\d+\s+95% interval\s+\d+\s+to\s+\d+\s+[\d,]+(?:\s+\d+\s+voices?)?\s+([A-Z][a-z]{2,3}\s+\d{4})\s+(\$[\d.,]+\s*\/(?:min|1k imgs|1M chars)|No API available|--)/g;
  for (const r of m[1].matchAll(rowRx)) {
    rows.push({
      rank: Number(r[1]),
      name: r[2].trim(),
      elo: Number(r[3]),
      released: r[4].trim(),
      pricing: r[5].trim(),
    });
    if (rows.length >= limit) break;
  }
  return rows;
}

export function parseAaDecisionRsc(html, limit = 25) {
  const chunks = [...String(html || '').matchAll(/self\.__next_f\.push\(\[1,"([\s\S]*?)"\]\)/g)].map((m) => m[1]);
  const combined = chunks.join('\n').replace(/\\"/g, '"');
  if (!combined) return [];
  const rx = /"kind":"decisionModel","modelSlug":"([^"]+)","isDefault":true,"name":"([^"]+)","hostName":"([^"]*)","creatorName":"([^"]*)","creatorColor":"([^"]*)"/g;
  const bySlug = new Map();
  for (const m of combined.matchAll(rx)) {
    const chunk = combined.slice(m.index, m.index + 1600);
    const idxM = chunk.match(/"indexScore":([0-9.]+)/);
    if (!idxM || bySlug.has(m[1])) continue;
    bySlug.set(m[1], {
      name: m[2],
      host: m[3],
      lab: m[4] || 'AI Lab',
      labColor: m[5] || '#64748B',
      elo: Math.round(Number(idxM[1])),
      released: m[3] ? `via ${m[3]}` : 'Dec 2026',
      pricing: '--',
    });
  }
  return [...bySlug.values()]
    .sort((a, b) => b.elo - a.elo || a.name.localeCompare(b.name))
    .slice(0, limit)
    .map((row, idx) => ({ rank: idx + 1, ...row }));
}

export function parseAaSpeechToSpeechRsc(html, limit = 30) {
  const chunks = [...String(html || '').matchAll(/self\.__next_f\.push\(\[1,"([\s\S]*?)"\]\)/g)].map((m) => m[1]);
  const combined = chunks.join('\n').replace(/\\"/g, '"');
  if (!combined) return [];

  const hostMap = new Map();
  const hostRx = /"id":"([0-9a-f-]{36})","name":"([^"]+)","shortName":"([^"]+)","slug":"([^"]+)","model":\{[^}]*\},"host":\{"id":"[^"]+","name":"([^"]+)","slug":"[^"]+","color":"([^"]+)"/g;
  for (const m of combined.matchAll(hostRx)) {
    const slice = combined.slice(m.index, m.index + 800);
    const ttfaM = slice.match(/"timeToFirstAudioSeconds":([0-9.]+)/);
    const costM = slice.match(/"costPerHourOfInputAudio":([0-9.]+)/);
    if (!hostMap.has(m[1])) {
      hostMap.set(m[1], {
        ttfa: ttfaM ? Number(ttfaM[1]) : null,
        costHr: costM ? Number(costM[1]) : null,
      });
    }
  }

  const arStart = combined.indexOf('"arenaResults":[');
  if (arStart < 0) return [];
  const arrStart = combined.indexOf('[', arStart);
  if (arrStart < 0) return [];

  let depth = 0;
  let inString = false;
  let escaped = false;
  let arEnd = -1;
  for (let i = arrStart; i < combined.length; i++) {
    const ch = combined[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') {
      inString = true;
    } else if (ch === '[') {
      depth++;
    } else if (ch === ']') {
      depth--;
      if (depth === 0) {
        arEnd = i + 1;
        break;
      }
    }
  }
  if (arEnd < 0) return [];

  let arena;
  try {
    arena = JSON.parse(combined.slice(arrStart, arEnd));
  } catch {
    return [];
  }
  if (!Array.isArray(arena)) return [];

  const byKey = new Map();
  for (const x of arena) {
    if (!x || x.sliceKey !== 'overall' || typeof x.stsQualityIndexV2Score !== 'number') continue;
    const key = x.modelKey || x.id || x.name;
    if (!key) continue;
    const prev = byKey.get(key);
    if (!prev || x.stsQualityIndexV2Score > prev.stsQualityIndexV2Score) {
      byKey.set(key, x);
    }
  }

  const normalizeLab = (name) => {
    if (name === 'SpaceXAI') return 'xAI';
    if (name === 'Alibaba Cloud') return 'Alibaba';
    if (name === 'Google') return 'Google DeepMind';
    return name || 'AI Lab';
  };

  return [...byKey.values()]
    .sort(
      (a, b) =>
        b.stsQualityIndexV2Score - a.stsQualityIndexV2Score ||
        (b.elo || 0) - (a.elo || 0) ||
        String(a.name || '').localeCompare(String(b.name || ''))
    )
    .slice(0, limit)
    .map((x, idx) => {
      const h = hostMap.get(x.stsHostModelId) || {};
      return {
        rank: idx + 1,
        name: x.name,
        lab: normalizeLab(x.creatorName),
        labColor: x.color || '#64748B',
        elo: Math.round(x.stsQualityIndexV2Score),
        released: typeof h.ttfa === 'number' && Number.isFinite(h.ttfa) ? `${h.ttfa.toFixed(2)}s` : '--',
        pricing: typeof h.costHr === 'number' && Number.isFinite(h.costHr) ? `$${h.costHr.toFixed(2)}/hr` : '--',
      };
    });
}

export async function fetchAaMediaLeaderboards({ timeoutMs = 20_000, limit = 15 } = {}) {
  const entries = await Promise.all(
    Object.entries(AA_MEDIA_ARENA_URLS).map(async ([category, meta]) => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      try {
        const res = await fetch(meta.sourceUrl, {
          headers: { 'User-Agent': USER_AGENT, Accept: 'text/html,application/xhtml+xml,*/*' },
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const html = await res.text();
        const rows =
          category === 'decision'
            ? parseAaDecisionRsc(html, Math.max(limit, 21))
            : category === 'speech'
              ? parseAaSpeechToSpeechRsc(html, Math.max(limit, 30))
              : parseAaArenaTable(stripHtmlToPlain(html), limit);
        return [category, { ...meta, rows }];
      } catch {
        return [category, { ...meta, rows: [] }];
      } finally {
        clearTimeout(timer);
      }
    })
  );
  return Object.fromEntries(entries);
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

  // Version-safe prefix fallback: allow trailing variant/effort words (e.g., "(max)", "Preview"),
  // while rejecting version collisions (e.g., "GLM-5" vs "GLM-5.4" or "Claude Fable 5" vs "Claude Fable 5.2").
  const partialMatches = entries
    .filter((e) => {
      const hay = normalizeModelKey(e.name);
      if (!hay.startsWith(target + ' ')) return false;
      const rest = hay.slice(target.length + 1);
      return !/^(?:\d|v\d)/i.test(rest);
    })
    .sort((a, b) => b.indexScore - a.indexScore);

  return partialMatches[0] || null;
}
