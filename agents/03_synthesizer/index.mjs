/**
 * Stage 03 — Synthesizer
 * Reads the vetted primary source URL(s) and synthesizes verified facts
 * into the canonical English AtmacaLog causal schema (Trigger -> Commoditized -> New Value)
 * with APA 7th references.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { EDITORIAL_CHARTER } from '../pipeline/editorial-rules.mjs';
import { slugifyAscii } from '../pipeline/dedupe.mjs';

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
    return stripHtmlToText(raw).slice(0, 6000);
  } catch (err) {
    return `[Fetch error: ${err.message}]`;
  } finally {
    clearTimeout(timer);
  }
}

export async function runSynthesizer(llm, winner, inventory) {
  console.log(`\n[03 SYNTHESIZER] Grounding and drafting canonical EN signal for: "${winner.candidate.title}"`);

  const urls = (winner.candidate.primaryUrls || []).slice(0, 3);
  const excerpts = await Promise.all(
    urls.map(async (url) => ({
      url,
      excerpt: await fetchPrimarySourceExcerpt(url),
    }))
  );

  const prompt = `
Produce ONE canonical English ("en") AtmacaLog signal JSON object grounded strictly in the vetted candidate and fetched primary source excerpts below.

FIXED METADATA:
- id: "${inventory.nextId}"
- lang: "en"
- publishedAt: "${inventory.todayIso}"
- Choose the matching editorId:
  * software (models/pricing/benchmarks) -> "mert-models"
  * software (engineering/agents/dev tools) -> "kaan-eng"
  * law -> "kerem-law"
  * medicine -> "selin-med"
  * design -> "defne-design"
  * psychology or student -> "ece-edu"
- readTimeMinutes: 3 or 4
- stats: {"likes": 0, "comments": 0, "saves": 0}
- initialComments: []
- translationKey: clean lowercase ASCII kebab-case unique key (not in: ${inventory.existingKeys.join(', ')})
- slug: clean lowercase ASCII kebab-case English slug
- sourcePlatforms: 2 to 4 concise primary source names (e.g., ["NEJM AI", "PubMed"] or ["EUR-Lex", "European Commission"])
- sources: MUST include the verified primary URL(s) from the candidate below, formatted strictly in APA 7th reference style with "(Year)" or "(Year, Month Day)". NEVER invent URLs.

EDITORIAL STRUCTURE:
- gundemTitle: concise lowercase sidebar headline (<= 75 chars)
- shift: concrete Trigger -> Commoditized -> New Value causal shift
- fieldPulse.summary: 3 crisp bullets with exact verified metrics & APA 7th in-text citations
- deepDive.analysis: 3 to 4 crisp paragraphs with APA 7th in-text citations
- deepDive.actionItems: 3 concrete timeframe-based practitioner actions
- EVERY sentence MUST be <= 20 words (NEVER exceed 24 words).

VETTED CANDIDATE:
${JSON.stringify(winner.candidate, null, 2)}

PRIMARY SOURCE EXCERPTS:
${JSON.stringify(excerpts, null, 2)}
`.trim();

  const draft = await llm.generateJson({
    system: EDITORIAL_CHARTER,
    prompt,
    schema: SIGNAL_SCHEMA,
    temperature: 0.2,
  });

  // Enforce deterministic fixed fields
  draft.id = inventory.nextId;
  draft.lang = 'en';
  draft.publishedAt = inventory.todayIso;
  draft.slug = slugifyAscii(draft.slug || draft.title);
  draft.translationKey = slugifyAscii(draft.translationKey || draft.slug);
  draft.stats = { likes: 0, comments: 0, saves: 0 };
  draft.initialComments = [];

  return draft;
}
