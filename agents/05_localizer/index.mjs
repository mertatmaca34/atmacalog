/**
 * Stage 05 — Localizer (6-Language Native Coffee-Table Adaptation & Atomic Publisher)
 * Culturally adapts the vetted canonical English signal into:
 *   en (canonical), es, de, fr, pt, tr
 * Every language uses natural, spoken colleague-over-coffee phrasing (NEVER stiff translationese),
 * follows the localized 4-step skeleton + quoted TL;DR mentalModel,
 * passes deterministic anti-slop & schema checks with auto-repair, and writes atomically.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  EDITORIAL_CHARTER,
  GOLD_STANDARD_TR_EXAMPLE,
  LANG_NAMES,
  LANGS,
} from '../pipeline/editorial-rules.mjs';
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
  localized.importanceScore = canonicalEn.importanceScore;
  localized.stats = { likes: 0, comments: 0, saves: 0 };
  localized.initialComments = [];
  return localized;
}

async function adaptSingleLanguage(llm, canonicalEn, lang) {
  const trExtraGuide =
    lang === 'tr'
      ? `
TURKISH NATIVE EDITORIAL TRANSCREATION ("ÇEVİRİ DEĞİL, YENİDEN YAZIM" — ZERO TRANSLATIONESE):
- Forget the English sentence structure completely and rewrite natively as a Turkish editor writes a crisp morning brief ("Sabah Özeti") — natural, clear, direct, effortless to read.
- HEADLINES: Use Turkish sentence case (capitalize only the first word, proper nouns, and abbreviations). NEVER mirror English Title-Case paper headlines like "... Öncü Ajanların Sayfaların Yüzde 71ini Geçip Durumlu Akışların Yüzde 89,7sinde Kaldığını Gösterdi" or "55 yazarlı ekip ...".
- PLAIN-LANGUAGE OPENING: In \`fieldPulse.summary[0]\`, explain what the study/product/ruling actually did in plain everyday Turkish before giving percentages or counts.
- NEVER use em-dashes ("—") in Turkish prose; use regular commas, periods, or parentheses instead.
- Keep \`fieldPulse.summary\` to EXACTLY 2 short, clean paragraphs (what happened + why it matters). Keep \`deepDive.analysis\` to 2-3 tight paragraphs (~75-125 words total) with ZERO numbered template labels ("1. Yanlış anlaşılan şey:", etc.).
- STRICTLY BAN calques and translation-ese: "öncü ajan", "durumlu akış", "durumlu web akışı", "tam yığın", "sayfaları geçmek", "yazarlı ekip", "tartışma kopması", "maruziyetli meslek", "kara kutu tersine mühendislik", "kritik bir yanılgı oluştu", "pratik koruma üretmiyor", "süreçleri dönüştürüyor", "önem arz ediyor", "denetime tabi", "şirket içi hukuk ekipleri", "mühendislik birimi", "ciro bazlı yaptırımlar". Use natural everyday Turkish equivalents instead.
- STRICT TURKISH APOSTROPHES (TDK): ALWAYS put an apostrophe before suffixes on numbers, percentages, years, version tags, and proper nouns (\`%71'ini\`, \`%89,7'sinde\`, \`%21,8'de\`, \`2026'da\`, \`v2'yi\`, \`Grok 4.6'ya\`).
- NEVER use dramatic "X değil, Y" contrasts ("Sözleşmede değil API'de", "Metin özetlemek değil, kanıt üretmek").
- Match these exact benchmark examples:
${GOLD_STANDARD_TR_EXAMPLE}
`.trim()
      : `
NATIVE EDITORIAL TRANSCREATION FOR ${LANG_NAMES[lang]}:
- Forget English sentence structure and rewrite natively as a crisp, effortless executive morning brief in ${LANG_NAMES[lang]} — NEVER translate word-for-word from English, NEVER mimic English Title-Case academic headlines, and open \`fieldPulse.summary[0]\` with plain-language context before metrics.
- Keep \`fieldPulse.summary\` to 2 concise bullets and \`deepDive.analysis\` to 2-3 tight paragraphs (~75-125 words total) with ZERO numbered template labels.
- Ban literal calques, dramatic "Not X, but Y" contrast crutches, and bureaucratic department phrasing; keep prose light, clear, and direct.
`.trim();

  const prompt = `
Culturally adapt the vetted canonical English AtmacaLog signal below into ${LANG_NAMES[lang]} (lang: "${lang}").

${trExtraGuide}

STRUCTURE FOR "${lang}":
- fieldPulse.summary: EXACTLY 2 short, clear paragraphs (~20-36 words each).
- deepDive.analysis: 2 to 3 tight, natural paragraphs (~75-125 words total), with ZERO numbered template labels.
- mentalModel: ONE genuinely short, clean, direct sentence (~10-18 words, max 150 chars) with NO boilerplate prefix ("Yani özetle:", "Bottom line:", "En resumen:", "Kurz gesagt:", "En bref:", "Em resumo:").
- AUDIENCE SCOPE: Match who you talk about to who the story actually affects (companies -> companies, everyone -> everyone, specific role -> that role).
- Keep ALL facts, numbers, dates, percentages, inline [Term](https://...) links, and exact sources[].url 100% intact.
- If \`verdict\` is present, culturally localize \`verdict.label\`, \`verdict.summary\`, and \`verdict.comparisons[].metric/candidate/baseline\` into ${LANG_NAMES[lang]} while preserving every exact benchmark score, price, and model name unchanged.
- Keep sources[].name in strict APA 7th reference format WITH "(Year)" and translate only sources[].type into ${LANG_NAMES[lang]}.
- Create a natural, lowercase ASCII kebab-case "${lang}" slug (only a-z, 0-9, hyphens) and lowercase concise gundemTitle (<= 75 chars).

CANONICAL ENGLISH SIGNAL:
${JSON.stringify(canonicalEn, null, 2)}
`.trim();

  let localized = await llm.generateJson({
    system: EDITORIAL_CHARTER,
    prompt,
    schema: SIGNAL_SCHEMA,
    temperature: 0.25,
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
      prompt: `Fix EVERY validation error listed below for the "${lang}" (${LANG_NAMES[lang]}) adaptation. Keep the exact 4-step coffee-table voice, all facts, inline links, and URLs intact.\n\nERRORS:\n- ${res.errors.join('\n- ')}\n\nCURRENT JSON:\n${JSON.stringify(localized, null, 2)}`,
      schema: SIGNAL_SCHEMA,
      temperature: 0.15,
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
