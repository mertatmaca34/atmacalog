#!/usr/bin/env node
/**
 * AtmacaLog 6-Language Content & Editorial Quality Validator
 * Enforces:
 *  1. Astro Content Collection Zod-parity schema & 6-language (en/es/de/fr/pt/tr) parity
 *  2. Anti-AI-Slop negative constraints: banned clichés, translation-Turkish phrasing, and "X değil, Y" contrast spam
 *  3. Natural rhythm ceiling (max 45 words per sentence — prevents walls of text without forcing robotic metronome rhythm)
 *  4. Strict APA 7th reference list & verified HTTP(S) primary source URLs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const CONTENT_DIR = path.join(ROOT, 'src/content');

export const LANGS = ['en', 'es', 'de', 'fr', 'pt', 'tr'];
const PROFESSIONS = new Set(['software', 'medicine', 'law', 'design', 'psychology', 'student']);
const EDITORS = new Set(['mert-models', 'kaan-eng', 'kerem-law', 'selin-med', 'defne-design', 'ece-edu']);
const STRENGTHS = new Set(['high', 'emerging', 'structural']);
const MAX_WORDS_PER_SENTENCE = 45;

const BANNED_CLICHES = [
  // English clichés & AI slop
  'game-changer',
  'game changer',
  'delve into',
  "in today's fast-paced",
  'paradigm shift',
  'double-edged sword',
  'reshapes the landscape',
  // Turkish AI clichés & translation-ese
  'oyun değiştirici',
  'devrim niteliğinde',
  'sihirli değnek',
  'tartışma teorik olmaktan çıktı',
  'iki ucu keskin',
  'kritik bir yanılgı oluştu',
  'pratik koruma üretmiyor',
  'süreçleri dönüştürüyor',
  'önem arz ediyor',
  'denetlenebilir etiketleme kanıtı',
  'ciro bazlı yaptırımlar',
  'durumlu akış',
  'durumlu web akış',
  'tam yığın',
  'öncü ajan',
  'yazarlı ekip',
  'tartışma kopma',
  'maruziyetli meslek',
  'kara kutu tersine mühendislik',
  // French
  'changer la donne',
  'révolutionnaire',
  'épée à double tranchant',
  // Spanish
  'cambio de paradigma',
  'arma de doble filo',
  'revolucionario',
  // German
  'paradigmenwechsel',
  'zweischneidiges schwert',
  'bahnbrechend',
  // Portuguese
  'mudança de paradigma',
  'faca de dois gumes',
  'divisor de águas',
];

const AI_CONTRAST_PATTERNS = [
  // Turkish "X değil, Y" dramatic contrast crutch
  /\b\w+(?:de|da|te|ta|mek|mak|ten|tan)\s+değil,\s+/gi,
  // English "It's not X, it's Y" / "not about X, but Y"
  /\bit(?:'s| is)\s+not\s+(?:just\s+|about\s+)?[^.!?]{2,40},\s*(?:it(?:'s| is)|but)\b/gi,
];

const APA_BIAS_BLOCKLIST = [
  'dert dinlemek',
  'dertleşme',
  '1:00 am venting',
  'schizophrenics',
  'substance abusers',
  'drug addicts',
];

function isValidIsoDate(val) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(val || '')) return false;
  const [y, m, d] = val.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

function stripMarkdownLinks(text) {
  return String(text || '').replace(/\[([^\]]+)\]\(https?:\/\/[^\s)]+\)/g, '$1');
}

export function splitSentences(text) {
  if (!text || typeof text !== 'string') return [];
  const plain = stripMarkdownLinks(text);
  const protectedText = plain
    .replace(
      /\b(ve ark|et al|Ill|Gen|Assemb|No|Dr|St|vs|vb|ör|dec|nov|dic|dez|déc|jan|feb|sept|oct|Art|Nr|Abs|bzw|ca|usw|p|H\.B|U\.S|n\.º|1\.º)\./gi,
      '$1__DOT__'
    )
    .replace(/^([1-4])\.\s+/gm, '$1__STEP__ ')
    .replace(/\b(\d{1,2})\.\s+(Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember|Jan|Feb|Mär|Apr|Jun|Jul|Aug|Sep|Okt|Nov|Dez)/gi, '$1__DOT__ $2')
    .replace(/(\d)\.(\d)/g, '$1__DEC__$2');

  return protectedText
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.replace(/__DOT__/g, '.').replace(/__DEC__/g, '.').replace(/__STEP__/g, '.').trim())
    .filter(Boolean);
}

export function countWords(sentence) {
  return sentence.split(/\s+/).filter(Boolean).length;
}

export function validateSignalObject(signal, fileLabel) {
  const errors = [];
  const warnings = [];

  const reqStr = (val, field, min, max) => {
    if (typeof val !== 'string' || val.trim().length < min) {
      errors.push(`${fileLabel}: "${field}" must be a string with at least ${min} chars.`);
      return;
    }
    if (max && val.trim().length > max) {
      errors.push(`${fileLabel}: "${field}" exceeds max length ${max} (got ${val.trim().length}).`);
    }
  };

  if (!/^SIG-\d{4}-\d{3,}$/.test(signal.id || '')) {
    errors.push(`${fileLabel}: invalid id "${signal.id}".`);
  }
  reqStr(signal.translationKey, 'translationKey', 2, 120);
  if (!LANGS.includes(signal.lang)) {
    errors.push(`${fileLabel}: invalid lang "${signal.lang}".`);
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(signal.slug || '')) {
    errors.push(`${fileLabel}: invalid slug "${signal.slug}".`);
  }
  if (!EDITORS.has(signal.editorId)) {
    errors.push(`${fileLabel}: unknown editorId "${signal.editorId}".`);
  }
  if (!isValidIsoDate(signal.publishedAt)) {
    errors.push(`${fileLabel}: invalid publishedAt "${signal.publishedAt}".`);
  }
  if (!Number.isInteger(signal.readTimeMinutes) || signal.readTimeMinutes < 1 || signal.readTimeMinutes > 30) {
    errors.push(`${fileLabel}: invalid readTimeMinutes "${signal.readTimeMinutes}".`);
  }
  if (!PROFESSIONS.has(signal.profession)) {
    errors.push(`${fileLabel}: invalid profession "${signal.profession}".`);
  }
  for (const sec of signal.secondaryProfessions || []) {
    if (!PROFESSIONS.has(sec)) {
      errors.push(`${fileLabel}: invalid secondaryProfession "${sec}".`);
    }
  }
  if (!STRENGTHS.has(signal.signalStrength)) {
    errors.push(`${fileLabel}: invalid signalStrength "${signal.signalStrength}".`);
  }
  if (!Number.isInteger(signal.importanceScore) || signal.importanceScore < 0 || signal.importanceScore > 100) {
    errors.push(`${fileLabel}: importanceScore must be an integer between 0 and 100 (got "${signal.importanceScore}").`);
  }

  reqStr(signal.gundemTitle, 'gundemTitle', 6, 95);
  reqStr(signal.title, 'title', 10, 165);
  reqStr(signal.subtitle, 'subtitle', 15, 320);
  reqStr(signal.mentalModel, 'mentalModel', 15, 180);
  if (/^\s*(?:yani özetle|bottom line|en resumen|kurz gesagt|en bref|em resumo)\s*:/i.test(signal.mentalModel || '')) {
    errors.push(`${fileLabel}: mentalModel must be a direct short takeaway without boilerplate prefix ("Yani özetle:", "Bottom line:", etc.).`);
  }

  if (!Array.isArray(signal.sourcePlatforms) || signal.sourcePlatforms.length < 2) {
    errors.push(`${fileLabel}: sourcePlatforms must have at least 2 entries.`);
  }

  if (
    !signal.stats ||
    !Number.isInteger(signal.stats.likes) ||
    !Number.isInteger(signal.stats.comments) ||
    !Number.isInteger(signal.stats.saves)
  ) {
    errors.push(`${fileLabel}: stats must contain integer likes, comments, and saves.`);
  }

  for (const k of ['trigger', 'commoditized', 'newValue']) {
    const step = signal.shift?.[k];
    if (!step) {
      errors.push(`${fileLabel}: missing shift.${k}.`);
    } else {
      reqStr(step.headline, `shift.${k}.headline`, 4, 120);
      reqStr(step.detail, `shift.${k}.detail`, 8, 260);
    }
  }

  if (!Array.isArray(signal.fieldPulse?.summary) || signal.fieldPulse.summary.length < 2 || signal.fieldPulse.summary.length > 4) {
    errors.push(`${fileLabel}: fieldPulse.summary must contain 2–4 strings.`);
  }

  if (!Array.isArray(signal.deepDive?.analysis) || signal.deepDive.analysis.length < 2) {
    errors.push(`${fileLabel}: deepDive.analysis must contain at least 2 paragraphs.`);
  }
  if (!Array.isArray(signal.deepDive?.actionItems) || signal.deepDive.actionItems.length < 2) {
    errors.push(`${fileLabel}: deepDive.actionItems must contain at least 2 items.`);
  } else {
    for (const [idx, item] of signal.deepDive.actionItems.entries()) {
      reqStr(item?.timeframe, `deepDive.actionItems[${idx}].timeframe`, 2, 40);
      reqStr(item?.title, `deepDive.actionItems[${idx}].title`, 4, 120);
      reqStr(item?.detail, `deepDive.actionItems[${idx}].detail`, 12, 320);
    }
  }
  reqStr(signal.deepDive?.watchOut, 'deepDive.watchOut', 12, 340);

  if (signal.verdict) {
    reqStr(signal.verdict.score, 'verdict.score', 2, 24);
    reqStr(signal.verdict.label, 'verdict.label', 4, 90);
    reqStr(signal.verdict.summary, 'verdict.summary', 12, 340);
    if (signal.verdict.comparisons !== undefined) {
      if (!Array.isArray(signal.verdict.comparisons)) {
        errors.push(`${fileLabel}: verdict.comparisons must be an array.`);
      } else {
        for (const [idx, row] of signal.verdict.comparisons.entries()) {
          reqStr(row?.metric, `verdict.comparisons[${idx}].metric`, 2, 120);
          reqStr(row?.candidate, `verdict.comparisons[${idx}].candidate`, 2, 160);
          reqStr(row?.baseline, `verdict.comparisons[${idx}].baseline`, 2, 160);
        }
      }
    }
  } else if (
    signal.editorId === 'mert-models' &&
    signal.publishedAt >= '2026-12-04' &&
    /\b(launch|release|launches|releases|ships|unveils|introduces|debuts)\b/i.test(
      `${signal.translationKey || ''} ${signal.title || ''}`
    )
  ) {
    errors.push(
      `${fileLabel}: new AI model release (mert-models, >= 2026-12-04) must include a structured "verdict" benchmark comparison table.`
    );
  }

  if (!Array.isArray(signal.sources) || signal.sources.length < 1) {
    errors.push(`${fileLabel}: sources must contain at least 1 primary source.`);
  } else {
    for (const [idx, src] of signal.sources.entries()) {
      try {
        const parsed = new URL(src.url);
        if (!['http:', 'https:'].includes(parsed.protocol)) {
          errors.push(`${fileLabel}: sources[${idx}].url must be http(s).`);
        }
      } catch {
        errors.push(`${fileLabel}: sources[${idx}].url is not a valid URL.`);
      }
      if (typeof src.name !== 'string' || !/\((?:19|20)\d{2}(?:,\s*[^)]+)?\)/.test(src.name)) {
        errors.push(
          `${fileLabel}: sources[${idx}].name violates APA 7th reference format (missing "(Year)" or "(Year, Month Day)"): "${src.name}".`
        );
      }
      if (typeof src.name === 'string' && /\s—\s/.test(src.name)) {
        errors.push(
          `${fileLabel}: sources[${idx}].name uses informal "Org — Title" format instead of APA 7th "Author. (Year). Title.": "${src.name}".`
        );
      }
    }
  }

  const proseBlocks = [
    { name: 'subtitle', text: signal.subtitle },
    { name: 'shift.trigger.detail', text: signal.shift?.trigger?.detail },
    { name: 'shift.commoditized.detail', text: signal.shift?.commoditized?.detail },
    { name: 'shift.newValue.detail', text: signal.shift?.newValue?.detail },
    ...(signal.fieldPulse?.summary || []).map((t, i) => ({ name: `fieldPulse.summary[${i}]`, text: t })),
    ...(signal.deepDive?.analysis || []).map((t, i) => ({ name: `deepDive.analysis[${i}]`, text: t })),
    ...(signal.deepDive?.actionItems || []).map((a, i) => ({ name: `deepDive.actionItems[${i}].detail`, text: a.detail })),
    { name: 'deepDive.watchOut', text: signal.deepDive?.watchOut },
    { name: 'mentalModel', text: signal.mentalModel },
  ];

  let totalWords = 0;
  let totalSentences = 0;
  let maxSentenceWords = 0;

  const fullTextPlain = [signal.title, ...proseBlocks.map((b) => stripMarkdownLinks(b.text || ''))].join('\n');
  const fullTextLower = fullTextPlain.toLowerCase();

  for (const cliché of BANNED_CLICHES) {
    if (fullTextLower.includes(cliché)) {
      errors.push(`${fileLabel}: contains banned AI cliché / translation-ese "${cliché}".`);
    }
  }

  for (const pattern of AI_CONTRAST_PATTERNS) {
    const hits = fullTextPlain.match(pattern) || [];
    if (hits.length > 0) {
      errors.push(`${fileLabel}: contains banned "X değil, Y" / "Not X, but Y" AI contrast formula ("${hits[0].trim()}").`);
    }
  }

  for (const [idx, para] of (signal.deepDive?.analysis || []).entries()) {
    if (/^\s*[1-4]\.\s+[^:?.]{2,48}[:?]\s+/.test(para || '')) {
      errors.push(
        `${fileLabel} (deepDive.analysis[${idx}]): contains robotic numbered template header ("${para.slice(0, 42)}..."). Write direct, natural human prose instead.`
      );
    }
  }

  if (signal.lang === 'tr' && fullTextPlain.includes('—')) {
    errors.push(
      `${fileLabel}: contains banned em-dash ("—") in Turkish text. Use commas, periods, or parentheses instead.`
    );
  }

  if (signal.lang === 'tr') {
    const missingApostrophePatterns = [
      /(?:^|[\s([{"'“])(?:%|yüzde\s+)?\d+(?:[.,]\d+)?(?:ini|ını|unu|ünü|sini|sını|sunu|sünü|sinde|sında|sunda|sünde|inde|ında|unde|ünde|inden|ından|unden|ünden|ünde|unda|den|dan|ten|tan|de|da|te|ta|ye|ya|yi|yı|yu|yü|si|sı|su|sü)(?=$|[\s.,;:!?)\]}"”])/gi,
      /(?:^|[\s([{"'“])%\d+(?:[.,]\d+)?[iıuüea](?=$|[\s.,;:!?)\]}"”])/gi,
      /\bv\d+(?:\.\d+)?(?:yi|yı|yu|yü|ye|ya|de|da|den|dan|nin|nın|nun|nün)(?=$|[\s.,;:!?)\]}"”])/gi,
    ];
    for (const pattern of missingApostrophePatterns) {
      const hits = fullTextPlain.match(pattern) || [];
      if (hits.length > 0) {
        errors.push(
          `${fileLabel}: missing Turkish apostrophe before suffix ("${hits[0].trim()}"). Use TDK apostrophe style (e.g., %71'ini, %89,7'sinde, 2026'da, v2'yi).`
        );
      }
    }
  }

  if (signal.profession === 'psychology' || signal.profession === 'medicine') {
    for (const term of APA_BIAS_BLOCKLIST) {
      if (fullTextLower.includes(term)) {
        errors.push(`${fileLabel}: violates APA bias-free clinical language ("${term}").`);
      }
    }
  }

  for (const block of proseBlocks) {
    if (!block.text) continue;

    if (/\([^)]*arXiv:[^)]*\)/i.test(block.text) && !/\([^)]*(?:19|20)\d{2}[^)]*\)/.test(block.text)) {
      errors.push(`${fileLabel} (${block.name}): non-APA parenthetical arXiv citation without publication year.`);
    }

    const sentences = splitSentences(block.text);
    for (const s of sentences) {
      const wc = countWords(s);
      if (!wc) continue;
      totalSentences += 1;
      totalWords += wc;
      if (wc > maxSentenceWords) maxSentenceWords = wc;
      if (wc > MAX_WORDS_PER_SENTENCE) {
        errors.push(
          `${fileLabel} (${block.name}): sentence too long (${wc} words > ${MAX_WORDS_PER_SENTENCE}): "${s.slice(0, 110)}..."`
        );
      }
    }
  }

  const avgWords = totalSentences ? +(totalWords / totalSentences).toFixed(1) : 0;

  return { errors, warnings, stats: { totalSentences, avgWords, maxSentenceWords } };
}

export function validateAllContent() {
  const allErrors = [];
  const allWarnings = [];
  const byTranslationKey = new Map();
  let fileCount = 0;
  let totalSentences = 0;
  let weightedWords = 0;
  let globalMaxWords = 0;

  for (const lang of LANGS) {
    const dir = path.join(CONTENT_DIR, lang);
    if (!fs.existsSync(dir)) {
      allErrors.push(`Missing language directory: ${dir}`);
      continue;
    }

    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json'));
    const seenSlugs = new Set();

    for (const file of files) {
      fileCount += 1;
      const fullPath = path.join(dir, file);
      const label = `${lang}/${file}`;
      let json;
      try {
        json = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
      } catch (err) {
        allErrors.push(`${label}: invalid JSON (${err.message})`);
        continue;
      }

      if (json.lang !== lang) {
        allErrors.push(`${label}: lang field "${json.lang}" does not match folder "${lang}".`);
      }
      if (`${json.slug}.json` !== file) {
        allErrors.push(`${label}: filename does not match slug "${json.slug}".`);
      }
      if (seenSlugs.has(json.slug)) {
        allErrors.push(`${label}: duplicate slug "${json.slug}".`);
      }
      seenSlugs.add(json.slug);

      const res = validateSignalObject(json, label);
      allErrors.push(...res.errors);
      allWarnings.push(...res.warnings);

      totalSentences += res.stats.totalSentences;
      weightedWords += res.stats.totalSentences * res.stats.avgWords;
      if (res.stats.maxSentenceWords > globalMaxWords) {
        globalMaxWords = res.stats.maxSentenceWords;
      }

      const list = byTranslationKey.get(json.translationKey) || [];
      list.push({
        lang,
        file: label,
        id: json.id,
        publishedAt: json.publishedAt,
        profession: json.profession,
        editorId: json.editorId,
        signalStrength: json.signalStrength,
        importanceScore: json.importanceScore,
      });
      byTranslationKey.set(json.translationKey, list);
    }
  }

  for (const [tKey, entries] of byTranslationKey.entries()) {
    const langsPresent = new Set(entries.map((e) => e.lang));
    for (const lang of LANGS) {
      if (!langsPresent.has(lang)) {
        allErrors.push(`translationKey "${tKey}" is missing "${lang}" translation.`);
      }
    }
    const ids = new Set(entries.map((e) => e.id));
    if (ids.size > 1) {
      allErrors.push(`translationKey "${tKey}" has mismatched IDs: ${Array.from(ids).join(', ')}`);
    }
    const professions = new Set(entries.map((e) => e.profession));
    if (professions.size > 1) {
      allErrors.push(`translationKey "${tKey}" has mismatched professions: ${Array.from(professions).join(', ')}`);
    }
    const editors = new Set(entries.map((e) => e.editorId));
    if (editors.size > 1) {
      allErrors.push(`translationKey "${tKey}" has mismatched editorIds: ${Array.from(editors).join(', ')}`);
    }
    const strengths = new Set(entries.map((e) => e.signalStrength));
    if (strengths.size > 1) {
      allErrors.push(`translationKey "${tKey}" has mismatched signalStrengths: ${Array.from(strengths).join(', ')}`);
    }
    const scores = new Set(entries.map((e) => e.importanceScore));
    if (scores.size > 1) {
      allErrors.push(`translationKey "${tKey}" has mismatched importanceScores: ${Array.from(scores).join(', ')}`);
    }
  }

  const registryPath = path.join(ROOT, 'src/data/ai-models-registry.json');
  if (fs.existsSync(registryPath)) {
    try {
      const reg = JSON.parse(fs.readFileSync(registryPath, 'utf8'));
      const seenIds = new Set();
      const seenKeys = new Set();
      for (const [idx, m] of (reg.models || []).entries()) {
        if (!m?.id || seenIds.has(m.id)) {
          allErrors.push(`ai-models-registry.json[${idx}]: duplicate or missing id "${m?.id}".`);
        }
        seenIds.add(m?.id);
        if (!m?.translationKey || seenKeys.has(m.translationKey)) {
          allErrors.push(`ai-models-registry.json[${idx}]: duplicate or missing translationKey "${m?.translationKey}".`);
        }
        seenKeys.add(m?.translationKey);
        if (!isValidIsoDate(m?.releaseDate)) {
          allErrors.push(`ai-models-registry.json[${idx}]: invalid releaseDate "${m?.releaseDate}".`);
        }
        if (m?.indexScore !== null && typeof m?.indexScore !== 'number') {
          allErrors.push(`ai-models-registry.json[${idx}]: indexScore must be number or null.`);
        }
        for (const lang of LANGS) {
          if (typeof m?.highlight?.[lang] !== 'string' || !m.highlight[lang].trim()) {
            allErrors.push(`ai-models-registry.json[${idx}]: missing highlight.${lang} for "${m?.id}".`);
          }
        }
      }
    } catch (err) {
      allErrors.push(`ai-models-registry.json: invalid JSON (${err.message})`);
    }
  }

  return {
    ok: allErrors.length === 0,
    fileCount,
    signalCount: byTranslationKey.size,
    totalSentences,
    avgWords: totalSentences ? +(weightedWords / totalSentences).toFixed(1) : 0,
    globalMaxWords,
    errors: allErrors,
    warnings: allWarnings,
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = validateAllContent();
  console.log(
    `Validated ${result.fileCount} files (${result.signalCount} signals x ${LANGS.length} langs, ${result.totalSentences} sentences, avg ${result.avgWords} words/sentence, max ${result.globalMaxWords} words).`
  );
  if (result.warnings.length) {
    console.warn('\nWarnings:');
    for (const w of result.warnings) console.warn(`  - ${w}`);
  }
  if (!result.ok) {
    console.error(`\nValidation FAILED (${result.errors.length} error(s)):`);
    for (const e of result.errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log('All 6-language schema, anti-AI-slop, and APA 7th reference checks PASSED.');
}
