#!/usr/bin/env node
/**
 * Deterministic unit & contract tests for the AtmacaLog 5-stage autonomous pipeline.
 * Runs in CI without requiring live LLM keys.
 */

import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  checkCadenceGate,
  isDuplicateCandidate,
  jaccardSimilarity,
  loadInventory,
  normalizeUrl,
  resolveSignalPublishedDate,
  slugifyAscii,
  tokenizeTitle,
} from './dedupe.mjs';
import { resolveProviderConfig } from './llm-client.mjs';
import { evaluateSkepticVerdict } from '../02_skeptic/index.mjs';
import { validateAllContent, validateSignalObject } from './validate-content.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CONTENT_DIR = path.resolve(__dirname, '../../src/content');

// 1. URL normalization & UTM stripping
assert.equal(
  normalizeUrl('https://www.arxiv.org/abs/2504.18412/?utm_source=hn&ref=front#top'),
  'https://arxiv.org/abs/2504.18412'
);

// 2. ASCII slugification across all 6 languages
assert.equal(slugifyAscii('Ärzte, Prüfung & Çeviri: Índice 2026!'), 'arzte-prufung-ceviri-indice-2026');

// 3. Inventory & deduplication against live 6-language content
const inventory = loadInventory(CONTENT_DIR);
assert.equal(inventory.existingKeys.length >= 8, true, 'Expected at least 8 existing signals');

const urlDup = isDuplicateCandidate(
  { title: 'Brand new title', primaryUrls: ['https://arxiv.org/abs/2504.18412?utm_medium=social'] },
  inventory
);
assert.equal(urlDup.duplicate, true, 'Should catch duplicate primary URL');

const titleDup = isDuplicateCandidate(
  {
    title: 'ECHR two-year lawyer ban for AI hallucinated citations',
    primaryUrls: ['https://example.org/new-url'],
  },
  inventory
);
assert.equal(titleDup.duplicate, true, 'Should catch high-similarity duplicate title');

const fresh = isDuplicateCandidate(
  {
    title: 'OECD publishes 2026 empirical audit of autonomous robotics in surgical centers',
    primaryUrls: ['https://www.oecd.org/2026/surgical-robotics-audit'],
  },
  inventory
);
assert.equal(fresh.duplicate, false, 'Fresh unrelated primary source should not be flagged duplicate');

// 4. Jaccard similarity sanity
assert.ok(jaccardSimilarity(tokenizeTitle('Ambient AI scribes NEJM trial'), tokenizeTitle('NEJM trial ambient AI scribes')) > 0.9);

// 5. Hourly cadence gate (cooldown + daily cap)
const blockedDaily = checkCadenceGate({
  inventory: { publishedTodayCount: 2, todayIso: '2026-12-01' },
  maxPerDay: 2,
  cooldownHours: 4,
});
assert.equal(blockedDaily.allowed, false, 'Should block when daily cap reached');

const blockedCooldown = checkCadenceGate({
  inventory: { publishedTodayCount: 1, todayIso: '2026-12-01' },
  maxPerDay: 3,
  cooldownHours: 4,
  lastPublishedIso: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
});
assert.equal(blockedCooldown.allowed, false, 'Should block inside cooldown window');

const allowedForce = checkCadenceGate({
  inventory: { publishedTodayCount: 5, todayIso: '2026-12-01' },
  maxPerDay: 2,
  cooldownHours: 4,
  force: true,
});
assert.equal(allowedForce.allowed, true, 'Force flag should bypass cadence gate');

// 6. Skeptic strict worth-publishing gate
const weakVerdict = evaluateSkepticVerdict({
  hasPrimarySource: true,
  hasHardEvidence: true,
  notDuplicateOrSlop: true,
  worthPublishingNow: true,
  workflowShiftScore: 1.8,
  shareabilityScore: 2.0,
});
assert.equal(weakVerdict.passed, false, 'Weak candidate must be rejected');

const strongVerdict = evaluateSkepticVerdict({
  hasPrimarySource: true,
  hasHardEvidence: true,
  notDuplicateOrSlop: true,
  worthPublishingNow: true,
  workflowShiftScore: 2.5,
  shareabilityScore: 2.6,
});
assert.equal(strongVerdict.passed, true, 'Strong primary-source candidate should pass');
assert.equal(strongVerdict.signalStrength, 'structural', 'Default strong candidate should be 2-star structural');
assert.equal(strongVerdict.importanceStars, 2);

const cappedHighVerdict = evaluateSkepticVerdict({
  hasPrimarySource: true,
  hasHardEvidence: true,
  notDuplicateOrSlop: true,
  worthPublishingNow: true,
  workflowShiftScore: 2.9,
  shareabilityScore: 2.8,
  hasUrgentActionOrMandate: false,
  broadMultiGroupImpact: true,
  recommendedStrength: 'high',
});
assert.equal(cappedHighVerdict.passed, true);
assert.equal(cappedHighVerdict.signalStrength, 'structural', 'Must cap 3-star high to 2-star structural without urgent mandate');
assert.equal(cappedHighVerdict.importanceStars, 2);

const trueHighVerdict = evaluateSkepticVerdict({
  hasPrimarySource: true,
  hasHardEvidence: true,
  notDuplicateOrSlop: true,
  worthPublishingNow: true,
  workflowShiftScore: 2.9,
  shareabilityScore: 2.8,
  hasUrgentActionOrMandate: true,
  broadMultiGroupImpact: true,
  recommendedStrength: 'high',
  importanceReason: 'Binding EU compliance deadline with turnover penalties across companies.',
});
assert.equal(trueHighVerdict.passed, true);
assert.equal(trueHighVerdict.signalStrength, 'high', 'True urgent + broad high-score candidate should earn 3 stars');
assert.equal(trueHighVerdict.importanceStars, 3);

