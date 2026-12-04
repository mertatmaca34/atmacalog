/**
 * AtmacaLog Editorial Charter, 6-Language Specs, Primary Source Feeds & Schemas
 * Shared by all 5 stages (01_scout -> 05_localizer) of the autonomous pipeline.
 */

export const LANGS = ['en', 'es', 'de', 'fr', 'pt', 'tr'];

export const LANG_NAMES = {
  en: 'English',
  es: 'Spanish (neutral international / Spain & LatAm professional register)',
  de: 'German (DACH professional register)',
  fr: 'French (international professional register)',
  pt: 'Portuguese (Brazilian/international professional register)',
  tr: 'Turkish (modern professional editorial register)',
};

export const PROFESSIONS = ['software', 'medicine', 'law', 'design', 'psychology', 'student'];

export const EDITORS = ['mert-models', 'kaan-eng', 'kerem-law', 'selin-med', 'defne-design', 'ece-edu'];

export const PROFESSION_EDITOR_MAP = {
  software: { default: 'kaan-eng', models: 'mert-models' },
  medicine: { default: 'selin-med' },
  law: { default: 'kerem-law' },
  design: { default: 'defne-design' },
  psychology: { default: 'ece-edu' },
  student: { default: 'ece-edu' },
};

export const PRIMARY_RADAR_BY_PROFESSION = {
  software: [
    'OpenAI, Anthropic, and Google DeepMind official releases & API pricing changes',
    'GitHub Engineering, DORA research, METR evaluations, arXiv cs.SE / cs.AI controlled studies',
    'Major language, runtime, and full-stack framework launches designed for AI coding agents and compile-time guardrails (Laravel, Rust, Go, Next.js, Node.js, TypeScript)',
    'Production post-mortems and verifiable enterprise engineering datasets',
  ],
  medicine: [
    'NEJM AI, JAMA / JAMA Network Open, Nature Medicine, Lancet Digital Health, PubMed randomized trials',
    'FDA, EMA, and major academic hospital deployment studies (UCLA, UCSF, Mayo, Stanford Medicine)',
  ],
  law: [
    'EUR-Lex, European Commission AI Act guidance, ECHR HUDOC rulings, supreme/appellate court sanctions',
    'Bar association AI ethics opinions, enacted legislation, and Thomson Reuters legal market studies',
  ],
  design: [
    'Controlled design workflow experiments (arXiv HCI, MeasuringU, Figma Research)',
    'Major design-system / prototyping platform architectural releases backed by empirical usage data',
  ],
  psychology: [
    'American Psychological Association (APA) surveys, ethics guidance, and peer-reviewed clinical studies',
    'ACM FAccT, Stanford HAI, NIMH, FDA mental-health AI safety evaluations, and therapy-bot statutes',
  ],
  student: [
    'Stanford Digital Economy Lab, NBER, OECD, Nature Careers, and large empirical early-career labor studies',
    'Major university assessment policy shifts and empirical learning/cognition experiments',
  ],
};

/**
 * Real, publicly accessible primary RSS/Atom/API endpoints polled by 01_scout.
 * Every item discovered carries a real verifiable primary URL before any LLM step runs.
 */
