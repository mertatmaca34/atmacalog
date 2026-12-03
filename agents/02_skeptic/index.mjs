/**
 * Stage 02 — Skeptic (Strict Anti-Slop Worth-Publishing Gate, 0-100 Rubric)
 * Default answer is REJECT. Exits cleanly with null if no candidate
 * clears the 75/100 bar so quiet hours publish nothing.
 */

import { EDITORIAL_CHARTER, SKEPTIC_EVALUATION_SCHEMA } from '../pipeline/editorial-rules.mjs';
import { isDuplicateCandidate, jaccardSimilarity, normalizeUrl, tokenizeTitle } from '../pipeline/dedupe.mjs';

export const SKEPTIC_THRESHOLDS = {
  minTechScore: 34,        // out of 50 (50% weight)
  minReliabilityScore: 17, // out of 25 (25% weight)
  minSectorScore: 16,      // out of 25 (25% weight)
  minPublishScore: 75,     // out of 100
  minStructuralScore: 82,  // 82-89 => structural
  minHighScore: 90,        // 90-100 => high (rare critical)
};

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, Number.isFinite(val) ? val : 0));
}

export function resolveScoreAndStrength(ev, rawScore, thresholds = SKEPTIC_THRESHOLDS) {
  const rec = ev?.recommendedStrength;
  const hasMandate = Boolean(ev?.hasUrgentActionOrMandate);
  const broadImpact = Boolean(ev?.broadMultiGroupImpact);

  let importanceScore = clamp(Math.round(rawScore), 0, 100);

  if (rec === 'emerging' && importanceScore >= thresholds.minStructuralScore) {
    importanceScore = thresholds.minStructuralScore - 1;
  }

  const qualifiesForHigh =
    importanceScore >= thresholds.minHighScore &&
    (rec === 'high' || rec === undefined) &&
    hasMandate &&
    broadImpact;

  if (importanceScore >= thresholds.minHighScore && !qualifiesForHigh) {
    importanceScore = thresholds.minHighScore - 1;
  }

  const signalStrength =
    importanceScore >= thresholds.minHighScore
      ? 'high'
      : importanceScore >= thresholds.minStructuralScore
        ? 'structural'
        : 'emerging';

  return { importanceScore, signalStrength };
}

export function evaluateSkepticVerdict(ev, thresholds = SKEPTIC_THRESHOLDS) {
  const techScore = clamp(Number(ev?.techImportanceScore || 0), 0, 50);
  const reliabilityScore = clamp(Number(ev?.sourceReliabilityScore || 0), 0, 25);
  const sectorScore = clamp(Number(ev?.sectorImpactScore || 0), 0, 25);
  const rawScore = Math.round(techScore + reliabilityScore + sectorScore);

  const { importanceScore, signalStrength } = resolveScoreAndStrength(ev, rawScore, thresholds);

  const passed =
    Boolean(ev?.hasPrimarySource) &&
    Boolean(ev?.hasHardEvidence) &&
    Boolean(ev?.notDuplicateOrSlop) &&
    Boolean(ev?.worthPublishingNow) &&
    techScore >= thresholds.minTechScore &&
    reliabilityScore >= thresholds.minReliabilityScore &&
    sectorScore >= thresholds.minSectorScore &&
    importanceScore >= thresholds.minPublishScore;

  return {
    passed,
    importanceScore,
    rawScore,
    techScore: +techScore.toFixed(1),
    reliabilityScore: +reliabilityScore.toFixed(1),
    sectorScore: +sectorScore.toFixed(1),
    signalStrength,
    importanceReason: String(ev?.importanceReason || '').trim(),
    rejectReason: passed
      ? ''
      : ev?.rejectReason ||
        `Below ${thresholds.minPublishScore}/100 threshold (${importanceScore}/100 | tech=${techScore.toFixed(1)}/50, reliability=${reliabilityScore.toFixed(1)}/25, sector=${sectorScore.toFixed(1)}/25)`,
  };
}

export function selectPassingWinners(scored, { maxWinners = 6, titleThreshold = 0.45 } = {}) {
  const sortedPassing = (scored || [])
    .filter((s) => s?.passed)
    .sort((a, b) => b.importanceScore - a.importanceScore);

  const selected = [];
  const selectedUrls = new Set();
  const selectedTokens = [];

  for (const item of sortedPassing) {
    if (selected.length >= maxWinners) break;
    const urls = Array.isArray(item.candidate?.primaryUrls)
      ? item.candidate.primaryUrls
      : item.candidate?.url
        ? [item.candidate.url]
        : [];
    const hasOverlapUrl = urls.some((u) => {
      const norm = normalizeUrl(u);
      return norm && selectedUrls.has(norm);
    });
    if (hasOverlapUrl) continue;

    const candTokens = tokenizeTitle(item.candidate?.title || '');
    const hasOverlapTitle = selectedTokens.some((toks) => jaccardSimilarity(candTokens, toks) >= titleThreshold);
    if (hasOverlapTitle) continue;

    selected.push(item);
    for (const u of urls) {
      const norm = normalizeUrl(u);
      if (norm) selectedUrls.add(norm);
    }
    selectedTokens.push(candTokens);
  }

  return selected;
}

