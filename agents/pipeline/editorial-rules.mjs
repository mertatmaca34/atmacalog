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
    id: 'arxiv-cs-se-ai',
    name: 'arXiv cs.SE & cs.CY',
    professionHint: 'software',
    type: 'atom',
    url: 'https://export.arxiv.org/api/query?search_query=(cat:cs.SE+OR+cat:cs.CY+OR+cat:cs.HC)+AND+(ti:AI+OR+ti:LLM+OR+ti:agent+OR+ti:clinical+OR+ti:legal+OR+ti:design)&sortBy=submittedDate&sortOrder=descending&max_results=12',
  },
  {
    id: 'pubmed-clinical-ai',
    name: 'PubMed Clinical AI Trials',
    professionHint: 'medicine',
    type: 'pubmed',
    url: 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=(%22artificial+intelligence%22%5BTitle%5D+OR+%22large+language+model%22%5BTitle%5D)+AND+(randomized%5BTitle/Abstract%5D+OR+trial%5BTitle/Abstract%5D+OR+cohort%5BTitle/Abstract%5D)&retmax=8&sort=pub+date&retmode=json',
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
    name: 'Hacker News (Primary Domains Only)',
    professionHint: 'software',
    type: 'hn-algolia',
    url: 'https://hn.algolia.com/api/v1/search_by_date?tags=story&numericFilters=points>80&hitsPerPage=40',
  },
];

/**
 * Trusted primary domains allowed when filtering community aggregators like Hacker News.
 */
export const TRUSTED_PRIMARY_DOMAINS = [
  'openai.com',
  'anthropic.com',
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
];

export const EDITORIAL_CHARTER = `
ATMACALOG EDITORIAL CHARTER (NON-NEGOTIABLE):
1. ZERO SLOP ("Paylaşmaya değer içerik yoksa paylaşma"):
   - NEVER publish rumors, Twitter/X drama, unverified leaks, "Top 10 AI tools" lists, generic vendor PR fluff, minor UI tweaks, or opinion blog posts without primary evidence.
   - ONLY publish developments backed by at least ONE verifiable primary source (peer-reviewed paper, official law/court ruling, randomized trial, official model release with concrete pricing/specs, or large institutional dataset) that materially changes how professionals work, bill, comply, or get hired.
   - If nothing in the current cycle meets this bar, REJECT ALL and publish NOTHING.

2. SHORT, PUNCHY SENTENCES:
   - Target 8–18 words per sentence. Hard ceiling: NEVER exceed 22 words in any sentence.
   - Split multi-clause sentences into two crisp standalone sentences.
   - Cut filler intros, throat-clearing, and redundant adjectives. State the exact fact, number, and consequence.
   - BANNED CLICHÉS (never use in any language): "game-changer", "delve into", "paradigm shift", "double-edged sword", "oyun değiştirici", "devrim niteliğinde", "sihirli değnek", "iki ucu keskin", "changer la donne", "révolutionnaire", "cambio de paradigma", "arma de doble filo", "Paradigmenwechsel", "zweischneidiges Schwert", "mudança de paradigma", "faca de dois gumes".

3. STRICT APA 7TH EDITION & REPORTING NORMS:
   - In-text citations MUST use APA 7th author-year format:
     * Single author: (Author, 2026)
     * Two authors: (Author & Author, 2026) [TR: (Author ve Author, 2026); ES: (Author y Author, 2026); PT: (Author e Author, 2026)]
     * Three or more authors: (FirstAuthor et al., 2026) [TR: (FirstAuthor ve ark., 2026)]
     * Organization first mention: Full Name (ABBR, 2026); later: (ABBR, 2026).
     * NEVER put raw "arXiv:XXXX" alone in parentheses without an author and publication year.
   - Reference entries in sources[].name MUST follow APA 7th structure:
     * Academic paper: "Author, A. A., & Author, B. B. (Year). Title in sentence case. Journal or Conference (arXiv/DOI)."
     * Institutional report / release: "Organization. (Year, Month Day). Title in sentence case."
     * Statute / regulation: "Act or Regulation Name, Citation (Year). Official Source."
   - EMPIRICAL ACCURACY: NEVER misstate a survey denominator. Separate self-report surveys from randomized trials and controlled experiments.
   - BIAS-FREE CLINICAL LANGUAGE (APA 7th, Ch. 5): Use respectful, person-first terminology for health and psychological conditions.
`.trim();

export const CANDIDATES_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    candidates: {
      type: 'array',
      description: '0 to 5 candidate field signals strictly grounded in provided primary items.',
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
          workflowShiftScore: { type: 'number', description: '0 to 3' },
          shareabilityScore: { type: 'number', description: '0 to 3' },
          rejectReason: { type: 'string' },
        },
        required: [
          'candidateIndex',
          'hasPrimarySource',
          'hasHardEvidence',
          'notDuplicateOrSlop',
          'worthPublishingNow',
          'workflowShiftScore',
          'shareabilityScore',
          'rejectReason',
        ],
      },
    },
  },
  required: ['evaluations'],
};
