#!/usr/bin/env node
/**
 * Deterministic unit & contract tests for the AtmacaLog 5-stage autonomous pipeline.
 * Runs in CI without requiring live LLM keys.
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  checkCadenceGate,
  isDuplicateCandidate,
  jaccardSimilarity,
  loadInventory,
  normalizeUrl,
  recordSignalInInventory,
  resolveSignalPublishedDate,
  slugifyAscii,
  tokenizeTitle,
} from './dedupe.mjs';
import { resolveProviderConfig } from './llm-client.mjs';
import { formatMorningBrief, selectMorningBriefSignals } from './morning-brief.mjs';
import {
  findAaModelMatch,
  parseAaArenaTable,
  parseAaDecisionRsc,
  parseAaLeaderboardText,
  parseAaSpeechToSpeechRsc,
} from './aa-benchmarks.mjs';
import {
  detectModelModality,
  looksLikeModelLaunchSignal,
  modelNamesMatch,
  syncExistingPendingModelsWithAa,
  upsertModelRegistryEntry,
} from './model-registry.mjs';
import {
  filterHfTrendingModels,
  interleaveSourceItems,
  matchesSourceTopicFilter,
  parseRunwareModels,
  parseSitemapUrls,
  resolvePubMedDate,
  selectBalancedFeedSlice,
} from '../01_scout/index.mjs';
import { evaluateSkepticVerdict, selectPassingWinners } from '../02_skeptic/index.mjs';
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

// 6. Skeptic strict worth-publishing gate (0-100 rubric: 50% tech, 25% reliability, 25% sector)
const weakVerdict = evaluateSkepticVerdict({
  hasPrimarySource: true,
  hasHardEvidence: true,
  notDuplicateOrSlop: true,
  worthPublishingNow: true,
  techImportanceScore: 30,
  sourceReliabilityScore: 20,
  sectorImpactScore: 18,
});
assert.equal(weakVerdict.passed, false, 'Weak candidate below 75/100 must be rejected');
assert.equal(weakVerdict.importanceScore, 68);

const floorFailVerdict = evaluateSkepticVerdict({
  hasPrimarySource: true,
  hasHardEvidence: true,
  notDuplicateOrSlop: true,
  worthPublishingNow: true,
  techImportanceScore: 48,
  sourceReliabilityScore: 14,
  sectorImpactScore: 18,
});
assert.equal(floorFailVerdict.passed, false, 'Candidate failing source reliability floor must be rejected even at 80/100');

const strongVerdict = evaluateSkepticVerdict({
  hasPrimarySource: true,
  hasHardEvidence: true,
  notDuplicateOrSlop: true,
  worthPublishingNow: true,
  techImportanceScore: 43,
  sourceReliabilityScore: 22,
  sectorImpactScore: 21,
});
assert.equal(strongVerdict.passed, true, 'Strong primary-source candidate (>=75) should pass');
assert.equal(strongVerdict.importanceScore, 86);
assert.equal(strongVerdict.signalStrength, 'structural', '82-89 candidate should be structural');

const cappedHighVerdict = evaluateSkepticVerdict({
  hasPrimarySource: true,
  hasHardEvidence: true,
  notDuplicateOrSlop: true,
  worthPublishingNow: true,
  techImportanceScore: 47,
  sourceReliabilityScore: 23,
  sectorImpactScore: 23,
  hasUrgentActionOrMandate: false,
  broadMultiGroupImpact: true,
  recommendedStrength: 'high',
});
assert.equal(cappedHighVerdict.passed, true);
assert.equal(cappedHighVerdict.importanceScore, 89, 'Must cap >=90 score to 89 without urgent mandate');
assert.equal(cappedHighVerdict.signalStrength, 'structural', 'Must cap 90+ high to structural without urgent mandate');

const trueHighVerdict = evaluateSkepticVerdict({
  hasPrimarySource: true,
  hasHardEvidence: true,
  notDuplicateOrSlop: true,
  worthPublishingNow: true,
  techImportanceScore: 47,
  sourceReliabilityScore: 24,
  sectorImpactScore: 23,
  hasUrgentActionOrMandate: true,
  broadMultiGroupImpact: true,
  recommendedStrength: 'high',
  importanceReason: 'Binding EU compliance deadline with turnover penalties across companies.',
});
assert.equal(trueHighVerdict.passed, true);
assert.equal(trueHighVerdict.importanceScore, 94);
assert.equal(trueHighVerdict.signalStrength, 'high', 'True urgent + broad >=90 candidate should earn high priority');

const emergingVerdict = evaluateSkepticVerdict({
  hasPrimarySource: true,
  hasHardEvidence: true,
  notDuplicateOrSlop: true,
  worthPublishingNow: true,
  techImportanceScore: 38,
  sourceReliabilityScore: 20,
  sectorImpactScore: 20,
  hasUrgentActionOrMandate: false,
  broadMultiGroupImpact: false,
  recommendedStrength: 'emerging',
});
assert.equal(emergingVerdict.passed, true);
assert.equal(emergingVerdict.importanceScore, 78);
assert.equal(emergingVerdict.signalStrength, 'emerging', '75-81 early radar candidate should be emerging');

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
  importanceScore: 93,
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

// 8b. Turkish calque & missing-apostrophe guards
const trTranscreationDraft = {
  ...sloppyDraft,
  id: 'SIG-2026-998',
  translationKey: 'test-tr-calques',
  slug: 'test-tr-calques',
  title: 'Test başlığı öncü ajan durumlu akış %89,7sinde kaldı',
  subtitle: 'Ajanlar %78i oranında hata verdi ve v2yi geçemedi.',
  shift: {
    trigger: { headline: 'Kısa tetikleyici', detail: 'Detay cümlesi burada yer alıyor.' },
    commoditized: { headline: 'Kısa sıradanlaşan', detail: 'Detay cümlesi burada yer alıyor.' },
    newValue: { headline: 'Kısa yeni değer', detail: 'Yeni akışlar kuruldu.' },
  },
  deepDive: {
    analysis: [
      'İlk paragraf doğal ve temiz biçimde yazıldı.',
      'İkinci paragraf da doğrudan anlaşılıyor.',
    ],
    actionItems: [
      { timeframe: 'Bugün', title: 'İlk aksiyon', detail: 'Kontrolleri tamamla.' },
      { timeframe: 'Bu hafta', title: 'İkinci aksiyon', detail: 'Sonucu gözden geçir.' },
    ],
    watchOut: 'Ek kontrol gerekiyor.',
  },
  mentalModel: 'Testlerde doğrulama yapmak gerekiyor.',
};
const trCalqueRes = validateSignalObject(trTranscreationDraft, 'tr/test-tr-calques.json');
assert.ok(trCalqueRes.errors.some((e) => e.includes('durumlu akış')), 'Should block calque "durumlu akış"');
assert.ok(trCalqueRes.errors.some((e) => e.includes('öncü ajan')), 'Should block calque "öncü ajan"');
assert.ok(
  trCalqueRes.errors.some((e) => e.includes('missing Turkish apostrophe') && e.includes('%89,7sinde')),
  'Should block missing apostrophe in %89,7sinde'
);
assert.ok(
  trCalqueRes.errors.some((e) => e.includes('missing Turkish apostrophe') && e.includes('%78i')),
  'Should block missing single-letter apostrophe in %78i'
);
assert.ok(
  trCalqueRes.errors.some((e) => e.includes('missing Turkish apostrophe') && e.includes('v2yi')),
  'Should block missing apostrophe in v2yi'
);

// 9. 6-month original-date resolution (backfill items keep their real date)
assert.equal(resolveSignalPublishedDate('2026-08-15', '2026-12-01', 180), '2026-08-15', 'Should preserve original date within 6 months');
assert.equal(resolveSignalPublishedDate('2026-12-25', '2026-12-01', 180), '2026-12-01', 'Should clamp future date to today');
assert.equal(resolveSignalPublishedDate('2025-01-10', '2026-12-01', 180), '2026-12-01', 'Should fall back when older than lookback window');
assert.equal(resolveSignalPublishedDate('', '2026-12-01', 180), '2026-12-01', 'Should fall back on missing date');

// 10. Hourly batch helpers: round-robin feed interleaving, Skeptic batch gate, and sequential inventory update
const interleaved = interleaveSourceItems([
  ['a1', 'a2', 'a3'],
  ['b1'],
  ['c1', 'c2'],
]);
assert.deepEqual(interleaved, ['a1', 'b1', 'c1', 'a2', 'c2', 'a3'], 'Scout should interleave items across feeds');

const nonePassed = selectPassingWinners([
  { ...weakVerdict, candidate: { title: 'Weak 1', primaryUrls: ['https://example.org/w1'] } },
  { ...floorFailVerdict, candidate: { title: 'Weak 2', primaryUrls: ['https://example.org/w2'] } },
]);
assert.equal(nonePassed.length, 0, 'Hourly batch must publish 0 posts when nothing clears the importance bar');

const multiPassed = selectPassingWinners(
  [
    { ...emergingVerdict, candidate: { title: 'Emerging OECD Audit', primaryUrls: ['https://oecd.org/a1'] } },
    { ...trueHighVerdict, candidate: { title: 'EU AI Act Binding Deadline', primaryUrls: ['https://eur-lex.europa.eu/a2'] } },
    { ...strongVerdict, candidate: { title: 'EU AI Act Binding Deadline Followup', primaryUrls: ['https://eur-lex.europa.eu/a2?ref=dup'] } },
    { ...strongVerdict, candidate: { title: 'PubMed Randomized AI Clinical Trial', primaryUrls: ['https://pubmed.ncbi.nlm.nih.gov/999/'] } },
    { ...weakVerdict, candidate: { title: 'Weak Rumor Blog Post', primaryUrls: ['https://example.org/rumor'] } },
  ],
  { maxWinners: 6 }
);
assert.equal(multiPassed.length, 3, 'Should keep all non-overlapping signals passing >=75/100 and drop failing/duplicate ones');
assert.equal(multiPassed[0].importanceScore, 94, 'Should sort batch winners descending by importanceScore');
assert.equal(multiPassed[1].importanceScore, 86);
assert.equal(multiPassed[2].importanceScore, 78);

const cappedBatch = selectPassingWinners(multiPassed, { maxWinners: 2 });
assert.equal(cappedBatch.length, 2, 'Should respect maxWinners per hourly run');

const clonedInv = {
  nextId: 'SIG-2026-500',
  todayIso: '2026-12-03',
  publishedTodayCount: 1,
  existingKeys: ['existing-key'],
  existingTitles: [],
  existingTitleTokens: [],
  existingUrls: [],
  existingUrlsSet: new Set(),
  professionCounts: { software: 1, medicine: 0, law: 0, design: 0, psychology: 0, student: 0 },
  priorityProfessions: ['medicine', 'law', 'design'],
};
recordSignalInInventory(clonedInv, {
  id: 'SIG-2026-500',
  translationKey: 'new-key',
  title: 'PubMed Randomized AI Clinical Trial',
  gundemTitle: 'pubmed clinical trial',
  profession: 'medicine',
  publishedAt: '2026-12-03',
  sources: [{ url: 'https://pubmed.ncbi.nlm.nih.gov/999/' }],
});
assert.equal(clonedInv.nextId, 'SIG-2026-501', 'Should increment sequential ID in-batch');
assert.equal(clonedInv.publishedTodayCount, 2, 'Should increment daily count when publishedAt matches todayIso');
assert.equal(
  isDuplicateCandidate({ title: 'Different Title', primaryUrls: ['https://pubmed.ncbi.nlm.nih.gov/999/?utm_source=x'] }, clonedInv).duplicate,
  true,
  'Should catch duplicate URL within the same hourly batch'
);

// 11. AA benchmark parser, model registry sync, and mandatory verdict check for new model releases
const aaParsed = parseAaLeaderboardText(
  'View Further Analysis Claude Fable 5.2 Max, Default Fallback 65 $26.54 42.0 198.06 1M Model Providers Amazon Ergo 38 $1.67 7.9 16.01 1M Model Providers'
);
assert.equal(aaParsed.length, 2, 'Should parse AA leaderboard rows');
assert.equal(aaParsed[0].name, 'Claude Fable 5.2');
assert.equal(aaParsed[0].indexScore, 65);
assert.equal(findAaModelMatch(aaParsed, 'Amazon Ergo')?.indexScore, 38);
assert.equal(findAaModelMatch(aaParsed, 'Gemini 4 Live'), null, 'Digit-distinct model must not mismatch');
assert.equal(findAaModelMatch(aaParsed, 'Claude Fable 5'), null, 'Must not confuse Claude Fable 5 with Claude Fable 5.2');
assert.equal(
  findAaModelMatch(
    [{ rawName: 'GLM-5.4 Max', name: 'GLM-5.4', indexScore: 37, effortLabel: 'max', blendedPriceUsd: 6.57 }],
    'GLM-5'
  ),
  null,
  'Must not confuse GLM-5 with GLM-5.4'
);

assert.equal(
  looksLikeModelLaunchSignal({
    editorId: 'mert-models',
    translationKey: 'openai-gpt-7-launch',
    title: 'OpenAI Launches GPT-7 With 10M Context',
  }),
  true
);
assert.equal(
  looksLikeModelLaunchSignal({
    editorId: 'mert-models',
    translationKey: 'openai-reasoning-usage-study',
    title: 'OpenAI Economic Research: Enterprise Usage Survey',
  }),
  false
);

const tmpRegPath = path.join(os.tmpdir(), `atmacalog-reg-test-${Date.now()}.json`);
fs.writeFileSync(
  tmpRegPath,
  JSON.stringify({
    updatedAt: '2026-12-03',
    benchmarkMeta: { name: 'AA v5', sourceUrl: 'https://artificialanalysis.ai/leaderboards/models' },
    models: [],
  })
);
upsertModelRegistryEntry(
  {
    id: 'amazon-ergo',
    name: 'Amazon Ergo',
    shortName: 'Amazon Ergo',
    lab: 'Amazon',
    labColor: '#FF9900',
    releaseDate: '2026-12-01',
    indexScore: null,
    effortLabel: null,
    translationKey: 'amazon-ergo-open-weights-launch',
    highlight: { en: 'e', es: 's', de: 'd', fr: 'f', pt: 'p', tr: 't' },
  },
  tmpRegPath
);
const synced = syncExistingPendingModelsWithAa(aaParsed, tmpRegPath);
assert.equal(synced.updated.length, 1);
assert.equal(synced.updated[0].indexScore, 38);

upsertModelRegistryEntry(
  {
    id: 'claude-fable-5-2',
    name: 'Claude Fable 5.2',
    shortName: 'Fable 5.2',
    lab: 'Anthropic',
    labColor: '#D97757',
    releaseDate: '2026-11-09',
    indexScore: 65,
    effortLabel: 'max',
    blendedPriceUsd: 32.63,
    translationKey: 'anthropic-claude-fable-5-2-launch',
    highlight: { en: 'e', es: 's', de: 'd', fr: 'f', pt: 'p', tr: 't' },
  },
  tmpRegPath
);
const recalibrated = syncExistingPendingModelsWithAa(
  [
    {
      rawName: 'Claude Fable 5.2 Max, Default Fallback',
      name: 'Claude Fable 5.2',
      indexScore: 62,
      effortLabel: 'max',
      blendedPriceUsd: 32.67,
    },
  ],
  tmpRegPath
);
assert.equal(recalibrated.updated.length, 1, 'Should update already-scored model on live AA recalibration');
assert.equal(recalibrated.updated[0].indexScore, 62);
assert.equal(recalibrated.updated[0].blendedPriceUsd, 32.67);
fs.unlinkSync(tmpRegPath);

const missingVerdictModel = {
  ...sloppyDraft,
  id: 'SIG-2026-998',
  lang: 'en',
  editorId: 'mert-models',
  profession: 'software',
  publishedAt: '2026-12-04',
  translationKey: 'test-model-launch',
  title: 'Acme Launches Nova 5 With 1M Context',
  subtitle: 'Acme shipped Nova 5 with new pricing and coding benchmarks.',
  deepDive: {
    analysis: ['Nova 5 shipped with lower latency.', 'Developers can test the new endpoints today.'],
    actionItems: [
      { timeframe: 'Today', title: 'Test endpoint', detail: 'Run a basic benchmark against your baseline.' },
      { timeframe: 'Week', title: 'Compare cost', detail: 'Measure token cost on representative workloads.' },
    ],
    watchOut: 'Vendor benchmarks have not been independently reproduced yet.',
  },
  mentalModel: 'Nova 5 cuts coding latency in half while matching prior tier accuracy.',
  sources: [{ name: 'Acme. (2026, December 4). Introducing Nova 5. Acme Blog.', type: 'Release', url: 'https://example.com/nova5' }],
};
const missingVerdictRes = validateSignalObject(missingVerdictModel, 'en/test-model-launch.json');
assert.ok(
  missingVerdictRes.errors.some((e) => e.includes('verdict')),
  'New mert-models launch >= 2026-12-04 without verdict benchmark table must fail validation'
);

// 12. Morning Brief selection & formatting tests
const briefSampleSignals = [
  { id: '1', slug: 's1', title: 'High Signal One', subtitle: 'First summary', publishedAt: '2026-12-14', importanceScore: 91, sourcePlatforms: ['Anthropic'] },
  { id: '2', slug: 's2', title: 'High Signal Two', subtitle: 'Second summary', publishedAt: '2026-12-13', importanceScore: 86, sourcePlatforms: ['OpenAI'] },
  { id: '3', slug: 's3', title: 'High Signal Three', subtitle: 'Third summary', publishedAt: '2026-12-13', importanceScore: 88, sourcePlatforms: ['Nature'] },
  { id: '4', slug: 's4', title: 'Older Signal', subtitle: 'Too old', publishedAt: '2026-12-01', importanceScore: 95, sourcePlatforms: ['NIST'] },
];
const briefPicked = selectMorningBriefSignals(briefSampleSignals, { dateIso: '2026-12-14', minScore: 85, maxItems: 5, minItems: 3, windowDays: 2 });
assert.equal(briefPicked.length, 3, 'Should pick top recent >=85 signals inside 2-day window');
assert.equal(briefPicked[0].slug, 's1', 'Should prioritize newest and highest score');
const briefFormatted = formatMorningBrief(briefPicked, { lang: 'tr', dateIso: '2026-12-14' });
assert.ok(briefFormatted.telegramHtml.includes('<b>☀️ Sabah Özeti'), 'Telegram HTML should have Sabah Özeti header');
assert.ok(briefFormatted.xText.length <= 280, 'X digest tweet must stay within 280 characters');
assert.ok(briefFormatted.emailHtml.includes('https://atmacalog.com/tr/s1/'), 'Email HTML should link canonical signal URL');

// 13. Balanced profession slicing, topic relevance filtering, and PubMed epubdate handling
const skewedFeed = [
  ...Array.from({ length: 40 }, (_, i) => ({ title: `Software ${i}`, professionHint: 'software' })),
  ...Array.from({ length: 5 }, (_, i) => ({ title: `Design ${i}`, professionHint: 'design' })),
  ...Array.from({ length: 5 }, (_, i) => ({ title: `Psychology ${i}`, professionHint: 'psychology' })),
  ...Array.from({ length: 5 }, (_, i) => ({ title: `Student ${i}`, professionHint: 'student' })),
];
const balancedSlice = selectBalancedFeedSlice(skewedFeed, { maxFeedItems: 25, minPerProfession: 5 });
assert.equal(balancedSlice.length, 25);
assert.equal(balancedSlice.filter((x) => x.professionHint === 'design').length, 5, 'Design must not be starved by software items');
assert.equal(balancedSlice.filter((x) => x.professionHint === 'psychology').length, 5, 'Psychology must not be starved');
assert.equal(balancedSlice.filter((x) => x.professionHint === 'student').length, 5, 'Student must not be starved');
assert.equal(
  matchesSourceTopicFilter({ title: 'FDA Recalls Ice Cream Over Undeclared Peanuts', summary: '' }, { topicFilter: true }),
  false,
  'Topic filter should drop unrelated food recalls'
);
assert.equal(
  matchesSourceTopicFilter({ title: 'FDA Clears Autonomous AI Radiology Workflow Tool', summary: '' }, { topicFilter: true }),
  true,
  'Topic filter should retain AI clinical/workflow announcements'
);
assert.equal(
  resolvePubMedDate({ pubdate: '2027 Apr', epubdate: '2026 Nov 10' }, '2026-12-15'),
  '2026-11-10',
  'PubMed must prefer epubdate over future print issue pubdate'
);
assert.equal(
  resolvePubMedDate({ pubdate: '2027 Feb', epubdate: '' }, '2026-12-15'),
  '2026-12-15',
  'PubMed ahead-of-print issue without epubdate should clamp to today'
);

const hfFiltered = filterHfTrendingModels(
  [
    { id: 'ideogram-ai/Ideogram-4.6-dev', pipeline_tag: 'image-to-image', likes: 1160, downloads: 5000, createdAt: '2026-12-10T00:00:00Z' },
    { id: 'unsloth/Qwen4-35B-A3B-GGUF', pipeline_tag: 'image-text-to-text', likes: 3945, downloads: 9000, createdAt: '2026-12-10T00:00:00Z' },
    { id: 'ACE-Music/ACE-Music-V1-Flash', pipeline_tag: 'text-to-audio', likes: 803, downloads: 2100, createdAt: '2026-12-11T00:00:00Z' },
  ],
  { id: 'hf-trending-models', name: 'HF Trending', professionHint: 'software' },
  180
);
assert.equal(hfFiltered.length, 2, 'Should keep official multimodal models and drop GGUF/quantized mirrors');
assert.equal(hfFiltered[0].professionHint, 'design', 'Image/video trending models should hint design');
assert.equal(hfFiltered[1].professionHint, 'software', 'Audio/LLM trending models should keep software hint');

const sitemapParsed = parseSitemapUrls(
  `<urlset><url><loc>https://bfl.ai/blog/flux-3-1</loc><lastmod>2026-12-02T14:33:00Z</lastmod></url><url><loc>https://bfl.ai/about</loc><lastmod>2026-12-14T00:00:00Z</lastmod></url></urlset>`,
  {
    id: 'bfl-sitemap',
    name: 'BFL',
    professionHint: 'design',
    urlPattern: '^https://bfl\\.ai/(?:blog|research)/[a-z0-9-]+$',
  },
  180
);
assert.equal(sitemapParsed.length, 1);
assert.equal(sitemapParsed[0].url, 'https://bfl.ai/blog/flux-3-1');

const runwareParsed = parseRunwareModels(
  '<a href="/docs/models/klingai-video-4-5-preview">Kling 4.5 Preview</a><a href="/docs/models/pixverse-v7">PixVerse V7</a>',
  { id: 'runware-models', name: 'Runware', professionHint: 'software' },
  '2026-12-15'
);
assert.equal(runwareParsed.length, 2);
assert.equal(runwareParsed[0].url, 'https://runware.ai/docs/models/klingai-video-4-5-preview/guides');

const videoArenaParsed = parseAaArenaTable(
  'Range Model Elo Samples Released Pricing 1 1 1-2 PixVerse V7 1209 ±13 95% interval 1196 to 1222 5,755 Dec 2026 $8.45 /min 2 1-2 HappyWan 1197 ±14 95% interval 1183 to 1211 4,154 Dec 2026 $12.00 /min'
);
assert.equal(videoArenaParsed.length, 2, 'Should parse multi-row AA Video/Image/Voice Elo arena tables');
assert.equal(videoArenaParsed[0].elo, 1209);
assert.equal(videoArenaParsed[1].name, 'HappyWan');

assert.equal(
  detectModelModality({ translationKey: 'pixverse-v7-60s-video-timeline-launch-2026', title: 'PixVerse V7 Launches With 60-Second Video' }),
  'video'
);
assert.equal(
  detectModelModality({ translationKey: 'elevenlabs-dubbing-v2-5-singing-90-languages-2026', title: 'ElevenLabs Launches Dubbing v2.5 With Singing Localization' }),
  'audio'
);
assert.equal(
  detectModelModality({ translationKey: 'google-deepmind-nano-banana-3-layered-svg-image-editing', title: 'Google DeepMind Launches Nano Banana 3 With SVG Layers' }),
  'image'
);
assert.equal(
  detectModelModality({ translationKey: 'openai-gpt-6-3-astra-launch-2026', title: 'OpenAI Releases GPT-6.3 Astra' }),
  'llm'
);
assert.equal(
  detectModelModality({ translationKey: 'google-deepmind-gemini-decision-2-launch-2026', title: 'Google DeepMind Launches Gemini Decision 2' }),
  'decision'
);

const decisionRscParsed = parseAaDecisionRsc(
  `<script>self.__next_f.push([1,"{\\"kind\\":\\"decisionModel\\",\\"modelSlug\\":\\"gemini-decision-2\\",\\"isDefault\\":true,\\"name\\":\\"Gemini Decision 2\\",\\"hostName\\":\\"Google AI Studio\\",\\"creatorName\\":\\"Google\\",\\"creatorColor\\":\\"#34A853\\",\\"indexScore\\":78.6}"])</script>`
);
assert.equal(decisionRscParsed.length, 1);
assert.equal(decisionRscParsed[0].elo, 79);
assert.equal(decisionRscParsed[0].name, 'Gemini Decision 2');

assert.equal(
  detectModelModality({ translationKey: 'openai-gpt-live-1-2-full-duplex-launch-2026', title: 'OpenAI Releases GPT-Live-1.2 Voice Model' }),
  'speech'
);
assert.equal(
  detectModelModality({ translationKey: 'deepmind-gemini-live-duplex-1-live-1-launch-2026', title: 'Google DeepMind Launches Gemini Live Duplex 1 and Gemini Live 1' }),
  'speech'
);
assert.equal(
  detectModelModality({ translationKey: 'google-gemini-transcribe-1-live-speech-to-text-launch', title: 'Google Announces Gemini Transcribe 1 and Live 1 Speech-to-Text' }),
  'audio'
);

const s2sPayload = JSON.stringify({
  host: {
    id: '11111111-1111-1111-1111-111111111111',
    name: 'GPT-Live-1.2 (Astra, high)',
    shortName: 'GPT-Live-1.2',
    slug: 'openai_gpt-live-1-2',
    model: { id: 'm1', name: 'GPT-Live-1.2' },
    host: { id: 'h1', name: 'OpenAI', slug: 'openai', color: '#1f1f1f' },
    timeToFirstAudioSeconds: 1.395,
    costPerHourOfInputAudio: 7.5048,
  },
  arenaResults: [
    {
      id: 'a1',
      modelKey: 'gpt-live-1-2',
      stsHostModelId: '11111111-1111-1111-1111-111111111111',
      name: 'GPT-Live-1.2 (Astra, high)',
      creatorName: 'OpenAI',
      color: '#1f1f1f',
      sliceKey: 'overall',
      elo: 995,
      stsQualityIndexV2Score: 88.29,
    },
    {
      id: 'a2',
      modelKey: 'grok-voice-3',
      stsHostModelId: '22222222-2222-2222-2222-222222222222',
      name: 'Grok Voice 3.0',
      creatorName: 'SpaceXAI',
      color: '#736cd3',
      sliceKey: 'overall',
      elo: 1059,
      stsQualityIndexV2Score: 85.5,
    },
  ],
}).replace(/"/g, '\\"');
const s2sParsed = parseAaSpeechToSpeechRsc(`<script>self.__next_f.push([1,"${s2sPayload}"])</script>`);
assert.equal(s2sParsed.length, 2, 'Should parse AA Speech-to-Speech v2 RSC arenaResults');
assert.equal(s2sParsed[0].name, 'GPT-Live-1.2 (Astra, high)');
assert.equal(s2sParsed[0].elo, 88);
assert.equal(s2sParsed[0].released, '1.40s');
assert.equal(s2sParsed[0].pricing, '$7.50/hr');
assert.equal(s2sParsed[1].lab, 'xAI');

assert.equal(modelNamesMatch('GPT-Live-1 (Astra, medium)', 'GPT-Live-1.2 (Astra, high)'), false);
assert.equal(modelNamesMatch('Kling 4.0', 'Kling 4.5 Preview'), false);
assert.equal(modelNamesMatch('GPT-Live-1.2 Voice Model', 'GPT-Live-1.2 (Astra, high)'), true);

// 14. Full 6-language content validation parity + ai-models-registry.json
const validation = validateAllContent();
assert.equal(validation.ok, true, `Content validation failed: ${validation.errors.join('; ')}`);
assert.equal(validation.fileCount, validation.signalCount * 6, 'Every signal must exist in all 6 languages');

console.log(
  `[PIPELINE TESTS PASSED] Deduplication, cadence gate, 6-month original dating, Skeptic batch & thresholds, AA benchmark parser & registry sync, anti-slop negative constraints, provider auto-detection, and 6-lang parity (${validation.fileCount} files) verified.`
);
