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
Surgically edit this canonical English AtmacaLog signal JSON so it reads like a crisp, breathable morning executive brief ("Sabah Özeti") — direct, human, zero metric overload, zero corporate stiffness, and zero AI clichés.

STRICT HUMANIZER AUDIT:
1. Keep 100% of verified facts, dates, headline metrics, author names, and exact source URLs unchanged.
2. Check \`title\` & \`subtitle\`: make sure \`title\` is clean and readable (no crowded slash-metric strings) and \`subtitle\` is one crisp sentence.
3. Check \`fieldPulse.summary\`: trim to EXACTLY 2 short, crisp paragraphs (~20-36 words each) — what happened + why it matters — without drowning the reader in nested parentheses.
4. Check \`deepDive.analysis\`: MUST be 2 to 3 tight, natural paragraphs (~75-125 words total). STRIP OUT any robotic numbered template headers ("1. What people get wrong:", etc.).
5. Check \`mentalModel\`: MUST be ONE truly short, clean, direct sentence (~10-18 words, max 150 chars) with NO boilerplate wrapper ("Bottom line:", "Yani özetle:").
6. AUDIENCE SCOPE: Match who the text addresses to who the story actually affects.
7. DESTROY any "Not X, but Y" / "It's not about X, it's about Y" contrast formulas. Rewrite them as direct statements.
8. TRANSLATE jargon cleanly in plain everyday words beside any verified [Term](https://...) link.
9. Keep sources[].name strictly in APA 7th format WITH "(Year)".
10. If \`verdict\` is present (mandatory for AI model releases), keep the exact benchmark comparison table sharp while keeping surrounding prose breezy.
11. Preserve id, translationKey, lang ("en"), slug, editorId, publishedAt, profession, secondaryProfessions, signalStrength, importanceScore, stats, and initialComments.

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
