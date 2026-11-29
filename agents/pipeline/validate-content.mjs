#!/usr/bin/env node
/**
 * AtmacaLog Content & Editorial Quality Validator
 * Enforces:
 *  1. Astro Content Collection schema & TR/EN/FR triplet parity
 *  2. Short, punchy sentence ceiling (max 25 words per sentence)
 *  3. APA 7th edition citation & reference formatting + bias-free clinical norms
 *  4. Anti-slop AI cliché blocklist
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const CONTENT_DIR = path.join(ROOT, 'src/content');

const LANGS = ['tr', 'en', 'fr'];
const PROFESSIONS = new Set(['software', 'medicine', 'law', 'design', 'psychology', 'student']);
const EDITORS = new Set(['mert-models', 'kaan-eng', 'kerem-law', 'selin-med', 'defne-design', 'ece-edu']);
const STRENGTHS = new Set(['high', 'emerging', 'structural']);
const MAX_WORDS_PER_SENTENCE = 25;

const BANNED_CLICHES = [
  'game-changer',
  'game changer',
  'delve into',
  'in today\'s fast-paced',
  'paradigm shift',
  'double-edged sword',
  'oyun değiştirici',
  'devrim niteliğinde',
  'sihirli değnek',
  'tartışma teorik olmaktan çıktı',
  'iki ucu keskin',
  'changer la donne',
  'révolutionnaire',
  'épée à double tranchant',
];

const APA_BIAS_BLOCKLIST = [
  'dert dinlemek',
  'dertleşme',
  '1:00 am venting',
  'schizophrenics',
  'substance abusers',
  'drug addicts',
];

function splitSentences(text) {
  if (!text || typeof text !== 'string') return [];
  const protectedText = text
    .replace(/\b(ve ark|et al|Ill|Gen|Assemb|No|Dr|St|vs|vb|ör|dec|nov|déc|jan|feb|sept|oct|p|H\.B|U\.S)\./gi, '$1__DOT__')
    .replace(/(\d)\.(\d)/g, '$1__DEC__$2');

  return protectedText
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.replace(/__DOT__/g, '.').replace(/__DEC__/g, '.').trim())
    .filter(Boolean);
}

function countWords(sentence) {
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
    if (max && val.length > max) {
      errors.push(`${fileLabel}: "${field}" exceeds max length ${max} (got ${val.length}).`);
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
  if (!/^\d{4}-\d{2}-\d{2}$/.test(signal.publishedAt || '')) {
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

  reqStr(signal.gundemTitle, 'gundemTitle', 6, 90);
  reqStr(signal.title, 'title', 10, 160);
  reqStr(signal.subtitle, 'subtitle', 15, 300);
  reqStr(signal.mentalModel, 'mentalModel', 15, 260);

  if (!Array.isArray(signal.sourcePlatforms) || signal.sourcePlatforms.length < 2) {
    errors.push(`${fileLabel}: sourcePlatforms must have at least 2 entries.`);
  }

  // Shift checks
  for (const k of ['trigger', 'commoditized', 'newValue']) {
    const step = signal.shift?.[k];
    if (!step) {
      errors.push(`${fileLabel}: missing shift.${k}.`);
    } else {
      reqStr(step.headline, `shift.${k}.headline`, 4, 110);
      reqStr(step.detail, `shift.${k}.detail`, 8, 240);
    }
  }

  // FieldPulse checks
  if (!Array.isArray(signal.fieldPulse?.summary) || signal.fieldPulse.summary.length < 2 || signal.fieldPulse.summary.length > 4) {
    errors.push(`${fileLabel}: fieldPulse.summary must contain 2–4 strings.`);
  }
  reqStr(signal.fieldPulse?.keyMetric?.value, 'fieldPulse.keyMetric.value', 1, 60);
  reqStr(signal.fieldPulse?.keyMetric?.label, 'fieldPulse.keyMetric.label', 4, 200);
  reqStr(signal.fieldPulse?.whoFeelsItFirst, 'fieldPulse.whoFeelsItFirst', 8, 220);

  // DeepDive checks
  if (!Array.isArray(signal.deepDive?.analysis) || signal.deepDive.analysis.length < 2) {
    errors.push(`${fileLabel}: deepDive.analysis must contain at least 2 paragraphs.`);
  }
  if (!Array.isArray(signal.deepDive?.actionItems) || signal.deepDive.actionItems.length < 2) {
    errors.push(`${fileLabel}: deepDive.actionItems must contain at least 2 items.`);
  }
  reqStr(signal.deepDive?.watchOut, 'deepDive.watchOut', 12, 320);

  // Sources & APA 7th reference checks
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

  // Collect all prose fields for sentence-length, cliché, and APA checks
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

  const fullTextLower = [signal.title, ...proseBlocks.map((b) => b.text || '')].join('\n').toLowerCase();

  for (const cliché of BANNED_CLICHES) {
    if (fullTextLower.includes(cliché)) {
      errors.push(`${fileLabel}: contains banned AI cliché "${cliché}".`);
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

    // Disallow raw arXiv IDs as parenthetical in-text citations without a year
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

  // Academic / clinical signals must carry at least one APA author-year in-text citation
  if (['psychology', 'medicine', 'student'].includes(signal.profession)) {
    const bodyText = [...(signal.fieldPulse?.summary || []), ...(signal.deepDive?.analysis || [])].join(' ');
    const hasApaInText = /\((?:[A-ZÇĞİÖŞÜ][^()]{1,45},\s*(?:19|20)\d{2}|(?:19|20)\d{2})\)/.test(bodyText);
    if (!hasApaInText) {
      errors.push(`${fileLabel}: missing APA 7th author-year in-text citation (e.g., "(Author et al., 2026)").`);
    }
  }

  const avgWords = totalSentences ? +(totalWords / totalSentences).toFixed(1) : 0;
  if (avgWords > 17) {
    warnings.push(`${fileLabel}: average sentence length is ${avgWords} words (target <= 16).`);
  }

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
      list.push({ lang, file: label, id: json.id, publishedAt: json.publishedAt, profession: json.profession });
      byTranslationKey.set(json.translationKey, list);
    }
  }

  // Verify TR/EN/FR translation triplet parity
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
    `Validated ${result.fileCount} files (${result.signalCount} signals, ${result.totalSentences} sentences, avg ${result.avgWords} words/sentence, max ${result.globalMaxWords} words).`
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
  console.log('All schema, sentence-length, APA 7th citation, and anti-slop checks PASSED.');
}
