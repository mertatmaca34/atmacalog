#!/usr/bin/env node
/**
 * AtmacaLog AI Model Benchmark Registry Synchronizer (`src/data/ai-models-registry.json`)
 *
 * Ensures every newly published AI model release (`editorId: "mert-models"`) is
 * automatically added to the site-wide AI Models timeline, Top 5 widget, and `/rankings/`
 * leaderboard—and keeps `indexScore` synced with live Artificial Analysis Intelligence Index v5.
 *
 * CLI Usage:
 *   node agents/pipeline/model-registry.mjs --sync-aa
 *   node agents/pipeline/model-registry.mjs --from-slug=<en-slug> [--sync-aa]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  fetchAaLeaderboard,
  fetchAaMediaLeaderboards,
  findAaModelMatch,
  normalizeModelKey,
} from './aa-benchmarks.mjs';
import { LANGS } from './editorial-rules.mjs';
import { slugifyAscii } from './dedupe.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const DEFAULT_REGISTRY_PATH = path.join(ROOT, 'src/data/ai-models-registry.json');
const DEFAULT_MEDIA_REGISTRY_PATH = path.join(ROOT, 'src/data/media-models-registry.json');
const DEFAULT_CONTENT_DIR = path.join(ROOT, 'src/content');

const LAB_COLOR_MAP = {
  openai: '#10A37F',
  anthropic: '#D97757',
  'google deepmind': '#4285F4',
  google: '#4285F4',
  deepmind: '#4285F4',
  xai: '#A855F7',
  deepseek: '#06B6D4',
  alibaba: '#F59E0B',
  qwen: '#F59E0B',
  mistral: '#F97316',
  meta: '#0668E1',
  moonshot: '#6366F1',
  'moonshot ai': '#6366F1',
  'z.ai': '#0EA5E9',
  zai: '#0EA5E9',
  amazon: '#FF9900',
  minimax: '#EC4899',
  pixverse: '#8B5CF6',
  kling: '#14B8A6',
  kuaishou: '#14B8A6',
  elevenlabs: '#F43F5E',
  bfl: '#0EA5E9',
  'black forest labs': '#0EA5E9',
  runway: '#6366F1',
  fish: '#38BDF8',
  phonic: '#111111',
  'thinking machines': '#1F6FEB',
};

export function inferLabColor(labName) {
  const key = String(labName || '').trim().toLowerCase();
  for (const [k, color] of Object.entries(LAB_COLOR_MAP)) {
    if (key.includes(k)) return color;
  }
  return '#64748B';
}

export function loadModelRegistry(registryPath = DEFAULT_REGISTRY_PATH) {
  return JSON.parse(fs.readFileSync(registryPath, 'utf8'));
}

export function saveModelRegistry(registry, registryPath = DEFAULT_REGISTRY_PATH) {
  registry.updatedAt = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(registryPath, `${JSON.stringify(registry, null, 2)}\n`, 'utf8');
}

export function upsertModelRegistryEntry(entry, registryPath = DEFAULT_REGISTRY_PATH) {
  const registry = loadModelRegistry(registryPath);
  const models = Array.isArray(registry.models) ? registry.models : [];

  const idx = models.findIndex(
    (m) => m.translationKey === entry.translationKey || m.id === entry.id
  );
  if (idx >= 0) {
    models[idx] = { ...models[idx], ...entry };
  } else {
    models.push(entry);
  }

  models.sort((a, b) => a.releaseDate.localeCompare(b.releaseDate) || a.id.localeCompare(b.id));
  registry.models = models;
  saveModelRegistry(registry, registryPath);
  return registry;
}

export function findVerifiedAaMetricMatch(aaEntries, model) {
  if (!Array.isArray(aaEntries) || !aaEntries.length || !model?.name) return null;
  const target = normalizeModelKey(model.name);
  if (!target) return null;
  const exact = aaEntries.find(
    (e) => normalizeModelKey(e.name) === target || normalizeModelKey(e.rawName) === target
  );
  return exact || null;
}

export function syncExistingPendingModelsWithAa(aaEntries, registryPath = DEFAULT_REGISTRY_PATH) {
  if (!Array.isArray(aaEntries) || !aaEntries.length) return { updated: [] };
  const registry = loadModelRegistry(registryPath);
  const updated = [];
  const archiveCutoffMs = 14 * 86_400_000;
  const nowMs = Date.now();

  for (const model of registry.models || []) {
    const match =
      findVerifiedAaMetricMatch(aaEntries, model) ||
      (!model.archivedFromAa && typeof model.indexScore !== 'number'
        ? findAaModelMatch(aaEntries, model.name)
        : null);

    if (match && typeof match.indexScore === 'number') {
      const nextEffort = match.effortLabel || model.effortLabel || 'high';
      const nextPrice =
        typeof match.blendedPriceUsd === 'number' && match.blendedPriceUsd > 0
          ? match.blendedPriceUsd
          : model.blendedPriceUsd;
      const changed =
        model.indexScore !== match.indexScore ||
        model.effortLabel !== nextEffort ||
        (nextPrice !== undefined && model.blendedPriceUsd !== nextPrice) ||
        Boolean(model.archivedFromAa);

      if (changed) {
        model.indexScore = match.indexScore;
        model.effortLabel = nextEffort;
        if (nextPrice !== undefined) model.blendedPriceUsd = nextPrice;
        delete model.archivedFromAa;
        updated.push({
          id: model.id,
          name: model.name,
          indexScore: model.indexScore,
          blendedPriceUsd: model.blendedPriceUsd ?? null,
        });
      }
      continue;
    }

    if (aaEntries.length >= 30 && typeof model.indexScore === 'number') {
      const releaseMs = Date.parse(model.releaseDate || '');
      if (Number.isFinite(releaseMs) && nowMs - releaseMs >= archiveCutoffMs) {
        model.archivedFromAa = true;
        model.indexScore = null;
        model.effortLabel = null;
        updated.push({
          id: model.id,
          name: model.name,
          indexScore: null,
          archivedFromAa: true,
        });
      }
    }
  }

  if (updated.length > 0) {
    saveModelRegistry(registry, registryPath);
  }
  return { updated };
}

export function looksLikeModelLaunchSignal(signal) {
  if (!signal || (signal.editorId !== 'mert-models' && signal.editorId !== 'defne-design')) return false;
  const text = `${signal.translationKey || ''} ${signal.title || ''}`.toLowerCase();
  if (
    /\b(survey|study|audit|census|research|alignment|eval escape|report|usage|pricing-routing)\b/i.test(text) &&
    !/\b(launch|release|launches|releases|ships|unveils|introduces|introducing|debuts)\b/i.test(text)
  ) {
    return false;
  }
  return (
    /\b(launch|release|launches|releases|ships|unveils|introduces|introducing|debuts)\b/i.test(text) ||
    /\b(gpt-|claude|gemini|deepseek|qwen|glm-|grok|kimi|llama|mistral|minimax|ergo|kling|pixverse|elevenlabs|lyria|nano banana|flux|ideogram|wan)\b/i.test(text)
  );
}

/**
 * Classifies an AI model launch strictly into its benchmark modality so text LLM
 * rankings never mix with Video, Image, Audio/Voice models or routing classifiers.
 */
