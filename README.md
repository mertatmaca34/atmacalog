# [AtmacaLog](https://atmacalog.com/)

Six-language ([EN](https://atmacalog.com/en/) · [ES](https://atmacalog.com/es/) · [DE](https://atmacalog.com/de/) · [FR](https://atmacalog.com/fr/) · [PT](https://atmacalog.com/pt/) · [TR](https://atmacalog.com/tr/)) primary-source AI & technology intelligence platform — live at **[atmacalog.com](https://atmacalog.com/)** ([AI Model Benchmarks](https://atmacalog.com/en/rankings/) · [Latest Model Releases](https://atmacalog.com/en/models/)).

Built with **Astro** + **Tailwind CSS** + **Supabase Auth** for static Cloudflare Workers speed, strict Zod/TypeScript validation, SEO/JSON-LD/RSS/Sitemap support, and a 6-hour autonomous 5-stage publishing pipeline.

## Architecture

```text
atmacalog/
├── .github/workflows/
│   ├── ci.yml                  # Push/PR quality gates (validate + check + pipeline:test + build)
│   └── daily-signal.yml        # Hourly cron autonomous pipeline -> main push on worthy signals
├── agents/                     # 5-stage autonomous editorial pipeline
│   ├── schema/signal.schema.json
│   ├── 01_scout/index.mjs      # Real primary-source RSS/Atom/PubMed/primary-domain radar + dedupe
│   ├── 02_skeptic/index.mjs    # Ruthless anti-slop worth-publishing gate (publishes nothing on quiet hours)
│   ├── 03_synthesizer/index.mjs# Primary-source reader + canonical EN X -> Y -> Z & APA 7th synthesis
│   ├── 04_humanizer/index.mjs  # Short-sentence cadence (<= 20w), zero clichés, APA precision
│   ├── 05_localizer/index.mjs  # 6-language cultural adaptation (en/es/de/fr/pt/tr) + atomic write
│   └── pipeline/               # Orchestrator, multi-provider LLM client, dedupe, validator, tests
├── public/
│   ├── _headers                # Hardened Cloudflare Pages CSP, HSTS, OAuth-safe COOP & caching
│   └── robots.txt
├── src/
│   ├── content.config.ts       # Astro Content Collection + strict 6-language Zod schema
│   ├── content/{en,es,de,fr,pt,tr}/
│   ├── i18n/ui.ts              # 6-language UI copy & locale metadata
│   ├── lib/seo.ts              # Organization, WebSite, NewsArticle & BreadcrumbList JSON-LD
│   ├── lib/supabase.ts         # Supabase PKCE OAuth & magic link auth
│   ├── lib/reader-sync.ts      # Cross-device preference sync
│   └── pages/
│       ├── index.astro         # 6-language browser-locale redirector
│       ├── sitemap.xml.ts      # 6-language hreflang XML sitemap
│       ├── rss.xml.ts          # Default EN RSS 2.0 feed
│       ├── 404.astro           # Branded static 404 page
│       └── [lang]/             # Localized feeds, articles, editors, legal, auth, profile & rss.xml
└── supabase/                   # RLS schema + 6-language migration
```

## Commands

```bash
npm ci
npm run dev              # Local dev server (http://localhost:4321)
npm run content:validate # 6-language schema, parity, sentence-length, APA 7th & anti-slop checks
npm run check            # Strict TypeScript & Astro diagnostics
npm run pipeline:test    # Deduplication, cadence gate, Skeptic & provider contract tests
npm run build            # Static production bundle in ./dist (Cloudflare Pages ready)
npm run pipeline:dry-run # Run the 5-stage pipeline locally without writing files
```