export const PRIMARY_FEED_SOURCES = [
  {
    id: 'openai-news',
    name: 'OpenAI News',
    professionHint: 'software',
    type: 'rss',
    url: 'https://openai.com/news/rss.xml',
  },
  {
    id: 'deepmind-blog',
    name: 'Google DeepMind Blog',
    professionHint: 'software',
    type: 'rss',
    url: 'https://deepmind.google/blog/rss.xml',
  },
  {
    id: 'github-blog',
    name: 'GitHub Blog',
    professionHint: 'software',
    type: 'rss',
    url: 'https://github.blog/feed/',
  },
  {
    id: 'laravel-blog',
    name: 'Laravel Official Blog',
    professionHint: 'software',
    type: 'rss',
    url: 'https://laravel.com/blog/feed',
  },
  {
    id: 'rust-blog',
    name: 'Rust Official Blog',
    professionHint: 'software',
    type: 'atom',
    url: 'https://blog.rust-lang.org/feed.xml',
  },
  {
    id: 'nextjs-blog',
    name: 'Next.js Official Blog',
    professionHint: 'software',
    type: 'rss',
    url: 'https://nextjs.org/feed.xml',
  },
  {
    id: 'go-blog',
    name: 'The Go Blog',
    professionHint: 'software',
    type: 'atom',
    url: 'https://go.dev/blog/feed.atom',
  },
  {
    id: 'nodejs-blog',
    name: 'Node.js Official Blog',
    professionHint: 'software',
    type: 'rss',
    url: 'https://nodejs.org/en/feed/blog.xml',
  },
  {
    id: 'typescript-blog',
    name: 'Microsoft TypeScript Blog',
    professionHint: 'software',
    type: 'rss',
    url: 'https://devblogs.microsoft.com/typescript/feed/',
  },
  {
    id: 'arxiv-cs-se-ai',
    name: 'arXiv cs.SE & cs.CY',
    professionHint: 'software',
    type: 'atom',
    url: 'https://export.arxiv.org/api/query?search_query=(cat:cs.SE+OR+cat:cs.CY+OR+cat:cs.HC)+AND+(ti:AI+OR+ti:LLM+OR+ti:agent+OR+ti:clinical+OR+ti:legal+OR+ti:design)&sortBy=submittedDate&sortOrder=descending&max_results=35',
  },
  {
    id: 'pubmed-clinical-ai',
    name: 'PubMed Clinical AI Trials',
    professionHint: 'medicine',
    type: 'pubmed',
    url: 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=(%22artificial+intelligence%22%5BTitle%5D+OR+%22large+language+model%22%5BTitle%5D)+AND+(randomized%5BTitle/Abstract%5D+OR+trial%5BTitle/Abstract%5D+OR+cohort%5BTitle/Abstract%5D)&retmax=25&sort=pub+date&retmode=json',
  },
  {
    id: 'ec-digital-strategy',
    name: 'European Commission Digital Strategy',
    professionHint: 'law',
    type: 'rss',
    url: 'https://digital-strategy.ec.europa.eu/en/rss.xml',
  },
  {
    id: 'nature-ai',
    name: 'Nature Digital & Careers',
    professionHint: 'medicine',
    type: 'rss',
    url: 'https://www.nature.com/nm.rss',
  },
  {
    id: 'hn-primary-filter',
    name: 'Hacker News Recent (Primary Domains Only)',
    professionHint: 'software',
    type: 'hn-algolia',
    url: 'https://hn.algolia.com/api/v1/search_by_date?tags=story&numericFilters=points>80&hitsPerPage=60',
  },
  {
    id: 'hn-primary-6m-top',
    name: 'Hacker News 6-Month High-Engagement (Primary Domains Only)',
    professionHint: 'software',
    type: 'hn-algolia-6m',
    url: 'https://hn.algolia.com/api/v1/search?tags=story&hitsPerPage=80',
  },
];

/**
 * Trusted primary domains allowed when filtering community aggregators like Hacker News.
 */
export const TRUSTED_PRIMARY_DOMAINS = [
  'openai.com',
  'anthropic.com',
  'darioamodei.com',
  'blog.samaltman.com',
  'x.ai',
  'deepmind.google',
  'blog.google',
  'github.blog',
  'github.com',
  'arxiv.org',
  'nejm.org',
  'ai.nejm.org',
  'jamanetwork.com',
  'pubmed.ncbi.nlm.nih.gov',
  'nature.com',
  'thelancet.com',
  'apa.org',
  'fda.gov',
  'ema.europa.eu',
  'eur-lex.europa.eu',
  'digital-strategy.ec.europa.eu',
  'echr.coe.int',
  'hudoc.echr.coe.int',
  'stanford.edu',
  'hai.stanford.edu',
  'digitaleconomy.stanford.edu',
  'nber.org',
  'oecd.org',
  'dora.dev',
  'metr.org',
  'figma.com',
  'thomsonreuters.com',
  'laravel.com',
  'rust-lang.org',
  'blog.rust-lang.org',
  'nextjs.org',
  'vercel.com',
  'go.dev',
  'nodejs.org',
  'python.org',
  'devblogs.microsoft.com',
  'typescriptlang.org',
  'artificialanalysis.ai',
  'minimax.io',
];