const emergingVerdict = evaluateSkepticVerdict({
  hasPrimarySource: true,
  hasHardEvidence: true,
  notDuplicateOrSlop: true,
  worthPublishingNow: true,
  workflowShiftScore: 2.3,
  shareabilityScore: 2.4,
  hasUrgentActionOrMandate: false,
  broadMultiGroupImpact: false,
  recommendedStrength: 'emerging',
});
assert.equal(emergingVerdict.passed, true);
assert.equal(emergingVerdict.signalStrength, 'emerging', 'Early radar candidate should be 1-star emerging');
assert.equal(emergingVerdict.importanceStars, 1);

assert.ok(Array.isArray(inventory.recentHighTitles) && inventory.recentHighTitles.length <= 6);

// 7. Multi-provider auto-detection
assert.equal(resolveProviderConfig({ GITHUB_MODELS_TOKEN: 'github_pat_test' }).provider, 'github-models');
assert.equal(resolveProviderConfig({ LLM_API_KEY: 'github_pat_test' }).provider, 'github-models');
assert.equal(resolveProviderConfig({ GITHUB_TOKEN: 'ghs_actions_token' }).provider, 'github-models');
assert.equal(resolveProviderConfig({ GEMINI_API_KEY: 'AIzaTest' }).provider, 'gemini');
assert.equal(resolveProviderConfig({ OPENAI_API_KEY: 'sk-test' }).provider, 'openai');
assert.equal(resolveProviderConfig({ ANTHROPIC_API_KEY: 'sk-ant-test' }).provider, 'anthropic');

// 8. Anti-AI-slop negative constraints (translation-Turkish + X değil, Y)
const sloppyDraft = {
  id: 'SIG-2026-999',
  translationKey: 'test-slop',
  lang: 'tr',
  slug: 'test-slop',
  editorId: 'kerem-law',
  publishedAt: '2026-12-01',
  readTimeMinutes: 2,
  profession: 'law',
  secondaryProfessions: [],
  signalStrength: 'high',
  gundemTitle: 'test gundem basligi',
  title: 'Test başlığı yeterince uzun',
  subtitle: 'Kritik bir yanılgı oluştu ve uzun raporlar pratik koruma üretmiyor.',
  sourcePlatforms: ['EUR-Lex', 'European Commission'],
  stats: { likes: 0, comments: 0, saves: 0 },
  shift: {
    trigger: { headline: 'Kısa tetikleyici', detail: 'Detay cümlesi burada yer alıyor.' },
    commoditized: { headline: 'Kısa sıradanlaşan', detail: 'Detay cümlesi burada yer alıyor.' },
    newValue: { headline: 'Kısa yeni değer', detail: 'Görev artık metin özetlemek değil, teknik sistem kurmak.' },
  },
  fieldPulse: {
    summary: ['İlk madde yeterince uzun yazıldı.', 'İkinci madde yeterince uzun yazıldı.'],
  },
  deepDive: {
    analysis: [
      '1. Yanlış anlaşılan şey: Bu paragraf şablon başlık kullanıyor.',
      'İkinci paragraf — gereksiz uzun tire — kullanıyor.',
    ],
    actionItems: [
      { timeframe: 'Bugün', title: 'İlk aksiyon', detail: 'Yazılımcılarla oturup etiketi ekle.' },
      { timeframe: 'Bu hafta', title: 'İkinci aksiyon', detail: 'Arayüzdeki uyarıyı canlıda kontrol et.' },
    ],
    watchOut: 'Yüksek riskli değiliz demek kimseyi kurtarmıyor.',
  },
  mentalModel: 'Yani özetle: Etiketi koda koyun.',
  sources: [{ name: 'European Commission. (2026). Article 50 guidelines.', type: 'Resmi Kılavuz', url: 'https://eur-lex.europa.eu/' }],
};
const slopRes = validateSignalObject(sloppyDraft, 'tr/test-slop.json');
assert.ok(slopRes.errors.some((e) => e.includes('kritik bir yanılgı oluştu')), 'Should block translation-ese');
assert.ok(slopRes.errors.some((e) => e.includes('X değil, Y')), 'Should block X değil, Y AI contrast formula');
assert.ok(slopRes.errors.some((e) => e.includes('numbered template header')), 'Should block robotic 1-4 template labels');
assert.ok(slopRes.errors.some((e) => e.includes('em-dash')), 'Should block Turkish em-dashes');
assert.ok(slopRes.errors.some((e) => e.includes('boilerplate prefix')), 'Should block boilerplate mentalModel prefixes');

// 9. 6-month original-date resolution (backfill items keep their real date)
assert.equal(resolveSignalPublishedDate('2026-08-15', '2026-12-01', 180), '2026-08-15', 'Should preserve original date within 6 months');
assert.equal(resolveSignalPublishedDate('2026-12-25', '2026-12-01', 180), '2026-12-01', 'Should clamp future date to today');
assert.equal(resolveSignalPublishedDate('2025-01-10', '2026-12-01', 180), '2026-12-01', 'Should fall back when older than lookback window');
assert.equal(resolveSignalPublishedDate('', '2026-12-01', 180), '2026-12-01', 'Should fall back on missing date');

// 10. Full 6-language content validation parity
const validation = validateAllContent();
assert.equal(validation.ok, true, `Content validation failed: ${validation.errors.join('; ')}`);
assert.equal(validation.fileCount, validation.signalCount * 6, 'Every signal must exist in all 6 languages');

console.log(
  `[PIPELINE TESTS PASSED] Deduplication, cadence gate, 6-month original dating, Skeptic thresholds, anti-slop negative constraints, provider auto-detection, and 6-lang parity (${validation.fileCount} files) verified.`
);
