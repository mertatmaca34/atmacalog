/**
 * AtmacaLog Editorial Charter, APA 7th Norms, Anti-Slop Rubric & JSON Schemas
 * Shared by all stages of the automated daily signal pipeline.
 */

export const PROFESSIONS = ['software', 'medicine', 'law', 'design', 'psychology', 'student'];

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

export const EDITORIAL_CHARTER = `
ATMACALOG EDITORIAL CHARTER (NON-NEGOTIABLE):
1. ZERO SLOP ("Otu boku paylaşma"):
   - NEVER publish rumors, Twitter/X drama, unverified leaks, "Top 10 AI tools" lists, generic vendor PR fluff, minor UI tweaks, or opinion blog posts without primary evidence.
   - ONLY publish developments backed by at least ONE verifiable primary source (peer-reviewed paper, official law/court ruling, randomized trial, official model release with concrete pricing/specs, or large institutional dataset) that materially changes how professionals work, bill, comply, or get hired.

2. SHORT, PUNCHY SENTENCES:
   - Target 8–18 words per sentence. Hard ceiling: NEVER exceed 22 words in any sentence.
   - Split multi-clause sentences into two crisp standalone sentences.
   - Cut filler intros, throat-clearing, and redundant adjectives. State the exact fact, number, and consequence.
   - BANNED CLICHÉS (never use): "game-changer", "delve into", "paradigm shift", "double-edged sword", "oyun değiştirici", "devrim niteliğinde", "sihirli değnek", "iki ucu keskin", "tartışma teorik olmaktan çıktı", "révolutionnaire", "changer la donne".

3. STRICT APA 7TH EDITION & REPORTING NORMS:
   - In-text citations MUST use APA 7th author-year format:
     * Single author: (Author, 2026)
     * Two authors: (Author & Author, 2026) [TR: (Author ve Author, 2026)]
     * Three or more authors: (FirstAuthor et al., 2026) [TR: (FirstAuthor ve ark., 2026)]
     * Organization first mention: Full Name (ABBR, 2026); later: (ABBR, 2026).
     * NEVER put raw "arXiv:XXXX" alone in parentheses without an author and publication year.
   - Reference entries in sources[].name MUST follow APA 7th structure:
     * Academic paper: "Author, A. A., & Author, B. B. (Year). Title in sentence case. Journal or Conference (arXiv/DOI)."
     * Institutional report / release: "Organization. (Year, Month Day). Title in sentence case."
     * Statute / regulation: "Act or Regulation Name, Citation (Year). Official Source."
   - EMPIRICAL ACCURACY: NEVER misstate a survey denominator (e.g., if 77% of psychologists reported client use, NEVER write "77% of clients"). Clearly separate self-report surveys from randomized trials and controlled experiments.
   - BIAS-FREE CLINICAL LANGUAGE (APA 7th, Ch. 5): Use respectful, person-first terminology for health and psychological conditions (e.g., "individuals with schizophrenia", never labeling people by diagnosis or flippant slang like "venting" / "dertleşme"). Respect professional ethics (informed consent, confidentiality, competence boundaries, crisis duty).
`.trim();

export const CANDIDATES_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    candidates: {
      type: 'array',
      description: '3 to 5 candidate field signals discovered via primary sources.',
      items: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          profession: { type: 'string', enum: PROFESSIONS },
          secondaryProfessions: { type: 'array', items: { type: 'string', enum: PROFESSIONS } },
          publishedDate: { type: 'string', description: 'YYYY-MM-DD' },
          primaryUrls: { type: 'array', items: { type: 'string' } },
          sourceOrganizations: { type: 'array', items: { type: 'string' } },
          authorsAndYear: { type: 'string', description: 'Verified authors or organization and publication year for APA citation.' },
          concreteNumbers: { type: 'string', description: 'Exact verifiable metrics, sample sizes, fines, prices, or deadlines.' },
          workflowShiftSummary: { type: 'string', description: 'Concrete X -> Y -> Z impact on daily professional practice.' },
          whyWorthSharing: { type: 'string', description: 'Why a skeptical senior practitioner would genuinely care.' },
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

export const SKEPTIC_FALLBACK_SCHEMA = {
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
          workflowShiftScore: { type: 'number', description: '0 to 3' },
          shareabilityScore: { type: 'number', description: '0 to 3' },
          rejectReason: { type: 'string' },
        },
        required: [
          'candidateIndex',
          'hasPrimarySource',
          'hasHardEvidence',
          'notDuplicateOrSlop',
          'workflowShiftScore',
          'shareabilityScore',
          'rejectReason',
        ],
      },
    },
  },
  required: ['evaluations'],
};

