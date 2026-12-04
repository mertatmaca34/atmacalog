/**
 * Stage 04 — Humanizer ("Masadaki Arkadaşına Anlat" + Anti-AI-Slop Surgical Pass)
 * Rewrites any stiff corporate/academic wording into crisp coffee-table speech:
 *  - Enforces the fixed 4-step skeleton (Hook + 1..4 + quoted TL;DR mentalModel)
 *  - Eliminates "Not X, but Y" / "X değil, Y" AI contrast crutches
 *  - Translates unexplained jargon inline (keeping verified [Term](url) links)
 *  - Replaces abstract departments/risks with real people and concrete consequences
 *  - Ensures varied natural rhythm (no metronome staccato)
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
  console.log('\n[04 HUMANIZER] Running direct human-talk & Anti-AI-Slop polish...');

  const polishPrompt = `
Surgically edit this canonical English AtmacaLog signal JSON so it sounds like a sharp human explaining it straight to a friend — zero corporate stiffness, zero beating around the bush, zero AI clichés.

STRICT HUMANIZER AUDIT:
1. Keep 100% of verified facts, dates, metrics, author names, and exact source URLs unchanged.
2. Check \`deepDive.analysis\`: MUST be 3 to 4 tight, natural paragraphs (~110-190 words total). STRIP OUT any robotic numbered template headers ("1. What people get wrong:", "2. The real story:", "3. What they have to do:", "4. The takeaway:"). Just tell it directly.
3. Check \`mentalModel\`: MUST be ONE truly short, clean, direct sentence (~10-20 words, max 150 chars) with NO boilerplate wrapper ("Bottom line:", "Yani özetle:") and NO preachy filler.
4. AUDIENCE SCOPE: Match who the text addresses to who the story actually affects (companies if it's about companies, everyone if it's about everyone, or the specific affected group).
5. DESTROY any "Not X, but Y" / "It's not about X, it's about Y" contrast formulas. Rewrite them as direct, natural statements.
6. TRANSLATE jargon: whenever a technical/legal term appears, keep its verified [Term](https://...) link on first mention and explain what it actually does in everyday words.
7. BREAK METRONOME RHYTHM: vary sentence length naturally — pair a fuller plain explanation with a short, direct punch.
8. Keep sources[].name strictly in APA 7th format WITH "(Year)".
9. If \`verdict\` is present (mandatory for AI model releases), keep it sharp, factual, and 100% faithful to all verified benchmark metrics and baseline comparisons.
10. Preserve id, translationKey, lang ("en"), slug, editorId, publishedAt, profession, secondaryProfessions, signalStrength, importanceScore, stats, and initialComments.

DRAFT JSON:
${JSON.stringify(draftEn, null, 2)}
`.trim();

  let current = await llm.generateJson({
    system: EDITORIAL_CHARTER,
    prompt: polishPrompt,
    schema: SIGNAL_SCHEMA,
    temperature: 0.2,
  });

  const lockMeta = (obj) => {
    obj.id = draftEn.id;
    obj.lang = 'en';
    obj.publishedAt = draftEn.publishedAt;
    obj.translationKey = slugifyAscii(draftEn.translationKey);
    obj.slug = slugifyAscii(obj.slug || draftEn.slug);
    obj.profession = draftEn.profession;
    obj.editorId = draftEn.editorId;
    obj.signalStrength = draftEn.signalStrength;
    obj.importanceScore = draftEn.importanceScore;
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
      prompt: `Fix EVERY validation error listed below while preserving all verified facts, numbers, inline links, 4-step skeleton, and coffee-table tone.\n\nERRORS:\n- ${res.errors.join('\n- ')}\n\nCURRENT JSON:\n${JSON.stringify(current, null, 2)}`,
      schema: SIGNAL_SCHEMA,
      temperature: 0.15,
    });
    current = lockMeta(current);
  }

  return current;
}