export function detectModelModality(enSignal) {
  const titleSub = `${enSignal?.translationKey || ''} ${enSignal?.title || ''} ${enSignal?.subtitle || ''} ${enSignal?.verdict?.label || ''}`.toLowerCase();
  if (/\b(video|text-to-video|t2v|aa-video|pixverse|kling\s+\d|seedance|happywan|wan\s+\d|runway)\b/i.test(titleSub) &&
      !/\b(live video desktop control|macos|computer use)\b/i.test(titleSub)) {
    return 'video';
  }
  if (
    /\b(speech-to-speech|full-duplex|realtime voice|gpt-live|gpt-realtime|gemini(?:[\s-]+\d+)?[\s-]+live|grok voice|phonic|tau-?voice|live voice)\b/i.test(titleSub) &&
    !/\b(transcribe|speech-to-text|aa-wer|gpt-6|gemini 4 neon|fable|deepseek)\b/i.test(titleSub)
  ) {
    return 'speech';
  }
  if (/\b(speech|voice|audio|tts|speech-to-text|transcribe|dubbing|singing|music|lyria|elevenlabs|aa-wer)\b/i.test(titleSub) &&
      !/\b(gpt-6|gemini 4 neon|fable|deepseek)\b/i.test(titleSub)) {
    return 'audio';
  }
  if (/\b(image-to-image|text-to-image|t2i|image generation|svg layers|nano banana|gpt image|flux \d+\.\d+ image|ideogram|mai-image)\b/i.test(titleSub)) {
    return 'image';
  }
  if (/\b(decision index|non-generative router|guardrail|decision model|nemotron.*decision|gemini decision)\b/i.test(titleSub)) {
    return 'decision';
  }
  return 'llm';
}