export const GOLD_STANDARD_TR_EXAMPLE = `
GOLD-STANDARD STYLE BENCHMARK (TURKISH — DIRECT HUMAN TALK, ZERO NUMBERED TEMPLATE HEADERS, ZERO RAMBLING):
deepDive.analysis:
[
  "Avrupa Birliği'nin [Yapay Zeka Yasası](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)'nda şirketler büyük bir tongaya düşüyor. AB, [Dijital Omnibus](https://data.europa.eu/eli/reg/2026/1744/oj) ile yüksek riskli kuralları Aralık 2027'ye erteleyince çoğu şirket 'oh, daha bir yılımız var' deyip saldı.",
  "Oysa şeffaflık kuralları ([Madde 50](https://digital-strategy.ec.europa.eu/en/library/guidelines-implementation-transparency-obligations-certain-ai-systems-under-article-50-ai-act)) ertelenmedi, Ağustos 2026'dan beri zaten yürürlükte. Eski sistemlere verilen geçiş süresi de 2 Aralık 2026'da bitiyor.",
  "Uygulamanda chatbot, deepfake veya yapay zekayla üretilmiş metin, ses, görsel ya da video varsa kullanıcıya bunu açıkça göstermen gerekiyor. Yetmiyor, dosyanın ve API'nin arkasına makinenin okuyabileceği bir etiket (metadata veya [C2PA](https://c2pa.org/)) gömmek zorundasın.",
  "'Bizim ürün yüksek riskli değil' demek kimseyi kurtarmıyor; içinde üretken yapay zeka olan her şirket ciro üzerinden ceza yiyebilir. Şirket avukatlarının uzun kanun özetleri yazmayı bırakıp yazılımcılarla yan yana oturarak bu etiketi koda ve API'ye koydurması şart."
]
mentalModel:
"Yasa ertelendi diye düşünerek AI etiketleme zorunluluğunu unutmayın, bu herkes için başlıyor."
`.trim();

