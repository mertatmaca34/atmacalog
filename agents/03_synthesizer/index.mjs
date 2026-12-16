/**
 * Stage 03 — Synthesizer
 * Reads the vetted primary source URL(s) and synthesizes verified facts
 * into the canonical English AtmacaLog 4-step Coffee-Table format
 * (Hook -> 1. Misconception -> 2. Real Story -> 3. Action -> 4. Takeaway + TL;DR quote)
 * with auditable APA 7th references.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { EDITORIAL_CHARTER } from '../pipeline/editorial-rules.mjs';
import { fetchAaLeaderboard } from '../pipeline/aa-benchmarks.mjs';
import { resolveSignalPublishedDate, slugifyAscii } from '../pipeline/dedupe.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SIGNAL_SCHEMA = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, '../schema/signal.schema.json'), 'utf8')
);

const USER_AGENT = 'AtmacaLog-Synthesizer/2.0 (+https://atmacalog.com/en/legal/ai-transparency/)';

function stripHtmlToText(html) {
  return String(html || '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<(?:nav|header|footer|aside)\b[^>]*>[\s\S]*?<\/(?:nav|header|footer|aside)>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchPrimarySourceExcerpt(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15_000);
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': USER_AGENT, Accept: 'text/html,application/xhtml+xml,text/plain,*/*' },
      signal: controller.signal,
    });
    if (!res.ok) return `[Unavailable HTTP ${res.status}]`;
    const ct = res.headers.get('content-type') || '';
    if (!ct.includes('text') && !ct.includes('html') && !ct.includes('xml') && !ct.includes('json')) {
      return `[Binary content-type: ${ct}]`;
    }
    const raw = await res.text();
    return stripHtmlToText(raw).slice(0, 11000);
  } catch (err) {
    return `[Fetch error: ${err.message}]`;
  } finally {
    clearTimeout(timer);
  }
}