export function inferLabFromModelName(name) {
  const n = String(name || '');
  if (/pixverse/i.test(n)) return 'PixVerse';
  if (/kling/i.test(n)) return 'Kuaishou';
  if (/wan\b|qwen/i.test(n)) return 'Alibaba';
  if (/flux/i.test(n)) return 'Black Forest Labs';
  if (/minimax|hailuo/i.test(n)) return 'MiniMax';
  if (/seedance|seedream|magi/i.test(n)) return 'ByteDance';
  if (/nano banana|gemini|lyria/i.test(n)) return 'Google DeepMind';
  if (/gpt/i.test(n)) return 'OpenAI';
  if (/eleven/i.test(n)) return 'ElevenLabs';
  if (/fish/i.test(n)) return 'Fish Audio';
  if (/stepaudio/i.test(n)) return 'StepFun';
  if (/sonic/i.test(n)) return 'Cartesia';
  if (/grok/i.test(n)) return 'xAI';
  if (/mai-/i.test(n)) return 'Microsoft';
  if (/heygen/i.test(n)) return 'HeyGen';
  return 'AI Lab';
}

function inferModelMetaFromEnSignal(enSignal) {
  const title = String(enSignal.title || '');
  const prefix = title.split(':')[0].trim();

  // Extract lab from known organizations or sourcePlatforms
  const platforms = (enSignal.sourcePlatforms || []).join(' ');
  const combined = `${prefix} ${platforms}`;
  let lab = (enSignal.sourcePlatforms && enSignal.sourcePlatforms[0]) || 'AI Lab';
  const knownLabs = [
    ['OpenAI', /\bOpenAI\b/i],
    ['Anthropic', /\bAnthropic\b/i],
    ['Google DeepMind', /\b(?:Google DeepMind|DeepMind)\b/i],
    ['xAI', /\bxAI\b/i],
    ['DeepSeek', /\bDeepSeek\b/i],
    ['Alibaba', /\b(?:Alibaba|Qwen)\b/i],
    ['Mistral', /\bMistral\b/i],
    ['Meta', /\bMeta\b/i],
    ['Moonshot AI', /\bMoonshot\b/i],
    ['Z.ai', /\bZ\.ai\b/i],
    ['Amazon', /\bAmazon\b/i],
    ['MiniMax', /\bMiniMax\b/i],
  ];
  for (const [labName, re] of knownLabs) {
    if (re.test(combined)) {
      lab = labName;
      break;
    }
  }

  // Extract model name from "<Lab> Launches/Releases/Ships/Unveils <Model Name> ..."
  let name = prefix
    .replace(/^.*?\b(?:Launches|Releases|Ships|Unveils|Introduces|Debuts)\s+/i, '')
    .replace(/\s+(?:at|with|in|for|as|to|on|over)\s+.*$/i, '')
    .replace(/\s*\([^)]*\)\s*$/, '')
    .trim();

  if (!name || name.length > 42) {
    name = prefix.slice(0, 36).trim();
  }
  if (/^M\d+/i.test(name) && lab === 'MiniMax') {
    name = `MiniMax-${name}`;
  }
  if (/^Ergo\b/i.test(name) && lab === 'Amazon') {
    name = `Amazon ${name}`;
  }

  const shortName = name
    .replace(/^Google\s+/i, '')
    .replace(/^Anthropic\s+/i, '')
    .replace(/^Claude\s+/i, '')
    .slice(0, 18)
    .trim();

  return {
    id: slugifyAscii(name),
    name,
    shortName,
    lab,
    labColor: inferLabColor(lab),
  };
}

