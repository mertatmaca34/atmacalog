/**
 * Stage 02 — Skeptic (Strict Anti-Slop Worth-Publishing Gate)
 * Default answer is REJECT. Exits cleanly with null if no candidate
 * clears the high bar so hourly runs publish nothing on quiet hours.
 */

import { EDITORIAL_CHARTER, SKEPTIC_EVALUATION_SCHEMA } from '../pipeline/editorial-rules.mjs';
import { isDuplicateCandidate } from '../pipeline/dedupe.mjs';

export const SKEPTIC_THRESHOLDS = {
  minShiftScore: 2.2,
  minShareScore: 2.2,
  minCombinedScore: 4.6,
};

export function evaluateSkepticVerdict(ev, thresholds = SKEPTIC_THRESHOLDS) {
  const shiftScore = Number(ev?.workflowShiftScore || 0);
  const shareScore = Number(ev?.shareabilityScore || 0);
  const combined = +(shiftScore + shareScore).toFixed(2);
  const passed =
    Boolean(ev?.hasPrimarySource) &&
    Boolean(ev?.hasHardEvidence) &&
    Boolean(ev?.notDuplicateOrSlop) &&
    Boolean(ev?.worthPublishingNow) &&
    shiftScore >= thresholds.minShiftScore &&
    shareScore >= thresholds.minShareScore &&
    combined >= thresholds.minCombinedScore;

  return {
    passed,
    combined,
    shiftScore: +shiftScore.toFixed(2),
    shareScore: +shareScore.toFixed(2),
    rejectReason: passed
      ? ''
      : ev?.rejectReason ||
        `Below threshold (shift=${shiftScore.toFixed(2)}, share=${shareScore.toFixed(2)}, combined=${combined.toFixed(2)}/6.0)`,
  };
}

export async function runSkepticGate(llm, candidates, inventory) {
  console.log('\n[02 SKEPTIC] Evaluating candidates through strict worth-publishing gate...');

  const preFiltered = [];
  for (const c of candidates) {
    const dup = isDuplicateCandidate(c, inventory);
    if (dup.duplicate) {
      console.log(`  [REJECT-DEDUPE] ${c.title} -> ${dup.reason}`);
      continue;
    }
    preFiltered.push(c);
  }

  if (!preFiltered.length) {
    return null;
  }

  const prompt = `
You are AtmacaLog's ruthless Skeptic editor running every 10 minutes with up to a 6-month lookback window.
Your default decision is REJECT ("paylaşmaya değer içerik yoksa paylaşma").
It is FAR better to publish ZERO posts in this 10-minute cycle than to publish a mediocre update, rumor, incremental feature tweak, or duplicate angle.
However, high-engagement OR genuinely important developments from the past 6 months that we have NOT covered yet ARE welcome when backed by primary evidence and dated to their original publication date.

Score each candidate strictly:
- hasPrimarySource: backed by peer-reviewed paper, official statute/ruling, official lab launch with concrete specs/pricing, or institutional dataset.
- hasHardEvidence: concrete verifiable metrics, sample sizes, fines, prices, or compliance deadlines (NOT vague marketing claims).
- notDuplicateOrSlop: genuinely distinct from every existing published article below and free of AI hype/listicle slop.
- worthPublishingNow: is this a high-engagement or genuinely important milestone (from today or the past 6 months) that professionals in its field should read?
- workflowShiftScore (0 to 3): 0=noise, 1=interesting tech news only, 2=clear operational/economic/legal shift, 3=major structural shift.
- shareabilityScore (0 to 3): 0=filler, 1=routine, 2=bookmark-worthy / strong community engagement, 3=must-read breakthrough.

EXISTING PUBLISHED SIGNALS (DO NOT DUPLICATE):
${inventory.existingTitles.map((t) => `- ${t}`).join('\n')}

CANDIDATES TO EVALUATE:
${JSON.stringify(preFiltered.map((c, idx) => ({ candidateIndex: idx, ...c })), null, 2)}
`.trim();

  const parsed = await llm.generateJson({
    system: EDITORIAL_CHARTER,
    prompt,
    schema: SKEPTIC_EVALUATION_SCHEMA,
    temperature: 0.1,
    useSkepticModel: true,
  });

  const scored = [];
  for (const ev of parsed.evaluations || []) {
    const candidate = preFiltered[ev.candidateIndex];
    if (!candidate) continue;
    const verdict = evaluateSkepticVerdict(ev);
    scored.push({ candidate, engine: llm.config.skepticModel || llm.config.provider, ...verdict });
  }

  for (const item of scored) {
    const tag = item.passed ? 'PASS' : 'REJECT';
    console.log(
      `  [${tag}] (${item.combined}/6.0 | shift=${item.shiftScore} share=${item.shareScore}) [${item.candidate.profession}] ${item.candidate.title}`
    );
    if (!item.passed && item.rejectReason) {
      console.log(`           -> ${item.rejectReason}`);
    }
  }

  const passing = scored.filter((s) => s.passed).sort((a, b) => b.combined - a.combined);
  return passing[0] || null;
}
