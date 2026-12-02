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
 *   node agents/pipeline/daily-signal.mjs [--dry-run] [--profession=law] [--topic="..."] [--force] [--max-per-day=2] [--cooldown-hours=4]
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { LANGS, PROFESSIONS } from './editorial-rules.mjs';
import { checkCadenceGate, loadInventory } from './dedupe.mjs';
import { LlmClient, resolveProviderConfig } from './llm-client.mjs';
import { runScout } from '../01_scout/index.mjs';
import { runSkepticGate } from '../02_skeptic/index.mjs';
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

  const inventory = loadInventory(CONTENT_DIR);
  const lastPublishedIso = getLastContentCommitIso();

  console.log(
    `AtmacaLog 5-Stage Pipeline | Provider: ${providerCfg.provider} (${providerCfg.model}) | Date: ${inventory.todayIso} | Lookback: ${opts.lookbackDays}d | Next ID: ${inventory.nextId} | Dry-Run: ${opts.dryRun}`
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

  const winner = await runSkepticGate(llm, candidates, inventory);
  if (!winner) {
    console.log('\nNO_WORTHY_SIGNAL_NOW: Zero candidates cleared the Skeptic worth-publishing bar. Publishing nothing.');
    return;
  }

  const winnerStars = '★'.repeat(winner.importanceStars || 2) + '☆'.repeat(3 - (winner.importanceStars || 2));
  console.log(
    `\n[WINNER SELECTED] ${winner.candidate.title} (${winner.combined}/6.0 | ${winnerStars} ${winner.signalStrength || 'structural'} via ${winner.engine})`
  );

  const draftEn = await runSynthesizer(llm, winner, inventory, opts);
  const polishedEn = await runHumanizer(llm, draftEn);
  const bundle = await runLocalizer(llm, polishedEn);

  if (opts.dryRun) {
    console.log('\n[DRY RUN] Generated validated 6-language bundle (not written to disk):');
    for (const lang of LANGS) {
      console.log(`  - src/content/${lang}/${bundle[lang].slug}.json :: ${bundle[lang].title}`);
    }
    return;
  }

  const { globalCheck } = writeBundleAtomically(bundle, CONTENT_DIR);
  console.log(
    `\nSUCCESS: Published ${inventory.nextId} (${bundle.en.title}) across ${LANGS.join('/').toUpperCase()}. Total signals: ${globalCheck.signalCount} (${globalCheck.fileCount} files).`
  );
}

main().catch((err) => {
  console.error('\nPipeline failed:', err?.message || err);
  process.exit(1);
});
