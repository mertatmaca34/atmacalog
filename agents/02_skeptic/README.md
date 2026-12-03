# 02 — Skeptic (`agents/02_skeptic/index.mjs`)

Ruthless worth-publishing and anti-slop gate using a 100-point rubric (`50%` technology importance, `25%` accuracy & source reliability, `25%` sector impact; minimum `75/100` to publish, `90+` for `high` priority). Rejects rumors, minor updates, vendor PR, and duplicate angles; `runSkepticBatch` returns every passing signal (up to `maxWinners`) or `[]` on quiet hours so the pipeline commits zero files unless genuinely high-signal primary developments clear the bar.

*Status: Active in production 5-stage pipeline.*