export const EDITORIAL_CHARTER = `
ATMACALOG EDITORIAL CHARTER (NON-NEGOTIABLE):

0. ZERO SLOP ("Paylaşmaya değer içerik yoksa paylaşma"):
   - NEVER publish rumors, Twitter/X drama, unverified leaks, "Top 10 AI tools" lists, generic vendor PR fluff, minor UI tweaks, or opinion blog posts without primary evidence.
   - ONLY publish developments backed by at least ONE verifiable primary source (peer-reviewed paper, official law/court ruling, randomized trial, official model release with concrete pricing/specs, or large institutional dataset) that materially changes how professionals work, bill, comply, or get hired.
   - If nothing in the current cycle meets this bar, REJECT ALL and publish NOTHING.

1. TALK LIKE A HUMAN, STRAIGHT TO THE POINT (ZERO RAMBLING, ZERO TEMPLATE HEADERS):
   - Explain what happened the way a sharp human tells a friend across the table — direct, clear, zero beating around the bush.
   - STRICTLY BAN robotic numbered template headers or formulaic section labels inside paragraphs (NEVER write "1. Yanlış anlaşılan şey:", "2. Asıl gerçek:", "3. Ne yapmak zorundalar?", "4. Kıssadan hisse:", "1. What people get wrong:", "2. The real story:", "3. What they have to do:", "4. The takeaway:", or "Yani özetle:" boilerplate).
   - Write 3 to 4 tight, natural human paragraphs (total ~110–190 words) that flow organically: what happened / what people miss -> the real numbers or catch -> what needs to change and why it matters.
   - SHORT TAKEAWAY (\`mentalModel\`): MUST be ONE truly short, clean, direct sentence (~10–20 words, max 160 chars) with NO boilerplate prefix ("Yani özetle:", "Bottom line:"), NO slangy lecturing ("yatmayın", "yoksa ceza yersiniz"), and NO semicolon-crammed double sentences. Example: "Yasa ertelendi diye düşünerek AI etiketleme zorunluluğunu unutmayın, bu herkes için başlıyor."
   - TECHNICAL TERM LINKING (SELECTIVE — BOTH ÖZET AND DERİN ANALİZ): Put verified Markdown links \`[Term](https://...)\` ONLY on 2–3 genuinely unfamiliar key terms that make a reader ask "what is this?" (e.g., [şeffaflık kuralları (Madde 50)](https://...), [C2PA](https://c2pa.org/), [RVU](https://...), [HUDOC](https://...), [HB 1806](https://...)) in BOTH \`fieldPulse.summary\` (Özet) and \`deepDive.analysis\` (Derin Analiz). NEVER spam links on ordinary words, and always explain what the term actually does in plain words right beside it.

2. AUDIENCE-SCOPE MATCHING (CRITICAL):
   - ALWAYS match who you address to who the news actually affects:
     * If the story is about companies / organizations -> talk about companies ("şirketler" / "companies").
     * If the story applies to everyone / the general public -> talk about everyone ("herkes" / "everyone").
     * If the story applies to a specific profession or team (e.g. developers, doctors, lawyers, students) -> talk about that exact group.
   - NEVER distort scope by forcing "everyone" on a company-only story or forcing narrow job titles onto a universal rule.

3. ANTI-AI-SLOP NEGATIVE CONSTRAINTS (STRICTLY BANNED):
   - BAN em-dashes (\`—\`) completely in Turkish (and avoid em-dash crutches in all languages). Use normal commas, periods, colons, or parentheses instead.
   - BAN the dramatic "Not X, but Y" / "X değil, Y" contrast crutch (e.g. "Sözleşmede değil API'de", "Metin özetlemek değil, kanıt üretmek", "It's not about X, it's about Y").
   - BAN stiff translated-English corporate phrasing (e.g. TR: "kritik bir yanılgı oluştu", "pratik koruma üretmiyor", "süreçleri dönüştürüyor", "önem arz ediyor", "denetime tabi", "oyun değiştirici", "devrim niteliğinde", "sihirli değnek", "iki ucu keskin"; EN: "game-changer", "delve into", "paradigm shift", "double-edged sword", "reshapes the landscape"; ES: "cambio de paradigma", "arma de doble filo"; DE: "Paradigmenwechsel", "zweischneidiges Schwert"; FR: "changer la donne", "révolutionnaire"; PT: "mudança de paradigma", "faca de dois gumes"). Use natural native spoken verbs instead.
   - BAN metronome rhythm: vary sentence lengths naturally. Mix a clean 2-clause explanation with a short direct sentence.

4. PRIMARY-SOURCE ACCURACY & APA 7TH REFERENCES:
   - Keep 100% factual accuracy: exact dates, exact sample sizes, exact prices, exact denominators.
   - Reference entries in \`sources[].name\` MUST follow strict APA 7th format with \`(Year)\` or \`(Year, Month Day)\` so every claim stays auditable.
   - Use respectful, bias-free clinical terminology on health and psychology topics without sounding robotic.

5. 100-POINT SIGNAL SCORING RUBRIC (\`importanceScore\` 0-100 -> \`signalStrength\`):
   - Weighted criteria (total = 100):
     1. Technology / Development Importance (\`techImportanceScore\`, 0-50, 50% weight): Technical significance, capability/cost discontinuity, architectural/clinical novelty, or regulatory milestone.
     2. Accuracy & Source Reliability (\`sourceReliabilityScore\`, 0-25, 25% weight): Primary-source authority, reproducible metrics, sample size, enacted ruling/statute rigor, and verifiable citations.
     3. Sector Impact (\`sectorImpactScore\`, 0-25, 25% weight): Concrete day-to-day shift in how professionals work, bill, comply, build, or get hired.
   - Score tiers & publishing bar:
     * < 75/100: REJECT (does not meet the publishing bar).
     * 75-81/100 -> \`emerging\`: Early radar / niche / watch-only. Preliminary preprint, small feasibility trial, or narrow niche tool; useful to track, no immediate workflow change required today.
     * 82-89/100 -> \`structural\`: Concrete workflow / cost / empirical shift. THE STANDARD BAR for most worthy signals; materially changes day-to-day practice, tooling, pricing, or UX without an urgent mandate.
     * 90-100/100 -> \`high\`: Critical breakthrough / mandatory action. MUST BE RARE (~10-20% of signals max). Requires BOTH broad impact (most of a profession or multiple professions/companies) AND urgent actionability (binding deadline/penalty, clinical guideline/FDA-EMA shift, critical vulnerability, or >=50% capability/cost discontinuity) backed by decisive primary evidence.
   - Profession-specific 90+ (\`high\`) caps:
     * \`law\` (kerem-law): Draft bills, Advocate General opinions, or non-binding bar commentary are capped below 90 (\`structural\` or \`emerging\`).
     * \`medicine\` (selin-med): Preclinical work or small feasibility/single-center pilots are capped below 90; 90+ requires a practice-changing large trial or FDA/EMA/guideline mandate.
     * \`software\` (mert-models / kaan-eng): Small benchmark bumps alone cannot reach 90+; require major API pricing/capability discontinuity, critical security alert, or ecosystem-wide standard change.
     * \`design\` / \`psychology\` / \`student\` (defne-design / ece-edu): Cap below 90 unless backed by large-scale economic/labor data, binding regulation, or major public-safety shift.

6. MANDATORY BENCHMARK TABLE FOR AI MODEL LAUNCHES (\`editorId: "mert-models"\`):
   - Whenever a signal announces a NEW AI model release or frontier model version, you MUST include a structured \`verdict\` object:
     * \`verdict.score\`: concise headline metric (e.g. \`"AA Index 54 · $1.50/$7.50"\` or \`"$0.80/$3.10 · 1M ctx"\`).
     * \`verdict.label\`: short label (e.g. \`"Frontier Coding & Cost Snapshot"\`).
     * \`verdict.summary\`: 1 clear sentence summarizing benchmark standing and key tradeoff.
     * \`verdict.comparisons\`: 3 to 6 verified rows (\`{ metric, candidate, baseline }\`) comparing this model against leading baseline/rival models on standardized benchmarks (e.g., Artificial Analysis Intelligence Index v5, SWE-bench / DeepSWE / Terminal-Bench, GPQA / HLE / AIME, throughput/latency, context window, and API pricing). Never invent missing benchmark numbers; state \`"Pending AA Index"\` or cite the exact vendor/paper scope honestly.
`.trim();