function buildHighlightMapFromBundle(bundle) {
  const highlight = {};
  for (const lang of LANGS) {
    const item = bundle[lang];
    const raw = item?.verdict?.summary || item?.mentalModel || item?.subtitle || item?.title || '';
    highlight[lang] = String(raw).replace(/\s+/g, ' ').trim().slice(0, 180);
  }
  return highlight;
}

const REGISTRY_EXTRACTION_SCHEMA = {
  type: 'object',
  properties: {
    isNewModelLaunch: { type: 'boolean' },
    name: { type: 'string' },
    shortName: { type: 'string' },
    lab: { type: 'string' },
    aaIndexScore: { type: ['number', 'null'] },
    effortLabel: { type: ['string', 'null'], enum: ['high', 'xhigh', 'max', null] },
    highlightEn: { type: 'string' },
  },
  required: ['isNewModelLaunch', 'name', 'shortName', 'lab', 'aaIndexScore', 'effortLabel', 'highlightEn'],
};

export function modelNamesMatch(a, b) {
  const na = normalizeModelKey(a);
  const nb = normalizeModelKey(b);
  if (!na || !nb) return false;
  if (na === nb) return true;
  // Match parenthetical/variant suffixes (e.g., "GPT-Live-1.2" vs "GPT-Live-1.2 (Astra, high)")
  // while rejecting version collisions (e.g., "GPT-Live-1" vs "GPT-Live-1.2" or "Kling 4.0" vs "Kling 4.5").
  const short = na.length <= nb.length ? na : nb;
  const long = na.length <= nb.length ? nb : na;
  const tokens = short.split(' ').filter((w) => w.length >= 2 || /^\d+$/.test(w));
  if (tokens.length >= 2 && long.startsWith(short + ' ')) {
    const rest = long.slice(short.length + 1);
    if (!/^(?:\d|v\d)/i.test(rest)) return true;
  }
  return false;
}

function upsertMediaModelEntry(modality, entry, mediaRegistryPath = DEFAULT_MEDIA_REGISTRY_PATH) {
  const reg = loadModelRegistry(mediaRegistryPath);
  const bucket = reg[modality];
  if (!bucket) return reg;
  const pending = Array.isArray(bucket.pending) ? bucket.pending : [];
  const models = Array.isArray(bucket.models) ? bucket.models : [];

  // Link translationKey onto existing live AA Arena row if present
  const arenaHit = models.find((m) => modelNamesMatch(m.name, entry.name));
  if (arenaHit) {
    arenaHit.translationKey = entry.translationKey;
    arenaHit.releaseDate = arenaHit.releaseDate || entry.releaseDate;
    bucket.pending = pending.filter((p) => p.translationKey !== entry.translationKey && !modelNamesMatch(p.name, entry.name));
  } else {
    const pIdx = pending.findIndex((p) => p.translationKey === entry.translationKey || p.id === entry.id);
    if (pIdx >= 0) pending[pIdx] = { ...pending[pIdx], ...entry };
    else pending.push(entry);
    bucket.pending = pending.sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
  }
  saveModelRegistry(reg, mediaRegistryPath);
  return reg;
}

export function syncMediaRegistriesWithAa(mediaArenas, mediaRegistryPath = DEFAULT_MEDIA_REGISTRY_PATH) {
  if (!mediaArenas || !fs.existsSync(mediaRegistryPath)) return { updatedCategories: [] };
  const reg = loadModelRegistry(mediaRegistryPath);
  const updatedCategories = [];

  for (const modality of ['video', 'image', 'speech', 'audio', 'decision']) {
    const live = mediaArenas[modality];
    const bucket = reg[modality];
    if (!bucket || !live || !Array.isArray(live.rows) || !live.rows.length) continue;

    const existingEntries = [...(bucket.models || []), ...(bucket.pending || [])].filter(
      (m) => m?.translationKey && m?.name
    );

    const resolveExistingLink = (rowName) => {
      const exact = existingEntries.find((m) => normalizeModelKey(m.name) === normalizeModelKey(rowName));
      if (exact) return exact.translationKey;
      const prefix = existingEntries.find((m) => modelNamesMatch(m.name, rowName));
      return prefix ? prefix.translationKey : null;
    };

    bucket.name = live.name;
    bucket.sourceUrl = live.sourceUrl;
    bucket.models = live.rows.map((r) => {
      const lab = r.lab || inferLabFromModelName(r.name);
      return {
        rank: r.rank,
        id: slugifyAscii(r.name),
        name: r.name,
        lab,
        labColor: r.labColor || inferLabColor(lab),
        elo: r.elo,
        released: r.released,
        pricing: r.pricing,
        translationKey: resolveExistingLink(r.name),
      };
    });

    bucket.pending = (bucket.pending || []).filter((p) => !bucket.models.some((m) => modelNamesMatch(m.name, p.name)));
    updatedCategories.push(modality);
  }

  if (updatedCategories.length > 0) {
    saveModelRegistry(reg, mediaRegistryPath);
  }
  return { updatedCategories };
}

