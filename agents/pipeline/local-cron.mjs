#!/usr/bin/env node
/**
 * AtmacaLog Local 6-Hour Autonomous Cron Runner
 *
 * Runs the 5-stage autonomous signal pipeline (01_scout -> 05_localizer) every N minutes
 * (default: 360 min / 6 hours, 180-day / 6-month lookback), validates all 4 quality gates
 * (content:validate, pipeline:test, astro check, astro build), and pushes newly generated
 * 6-language signals (plus any updated AI model registry) directly to origin/main.
 *
 * Publishes NOTHING if Skeptic rejects all candidates. Reverts cleanly on any gate failure.
 *
 * Usage:
 *   node agents/pipeline/local-cron.mjs [--interval-minutes=360] [--lookback-days=180] [--max-per-run=6] [--once] [--dry-run]
 */

import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');

function parseArgs(argv) {
  const opts = {
    intervalMinutes: Number(process.env.ATMACALOG_CRON_INTERVAL_MIN || 360),
    lookbackDays: Number(process.env.ATMACALOG_LOOKBACK_DAYS || 180),
    maxPerRun: Number(process.env.ATMACALOG_MAX_POSTS_PER_RUN || 6),
    once: false,
    dryRun: false,
  };
  for (const arg of argv) {
    if (arg === '--once') opts.once = true;
    else if (arg === '--dry-run') opts.dryRun = true;
    else if (arg.startsWith('--interval-minutes=')) {
      const n = Number(arg.slice('--interval-minutes='.length));
      if (Number.isFinite(n) && n >= 1) opts.intervalMinutes = n;
    } else if (arg.startsWith('--lookback-days=')) {
      const n = Number(arg.slice('--lookback-days='.length));
      if (Number.isFinite(n) && n >= 1) opts.lookbackDays = n;
    } else if (arg.startsWith('--max-per-run=')) {
      const n = Number(arg.slice('--max-per-run='.length));
      if (Number.isFinite(n) && n >= 1) opts.maxPerRun = n;
    }
  }
  return opts;
}

function nowStamp() {
  return new Date().toISOString();
}

function runCmd(cmd, args, { allowFail = false } = {}) {
  const res = spawnSync(cmd, args, {
    cwd: ROOT,
    stdio: 'inherit',
    env: process.env,
  });
  if (res.status !== 0 && !allowFail) {
    throw new Error(`Command failed (${res.status}): ${cmd} ${args.join(' ')}`);
  }
  return res.status === 0;
}