export const SIGNAL_JSON_SCHEMA = {
  type: 'object',
  properties: {
    translationKey: { type: 'string' },
    slug: { type: 'string', description: 'lowercase ASCII kebab-case slug only (a-z, 0-9, hyphens)' },
    editorId: {
      type: 'string',
      enum: ['mert-models', 'kaan-eng', 'kerem-law', 'selin-med', 'defne-design', 'ece-edu'],
    },
    readTimeMinutes: { type: 'integer' },
    profession: { type: 'string', enum: PROFESSIONS },
    secondaryProfessions: { type: 'array', items: { type: 'string', enum: PROFESSIONS } },
    signalStrength: { type: 'string', enum: ['high', 'emerging', 'structural'] },
    gundemTitle: { type: 'string', description: 'Lowercase concise sidebar headline, 6-85 chars' },
    title: { type: 'string', description: 'Crisp headline, 10-150 chars' },
    subtitle: { type: 'string', description: '1-2 short sentences (max 20 words each), 15-260 chars' },
    sourcePlatforms: { type: 'array', items: { type: 'string' } },
    shift: {
      type: 'object',
      properties: {
        trigger: {
          type: 'object',
          properties: { headline: { type: 'string' }, detail: { type: 'string' } },
          required: ['headline', 'detail'],
        },
        commoditized: {
          type: 'object',
          properties: { headline: { type: 'string' }, detail: { type: 'string' } },
          required: ['headline', 'detail'],
        },
        newValue: {
          type: 'object',
          properties: { headline: { type: 'string' }, detail: { type: 'string' } },
          required: ['headline', 'detail'],
        },
      },
      required: ['trigger', 'commoditized', 'newValue'],
    },
    fieldPulse: {
      type: 'object',
      properties: {
        summary: { type: 'array', items: { type: 'string' } },
        keyMetric: {
          type: 'object',
          properties: { value: { type: 'string' }, label: { type: 'string' } },
          required: ['value', 'label'],
        },
        whoFeelsItFirst: { type: 'string' },
      },
      required: ['summary', 'keyMetric', 'whoFeelsItFirst'],
    },
    deepDive: {
      type: 'object',
      properties: {
        analysis: { type: 'array', items: { type: 'string' } },
        actionItems: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              timeframe: { type: 'string' },
              title: { type: 'string' },
              detail: { type: 'string' },
            },
            required: ['timeframe', 'title', 'detail'],
          },
        },
        watchOut: { type: 'string' },
      },
      required: ['analysis', 'actionItems', 'watchOut'],
    },
    mentalModel: { type: 'string' },
    sources: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string', description: 'Strict APA 7th reference entry including (Year).' },
          type: { type: 'string' },
          url: { type: 'string' },
        },
        required: ['name', 'type', 'url'],
      },
    },
  },
  required: [
    'translationKey',
    'slug',
    'editorId',
    'readTimeMinutes',
    'profession',
    'secondaryProfessions',
    'signalStrength',
    'gundemTitle',
    'title',
    'subtitle',
    'sourcePlatforms',
    'shift',
    'fieldPulse',
    'deepDive',
    'mentalModel',
    'sources',
  ],
};

export const LOCALIZED_TRIPLET_SCHEMA = {
  type: 'object',
  properties: {
    tr: SIGNAL_JSON_SCHEMA,
    en: SIGNAL_JSON_SCHEMA,
    fr: SIGNAL_JSON_SCHEMA,
  },
  required: ['tr', 'en', 'fr'],
};
