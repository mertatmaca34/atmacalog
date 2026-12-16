#!/usr/bin/env node
/**
 * AtmacaLog 5-Stage Autonomous Signal Pipeline Orchestrator
 *
 * Flow:
 *  01_scout       -> Real primary-source RSS/Atom/PubMed/primary-domain radar + deduplication
 *  02_skeptic     -> Ruthless worth-publishing / anti-slop gate (exits cleanly with 0 posts on quiet hours)
 *  03_synthesizer -> Primary-source reading + canonical EN X->Y->Z & APA 7th synthesis
 *  04_humanizer   -> Short-sentence cadence (<= 20w), cliché removal, APA precision & repair
 *  05_localizer   -> 6-language cultural adaptation (en, es, de, fr, pt, tr) + atomic write & validation
 *
 * Usage:
 *   node agents/pipeline/daily-signal.mjs [--dry-run] [--profession=law] [--topic="..."] [--force] [--max-per-day=24] [--max-per-run=6] [--cooldown-hours=0]
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { LANGS, PROFESSIONS } from './editorial-rules.mjs';
import { fetchAaLeaderboard, fetchAaMediaLeaderboards } from './aa-benchmarks.mjs';
import { checkCadenceGate, isDuplicateCandidate, loadInventory, recordSignalInInventory } from './dedupe.mjs';
import { LlmClient, resolveProviderConfig } from './llm-client.mjs';
import {
  syncExistingPendingModelsWithAa,
  syncMediaRegistriesWithAa,
  syncModelRegistryFromBundle,
} from './model-registry.mjs';
import { runScout } from '../01_scout/index.mjs';
import { runSkepticBatch, SKEPTIC_THRESHOLDS } from '../02_skeptic/index.mjs';
import { runSynthesizer } from '../03_synthesizer/index.mjs';
import { runHumanizer } from '../04_humanizer/index.mjs';
import { runLocalizer, writeBundleAtomically } from '../05_localizer/index.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const CONTENT_DIR = path.join(ROOT, 'src/content');

function parseArgs(argv) {
  const opts = {
    dryRun: false,
    force: false,
    profession: null,
    topic: null,
    lookbackDays: Number(process.env.ATMACALOG_LOOKBACK_DAYS || 180),
    maxPerDay: Number(process.env.ATMACALOG_MAX_SIGNALS_PER_DAY || 24),
    maxPerRun: Number(process.env.ATMACALOG_MAX_POSTS_PER_RUN || 6),
    maxCandidates: Number(process.env.ATMACALOG_MAX_CANDIDATES || 12),
    maxFeedItems: Number(process.env.ATMACALOG_SCOUT_FEED_LIMIT || 120),
    cooldownHours: Number(process.env.ATMACALOG_COOLDOWN_HOURS ?? 0),
  };

  for (const arg of argv) {
    if (arg === '--dry-run') opts.dryRun = true;
    else if (arg === '--force') opts.force = true;
    else if (arg.startsWith('--profession=')) {
      const p = arg.slice('--profession='.length).trim().toLowerCase();
      if (PROFESSIONS.includes(p)) opts.profession = p;
    } else if (arg.startsWith('--topic=')) {
      opts.topic = arg.slice('--topic='.length).trim();
    } else if (arg.startsWith('--lookback-days=')) {
      const n = Number(arg.slice('--lookback-days='.length));
      if (Number.isFinite(n) && n >= 1) opts.lookbackDays = n;
    } else if (arg.startsWith('--max-per-day=')) {
      const n = Number(arg.slice('--max-per-day='.length));
      if (Number.isFinite(n) && n >= 1) opts.maxPerDay = n;
    } else if (arg.startsWith('--max-per-run=')) {
      const n = Number(arg.slice('--max-per-run='.length));
      if (Number.isFinite(n) && n >= 1) opts.maxPerRun = n;
    } else if (arg.startsWith('--max-candidates=')) {
      const n = Number(arg.slice('--max-candidates='.length));
      if (Number.isFinite(n) && n >= 1) opts.maxCandidates = n;
    } else if (arg.startsWith('--max-feed-items=')) {
      const n = Number(arg.slice('--max-feed-items='.length));
      if (Number.isFinite(n) && n >= 1) opts.maxFeedItems = n;
    } else if (arg.startsWith('--cooldown-hours=')) {
      const n = Number(arg.slice('--cooldown-hours='.length));
      if (Number.isFinite(n) && n >= 0) opts.cooldownHours = n;
    }
  }
  return opts;
}

function loadEnvFallback() {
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

function getLastContentCommitIso() {
  try {
    const out = execFileSync('git', ['log', '-n', '1', '--format=%cI', '--', 'src/content'], {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return out || null;
  } catch {
    return null;
  }
}

async function main() {
  loadEnvFallback();
  const opts = parseArgs(process.argv.slice(2));
  const providerCfg = resolveProviderConfig(process.env);
  const llm = new LlmClient(providerCfg);
  llm.ensureConfigured();

  let inventory = loadInventory(CONTENT_DIR);
  const lastPublishedIso = getLastContentCommitIso();
  const effectiveMaxPerRun = opts.topic ? 1 : opts.maxPerRun;

  console.log(
    `AtmacaLog 5-Stage Pipeline | Provider: ${providerCfg.provider} (${providerCfg.model}) | Date: ${inventory.todayIso} | Lookback: ${opts.lookbackDays}d | Next ID: ${inventory.nextId} | MaxPerRun: ${effectiveMaxPerRun} | Dry-Run: ${opts.dryRun}`
  );
  console.log('Current profession inventory (EN):', inventory.professionCounts);

  const cadence = checkCadenceGate({
    inventory,
    maxPerDay: opts.maxPerDay,
    cooldownHours: opts.cooldownHours,
    lastPublishedIso,
    force: opts.force || opts.dryRun || Boolean(opts.topic),
  });

  if (!cadence.allowed) {
    console.log(`\nNO_WORTHY_SIGNAL_NOW: ${cadence.reason} Exiting cleanly with 0 posts.`);
    return;
  }

  const candidates = await runScout(llm, inventory, opts);
  if (!candidates.length) {
    console.log('\nNO_WORTHY_SIGNAL_NOW: Scout found zero fresh primary-source candidates. Publishing nothing.');
    return;
  }

  const winners = await runSkepticBatch(llm, candidates, inventory, { maxWinners: effectiveMaxPerRun });
  if (!winners.length) {
    console.log('\nNO_WORTHY_SIGNAL_NOW: Zero candidates cleared the Skeptic worth-publishing bar. Publishing nothing.');
    return;
  }

  console.log(
    `\n[SKEPTIC PASSED] ${winners.length} candidate(s) cleared the ${SKEPTIC_THRESHOLDS.minPublishScore}/100 publishing bar (max per run: ${effectiveMaxPerRun}).`
  );

  let publishedCount = 0;
  let errorCount = 0;

  for (const [idx, winner] of winners.entries()) {
    if (!opts.force && !opts.dryRun && !opts.topic && inventory.publishedTodayCount >= opts.maxPerDay) {
      console.log(
        `\n[DAILY CAP REACHED] ${inventory.publishedTodayCount}/${opts.maxPerDay} signals published on ${inventory.todayIso}. Stopping batch.`
      );
      break;
    }

    const dupCheck = isDuplicateCandidate(winner.candidate, inventory);
    if (dupCheck.duplicate) {
      console.log(`\n[SKIP-IN-BATCH-DEDUPE] ${winner.candidate.title} -> ${dupCheck.reason}`);
      continue;
    }

    console.log(
      `\n[WINNER ${idx + 1}/${winners.length}] ${winner.candidate.title} (${winner.importanceScore}/100 | ${winner.signalStrength || 'structural'} via ${winner.engine})`
    );

    try {
      const draftEn = await runSynthesizer(llm, winner, inventory, opts);
      const polishedEn = await runHumanizer(llm, draftEn);
      const bundle = await runLocalizer(llm, polishedEn);

      if (opts.dryRun) {
        console.log(`\n[DRY RUN] Generated validated 6-language bundle (${bundle.en.id}, not written to disk):`);
        for (const lang of LANGS) {
          console.log(`  - src/content/${lang}/${bundle[lang].slug}.json :: ${bundle[lang].title}`);
        }
        recordSignalInInventory(inventory, bundle.en, winner.candidate.primaryUrls);
        publishedCount += 1;
        continue;
      }

      const { globalCheck } = writeBundleAtomically(bundle, CONTENT_DIR);
      publishedCount += 1;
      console.log(
        `\n[PUBLISHED ${publishedCount}] ${bundle.en.id} (${bundle.en.title}) across ${LANGS.join('/').toUpperCase()}. Total signals: ${globalCheck.signalCount} (${globalCheck.fileCount} files).`
      );
      if (bundle.en.editorId === 'mert-models' || bundle.en.editorId === 'defne-design') {
        try {
          const aaRows = await fetchAaLeaderboard().catch(() => []);
          const regRes = await syncModelRegistryFromBundle(llm, bundle, { aaEntries: aaRows });
          if (regRes.added) {
            console.log(
              `[MODEL REGISTRY] Synced "${regRes.entry.name}" (${regRes.modality || 'llm'}) to registry.`
            );
          }
        } catch (regErr) {
          console.warn(`[MODEL REGISTRY] Non-fatal sync error: ${regErr?.message || regErr}`);
        }
      }
      inventory = loadInventory(CONTENT_DIR);
    } catch (err) {
      errorCount += 1;
      console.error(`\n[WARN] Failed to publish "${winner.candidate.title}": ${err?.message || err}`);
    }
  }

  if (!opts.dryRun) {
    try {
      const aaRows = await fetchAaLeaderboard().catch(() => []);
      const syncRes = syncExistingPendingModelsWithAa(aaRows);
      if (syncRes.updated.length > 0) {
        console.log('[MODEL REGISTRY] Updated pending AA Index scores:', syncRes.updated);
      }
      const mediaArenas = await fetchAaMediaLeaderboards().catch(() => null);
      if (mediaArenas) {
        syncMediaRegistriesWithAa(mediaArenas);
      }
    } catch {
      // ignore non-fatal AA sync failures
    }
  }

  if (publishedCount === 0 && errorCount > 0) {
    throw new Error(`All ${errorCount} passing candidate(s) failed during synthesis/humanization/localization.`);
  }

  console.log(
    `\n${opts.dryRun ? '[DRY RUN COMPLETE]' : 'SUCCESS:'} Processed ${publishedCount} signal(s) in this 6-hour cycle.`
  );
}

main().catch((err) => {
  console.error('\nPipeline failed:', err?.message || err);
  process.exit(1);
});