function gitOut(args) {
  return execFileSync('git', args, {
    cwd: ROOT,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
}

function getNewContentFiles() {
  const out = gitOut(['status', '--porcelain', 'src/content', 'src/data/ai-models-registry.json', 'src/data/media-models-registry.json']);
  if (!out) return [];
  return out
    .split(/\r?\n/)
    .map((line) => line.slice(3).trim())
    .filter(Boolean);
}

function rollbackContent(files) {
  for (const rel of files) {
    if (rel === 'src/data/ai-models-registry.json' || rel === 'src/data/media-models-registry.json') continue;
    const abs = path.join(ROOT, rel);
    if (fs.existsSync(abs)) {
      try {
        fs.unlinkSync(abs);
      } catch {
        // ignore cleanup error
      }
    }
  }
  runCmd('git', ['checkout', '--', 'src/content', 'src/data/ai-models-registry.json', 'src/data/media-models-registry.json'], { allowFail: true });
}

function runCycle(opts) {
  console.log(`\n============================================================`);
  console.log(`[CRON ${nowStamp()}] Starting 6-hour autonomous cycle (interval=${opts.intervalMinutes}m, lookback=${opts.lookbackDays}d, maxPerRun=${opts.maxPerRun}, dryRun=${opts.dryRun})`);
  console.log(`============================================================`);

  // 1. Ensure we are clean and up to date with origin/main
  const dirtyBefore = gitOut(['status', '--porcelain', '--', ':!.env']);
  if (dirtyBefore) {
    console.warn(`[CRON ${nowStamp()}] Working tree has uncommitted tracked changes; skipping cycle to avoid overwriting work.`);
    return;
  }

  try {
    runCmd('git', ['fetch', 'origin', 'main']);
    runCmd('git', ['checkout', 'main']);
    runCmd('git', ['pull', '--ff-only', 'origin', 'main']);
  } catch (err) {
    console.error(`[CRON ${nowStamp()}] Git sync failed: ${err.message}`);
    return;
  }

  // 2. Run 5-stage autonomous signal pipeline
  const pipelineArgs = [
    'agents/pipeline/daily-signal.mjs',
    `--lookback-days=${opts.lookbackDays}`,
    `--max-per-run=${opts.maxPerRun}`,
  ];
  if (opts.dryRun) pipelineArgs.push('--dry-run');

  const okPipeline = runCmd('node', pipelineArgs, { allowFail: true });
  const changedFiles = getNewContentFiles();

  if (!okPipeline) {
    console.error(`[CRON ${nowStamp()}] Pipeline exited with error. Cleaning any partial files...`);
    if (changedFiles.length) rollbackContent(changedFiles);
    return;
  }

  if (!changedFiles.length) {
    console.log(`[CRON ${nowStamp()}] No worthy signal published this cycle (0 commits).`);
    return;
  }

  console.log(`[CRON ${nowStamp()}] Generated ${changedFiles.length} content file(s). Running all 4 quality gates...`);

  // 3. Quality Gates: content:validate -> pipeline:test -> astro check -> astro build
  const gates = [
    ['npm', ['run', 'content:validate']],
    ['npm', ['run', 'pipeline:test']],
    ['npm', ['run', 'check']],
    ['npm', ['run', 'build']],
  ];

  for (const [cmd, args] of gates) {
    if (!runCmd(cmd, args, { allowFail: true })) {
      console.error(`[CRON ${nowStamp()}] Quality gate FAILED (${cmd} ${args.join(' ')}). Rolling back generated files.`);
      rollbackContent(changedFiles);
      return;
    }
  }

  // 4. Commit and push directly to origin/main
  try {
    const enFiles = changedFiles.filter((f) => f.startsWith('src/content/en/'));
    let commitSummary = 'publish new 6-language signal';
    if (enFiles.length === 1) {
      const meta = JSON.parse(fs.readFileSync(path.join(ROOT, enFiles[0]), 'utf8'));
      commitSummary = `publish ${meta.id} (${meta.publishedAt}) across 6 languages`;
    } else if (enFiles.length > 1) {
      const ids = enFiles.map((f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8')).id);
      commitSummary = `publish ${enFiles.length} signals (${ids[0]}..${ids[ids.length - 1]}) across 6 languages`;
    }
    runCmd('git', ['add', 'src/content', 'src/data/ai-models-registry.json', 'src/data/media-models-registry.json']);
    runCmd('git', ['commit', '-m', `content(autonomous): ${commitSummary}`]);
    runCmd('git', ['push', 'origin', 'main']);
    console.log(`[CRON ${nowStamp()}] SUCCESS: Pushed ${commitSummary} to origin/main.`);
  } catch (err) {
    console.error(`[CRON ${nowStamp()}] Commit/push failed: ${err.message}`);
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  console.log(
    `[CRON] AtmacaLog local autonomous cron started (interval=${opts.intervalMinutes}m, lookback=${opts.lookbackDays}d, once=${opts.once})`
  );

  // Run first cycle immediately
  runCycle(opts);

  if (opts.once) {
    process.exit(0);
  }

  const intervalMs = opts.intervalMinutes * 60 * 1000;
  let running = false;

  setInterval(() => {
    if (running) {
      console.log(`[CRON ${nowStamp()}] Previous cycle still running, skipping overlapping tick.`);
      return;
    }
    running = true;
    try {
      runCycle(opts);
    } finally {
      running = false;
    }
  }, intervalMs);
}

main().catch((err) => {
  console.error('[CRON] Fatal error:', err?.message || err);
  process.exit(1);
});