export async function syncModelRegistryFromBundle(
  llm,
  bundle,
  { aaEntries = null, registryPath = DEFAULT_REGISTRY_PATH, mediaRegistryPath = DEFAULT_MEDIA_REGISTRY_PATH } = {}
) {
  const enSignal = bundle?.en;
  if (!enSignal || (enSignal.editorId !== 'mert-models' && enSignal.editorId !== 'defne-design')) {
    return { added: false, reason: 'Not a model signal.' };
  }

  const modality = detectModelModality(enSignal);
  if (modality === 'classifier') {
    return { added: false, reason: 'Non-generative router/classifier skipped from Intelligence Index v5.' };
  }

  if (modality !== 'llm') {
    if (!looksLikeModelLaunchSignal(enSignal)) {
      return { added: false, reason: `Non-launch ${modality} analysis skipped.` };
    }
    const meta = inferModelMetaFromEnSignal(enSignal);
    upsertMediaModelEntry(
      modality,
      {
        id: meta.id,
        name: meta.name,
        lab: meta.lab,
        labColor: meta.labColor,
        releaseDate: enSignal.publishedAt,
        translationKey: enSignal.translationKey,
        highlight: buildHighlightMapFromBundle(bundle),
      },
      mediaRegistryPath
    );
    return { added: true, modality, entry: { ...meta, releaseDate: enSignal.publishedAt } };
  }

  let liveAa = aaEntries;
  if (!liveAa) {
    try {
      liveAa = await fetchAaLeaderboard();
    } catch {
      liveAa = [];
    }
  }

  let meta = inferModelMetaFromEnSignal(enSignal);
  let aaIndexScore = null;
  let effortLabel = null;

  if (llm) {
    const extracted = await llm.generateJson({
      system: 'Extract structured AI model launch metadata strictly from the verified article JSON. NEVER invent an Artificial Analysis Intelligence Index v5 score.',
      prompt: `Determine whether this article announces a specific NEW AI model release/launch (not a general survey, alignment report, or economic usage paper).\nIf it IS a new AI model launch, extract:\n- name (canonical model name, e.g. "MiniMax-M4", "GPT-6.3 Astra")\n- shortName (compact <=16 chars for chart labels)\n- lab (e.g. "OpenAI", "Anthropic", "Google DeepMind", "MiniMax", "Amazon")\n- aaIndexScore: ONLY if an exact Artificial Analysis Intelligence Index v5 score is verified in the article or live AA list below; otherwise null.\n- effortLabel: "high", "xhigh", "max", or null.\n- highlightEn: 1 concise English sentence summarizing its benchmark/cost milestone.\n\nLIVE AA LEADERBOARD MATCHES:\n${JSON.stringify((liveAa || []).slice(0, 30), null, 2)}\n\nARTICLE:\n${JSON.stringify({ title: enSignal.title, subtitle: enSignal.subtitle, verdict: enSignal.verdict, summary: enSignal.fieldPulse?.summary }, null, 2)}`,
      schema: REGISTRY_EXTRACTION_SCHEMA,
      temperature: 0.1,
    });
    if (!extracted.isNewModelLaunch) {
      return { added: false, reason: 'Classified as non-launch mert-models analysis.' };
    }
    meta = {
      id: slugifyAscii(extracted.name),
      name: extracted.name.trim(),
      shortName: extracted.shortName.trim().slice(0, 18),
      lab: extracted.lab.trim(),
      labColor: inferLabColor(extracted.lab),
    };
    aaIndexScore = typeof extracted.aaIndexScore === 'number' ? extracted.aaIndexScore : null;
    effortLabel = extracted.effortLabel || null;
  } else if (!looksLikeModelLaunchSignal(enSignal)) {
    return { added: false, reason: 'Heuristic skipped non-launch mert-models signal.' };
  }

  // Prefer live verified Artificial Analysis match if found
  const aaMatch = findAaModelMatch(liveAa || [], meta.name);
  if (aaMatch) {
    aaIndexScore = aaMatch.indexScore;
    effortLabel = aaMatch.effortLabel || effortLabel || 'high';
  }

  const entry = {
    id: meta.id,
    name: meta.name,
    shortName: meta.shortName,
    lab: meta.lab,
    labColor: meta.labColor,
    releaseDate: enSignal.publishedAt,
    indexScore: typeof aaIndexScore === 'number' ? aaIndexScore : null,
    effortLabel: typeof aaIndexScore === 'number' ? (effortLabel || 'high') : null,
    ...(typeof aaMatch?.blendedPriceUsd === 'number' && aaMatch.blendedPriceUsd > 0
      ? { blendedPriceUsd: aaMatch.blendedPriceUsd }
      : {}),
    translationKey: enSignal.translationKey,
    highlight: buildHighlightMapFromBundle(bundle),
  };

  upsertModelRegistryEntry(entry, registryPath);
  const pendingSync = syncExistingPendingModelsWithAa(liveAa || [], registryPath);
  return { added: true, entry, pendingUpdated: pendingSync.updated };
}

