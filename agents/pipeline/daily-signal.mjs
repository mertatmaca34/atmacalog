#!/usr/bin/env node
/**
 * AtmacaLog 5-Stage Autonomous Daily Signal Pipeline
 *
 * Stages:
 *  01 Scout       -> Google Search + URL Context over primary research, legal, clinical, and lab sources
 *  02 Skeptic     -> Calibrated Anti-Slop Gate (gemini-decision-1 on v1beta, fallback to gemini-4-argon)
 *                    Strictly rejects hype/rumors/minor tweaks; exits cleanly with 0 posts on weak days.
 *  03 Synthesizer -> Builds X -> Y -> Z shift, Field Pulse, Deep Dive, and APA 7th references
 *  04 Humanizer   -> Enforces crisp short sentences (<=22 words), zero clichés, APA bias-free clinical norms
 *  05 Localizer   -> Culturally adapts into TR, EN, FR + runs deterministic validator + auto-repair loop
 *
 * Usage:
 *   GEMINI_API_KEY=... node agents/pipeline/daily-signal.mjs [--dry-run] [--profession=law] [--topic="..."]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import {
  CANDIDATES_RESPONSE_SCHEMA,
  EDITORIAL_CHARTER,
  LOCALIZED_TRIPLET_SCHEMA,
  PRIMARY_RADAR_BY_PROFESSION,
  PROFESSIONS,
  SKEPTIC_FALLBACK_SCHEMA,
} from './editorial-rules.mjs';
import { validateAllContent, validateSignalObject } from './validate-content.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const CONTENT_DIR = path.join(ROOT, 'src/content');

const MODEL_SCOUT_DRAFT = process.env.ATMACALOG_MODEL || 'gemini-4-hydrogen';
const MODEL_SKEPTIC_FALLBACK = process.env.ATMACALOG_SKEPTIC_MODEL || 'gemini-4-argon';
const MODEL_DECISION = 'gemini-decision-1';

// Strict anti-slop thresholds ("otu boku paylaşmasın")
const GATE_MIN_NOUL_PROB = 0.72;
const GATE_MIN_NOT_SLOP_PROB = 0.75;
const GATE_MIN_SHIFT_SCORE = 2.0; // out of 3.0
const GATE_MIN_SHARE_SCORE = 2.1; // out of 3.0
const GATE_MIN_COMBINED_SCORE = 4.3; // out of 6.0

function parseArgs(argv) {
  const opts = { dryRun: false, profession: null, topic: null };
  for (const arg of argv) {
    if (arg === '--dry-run') opts.dryRun = true;
    else if (arg.startsWith('--profession=')) {
      const p = arg.slice('--profession='.length).trim().toLowerCase();
      if (PROFESSIONS.includes(p)) opts.profession = p;
    } else if (arg.startsWith('--topic=')) {
      opts.topic = arg.slice('--topic='.length).trim();
    }
  }
  return opts;
}

function loadEnvFallback() {
  if (process.env.GEMINI_API_KEY) return;
  const envPath = path.join(ROOT, '.env');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!match) continue;
    const [, key, rawVal] = match;
    if (!process.env[key]) {
      process.env[key] = rawVal.replace(/^['"]|['"]$/g, '');
    }
  }
}

function extractText(interaction) {
  if (typeof interaction?.output_text === 'string' && interaction.output_text.trim()) {
    return interaction.output_text.trim();
  }
  const chunks = [];
  for (const step of interaction?.steps || []) {
    if (step?.type === 'model_output') {
      for (const block of step.content || []) {
        if (block?.type === 'text' && typeof block.text === 'string') {
          chunks.push(block.text);
        }
      }
    }
  }
  return chunks.join('\n').trim();
}

function parseJsonSafe(raw) {
  const cleaned = raw
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
  return JSON.parse(cleaned);
}

function slugifyAscii(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

function loadInventory() {
  const trDir = path.join(CONTENT_DIR, 'tr');
  const enDir = path.join(CONTENT_DIR, 'en');
  const existingKeys = [];
  const existingTitles = [];
  const existingUrls = new Set();
  const professionCounts = Object.fromEntries(PROFESSIONS.map((p) => [p, 0]));
  let maxSeq = 0;
  const currentYear = new Date().getUTCFullYear();

  for (const dir of [trDir, enDir]) {
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.json'))) {
      const j = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
      if (dir === trDir) {
        existingKeys.push(j.translationKey);
        existingTitles.push(`${j.publishedAt} [${j.profession}] ${j.title}`);
        if (professionCounts[j.profession] !== undefined) professionCounts[j.profession] += 1;
        const m = String(j.id || '').match(/^SIG-(\d{4})-(\d+)$/);
        if (m && Number(m[1]) === currentYear) {
          maxSeq = Math.max(maxSeq, Number(m[2]));
        }
      }
      for (const s of j.sources || []) {
        if (s?.url) existingUrls.add(s.url);
      }
    }
  }

  const nextId = `SIG-${currentYear}-${String(maxSeq + 1).padStart(3, '0')}`;
  const underCovered = [...PROFESSIONS].sort((a, b) => professionCounts[a] - professionCounts[b]);

  return {
    nextId,
    todayIso: new Date().toISOString().slice(0, 10),
    existingKeys,
    existingTitles,
    existingUrls: Array.from(existingUrls),
    professionCounts,
    priorityProfessions: underCovered.slice(0, 3),
  };
}

async function runScout(client, inventory, opts) {
  console.log('\n[01 SCOUT] Searching primary sources via Google Search + URL Context...');

  const focusBlock = opts.topic
    ? `Manual editorial topic requested: "${opts.topic}". Verify it strictly from primary sources and check if it meets high standards.`
    : opts.profession
      ? `Focus primarily on profession "${opts.profession}" (${PRIMARY_RADAR_BY_PROFESSION[opts.profession].join('; ')}).`
      : `Priority under-covered professions today: ${inventory.priorityProfessions.join(', ')}. However, include any extraordinary primary-source breakthrough across any of the 6 professions (${PROFESSIONS.join(', ')}).`;

  const radarSummary = PROFESSIONS.map(
    (p) => `- ${p}: ${PRIMARY_RADAR_BY_PROFESSION[p].join(' | ')}`
  ).join('\n');

  const searchPrompt = `
Today is ${inventory.todayIso}.
Find 3 to 5 genuinely significant, share-worthy AI developments from the last 7 to 14 days that materially change professional work.

${focusBlock}

PRIMARY SOURCE RADAR:
${radarSummary}

STRICT EXCLUSIONS (DO NOT PROPOSE THESE):
- Already covered topics in AtmacaLog:
${inventory.existingTitles.map((t) => `  * ${t}`).join('\n')}
- Rumors, X/Twitter drama, minor UI updates, generic blog opinions, "Top N tools" listicles, or vendor PR with no hard metrics.

For EACH candidate, verify the exact primary URL (peer-reviewed paper, official law/ruling, official release with pricing/benchmarks, or institutional dataset), exact author/organization names, exact publication date, and exact concrete numbers.
`.trim();

  // Turn 1: Grounded primary web research
  const researchTurn = await client.interactions.create({
    model: MODEL_SCOUT_DRAFT,
    system_instruction: EDITORIAL_CHARTER,
    input: searchPrompt,
    tools: [{ type: 'google_search' }, { type: 'url_context' }],
  });

  // Turn 2: Convert grounded research into structured candidate dossiers
  const structuredTurn = await client.interactions.create({
    model: MODEL_SCOUT_DRAFT,
    previous_interaction_id: researchTurn.id,
    input:
      'Extract the 3 to 5 strongest verified candidates from your research into strict JSON matching the schema. Keep only candidates with real primary URLs and concrete verified numbers.',
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: CANDIDATES_RESPONSE_SCHEMA,
    },
  });

  const parsed = parseJsonSafe(extractText(structuredTurn));
  const candidates = (parsed.candidates || []).filter(
    (c) => Array.isArray(c.primaryUrls) && c.primaryUrls.some((u) => /^https?:\/\//i.test(u))
  );
  console.log(`[01 SCOUT] Found ${candidates.length} grounded candidate(s).`);
  return candidates;
}

async function scoreCandidateWithDecisionsApi(betaClient, candidate, inventory) {
  const dossier = [
    `CANDIDATE TITLE: ${candidate.title}`,
    `PROFESSION: ${candidate.profession}`,
    `DATE: ${candidate.publishedDate}`,
    `AUTHORS/ORG: ${candidate.authorsAndYear}`,
    `PRIMARY URLS: ${(candidate.primaryUrls || []).join(', ')}`,
    `CONCRETE NUMBERS: ${candidate.concreteNumbers}`,
    `WORKFLOW SHIFT: ${candidate.workflowShiftSummary}`,
    `WHY SHAREABLE: ${candidate.whyWorthSharing}`,
    '',
    'EXISTING PUBLISHED SIGNALS (must not duplicate):',
    ...inventory.existingTitles.map((t) => `- ${t}`),
  ].join('\n');

  const res = await betaClient.decisions.create({
    model: MODEL_DECISION,
    input: dossier,
    questions: {
      has_primary_source: {
        type: 'noul',
        instructions:
          'Is this backed by a verifiable primary source (peer-reviewed study, official statute/court ruling, official lab release with specs/pricing, or large institutional dataset) rather than secondary blog chatter, rumors, or PR fluff?',
      },
      has_hard_evidence: {
        type: 'noul',
        instructions:
          'Does this candidate contain concrete, verifiable metrics, sample sizes, legal thresholds, penalties, or pricing numbers (not vague claims)?',
      },
      not_duplicate_or_slop: {
        type: 'noul',
        instructions:
          'Is this topic clearly distinct from every existing published signal AND completely free of AI hype, listicle slop, or minor product-tweak trivia?',
      },
      workflow_shift: {
        type: 'score',
        instructions:
          'Rate how materially this changes how professionals in the target field work, bill, comply, or get hired.',
        criteria: [
          '0: Noise, rumor, minor feature tweak, or no real professional impact.',
          '1: Interesting tech news, but little concrete impact on daily workflow.',
          '2: Clear operational, compliance, or economic change for practitioners.',
          '3: Structural shift backed by strong primary evidence that practitioners must act on.',
        ],
      },
      shareability: {
        type: 'score',
        instructions:
          'Would a busy, skeptical senior practitioner (doctor, lawyer, engineer, psychologist, designer, or student) genuinely stop, read, and share this?',
        criteria: [
          '0: Filler or clickbait; readers would ignore or mute.',
          '1: Routine update; mildly informative at best.',
          '2: High-signal analysis worth bookmarking or sending to a colleague.',
          '3: Must-read benchmark, ruling, trial, or policy deadline with immediate career relevance.',
        ],
      },
    },
  });

  const a = res.answers || {};
  const pPrimary = a.has_primary_source?.type === 'noul' ? a.has_primary_source.noul : 0;
  const pEvidence = a.has_hard_evidence?.type === 'noul' ? a.has_hard_evidence.noul : 0;
  const pNotSlop = a.not_duplicate_or_slop?.type === 'noul' ? a.not_duplicate_or_slop.noul : 0;
  const shiftScore = a.workflow_shift?.type === 'score' ? a.workflow_shift.score : 0;
  const shareScore = a.shareability?.type === 'score' ? a.shareability.score : 0;
  const combined = +(shiftScore + shareScore).toFixed(2);

  const passed =
    pPrimary >= GATE_MIN_NOUL_PROB &&
    pEvidence >= GATE_MIN_NOUL_PROB &&
    pNotSlop >= GATE_MIN_NOT_SLOP_PROB &&
    shiftScore >= GATE_MIN_SHIFT_SCORE &&
    shareScore >= GATE_MIN_SHARE_SCORE &&
    combined >= GATE_MIN_COMBINED_SCORE;

  return {
    engine: MODEL_DECISION,
    passed,
    combined,
    shiftScore: +shiftScore.toFixed(2),
    shareScore: +shareScore.toFixed(2),
    pPrimary: +pPrimary.toFixed(2),
    pEvidence: +pEvidence.toFixed(2),
    pNotSlop: +pNotSlop.toFixed(2),
    rejectReason: passed
      ? ''
      : `Failed calibrated gate (primary=${pPrimary.toFixed(2)}, evidence=${pEvidence.toFixed(2)}, notSlop=${pNotSlop.toFixed(2)}, shift=${shiftScore.toFixed(2)}, share=${shareScore.toFixed(2)})`,
  };
}

async function runSkepticGate(client, betaClient, candidates, inventory) {
  console.log('\n[02 SKEPTIC] Evaluating candidates through strict anti-slop gate...');
  const scored = [];
  let useFallback = false;

  for (let i = 0; i < candidates.length; i += 1) {
    const c = candidates[i];
    if (!useFallback) {
      try {
        const verdict = await scoreCandidateWithDecisionsApi(betaClient, c, inventory);
        scored.push({ candidate: c, ...verdict });
        continue;
      } catch (err) {
        console.warn(`[02 SKEPTIC] Decisions API unavailable (${err.message}); falling back to ${MODEL_SKEPTIC_FALLBACK}.`);
        useFallback = true;
      }
    }
  }

  if (useFallback) {
    const fallbackPrompt = `
You are AtmacaLog's ruthless Skeptic editor. Your default answer is REJECT.
Evaluate each candidate below. Reject ANY rumor, minor update, vendor puff piece, duplicate of existing articles, or claim lacking hard primary numbers.

EXISTING ARTICLES:
${inventory.existingTitles.map((t) => `- ${t}`).join('\n')}

CANDIDATES:
${JSON.stringify(candidates.map((c, idx) => ({ candidateIndex: idx, ...c })), null, 2)}
`.trim();

    const turn = await client.interactions.create({
      model: MODEL_SKEPTIC_FALLBACK,
      system_instruction: EDITORIAL_CHARTER,
      input: fallbackPrompt,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: SKEPTIC_FALLBACK_SCHEMA,
      },
    });

    const parsed = parseJsonSafe(extractText(turn));
    scored.length = 0;
    for (const ev of parsed.evaluations || []) {
      const c = candidates[ev.candidateIndex];
      if (!c) continue;
      const combined = +((ev.workflowShiftScore || 0) + (ev.shareabilityScore || 0)).toFixed(2);
      const passed =
        Boolean(ev.hasPrimarySource) &&
        Boolean(ev.hasHardEvidence) &&
        Boolean(ev.notDuplicateOrSlop) &&
        ev.workflowShiftScore >= GATE_MIN_SHIFT_SCORE &&
        ev.shareabilityScore >= GATE_MIN_SHARE_SCORE &&
        combined >= GATE_MIN_COMBINED_SCORE;
      scored.push({
        candidate: c,
        engine: MODEL_SKEPTIC_FALLBACK,
        passed,
        combined,
        shiftScore: ev.workflowShiftScore,
        shareScore: ev.shareabilityScore,
        rejectReason: ev.rejectReason || '',
      });
    }
  }

  for (const item of scored) {
    const status = item.passed ? 'PASS' : 'REJECT';
    console.log(
      `  [${status}] (${item.combined}/6.0 | shift=${item.shiftScore} share=${item.shareScore}) [${item.candidate.profession}] ${item.candidate.title}`
    );
    if (!item.passed && item.rejectReason) {
      console.log(`           -> ${item.rejectReason}`);
    }
  }

  const passing = scored.filter((s) => s.passed).sort((a, b) => b.combined - a.combined);
  return passing[0] || null;
}

async function draftAndLocalizeTriplet(client, winner, inventory) {
  console.log(`\n[03-05 SYNTHESIZE + HUMANIZE + LOCALIZE] Producing TR / EN / FR for: "${winner.candidate.title}"`);

  const draftPrompt = `
Create a publish-ready AtmacaLog signal triplet (tr, en, fr) for this vetted primary-source development:

${JSON.stringify(winner.candidate, null, 2)}

METADATA REQUIREMENTS:
- Signal ID (will be assigned): ${inventory.nextId}
- Published Date (will be assigned): ${inventory.todayIso}
- Use exact matching "translationKey", "profession", "secondaryProfessions", "editorId", and "signalStrength" across tr, en, and fr.
- Choose the matching editorId:
  * software (models/pricing/benchmarks) -> "mert-models"
  * software (engineering/agents/dev tools) -> "kaan-eng"
  * law -> "kerem-law"
  * medicine -> "selin-med"
  * design -> "defne-design"
  * psychology or student -> "ece-edu"
- "readTimeMinutes": 3 or 4.
- "gundemTitle": concise lowercase sidebar headline (<= 75 chars).
- "slug": clean ASCII lowercase kebab-case unique per language (e.g., TR slug in Turkish ASCII, EN slug in English, FR slug in French).
- "sourcePlatforms": 2 to 4 short primary source labels (e.g., ["APA", "Stanford HAI"] or ["NEJM AI", "JAMA"]).

WRITING & APA 7TH QUALITY GATES (HARD VALIDATION WILL RUN AFTERWARDS):
1. EVERY SINGLE SENTENCE in subtitle, shift.*.detail, fieldPulse.summary, deepDive.analysis, actionItems.*.detail, watchOut, and mentalModel MUST be <= 20 words (NEVER exceed 24 words).
2. Prefer crisp 10–16 word sentences. Split long thoughts into separate short sentences.
3. Keep 100% factual precision and concrete numbers. Never exaggerate or misstate survey denominators.
4. Use APA 7th edition in-text citations: "(Author et al., 2026)" in EN/FR and "(Author ve ark., 2026)" in TR; for organizations use full name + acronym on first mention, e.g. "American Psychological Association (APA, 2026)".
5. Format EVERY entry in "sources[].name" strictly in APA 7th reference style WITH "(Year)" — NEVER use "Org — Title" dashes.
6. Use person-first, bias-free APA language in all clinical/psychology/academic topics.
7. Include 3 crisp bullets in fieldPulse.summary, 3–4 short paragraphs in deepDive.analysis, and 3 concrete actionItems.
8. Cultural adaptation (NOT robotic literal translation) into natural Turkish, English, and French.
`.trim();

  // First allow url_context verification of the primary URLs, then emit strict JSON triplet
  const verifyTurn = await client.interactions.create({
    model: MODEL_SCOUT_DRAFT,
    system_instruction: EDITORIAL_CHARTER,
    input: `Read and verify the exact facts, author names, sample sizes, dates, and numbers from these primary URLs before drafting:\n${(winner.candidate.primaryUrls || []).join('\n')}\n\nSummarize only verified facts with APA 7th author/year details.`,
    tools: [{ type: 'url_context' }],
  });

  let tripletTurn = await client.interactions.create({
    model: MODEL_SCOUT_DRAFT,
    previous_interaction_id: verifyTurn.id,
    system_instruction: EDITORIAL_CHARTER,
    input: draftPrompt,
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: LOCALIZED_TRIPLET_SCHEMA,
    },
  });

  let triplet = parseJsonSafe(extractText(tripletTurn));

  // Normalize fixed metadata & run deterministic validator + up to 2 auto-repair loops
  for (let attempt = 0; attempt <= 2; attempt += 1) {
    const errors = [];
    for (const lang of ['tr', 'en', 'fr']) {
      const item = triplet[lang];
      if (!item) {
        errors.push(`Missing "${lang}" object in triplet.`);
        continue;
      }
      item.id = inventory.nextId;
      item.lang = lang;
      item.publishedAt = inventory.todayIso;
      item.slug = slugifyAscii(item.slug || item.title);
      item.translationKey = slugifyAscii(triplet.en?.translationKey || item.translationKey);
      item.profession = triplet.en?.profession || item.profession;
      item.editorId = triplet.en?.editorId || item.editorId;
      item.stats = { likes: 0, comments: 0, saves: 0 };
      item.initialComments = [];

      const res = validateSignalObject(item, `${lang}/${item.slug}.json`);
      errors.push(...res.errors);
    }

    if (errors.length === 0) {
      console.log('[05 VALIDATOR] All TR / EN / FR artifacts passed strict schema, sentence-length, and APA 7th checks.');
      return triplet;
    }

    if (attempt === 2) {
      throw new Error(`Generated signal failed quality validation after 2 repair passes:\n- ${errors.join('\n- ')}`);
    }

    console.warn(`[05 VALIDATOR] Repair pass ${attempt + 1}/2 for ${errors.length} issue(s)...`);
    tripletTurn = await client.interactions.create({
      model: MODEL_SCOUT_DRAFT,
      previous_interaction_id: tripletTurn.id,
      system_instruction: EDITORIAL_CHARTER,
      input: `Fix EVERY validation error listed below while preserving all verified facts and APA 7th accuracy. Shorten any long sentence by splitting it into two crisp sentences (<= 20 words each). Return the complete corrected tr/en/fr JSON.\n\nERRORS:\n- ${errors.join('\n- ')}`,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: LOCALIZED_TRIPLET_SCHEMA,
      },
    });
    triplet = parseJsonSafe(extractText(tripletTurn));
  }

  return triplet;
}

async function main() {
  loadEnvFallback();
  const opts = parseArgs(process.argv.slice(2));
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

  if (!apiKey) {
    console.error('Missing GEMINI_API_KEY environment variable. Set GEMINI_API_KEY in GitHub Secrets or .env.');
    process.exit(1);
  }

  const client = new GoogleGenAI({ apiKey });
  const betaClient = new GoogleGenAI({ apiKey, apiVersion: 'v1beta' });
  const inventory = loadInventory();

  console.log(
    `AtmacaLog Daily Pipeline | Date: ${inventory.todayIso} | Next ID: ${inventory.nextId} | Dry-Run: ${opts.dryRun}`
  );
  console.log(`Current balance by profession:`, inventory.professionCounts);

  const candidates = await runScout(client, inventory, opts);
  if (!candidates.length) {
    console.log('\nNO_WORTHY_SIGNAL_TODAY: Scout found zero primary-source candidates.');
    return;
  }

  const winner = await runSkepticGate(client, betaClient, candidates, inventory);
  if (!winner) {
    console.log('\nNO_WORTHY_SIGNAL_TODAY: Zero candidates passed the anti-slop quality bar. Publishing nothing.');
    return;
  }

  console.log(
    `\n[WINNER SELECTED] ${winner.candidate.title} (${winner.combined}/6.0 via ${winner.engine})`
  );

  const triplet = await draftAndLocalizeTriplet(client, winner, inventory);

  if (opts.dryRun) {
    console.log('\n[DRY RUN] Generated validated triplet (not written to disk):');
    for (const lang of ['tr', 'en', 'fr']) {
      console.log(`  - src/content/${lang}/${triplet[lang].slug}.json :: ${triplet[lang].title}`);
    }
    return;
  }

  for (const lang of ['tr', 'en', 'fr']) {
    const outPath = path.join(CONTENT_DIR, lang, `${triplet[lang].slug}.json`);
    if (fs.existsSync(outPath)) {
      throw new Error(`Refusing to overwrite existing signal file: ${outPath}`);
    }
    fs.writeFileSync(outPath, `${JSON.stringify(triplet[lang], null, 2)}\n`, 'utf8');
    console.log(`[WRITTEN] src/content/${lang}/${triplet[lang].slug}.json`);
  }

  const globalCheck = validateAllContent();
  if (!globalCheck.ok) {
    // Roll back written files if global check ever fails
    for (const lang of ['tr', 'en', 'fr']) {
      const outPath = path.join(CONTENT_DIR, lang, `${triplet[lang].slug}.json`);
      if (fs.existsSync(outPath)) fs.unlinkSync(outPath);
    }
    throw new Error(`Global content validation failed after write:\n- ${globalCheck.errors.join('\n- ')}`);
  }

  console.log(
    `\nSUCCESS: Published ${inventory.nextId} (${triplet.tr.title}) across TR/EN/FR. Total signals: ${globalCheck.signalCount}.`
  );
}

main().catch((err) => {
  console.error('\nPipeline failed:', err?.message || err);
  process.exit(1);
});
