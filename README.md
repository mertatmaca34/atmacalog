# AtmacaLog (`atmacalog.com`)

Multilingual (`TR` / `EN` / `FR`) editorial intelligence platform tracking AI-driven shifts across professions. Built with **Astro** + **Tailwind CSS** for zero-JS-framework static speed, strict content validation, and autonomous agent publishing.

## Architecture

```text
atmacalog/
├── agents/                     # 5-stage autonomous editorial pipeline (Phase 2)
│   ├── schema/signal.schema.json
│   ├── 01_scout/
│   ├── 02_skeptic/
│   ├── 03_synthesizer/
│   ├── 04_humanizer/
│   └── 05_localizer/
├── src/
│   ├── content.config.ts       # Astro Content Collection + Zod schema
│   ├── content/{tr,en,fr}/     # Drop validated JSON signals here
│   ├── components/
│   │   ├── Header.astro        # Deep navy masthead, TR/EN/FR switcher, theme toggle
│   │   ├── ProfessionBar.astro # Sticky filter persisted in localStorage
│   │   ├── ShiftCard.astro     # X -> Y -> Z strip + reading modes + Mental Model
│   │   └── DeepDiveToggle.astro# [Field Pulse] <-> [Deep Analysis & Action]
│   ├── i18n/ui.ts              # TR, EN, FR UI copy & helpers
│   ├── layouts/BaseLayout.astro
│   └── pages/
│       ├── index.astro         # Browser-language redirector -> /tr, /en, /fr
│       └── [lang]/
│           ├── index.astro     # Localized feed
│           └── [slug].astro    # Single signal memo
└── astro.config.mjs            # i18n + Cloudflare Pages static output
```

## Commands

```bash
npm install
npm run dev       # Local dev server (http://localhost:4321)
npm run build     # Static production bundle in ./dist (Cloudflare Pages ready)
npm run preview   # Preview built static output locally
```
