/**
 * Stage 04 — Humanizer
 * Enforces editorial crispness on the canonical English draft:
 *  - Every sentence <= 20 words (target 10-18 words)
 *  - Zero banned AI clichés
 *  - Strict APA 7th in-text & reference formatting + bias-free clinical norms
 *  - Deterministic validator verification + targeted repair loop
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { EDITORIAL_CHARTER } from '../pipeline/editorial-rules.mjs';
import { slugifyAscii } from '../pipeline/dedupe.mjs';
import { validateSignalObject } from '../pipeline/validate-content.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SIGNAL_SCHEMA = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, '../schema/signal.schema.json'), 'utf8')
);

export async function runHumanizer(llm, draftEn) {
  console.log('\n[04 HUMANIZER] Polishing cadence, sentence length, APA 7th precision, and anti-slop rules...');

  const polishPrompt = `
Edit and tighten this canonical English AtmacaLog signal JSON for senior practitioners.

STRICT HUMANIZER CHECKLIST:
1. Keep 100% of verified facts, dates, metrics, author names, and exact source URLs unchanged.
2. Shorten any long sentence by splitting it into two crisp 10–18 word sentences. NEVER exceed 20 words in a single sentence.
3. Eliminate every AI cliché, filler opener, and promotional adjective. Use sharp, direct active verbs.
4. Confirm APA 7th in-text citations "(Author et al., 2026)" and APA 7th reference entries in sources[].name WITH "(Year)".
5. Confirm empirical accuracy (never misstate survey denominators) and APA person-first clinical language.
6. Preserve id, translationKey, lang ("en"), slug, editorId, publishedAt, profession, secondaryProfessions, signalStrength, stats, and initialComments.

DRAFT JSON:
${JSON.stringify(draftEn, null, 2)}
`.trim();

  let current = await llm.generateJson({
    system: EDITORIAL_CHARTER,
    prompt: polishPrompt,
    schema: SIGNAL_SCHEMA,
    temperature: 0.15,
  });

  // Keep fixed metadata locked
  const lockMeta = (obj) => {
    obj.id = draftEn.id;
    obj.lang = 'en';
    obj.publishedAt = draftEn.publishedAt;
    obj.translationKey = slugifyAscii(draftEn.translationKey);
    obj.slug = slugifyAscii(obj.slug || draftEn.slug);
    obj.profession = draftEn.profession;
    obj.editorId = draftEn.editorId;
    obj.stats = { likes: 0, comments: 0, saves: 0 };
    obj.initialComments = [];
    return obj;
  };

  current = lockMeta(current);

  for (let attempt = 0; attempt <= 2; attempt += 1) {
    const res = validateSignalObject(current, `en/${current.slug}.json`);
    if (res.errors.length === 0) {
      console.log(
        `[04 HUMANIZER] EN canonical draft PASSED (${res.stats.totalSentences} sentences, avg ${res.stats.avgWords}w, max ${res.stats.maxSentenceWords}w).`
      );
      return current;
    }

    if (attempt === 2) {
      throw new Error(`EN draft failed Humanizer validation after 2 repair passes:\n- ${res.errors.join('\n- ')}`);
    }

    console.warn(`[04 HUMANIZER] Repair pass ${attempt + 1}/2 for ${res.errors.length} issue(s)...`);
    current = await llm.generateJson({
      system: EDITORIAL_CHARTER,
      prompt: `Fix EVERY validation error listed below while preserving all verified facts, numbers, and source URLs. Split any long sentence into two <= 18-word sentences.\n\nERRORS:\n- ${res.errors.join('\n- ')}\n\nCURRENT JSON:\n${JSON.stringify(current, null, 2)}`,
      schema: SIGNAL_SCHEMA,
      temperature: 0.1,
    });
    current = lockMeta(current);
  }

  return current;
}
