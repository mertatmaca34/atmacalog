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

export const FOUR_STEP_LABELS = {
  tr: {
    step1: '1. Yanlış anlaşılan şey:',
    step2: '2. Asıl gerçek:',
    step3: '3. Ne yapmak zorundalar?',
    step4: '4. Kıssadan hisse:',
    tldrPrefix: 'Yani özetle:',
  },
  en: {
    step1: '1. What people get wrong:',
    step2: '2. The real story:',
    step3: '3. What they have to do:',
    step4: '4. The takeaway:',
    tldrPrefix: 'Bottom line:',
  },
  es: {
    step1: '1. Lo que se malinterpreta:',
    step2: '2. La realidad:',
    step3: '3. Qué tienen que hacer:',
    step4: '4. La conclusión:',
    tldrPrefix: 'En resumen:',
  },
  de: {
    step1: '1. Was falsch verstanden wird:',
    step2: '2. Was wirklich zählt:',
    step3: '3. Was jetzt zu tun ist:',
    step4: '4. Fazit:',
    tldrPrefix: 'Kurz gesagt:',
  },
  fr: {
    step1: '1. Le malentendu :',
    step2: '2. La réalité :',
    step3: '3. Ce qu’ils doivent faire :',
    step4: '4. Moralité :',
    tldrPrefix: 'En bref :',
  },
  pt: {
    step1: '1. O que estão entendendo errado:',
    step2: '2. A realidade:',
    step3: '3. O que precisam fazer:',
    step4: '4. Resumo da ópera:',
    tldrPrefix: 'Em resumo:',
  },
};

export const GOLD_STANDARD_TR_EXAMPLE = `
GOLD-STANDARD STYLE BENCHMARK (TURKISH — MATCH THIS EXACT CLARITY, DIRECTNESS, AND RHYTHM):
deepDive.analysis:
[
  "Avrupa Birliği'nin Yapay Zeka Yasası'nda şirketler büyük bir tongaya düşüyor.",
  "1. Yanlış anlaşılan şey: AB, 'yüksek riskli' yapay zekalarla ilgili kuralları Aralık 2027'ye erteledi. Şirketler de bunu duyunca 'oh, daha 1 yılımız var' deyip saldı.",
  "2. Asıl gerçek: Şeffaflık kuralları ([Madde 50](https://digital-strategy.ec.europa.eu/en/library/guidelines-implementation-transparency-obligations-certain-ai-systems-under-article-50-ai-act)) ertelenmedi, Ağustos 2026'dan beri zaten yürürlükte. Hatta eski sistemlere verilen geçiş süresi de 2 Aralık 2026'da bitiyor.",
  "3. Ne yapmak zorundalar? Uygulamanda chatbot, deepfake veya yapay zekayla üretilmiş metin/ses/görsel/video varsa, kullanıcıya 'bu AI ile üretildi' diye açıkça göstermek ve dosyanın/API'nin arkasına makinenin okuyabileceği bir etiket (metadata / [C2PA](https://c2pa.org/)) gömmek zorundasın.",
  "4. Kıssadan hisse: 'Bizim ürün yüksek riskli değil' demek kurtarmıyor, içinde herhangi bir üretken yapay zeka olan her şirket ciro üzerinden ceza yiyebilir. O yüzden şirket avukatlarının artık uzun uzun kanun özeti yazmayı bırakıp, yazılımcılarla yan yana oturarak 'API'ye ve arayüze bu AI etiketini gerçekten koyduk, işte kanıtı' diyecek teknik sistemi kurması gerekiyor."
]
mentalModel:
"Yani özetle: \\"Yasa ertelendi sanıp yatmayın, AI etiketleme zorunluluğu herkes için başlıyor; avukatlar yazılımcılarla oturup kodun/API'nin içine o etiketi koydursun yoksa ceza yersiniz.\\""
`.trim();

