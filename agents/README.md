# AtmacaLog Autonomous Content Pipeline (`agents/`)

This directory holds the 5-stage autonomous editorial pipeline for **AtmacaLog** (`atmacalog.com`).
Each stage has a single responsibility and communicates via structured JSON artifacts.

## Pipeline Flow

```text
01_scout        -> Collect raw field signals (engineering blogs, court filings, university syllabi, X, Reddit, LinkedIn)
02_skeptic      -> Filter hype, vendor press releases, and recycled AI slop; verify primary evidence
03_synthesizer  -> Structure verified signal into the X -> Y -> Z causal model (Trigger -> Commoditized -> New Value)
04_humanizer    -> Editorial polish; strip banned AI clichés, enforce concrete numbers and crisp register
05_localizer    -> Culturally adapt (not literal translate) to TR, EN, FR and emit validated JSON into src/content/{lang}/
```

## Output Contract

Final artifacts MUST validate against [`schema/signal.schema.json`](./schema/signal.schema.json) and match Astro's Content Collection Zod schema in [`../src/content.config.ts`](../src/content.config.ts).

Once `05_localizer` writes `src/content/{tr,en,fr}/{slug}.json`, Astro automatically picks up the file on the next static build with zero database or CMS dependency.