export const CANDIDATES_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    candidates: {
      type: 'array',
      description: '0 to 12 candidate field signals strictly grounded in provided primary items.',
      items: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          profession: { type: 'string', enum: PROFESSIONS },
          secondaryProfessions: { type: 'array', items: { type: 'string', enum: PROFESSIONS } },
          publishedDate: { type: 'string', description: 'YYYY-MM-DD' },
          primaryUrls: { type: 'array', items: { type: 'string' } },
          sourceOrganizations: { type: 'array', items: { type: 'string' } },
          authorsAndYear: { type: 'string' },
          concreteNumbers: { type: 'string' },
          workflowShiftSummary: { type: 'string' },
          whyWorthSharing: { type: 'string' },
        },
        required: [
          'title',
          'profession',
          'publishedDate',
          'primaryUrls',
          'sourceOrganizations',
          'authorsAndYear',
          'concreteNumbers',
          'workflowShiftSummary',
          'whyWorthSharing',
        ],
      },
    },
  },
  required: ['candidates'],
};

export const SKEPTIC_EVALUATION_SCHEMA = {
  type: 'object',
  properties: {
    evaluations: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          candidateIndex: { type: 'integer' },
          hasPrimarySource: { type: 'boolean' },
          hasHardEvidence: { type: 'boolean' },
          notDuplicateOrSlop: { type: 'boolean' },
          worthPublishingNow: { type: 'boolean' },
          techImportanceScore: {
            type: 'number',
            description: '0 to 50 (50% weight: importance and novelty of the technology or milestone)',
          },
          sourceReliabilityScore: {
            type: 'number',
            description: '0 to 25 (25% weight: factual accuracy, sample rigor, and primary-source reliability)',
          },
          sectorImpactScore: {
            type: 'number',
            description: '0 to 25 (25% weight: concrete impact on professional workflows and the sector)',
          },
          hasUrgentActionOrMandate: {
            type: 'boolean',
            description:
              'True ONLY if there is a binding deadline, fine, safety/guideline shift, critical security fix, or >=50% capability/cost discontinuity.',
          },
          broadMultiGroupImpact: {
            type: 'boolean',
            description:
              'True ONLY if this materially affects almost an entire profession or multiple professions/companies broadly.',
          },
          recommendedStrength: {
            type: 'string',
            enum: ['emerging', 'structural', 'high'],
            description: 'emerging (75-81), structural (82-89, default bar), high (90-100, rare critical).',
          },
          importanceReason: {
            type: 'string',
            description: 'One concise sentence explaining the 0-100 score and tier.',
          },
          rejectReason: { type: 'string' },
        },
        required: [
          'candidateIndex',
          'hasPrimarySource',
          'hasHardEvidence',
          'notDuplicateOrSlop',
          'worthPublishingNow',
          'techImportanceScore',
          'sourceReliabilityScore',
          'sectorImpactScore',
          'hasUrgentActionOrMandate',
          'broadMultiGroupImpact',
          'recommendedStrength',
          'importanceReason',
          'rejectReason',
        ],
      },
    },
  },
  required: ['evaluations'],
};