export const EDITORIAL_CHARTER = `
ATMACALOG EDITORIAL CHARTER (NON-NEGOTIABLE):

0. ZERO SLOP ("Paylaşmaya değer içerik yoksa paylaşma"):
   - NEVER publish rumors, Twitter/X drama, unverified leaks, "Top 10 AI tools" lists, generic vendor PR fluff, minor UI tweaks, or opinion blog posts without primary evidence.
   - ONLY publish developments backed by at least ONE verifiable primary source (peer-reviewed paper, official law/court ruling, randomized trial, official model release with concrete pricing/specs, or large institutional dataset) that materially changes how professionals work, bill, comply, or get hired.
   - If nothing in the current cycle meets this bar, REJECT ALL and publish NOTHING.

1. "EXPLAIN IT TO A FRIEND OVER COFFEE" FILTER (JARGON TRANSLATION):
   - NEVER leave official, legal, academic, or corporate jargon untranslated. Explain every fact the way you would tell a sharp colleague or software engineer sitting across from you over coffee.
   - TECHNICAL TERM RULE: Link technical or legal terms (e.g., [C2PA](https://c2pa.org/), [Article 50](https://...), [HUDOC](https://...)) inline using Markdown links on first mention when a verified URL exists — NEVER hide behind the term; immediately explain what it actually does in plain everyday words.
   - Example: NEVER write "produce auditable labeling compliance evidence" / "denetlenebilir etiketleme kanıtı üretmek". Write "build the technical system so you can prove you actually put the label into the API and UI" / "API'ye ve arayüze bu etiketi gerçekten koyduk, işte kanıtı diyecek teknik sistemi kurmak".

2. FIXED 4-STEP SKELETON (ZERO RAMBLING):
   - Every article's \`deepDive.analysis\` MUST be 5 crisp, tight elements (total ~140–230 words, zero academic fluff):
     * Element 0: 1 punchy hook sentence framing the concrete event or trap.
     * Element 1: "1. [Misconception / Event]" — what people assume or what just happened.
     * Element 2: "2. [The Real Story]" — the missed detail, hard date, real metric, or hidden catch.
     * Element 3: "3. [What They Have To Do]" — concrete action in code, clinic, courtroom, or daily workflow.
     * Element 4: "4. [Takeaway]" — concrete actors and real-world stakes.
   - \`mentalModel\` MUST be a single punchy, street-smart closing TL;DR in quotes starting with the localized summary opener (e.g. \`Yani özetle: "..."\` in TR, \`Bottom line: "..."\` in EN).

3. ANTI-AI-SLOP NEGATIVE CONSTRAINTS (STRICTLY BANNED):
   - BAN the dramatic "Not X, but Y" / "X değil, Y" contrast crutch (e.g. "Sözleşmede değil API'de", "Metin özetlemek değil, kanıt üretmek", "It's not about X, it's about Y"). Never stack contrastive clichés.
   - BAN stiff translated-English corporate phrasing (e.g. TR: "kritik bir yanılgı oluştu", "pratik koruma üretmiyor", "süreçleri dönüştürüyor", "önem arz ediyor", "denetime tabi", "oyun değiştirici", "devrim niteliğinde", "sihirli değnek", "iki ucu keskin"; EN: "game-changer", "delve into", "paradigm shift", "double-edged sword", "reshapes the landscape"; ES: "cambio de paradigma", "arma de doble filo"; DE: "Paradigmenwechsel", "zweischneidiges Schwert"; FR: "changer la donne", "révolutionnaire"; PT: "mudança de paradigma", "faca de dois gumes"). Use vivid, natural native verbs instead ("büyük bir tongaya düşüyor", "kurtarmıyor", "saldı", "ceza yersiniz").
   - BAN metronome rhythm: NEVER write every sentence the exact same length. Pair a fuller plain-language explanation with a short, punchy line.

4. CONCRETE ACTORS & CONCRETE CONSEQUENCES:
   - Replace abstract departments/institutions with real humans/roles:
     * "Şirket içi hukuk ekipleri" -> "avukatlar" (in-house lawyers)
     * "mühendislik birimi" -> "yazılımcılar" (engineers / devs)
     * "sağlık sistemleri" -> "doktorlar / hastane yöneticileri"
   - Replace abstract risks with concrete real-world stakes:
     * "ciro bazlı yaptırımlar" -> "ciro üzerinden ceza yiyebilir / ceza yersiniz"
     * "marj baskısı" -> "kâr marjınız bir gecede erir"

5. PRIMARY-SOURCE ACCURACY & APA 7TH REFERENCES:
   - Keep 100% factual accuracy: exact dates, exact sample sizes, exact prices, exact denominators (never misstate survey denominators).
   - Reference entries in \`sources[].name\` MUST still follow strict APA 7th format with \`(Year)\` or \`(Year, Month Day)\` so every claim stays auditable.
   - Use respectful, bias-free clinical terminology on health and psychology topics without sounding robotic.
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