export async function runSynthesizer(llm, winner, inventory, opts = {}) {
  console.log(`\n[03 SYNTHESIZER] Grounding and drafting canonical EN signal for: "${winner.candidate.title}"`);

  const lookbackDays = Number(opts.lookbackDays || process.env.ATMACALOG_LOOKBACK_DAYS || 180);
  const resolvedPublishedAt = resolveSignalPublishedDate(
    winner.candidate.publishedDate,
    inventory.todayIso,
    lookbackDays
  );

  const urls = (winner.candidate.primaryUrls || []).slice(0, 3);
  const [excerpts, aaLeaderboard] = await Promise.all([
    Promise.all(
      urls.map(async (url) => ({
        url,
        excerpt: await fetchPrimarySourceExcerpt(url),
      }))
    ),
    winner.candidate.profession === 'software'
      ? fetchAaLeaderboard().catch(() => [])
      : Promise.resolve([]),
  ]);

  const aaContextBlock =
    aaLeaderboard.length > 0
      ? `\nLIVE ARTIFICIAL ANALYSIS INTELLIGENCE INDEX v5 SNAPSHOT (TOP / RECENT MODELS — USE FOR VERIFIED BASELINE COMPARISONS):\n${JSON.stringify(aaLeaderboard.slice(0, 22), null, 2)}\n`
      : '';

  const prompt = `
Produce ONE canonical English ("en") AtmacaLog signal JSON object grounded strictly in the vetted candidate and fetched primary source excerpts below.

FIXED METADATA:
- id: "${inventory.nextId}"
- lang: "en"
- publishedAt: "${resolvedPublishedAt}" (MUST reflect the story's original primary-source date when covering an older item within the last 6 months!)
- signalStrength: "${winner.signalStrength || 'structural'}" (LOCKED from AI Editor Stage 02: emerging=75-81, structural=82-89, high=90-100)
- importanceScore: ${Number.isInteger(winner.importanceScore) ? winner.importanceScore : 85} (LOCKED 0-100 Stage 02 rubric score)
- Choose the matching editorId:
  * software (models/pricing/benchmarks) -> "mert-models"
  * software (engineering/agents/dev tools) -> "kaan-eng"
  * law -> "kerem-law"
  * medicine -> "selin-med"
  * design -> "defne-design"
  * psychology or student -> "ece-edu"
- readTimeMinutes: 1 or 2
- stats: {"likes": 0, "comments": 0, saves: 0}
- initialComments: []
- translationKey: clean lowercase ASCII kebab-case unique key (not in: ${inventory.existingKeys.join(', ')})
- slug: clean lowercase ASCII kebab-case English slug
- sourcePlatforms: 2 to 4 concise primary source names (e.g., ["NEJM AI", "PubMed"] or ["EUR-Lex", "European Commission"])
- sources: MUST include the verified primary URL(s) from the candidate below, formatted strictly in APA 7th reference style with "(Year)" or "(Year, Month Day)". NEVER invent URLs.

VOICE & CRISP MORNING-BRIEF FLOW (MANDATORY — "SABAH ÖZETİ" STYLE):
Write cleanly and directly like a sharp daily morning briefing — never overwhelm the reader with stacked micro-metrics or dense jargon:
- title: Short, clean editorial headline (8-13 words). Do NOT stuff slash-separated stats into the title.
- subtitle: ONE crisp executive sentence (14-24 words) capturing the core development cleanly.
- fieldPulse.summary: EXACTLY 2 crisp bullets (~20-36 words each). Bullet 1 = what happened cleanly with the primary [Source/Term](https://verified-url) link; Bullet 2 = why it matters in practice. Keep detailed model benchmarks inside \`verdict\` rather than drowning the prose.
- deepDive.analysis MUST contain 2 to 3 tight, natural paragraphs (~95-150 words total):
  * NEVER use numbered template labels or formulaic prefixes like "1. What people get wrong:", "2. The real story:", "3. What they have to do:", "4. The takeaway:".
  * Explain the practical significance cleanly without repeating stats already listed in \`shift\` or \`verdict\`.
  * PRACTICAL USAGE REQUIREMENT (CRITICAL FOR MODEL/TOOL RELEASES): Do NOT leave launches feeling abstract or raw. Clearly explain WHERE you access it (API, Google AI Studio, Hugging Face, CLI/SDK) and HOW it is actually called/used in practice (method/workflow, input & output shape, concrete real-world task) grounded strictly in the primary source.
- mentalModel MUST be ONE genuinely short, clean, direct sentence (~10-18 words, max 150 chars) with NO boilerplate prefix ("Bottom line:", "Yani özetle:") and NO preachy slang.
- AUDIENCE SCOPE: If the news is about companies, address companies; if it affects everyone, address everyone; if it affects a specific role/team, address that exact group.
- NEVER use "Not X, but Y" / "It's not about X, it's about Y" contrast templates.
- Vary sentence lengths naturally (no robotic metronome staccato).
- deepDive.actionItems: 2 or 3 crisp, practical actions tailored to the affected audience.
- MANDATORY FOR AI MODEL LAUNCHES (when editorId is "mert-models" covering a new AI model release):
  * You MUST populate \`verdict\` with \`score\`, \`label\`, \`summary\`, and \`comparisons\` (3 to 6 concrete rows of \`{ metric, candidate, baseline }\`).
  * Compare against verified leading rivals from the primary source or the live Artificial Analysis Intelligence Index v5 snapshot below (AA Index v5, SWE-bench/DeepSWE/Terminal-Bench, GPQA/HLE/AIME, throughput/latency, context window, and API pricing). Never fabricate an AA Index score if the model is not listed yet.

VETTED CANDIDATE:
${JSON.stringify(winner.candidate, null, 2)}

PRIMARY SOURCE EXCERPTS:
${JSON.stringify(excerpts, null, 2)}
${aaContextBlock}
`.trim();

  const draft = await llm.generateJson({
    system: EDITORIAL_CHARTER,
    prompt,
    schema: SIGNAL_SCHEMA,
    temperature: 0.25,
  });

  draft.id = inventory.nextId;
  draft.lang = 'en';
  draft.publishedAt = resolvedPublishedAt;
  if (winner.signalStrength) {
    draft.signalStrength = winner.signalStrength;
  }
  if (Number.isInteger(winner.importanceScore)) {
    draft.importanceScore = winner.importanceScore;
  }
  draft.slug = slugifyAscii(draft.slug || draft.title);
  draft.translationKey = slugifyAscii(draft.translationKey || draft.slug);
  draft.stats = { likes: 0, comments: 0, saves: 0 };
  draft.initialComments = [];

  return draft;
}