export async function runSkepticBatch(llm, candidates, inventory, { maxWinners = 6 } = {}) {
  console.log('\n[02 SKEPTIC] Evaluating candidates on 0-100 rubric (50% tech / 25% reliability / 25% sector)...');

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
    return [];
  }

  const recentHighBlock = (inventory.recentHighTitles || []).length
    ? inventory.recentHighTitles.map((t) => `- ${t}`).join('\n')
    : '- (None yet — apply strict 90+ criteria)';

  const prompt = `
You are AtmacaLog's ruthless Skeptic editor running every hour with up to a 6-month lookback window.
Your default decision is REJECT ("paylaşmaya değer içerik yoksa paylaşma").
It is FAR better to publish ZERO posts in this hourly cycle than to publish a mediocre update, rumor, incremental feature tweak, or duplicate angle.
Multiple candidates MAY pass in the same hourly cycle if—and ONLY if—each one independently clears the 75/100 bar and all component floors. If none clear the bar, reject all.
However, high-engagement OR genuinely important developments from the past 6 months that we have NOT covered yet ARE welcome when backed by primary evidence and dated to their original publication date.

Evaluate each candidate strictly on a 100-POINT RUBRIC:
- hasPrimarySource: backed by peer-reviewed paper, official statute/ruling, official lab launch with concrete specs/pricing, or institutional dataset.
- hasHardEvidence: concrete verifiable metrics, sample sizes, fines, prices, or compliance deadlines (NOT vague marketing claims).
- notDuplicateOrSlop: genuinely distinct from every existing published article below and free of AI hype/listicle slop.
- worthPublishingNow: is this a high-engagement or genuinely important milestone (from today or the past 6 months) that professionals in its field should read?

100-POINT WEIGHTED SCORING (Total = techImportanceScore + sourceReliabilityScore + sectorImpactScore):
1. techImportanceScore (0 to 50 — 50% weight, "Çıkan teknolojinin önemi"):
   0-20=noise/trivial tweak, 21-33=interesting but incremental, 34-41=clear technical/regulatory/clinical milestone, 42-50=major breakthrough or >=50% cost/capability discontinuity.
2. sourceReliabilityScore (0 to 25 — 25% weight, "Doğruluk ve Kaynak Güvenilirliği"):
   0-10=unverified/weak, 11-16=thin evidence or small sample, 17-21=solid primary source with verifiable numbers, 22-25=gold-standard peer-reviewed RCT, enacted statute/ruling, or canonical official specs.
3. sectorImpactScore (0 to 25 — 25% weight, "Sektöre etkisi"):
   0-10=negligible impact, 11-15=niche curiosity, 16-20=clear shift in daily professional workflows/billing/UX, 21-25=broad multi-group or mandatory industry-wide shift.

SCORE TIERS & PUBLISHING BAR (75/100 minimum to pass):
- < 75: REJECT.
- 75–81 ("emerging"): Early radar / niche / watch-only (preliminary preprint, small feasibility study, narrow tool; no urgent action today).
- 82–89 ("structural"): Concrete workflow / cost / UX / legal shift (DEFAULT bar for most worthy signals).
- 90–100 ("high"): RARE (~10-20% max). Set BOTH hasUrgentActionOrMandate=true AND broadMultiGroupImpact=true ONLY if it meets the profession-specific 90+ cap in the Editorial Charter AND matches the severity of these recent 90+ benchmarks:
${recentHighBlock}
- importanceReason: 1 concise sentence explaining the 0-100 score and tier.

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
      `  [${tag}] (${item.importanceScore}/100 | ${item.signalStrength} | tech=${item.techScore}/50 rel=${item.reliabilityScore}/25 sec=${item.sectorScore}/25) [${item.candidate.profession}] ${item.candidate.title}`
    );
    if (item.passed && item.importanceReason) {
      console.log(`           -> ${item.importanceReason}`);
    }
    if (!item.passed && item.rejectReason) {
      console.log(`           -> ${item.rejectReason}`);
    }
  }

  return selectPassingWinners(scored, { maxWinners });
}

export async function runSkepticGate(llm, candidates, inventory) {
  const winners = await runSkepticBatch(llm, candidates, inventory, { maxWinners: 1 });
  return winners[0] || null;
}