function loadBundleByEnSlug(enSlug, contentDir = DEFAULT_CONTENT_DIR) {
  const enPath = path.join(contentDir, 'en', `${enSlug.replace(/\.json$/, '')}.json`);
  if (!fs.existsSync(enPath)) {
    throw new Error(`EN signal not found: ${enPath}`);
  }
  const enSignal = JSON.parse(fs.readFileSync(enPath, 'utf8'));
  const bundle = { en: enSignal };

  for (const lang of LANGS) {
    if (lang === 'en') continue;
    const dir = path.join(contentDir, lang);
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.json'))) {
      const candidate = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
      if (candidate.translationKey === enSignal.translationKey) {
        bundle[lang] = candidate;
        break;
      }
    }
  }
  return bundle;
}

async function runCli() {
  const args = process.argv.slice(2);
  const syncAa = args.includes('--sync-aa');
  const slugArg = args.find((a) => a.startsWith('--from-slug='));

  let aaEntries = [];
  try {
    aaEntries = await fetchAaLeaderboard();
    console.log(`[MODEL REGISTRY] Fetched ${aaEntries.length} live Artificial Analysis leaderboard row(s).`);
  } catch (err) {
    console.warn(`[MODEL REGISTRY] Could not fetch live AA leaderboard: ${err.message}`);
  }

  if (slugArg) {
    const enSlug = slugArg.slice('--from-slug='.length).trim();
    const bundle = loadBundleByEnSlug(enSlug);
    const res = await syncModelRegistryFromBundle(null, bundle, { aaEntries });
    console.log('[MODEL REGISTRY] Sync from slug result:', JSON.stringify(res, null, 2));
  }

  if (syncAa) {
    const res = syncExistingPendingModelsWithAa(aaEntries);
    console.log(`[MODEL REGISTRY] Pending AA sync updated ${res.updated.length} model(s):`, res.updated);
    try {
      const mediaArenas = await fetchAaMediaLeaderboards();
      const mediaRes = syncMediaRegistriesWithAa(mediaArenas);
      console.log(`[MEDIA REGISTRY] Synced live AA Arena categories:`, mediaRes.updatedCategories);
    } catch (err) {
      console.warn(`[MEDIA REGISTRY] Non-fatal media arena sync error: ${err.message}`);
    }
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  runCli().catch((err) => {
    console.error('[MODEL REGISTRY] Failed:', err?.message || err);
    process.exit(1);
  });
}
