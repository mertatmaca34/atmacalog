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
import { fetchAaLeaderboard, findAaModelMatch } from './aa-benchmarks.mjs';
import { LANGS } from './editorial-rules.mjs';
import { slugifyAscii } from './dedupe.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const DEFAULT_REGISTRY_PATH = path.join(ROOT, 'src/data/ai-models-registry.json');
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

export function syncExistingPendingModelsWithAa(aaEntries, registryPath = DEFAULT_REGISTRY_PATH) {
  if (!Array.isArray(aaEntries) || !aaEntries.length) return { updated: [] };
  const registry = loadModelRegistry(registryPath);
  const updated = [];

  for (const model of registry.models || []) {
    if (typeof model.indexScore === 'number') continue;
    const match = findAaModelMatch(aaEntries, model.name);
    if (match && typeof match.indexScore === 'number') {
      model.indexScore = match.indexScore;
      model.effortLabel = match.effortLabel || model.effortLabel || 'high';
      updated.push({ id: model.id, name: model.name, indexScore: match.indexScore });
    }
  }

  if (updated.length > 0) {
    saveModelRegistry(registry, registryPath);
  }
  return { updated };
}

export function looksLikeModelLaunchSignal(signal) {
  if (!signal || signal.editorId !== 'mert-models') return false;
  const text = `${signal.translationKey || ''} ${signal.title || ''}`.toLowerCase();
  if (/\b(survey|study|audit|census|research|alignment|eval escape|report|usage|pricing-routing)\b/i.test(text) &&
      !/\b(launch|release|launches|releases|ships|unveils|introduces|introducing|debuts)\b/i.test(text)) {
    return false;
  }
  return /\b(launch|release|launches|releases|ships|unveils|introduces|introducing|debuts)\b/i.test(text) ||
    /\b(gpt-|claude|gemini|deepseek|qwen|glm-|grok|kimi|llama|mistral|minimax|ergo)\b/i.test(text);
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

export async function syncModelRegistryFromBundle(
  llm,
  bundle,
  { aaEntries = null, registryPath = DEFAULT_REGISTRY_PATH } = {}
) {
  const enSignal = bundle?.en;
  if (!enSignal || enSignal.editorId !== 'mert-models') {
    return { added: false, reason: 'Not a mert-models signal.' };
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
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  runCli().catch((err) => {
    console.error('[MODEL REGISTRY] Failed:', err?.message || err);
    process.exit(1);
  });
}
