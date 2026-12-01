# 05 — Localizer (`agents/05_localizer/index.mjs`)

Culturally adapts the vetted signal across all 6 languages (`en`, `es`, `de`, `fr`, `pt`, `tr`), links entries via `translationKey`, validates every language against schema/sentence-length/APA/anti-slop gates with auto-repair, and writes atomically with automatic rollback on global validation failure.

*Status: Active in production 5-stage hourly pipeline.*
