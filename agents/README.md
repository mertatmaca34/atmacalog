# AtmacaLog Autonomous Content Pipeline (`agents/`)

This directory holds the active 5-stage autonomous editorial pipeline for **AtmacaLog** (`atmacalog.com`).

## Pipeline Flow (`agents/pipeline/daily-signal.mjs`)

```text
01_scout        -> Grounded Google Search + URL Context across primary papers, rulings, laws, and lab releases
02_skeptic      -> Calibrated anti-slop gate (gemini-decision-1 on v1beta, fallback gemini-4-argon)
                   Publishes NOTHING on weak days rather than shipping filler or rumors.
03_synthesizer  -> Structures vetted evidence into X -> Y -> Z + Field Pulse + Deep Dive + APA 7th references
04_humanizer    -> Enforces crisp short sentences (<= 22 words), zero banned AI clichés, APA bias-free language
05_localizer    -> Culturally adapts to TR / EN / FR, runs deterministic validator + auto-repair, writes src/content/{tr,en,fr}/
```

## Commands

```bash
# Validate every signal in src/content/{tr,en,fr}/ (schema, sentence length, APA 7th, anti-slop)
npm run content:validate

# Dry-run today's daily pipeline locally without writing files
GEMINI_API_KEY=... npm run pipeline:dry-run

# Run full daily pipeline (optional --profession=law or --topic="...")
GEMINI_API_KEY=... npm run pipeline:daily
```

## Automated Daily Publishing (GitHub Actions)

[`.github/workflows/daily-signal.yml`](../.github/workflows/daily-signal.yml) runs automatically every day at **07:30 UTC (10:30 Europe/Istanbul)** and can also be triggered manually from GitHub's **Actions** tab:

1. Add `GEMINI_API_KEY` under **GitHub Repo → Settings → Secrets and variables → Actions → New repository secret**.
2. Each run scouts primary sources, filters strictly via the Skeptic gate, validates all TR/EN/FR files with `npm run content:validate` and `npm run build`, and pushes directly to `main` (which triggers Cloudflare Pages deploy to `atmacalog.com`).
3. If no candidate clears the quality bar that day, zero files are committed.
