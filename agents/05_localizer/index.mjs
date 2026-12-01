/**
 * Stage 05 — Localizer (6-Language Cultural Adaptation & Atomic Publisher)
 * Culturally adapts the vetted canonical English signal into:
 *   en (canonical), es, de, fr, pt, tr
 * Runs deterministic schema + sentence-length + APA 7th + cliché checks per language,
 * auto-repairs up to 2 passes if needed, writes all 6 JSON files atomically,
 * and rolls back if global 6-language parity validation fails.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { EDITORIAL_CHARTER, LANG_NAMES, LANGS } from '../pipeline/editorial-rules.mjs';
import { slugifyAscii } from '../pipeline/dedupe.mjs';
import { validateAllContent, validateSignalObject } from '../pipeline/validate-content.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SIGNAL_SCHEMA = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, '../schema/signal.schema.json'), 'utf8')
);

const TARGET_LANGS = LANGS.filter((l) => l !== 'en'); // es, de, fr, pt, tr

function lockLocalizedMetadata(localized, canonicalEn, lang) {
  localized.id = canonicalEn.id;
  localized.translationKey = canonicalEn.translationKey;
  localized.lang = lang;
  localized.slug = slugifyAscii(localized.slug || localized.title);
  localized.editorId = canonicalEn.editorId;
  localized.publishedAt = canonicalEn.publishedAt;
  localized.readTimeMinutes = canonicalEn.readTimeMinutes;
  localized.profession = canonicalEn.profession;
  localized.secondaryProfessions = canonicalEn.secondaryProfessions || [];
  localized.signalStrength = canonicalEn.signalStrength;
  localized.stats = { likes: 0, comments: 0, saves: 0 };
  localized.initialComments = [];
  return localized;
}

async function adaptSingleLanguage(llm, canonicalEn, lang) {
  const apaNote =
    lang === 'tr'
      ? 'Use Turkish APA in-text style "(Author ve ark., 2026)" and "(Author ve Author, 2026)".'
      : lang === 'es'
        ? 'Use Spanish APA in-text style "(Author et al., 2026)" and "(Author y Author, 2026)".'
        : lang === 'pt'
          ? 'Use Portuguese APA in-text style "(Author et al., 2026)" and "(Author e Author, 2026)".'
          : 'Use standard APA 7th in-text style "(Author et al., 2026)".';

  const prompt = `
Culturally adapt (NOT mechanical word-for-word translation) the vetted canonical English AtmacaLog signal below into ${LANG_NAMES[lang]} (lang: "${lang}").

RULES:
1. Keep ALL facts, numbers, dates, percentages, and exact primary URLs 100% identical.
2. Create a natural, lowercase ASCII kebab-case "${lang}" slug (e.g., no accents/diacritics, only a-z, 0-9, hyphens).
3. Create a concise lowercase gundemTitle (<= 75 chars) natural in ${LANG_NAMES[lang]}.
4. EVERY sentence MUST be <= 20 words (hard ceiling 24 words). Split longer ideas into crisp standalone sentences.
5. ${apaNote}
6. Keep sources[].name in strict APA 7th reference format WITH "(Year)" and keep exact sources[].url unchanged. Translate only sources[].type into natural ${LANG_NAMES[lang]}.
7. Zero banned AI clichés in ${LANG_NAMES[lang]}.

CANONICAL ENGLISH SIGNAL:
${JSON.stringify(canonicalEn, null, 2)}
`.trim();

  let localized = await llm.generateJson({
    system: EDITORIAL_CHARTER,
    prompt,
    schema: SIGNAL_SCHEMA,
    temperature: 0.2,
  });
  localized = lockLocalizedMetadata(localized, canonicalEn, lang);

  for (let attempt = 0; attempt <= 2; attempt += 1) {
    const res = validateSignalObject(localized, `${lang}/${localized.slug}.json`);
    if (res.errors.length === 0) {
      console.log(
        `  [05 LOCALIZER] ${lang.toUpperCase()} PASSED -> ${localized.slug}.json (avg ${res.stats.avgWords}w, max ${res.stats.maxSentenceWords}w)`
      );
      return localized;
    }

    if (attempt === 2) {
      throw new Error(
        `Localization for "${lang}" failed validation after 2 repair passes:\n- ${res.errors.join('\n- ')}`
      );
    }

    console.warn(`  [05 LOCALIZER] ${lang.toUpperCase()} repair pass ${attempt + 1}/2 (${res.errors.length} issue(s))...`);
    localized = await llm.generateJson({
      system: EDITORIAL_CHARTER,
      prompt: `Fix EVERY validation error listed below for the "${lang}" (${LANG_NAMES[lang]}) adaptation. Shorten any long sentence by splitting it into two <= 18-word sentences. Keep all facts and URLs intact.\n\nERRORS:\n- ${res.errors.join('\n- ')}\n\nCURRENT JSON:\n${JSON.stringify(localized, null, 2)}`,
      schema: SIGNAL_SCHEMA,
      temperature: 0.1,
    });
    localized = lockLocalizedMetadata(localized, canonicalEn, lang);
  }

  return localized;
}

export async function runLocalizer(llm, canonicalEn) {
  console.log(`\n[05 LOCALIZER] Culturally adapting "${canonicalEn.title}" across all 6 languages (${LANGS.join(', ')})...`);

  const bundle = { en: canonicalEn };
  for (const lang of TARGET_LANGS) {
    bundle[lang] = await adaptSingleLanguage(llm, canonicalEn, lang);
  }

  return bundle;
}

export function writeBundleAtomically(bundle, contentDir) {
  const writtenPaths = [];
  try {
    for (const lang of LANGS) {
      const item = bundle[lang];
      const langDir = path.join(contentDir, lang);
      fs.mkdirSync(langDir, { recursive: true });
      const outPath = path.join(langDir, `${item.slug}.json`);
      if (fs.existsSync(outPath)) {
        throw new Error(`Refusing to overwrite existing signal file: ${outPath}`);
      }
      fs.writeFileSync(outPath, `${JSON.stringify(item, null, 2)}\n`, 'utf8');
      writtenPaths.push(outPath);
      console.log(`[WRITTEN] src/content/${lang}/${item.slug}.json`);
    }

    const globalCheck = validateAllContent();
    if (!globalCheck.ok) {
      throw new Error(`Global 6-language validation failed after write:\n- ${globalCheck.errors.join('\n- ')}`);
    }

    return { writtenPaths, globalCheck };
  } catch (err) {
    for (const p of writtenPaths) {
      if (fs.existsSync(p)) fs.unlinkSync(p);
    }
    throw err;
  }
}
