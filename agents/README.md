# AtmacaLog Autonomous Content Pipeline (`agents/`)

This directory holds the production 5-stage autonomous editorial pipeline for **AtmacaLog** (`atmacalog.com`).

## 5-Stage Pipeline Flow (`agents/pipeline/daily-signal.mjs`)

```text
01_scout       -> Polls real primary feeds (OpenAI, DeepMind, GitHub, arXiv, PubMed, EC, Nature, HN primary domains) + URL/title deduplication
02_skeptic     -> Ruthless worth-publishing / anti-slop gate (exits cleanly with 0 commits when nothing clears the bar)
03_synthesizer -> Fetches winning primary URL(s) and synthesizes canonical EN X -> Y -> Z + APA 7th references
04_humanizer   -> Enforces crisp <= 20-word sentences, zero clichés, empirical & APA clinical precision + repair loop
05_localizer   -> Culturally adapts into EN / ES / DE / FR / PT / TR + deterministic validator + atomic write/rollback
```

## Multi-Provider LLM Support (`agents/pipeline/llm-client.mjs`)

Provider selection is automatic from environment variables / GitHub Actions secrets:
1. **GitHub Models (default in GitHub Actions):** Uses `GITHUB_MODELS_TOKEN` or the built-in `GITHUB_TOKEN` (workflow grants `models: read`) against `https://models.github.ai/inference/chat/completions` (`openai/gpt-4.1`).
2. **OpenAI / OpenAI-compatible:** Set `OPENAI_API_KEY` (and optional `LLM_BASE_URL`, `LLM_MODEL`).
3. **Google Gemini:** Set `GEMINI_API_KEY`.
4. **Anthropic:** Set `ANTHROPIC_API_KEY`.

## 6-Hour Timer & Quality Gates (`.github/workflows/daily-signal.yml`)

- Runs every 6 hours (`cron: '0 */6 * * *'`) and via manual `workflow_dispatch`.
- Polls primary feeds deeper (`ATMACALOG_SCOUT_FEED_LIMIT=90`, `ATMACALOG_MAX_CANDIDATES=12`) and publishes every candidate clearing the 75/100 Skeptic gate up to `ATMACALOG_MAX_POSTS_PER_RUN=6` per 6-hour cycle and `ATMACALOG_MAX_SIGNALS_PER_DAY=24` (`ATMACALOG_COOLDOWN_HOURS=0`, bypassable on manual dispatch with `force=true`). Quiet cycles where no candidate clears the bar commit **zero** files.
- When a new AI model launch (`editorId: "mert-models"`) is published, it must include a structured benchmark comparison (`verdict.comparisons`) and automatically sync `src/data/ai-models-registry.json`.
- Before pushing to `main`, every generated 6-language bundle must pass:
  1. `npm run content:validate` (6-language parity, schema, APA 7th, sentence-length, anti-slop)
  2. `npm run check` (`astro check` strict TypeScript)
  3. `npm run build` (Astro Zod Content Collection + static build)
