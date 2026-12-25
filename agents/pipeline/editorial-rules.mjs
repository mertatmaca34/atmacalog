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
    'Major multimodal video, audio/speech, and image model releases & APIs (Kling/Kuaishou, Runway, Black Forest Labs/FLUX, ElevenLabs, fal, Replicate, Ideogram, Hugging Face)',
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
    'Major video, image, and voice generation releases for creative production (Black Forest Labs/FLUX, Runway, Kling, ElevenLabs)',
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
  // ── SOFTWARE: AI Labs, Frameworks, Infra, Security & Open Models ──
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
    id: 'google-ai-blog',
    name: 'Google AI Official Blog',
    professionHint: 'software',
    type: 'rss',
    url: 'https://blog.google/technology/ai/rss/',
  },
  {
    id: 'google-devs',
    name: 'Google Developers Blog',
    professionHint: 'software',
    type: 'rss',
    topicFilter: true,
    url: 'https://developers.googleblog.com/feeds/posts/default',
  },
  {
    id: 'claude-articles',
    name: 'Anthropic Claude Blog',
    professionHint: 'software',
    type: 'claude-articles',
    url: 'https://claude.com/resources/articles',
  },
  {
    id: 'anthropic-sitemap',
    name: 'Anthropic News & Research',
    professionHint: 'software',
    type: 'anthropic-sitemap',
    url: 'https://www.anthropic.com/sitemap.xml',
  },
  {
    id: 'aa-leaderboard',
    name: 'Artificial Analysis Top Models Discovery',
    professionHint: 'software',
    type: 'aa-leaderboard',
    url: 'https://artificialanalysis.ai/leaderboards/models',
  },
  {
    id: 'hf-blog',
    name: 'Hugging Face Official Blog',
    professionHint: 'software',
    type: 'rss',
    url: 'https://huggingface.co/blog/feed.xml',
  },
  {
    id: 'hf-papers',
    name: 'Hugging Face Daily Papers',
    professionHint: 'software',
    type: 'hf-papers',
    url: 'https://huggingface.co/api/daily_papers?limit=25',
  },
  {
    id: 'hf-trending-models',
    name: 'Hugging Face Trending Open & Multimodal Models',
    professionHint: 'software',
    type: 'hf-models',
    url: 'https://huggingface.co/api/models?sort=trendingScore&direction=-1&limit=30',
  },
  {
    id: 'elevenlabs-rss',
    name: 'ElevenLabs Voice & Audio AI Blog',
    professionHint: 'software',
    type: 'rss',
    url: 'https://elevenlabs.io/blog/rss.xml',
  },
  {
    id: 'fal-blog-rss',
    name: 'fal.ai Multimodal Video & Image Inference Blog',
    professionHint: 'software',
    type: 'rss',
    url: 'https://blog.fal.ai/rss/',
  },
  {
    id: 'replicate-blog-rss',
    name: 'Replicate Video, Image & Audio Model Releases',
    professionHint: 'software',
    type: 'rss',
    topicFilter: true,
    url: 'https://replicate.com/blog/rss',
  },
  {
    id: 'runware-models',
    name: 'Runware Multimodal & Video/Image/Audio Model Releases',
    professionHint: 'software',
    type: 'runware-models',
    url: 'https://runware.ai/docs/models',
  },
  {
    id: 'nvidia-dev',
    name: 'NVIDIA Technical & CUDA Blog',
    professionHint: 'software',
    type: 'atom',
    topicFilter: true,
    url: 'https://developer.nvidia.com/blog/feed',
  },
  {
    id: 'cloudflare-blog',
    name: 'Cloudflare Engineering & AI Blog',
    professionHint: 'software',
    type: 'rss',
    topicFilter: true,
    url: 'https://blog.cloudflare.com/rss/',
  },
  {
    id: 'cisa-advisories',
    name: 'CISA Cybersecurity Advisories',
    professionHint: 'software',
    type: 'rss',
    url: 'https://www.cisa.gov/cybersecurity-advisories/all.xml',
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
    name: 'arXiv cs.SE Agents & Benchmarks',
    professionHint: 'software',
    type: 'atom',
    url: 'https://export.arxiv.org/api/query?search_query=(cat:cs.SE+OR+cat:cs.AI)+AND+(ti:AI+OR+ti:LLM+OR+ti:agent+OR+ti:benchmark+OR+ti:coding+OR+ti:security)&sortBy=submittedDate&sortOrder=descending&max_results=30',
  },
  {
    id: 'arxiv-cs-dc-infra',
    name: 'arXiv Inference, GPU & Serving Infra',
    professionHint: 'software',
    type: 'atom',
    url: 'https://export.arxiv.org/api/query?search_query=(cat:cs.DC+OR+cat:cs.LG+OR+cat:cs.SE)+AND+(ti:inference+OR+ti:CUDA+OR+ti:GPU+OR+ti:quantization+OR+ti:serving+OR+ti:compiler)&sortBy=submittedDate&sortOrder=descending&max_results=20',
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

  // ── MEDICINE: Clinical Trials, Hospital Workflow, Biotech & FDA ──
  {
    id: 'pubmed-clinical-ai',
    name: 'PubMed Clinical, Workflow & Biotech AI',
    professionHint: 'medicine',
    type: 'pubmed',
    url: 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=(%22artificial+intelligence%22%5BTitle%5D+OR+%22large+language+model%22%5BTitle%5D+OR+%22machine+learning%22%5BTitle%5D)+AND+(randomized%5BTitle/Abstract%5D+OR+trial%5BTitle/Abstract%5D+OR+cohort%5BTitle/Abstract%5D+OR+workflow%5BTitle/Abstract%5D+OR+diagnostic%5BTitle/Abstract%5D+OR+radiology%5BTitle/Abstract%5D+OR+pathology%5BTitle/Abstract%5D+OR+genomics%5BTitle/Abstract%5D)&retmax=25&sort=pub+date&retmode=json',
  },
  {
    id: 'nejm-ai',
    name: 'NEJM AI',
    professionHint: 'medicine',
    type: 'rss',
    url: 'https://ai.nejm.org/action/showFeed?type=etoc&feed=rss&jc=ai',
  },
  {
    id: 'lancet-digital',
    name: 'The Lancet Digital Health',
    professionHint: 'medicine',
    type: 'rss',
    url: 'https://www.thelancet.com/rssfeed/landig_online.xml',
  },
  {
    id: 'jama-rss',
    name: 'JAMA Network Open & Clinical AI',
    professionHint: 'medicine',
    type: 'rss',
    topicFilter: true,
    url: 'https://jamanetwork.com/rss/site_3/67.xml',
  },
  {
    id: 'fda-press',
    name: 'FDA Press Announcements',
    professionHint: 'medicine',
    type: 'rss',
    topicFilter: true,
    url: 'https://www.fda.gov/about-fda/contact-fda/stay-informed/rss-feeds/press-releases/rss.xml',
  },
  {
    id: 'statnews',
    name: 'STAT News Biotech & Health AI',
    professionHint: 'medicine',
    type: 'rss',
    topicFilter: true,
    url: 'https://www.statnews.com/feed/',
  },
  {
    id: 'medrxiv-api',
    name: 'medRxiv Clinical & Digital Health Preprints',
    professionHint: 'medicine',
    type: 'medrxiv',
    topicFilter: true,
    url: 'https://api.medrxiv.org/details/medrxiv',
  },
  {
    id: 'nature-ai',
    name: 'Nature Medicine',
    professionHint: 'medicine',
    type: 'rss',
    topicFilter: true,
    url: 'https://www.nature.com/nm.rss',
  },

  // ── LAW: AI Regulation, Privacy, Copyright & Enforcement ──
  {
    id: 'ec-digital-strategy',
    name: 'European Commission Digital Strategy',
    professionHint: 'law',
    type: 'rss',
    url: 'https://digital-strategy.ec.europa.eu/en/rss.xml',
  },
  {
    id: 'eu-ai-act',
    name: 'EU AI Act Observatory',
    professionHint: 'law',
    type: 'rss',
    url: 'https://artificialintelligenceact.eu/feed/',
  },
  {
    id: 'edpb-eu',
    name: 'European Data Protection Board (EDPB)',
    professionHint: 'law',
    type: 'rss',
    topicFilter: true,
    url: 'https://www.edpb.europa.eu/feed/news_en',
  },
  {
    id: 'ftc-press',
    name: 'US Federal Trade Commission (FTC)',
    professionHint: 'law',
    type: 'rss',
    topicFilter: true,
    url: 'https://www.ftc.gov/feeds/press-release.xml',
  },
  {
    id: 'fedreg-ai',
    name: 'US Federal Register (AI Rules & Orders)',
    professionHint: 'law',
    type: 'federalregister',
    url: 'https://www.federalregister.gov/api/v1/documents.json?conditions%5Bterm%5D=%22artificial+intelligence%22&per_page=15&order=newest',
  },
  {
    id: 'eff-rss',
    name: 'Electronic Frontier Foundation (EFF)',
    professionHint: 'law',
    type: 'rss',
    topicFilter: true,
    url: 'https://www.eff.org/rss/updates.xml',
  },
  {
    id: 'arxiv-cs-cy',
    name: 'arXiv Law, Privacy & Copyright',
    professionHint: 'law',
    type: 'atom',
    url: 'https://export.arxiv.org/api/query?search_query=cat:cs.CY+AND+(ti:AI+OR+ti:law+OR+ti:copyright+OR+ti:privacy+OR+ti:policy+OR+ti:regulation+OR+ti:governance)&sortBy=submittedDate&sortOrder=descending&max_results=20',
  },

  // ── DESIGN: Agent UX, UX Research, Systems, Multimodal & Accessibility ──
  {
    id: 'nngroup',
    name: 'Nielsen Norman Group (UX Research)',
    professionHint: 'design',
    type: 'rss',
    url: 'https://www.nngroup.com/feed/rss/',
  },
  {
    id: 'webaim-blog',
    name: 'WebAIM Accessibility Blog',
    professionHint: 'design',
    type: 'rss',
    url: 'https://webaim.org/blog/feed/',
  },
  {
    id: 'w3c-blog',
    name: 'W3C Standards & Accessibility Blog',
    professionHint: 'design',
    type: 'rss',
    topicFilter: true,
    url: 'https://www.w3.org/blog/feed/',
  },
  {
    id: 'smashing',
    name: 'Smashing Magazine (Design Systems & UI)',
    professionHint: 'design',
    type: 'rss',
    topicFilter: true,
    url: 'https://www.smashingmagazine.com/feed/',
  },
  {
    id: 'chrome-dev',
    name: 'Chrome Developers (Web AI & UI)',
    professionHint: 'design',
    type: 'rss',
    topicFilter: true,
    url: 'https://developer.chrome.com/static/blog/feed.xml',
  },
  {
    id: 'arxiv-cs-hc',
    name: 'arXiv cs.HC Human-AI Interaction & UX',
    professionHint: 'design',
    type: 'atom',
    url: 'https://export.arxiv.org/api/query?search_query=cat:cs.HC+AND+(ti:AI+OR+ti:LLM+OR+ti:agent+OR+ti:design+OR+ti:interface+OR+ti:accessibility+OR+ti:UI)&sortBy=submittedDate&sortOrder=descending&max_results=25',
  },
  {
    id: 'bfl-sitemap',
    name: 'Black Forest Labs (FLUX Image & Video)',
    professionHint: 'design',
    type: 'xml-sitemap',
    urlPattern: '^https://bfl\\.ai/(?:blog|research)/[a-z0-9-]+$',
    url: 'https://bfl.ai/sitemap.xml',
  },
  {
    id: 'runway-sitemap',
    name: 'Runway Video & World Models Research',
    professionHint: 'design',
    type: 'xml-sitemap',
    urlPattern: '^https://runway\\.com/(?:news|research)/(?!customers$|company-news$|safety$|research$|publications$|people$)[a-z0-9-]+$',
    url: 'https://runwayml.com/sitemap.xml',
  },
  {
    id: 'arxiv-cs-cv-mm',
    name: 'arXiv Video, Image & Audio Synthesis',
    professionHint: 'design',
    type: 'atom',
    url: 'https://export.arxiv.org/api/query?search_query=(cat:cs.CV+OR+cat:cs.SD+OR+cat:cs.MM)+AND+(ti:video+OR+ti:image+OR+ti:audio+OR+ti:speech+OR+ti:diffusion+OR+ti:multimodal+OR+ti:synthesis)&sortBy=submittedDate&sortOrder=descending&max_results=20',
  },

  // ── PSYCHOLOGY: Clinical Therapy, Cognition, Youth & Crisis ──
  {
    id: 'pubmed-psych-ai',
    name: 'PubMed Mental Health, Youth & Cognition AI',
    professionHint: 'psychology',
    type: 'pubmed',
    url: 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=(%22artificial+intelligence%22%5BTitle%5D+OR+%22large+language+model%22%5BTitle%5D+OR+%22chatbot%22%5BTitle%5D)+AND+(%22mental+health%22%5BTitle/Abstract%5D+OR+psychotherapy%5BTitle/Abstract%5D+OR+cognition%5BTitle/Abstract%5D+OR+adolescent%5BTitle/Abstract%5D+OR+depression%5BTitle/Abstract%5D)&retmax=20&sort=pub+date&retmode=json',
  },
  {
    id: 'nature-humbehav',
    name: 'Nature Human Behaviour',
    professionHint: 'psychology',
    type: 'rss',
    topicFilter: true,
    url: 'https://www.nature.com/nathumbehav.rss',
  },
  {
    id: 'aps-psych',
    name: 'Association for Psychological Science (APS)',
    professionHint: 'psychology',
    type: 'rss',
    topicFilter: true,
    url: 'https://www.psychologicalscience.org/feed',
  },
  {
    id: 'nimh-news',
    name: 'National Institute of Mental Health (NIMH)',
    professionHint: 'psychology',
    type: 'atom',
    topicFilter: true,
    url: 'https://www.nimh.nih.gov/site-info/index-rss.atom',
  },

  // ── STUDENT: Exams, Universities, Hiring & Early-Career Labor ──
  {
    id: 'mit-ai-news',
    name: 'MIT News AI & Education',
    professionHint: 'student',
    type: 'rss',
    topicFilter: true,
    url: 'https://news.mit.edu/rss/topic/artificial-intelligence2',
  },
  {
    id: 'insidehighered',
    name: 'Inside Higher Ed (AI & Universities)',
    professionHint: 'student',
    type: 'rss',
    topicFilter: true,
    url: 'https://www.insidehighered.com/rss.xml',
  },
  {
    id: 'hechinger',
    name: 'The Hechinger Report (Education Studies)',
    professionHint: 'student',
    type: 'rss',
    topicFilter: true,
    url: 'https://hechingerreport.org/feed/',
  },
  {
    id: 'arxiv-edu-labor',
    name: 'arXiv Education, Hiring & Labor Economics',
    professionHint: 'student',
    type: 'atom',
    url: 'https://export.arxiv.org/api/query?search_query=(cat:cs.CY+OR+cat:econ.GN)+AND+(ti:education+OR+ti:student+OR+ti:university+OR+ti:exam+OR+ti:labor+OR+ti:hiring+OR+ti:learning)&sortBy=submittedDate&sortOrder=descending&max_results=20',
  },
];

/**
 * Trusted primary domains allowed when filtering community aggregators like Hacker News.
 */
export const TRUSTED_PRIMARY_DOMAINS = [
  'openai.com',
  'chatgpt.com',
  'anthropic.com',
  'claude.com',
  'darioamodei.com',
  'blog.samaltman.com',
  'x.ai',
  'deepmind.google',
  'gemini.google.com',
  'aistudio.google.com',
  'developers.googleblog.com',
  'blog.google',
  'ai.meta.com',
  'about.fb.com',
  'llama.com',
  'mistral.ai',
  'cohere.com',
  'qwenlm.github.io',
  'qwen.ai',
  'alibabacloud.com',
  'deepseek.com',
  'moonshot.ai',
  'kimi.com',
  'platform.moonshot.ai',
  'z.ai',
  'zai.org',
  'stepfun.com',
  'stepfun.ai',
  'huggingface.co',
  'aws.amazon.com',
  'aboutamazon.com',
  'azure.microsoft.com',
  'microsoft.com',
  'blogs.microsoft.com',
  'cloudflare.com',
  'blog.cloudflare.com',
  'nvidia.com',
  'nvidianews.nvidia.com',
  'developer.nvidia.com',
  'apple.com',
  'machinelearning.apple.com',
  'cursor.com',
  'linear.app',
  'stripe.com',
  'perplexity.ai',
  'openrouter.ai',
  'github.blog',
  'github.com',
  'arxiv.org',
  'nejm.org',
  'ai.nejm.org',
  'jamanetwork.com',
  'pubmed.ncbi.nlm.nih.gov',
  'nature.com',
  'science.org',
  'cell.com',
  'bmj.com',
  'nih.gov',
  'who.int',
  'pnas.org',
  'aaas.org',
  'thelancet.com',
  'apa.org',
  'fda.gov',
  'ema.europa.eu',
  'eur-lex.europa.eu',
  'digital-strategy.ec.europa.eu',
  'commission.europa.eu',
  'echr.coe.int',
  'hudoc.echr.coe.int',
  'cisa.gov',
  'nist.gov',
  'whitehouse.gov',
  'justice.gov',
  'ftc.gov',
  'sec.gov',
  'supremecourt.gov',
  'gov.uk',
  'judiciary.uk',
  'ico.org.uk',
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
  'react.dev',
  'vuejs.org',
  'svelte.dev',
  'astro.build',
  'bun.com',
  'deno.com',
  'docker.com',
  'kubernetes.io',
  'tailwindcss.com',
  'pytorch.org',
  'artificialanalysis.ai',
  'minimax.io',
  'statnews.com',
  'medrxiv.org',
  'biorxiv.org',
  'edpb.europa.eu',
  'federalregister.gov',
  'eff.org',
  'artificialintelligenceact.eu',
  'nngroup.com',
  'w3.org',
  'webaim.org',
  'smashingmagazine.com',
  'developer.chrome.com',
  'psychologicalscience.org',
  'nimh.nih.gov',
  'mit.edu',
  'news.mit.edu',
  'insidehighered.com',
  'hechingerreport.org',
  'kling.ai',
  'klingai.com',
  'app.klingai.com',
  'kuaishou.com',
  'ir.kuaishou.com',
  'runwayml.com',
  'runway.com',
  'elevenlabs.io',
  'fal.ai',
  'blog.fal.ai',
  'replicate.com',
  'runware.ai',
  'bfl.ai',
  'lumalabs.ai',
  'suno.com',
  'ideogram.ai',
  'cartesia.ai',
  'deepgram.com',
  'assemblyai.com',
  'recraft.ai',
  'hailuoai.com',
  'midjourney.com',
];

export const GOLD_STANDARD_TR_EXAMPLE = `
GOLD-STANDARD STYLE BENCHMARK (TURKISH — CRISP MORNING BRIEF / SABAH ÖZETİ VOICE, ZERO BLOAT):

Example A (Policy / General):
title:
"Beyaz Saray'da yapay zeka zirvesi: Kritik altyapı ve siber güvenlik masada"
subtitle:
"Trump ve Vance, teknoloji ve altyapı yöneticileriyle yapay zeka sistemlerinin siber tehditlere karşı korunmasını görüştü."
fieldPulse.summary:
[
  "ABD Başkanı Donald Trump ve Başkan Yardımcısı JD Vance, önde gelen teknoloji ve kritik altyapı şirketlerinin yöneticileriyle [Beyaz Saray zirvesinde](https://www.whitehouse.gov/) bir araya gelerek yapay zeka sistemlerinin siber saldırılara karşı nasıl korunacağını değerlendirdi.",
  "Görüşmede enerji, finans ve bulut ağlarına bağlı otonom ajanların yetkisiz erişim risklerine karşı ortak güvenlik protokolleri ve denetim beklentileri öne çıktı."
]
deepDive.analysis:
[
  "Yapay zeka modelleri artık yalnızca metin üretmiyor, doğrudan kurumsal sunuculara ve kritik altyapı ağlarına bağlanıyor. Bu da tek bir yetki açığının finans veya enerji sistemlerinde zincirleme etki doğurması anlamına geliyor.",
  "Hükümet ile teknoloji şirketleri arasındaki bu toplantı, özdenetim döneminin yerini bağlayıcı siber güvenlik standartlarına bıraktığını gösteriyor. Kurumsal ekiplerin ajan erişim izinlerini ve denetim kayıtlarını şimdiden daraltması gerekecek."
]
mentalModel:
"Otonom ajanlar kritik sistemlere bağlandıkça güvenlik standartları şirket içi tercih olmaktan çıkıp zorunluluğa dönüşüyor."

Example B (Technical / Research Benchmark — plain-language context first, Turkish sentence case, proper apostrophes):
title:
"WebsiteBench: Yapay zeka ajanları tekil sayfaları kurabiliyor, etkileşimli akışlarda zorlanıyor"
subtitle:
"Kaynak koda bakmadan tarayıcıdan 70 siteyi yeniden kurmaya çalışan sekiz model, testlerin çoğunda genel başarıda düşük kaldı."
fieldPulse.summary:
[
  "[WebsiteBench](https://arxiv.org/abs/2612.39766v1) araştırmacıları, sekiz gelişmiş kodlama ajanına kaynak kod vermeden yalnızca tarayıcıda 16 saat gezip 70 web uygulamasını baştan kurma görevi verdi ve çıktıları 46.916 gizli testle ölçtü.",
  "En başarılı model olan Claude Opus 5.5 tekil sayfaların %71,2'sini doğru oluşturdu, ancak oturum ve veri kaydı gerektiren çok adımlı işlemlerde başarı %21,8'de kaldı; genel puanlar %7,3 ile %26,1 aralığındaydı."
]
mentalModel:
"Kodlama ajanları sayfa tasarımını iyi kopyalıyor ama çok adımlı işlemlerde ve veri kaydında çoğunlukla takılıyor."
`.trim();

export const EDITORIAL_CHARTER = `
ATMACALOG EDITORIAL CHARTER (NON-NEGOTIABLE):

0. ZERO SLOP ("Paylaşmaya değer içerik yoksa paylaşma"):
   - NEVER publish rumors, Twitter/X drama, unverified leaks, "Top 10 AI tools" lists, generic vendor PR fluff, minor UI tweaks, or opinion blog posts without primary evidence.
   - ONLY publish developments backed by at least ONE verifiable primary source (peer-reviewed paper, official law/court ruling, randomized trial, official model release with concrete pricing/specs, or large institutional dataset) that materially changes how professionals work, bill, comply, or get hired.
   - If nothing in the current cycle meets this bar, REJECT ALL and publish NOTHING.

1. CRISP MORNING-BRIEF VOICE ("SABAH ÖZETİ" — CLEAR, DIRECT, ZERO BLOAT):
   - Explain what happened the way a sharp executive morning summary tells a busy friend: crisp, clear, direct, zero metric soup and zero overwhelming walls of text.
   - CLEAN HEADLINES: Keep \`title\` readable (~8-13 words) without cramming 4 slash-separated specs into it, and keep \`subtitle\` as ONE clean, effortless sentence (~14-24 words).
   - BREEZY ÖZET (\`fieldPulse.summary\`): Write EXACTLY 2 short, clean bullet paragraphs (~20-38 words each). Bullet 1 = what happened (who, what, when + primary link). Bullet 2 = why it matters in plain words. Do NOT dump 6 micro-metrics in parentheses; for AI model launches, let the \`verdict\` benchmark table display the detailed comparisons cleanly.
   - STRICTLY BAN robotic numbered template headers or formulaic section labels inside paragraphs (NEVER write "1. Yanlış anlaşılan şey:", "2. Asıl gerçek:", "3. Ne yapmak zorundalar?", "4. Kıssadan hisse:", "1. What people get wrong:", "2. The real story:", "3. What they have to do:", "4. The takeaway:", or "Yani özetle:" boilerplate).
   - CRISP DERİN ANALİZ (\`deepDive.analysis\`): Write 2 to 3 tight, natural human paragraphs (~75-125 words total) that add real context beyond the summary without repeating numbers already shown in \`shift\` or \`verdict\`.
   - SHORT TAKEAWAY (\`mentalModel\`): MUST be ONE truly short, clean, direct sentence (~10-18 words, max 150 chars) with NO boilerplate prefix ("Yani özetle:", "Bottom line:"), NO slangy lecturing, and NO semicolon-crammed double sentences.
   - TECHNICAL TERM LINKING (SELECTIVE): Put verified Markdown links \`[Term](https://...)\` ONLY on 1-2 genuinely unfamiliar key terms or the primary announcement in \`fieldPulse.summary\` and \`deepDive.analysis\`, explaining unfamiliar terms in plain words right beside them.

1B. NATIVE EDITORIAL TRANSCREATION (ÇEVİRİ DEĞİL, YENİDEN YAZIM):
   - NEVER translate English headlines or sentences word-for-word. Forget the English sentence structure completely and rewrite the facts natively as a seasoned editor in that language would explain them to a reader over morning coffee.
   - TURKISH HEADLINES & CASE: Use natural Turkish sentence case (only the first word, proper nouns, and abbreviations capitalized — e.g. \`"WebsiteBench: Yapay zeka ajanları tekil sayfaları kurabiliyor, etkileşimli akışlarda zorlanıyor"\`). NEVER mirror English Title-Case paper headlines like \`"... Öncü Ajanların Sayfaların Yüzde 71ini Geçip Durumlu Akışların Yüzde 89,7sinde Kaldığını Gösterdi"\`, \`"55 yazarlı ekip ..."\`, or \`"694 Kişilik Çalışma ... Gösterdi"\`.
   - PLAIN-LANGUAGE OPENING FIRST: In \`fieldPulse.summary[0]\`, explain what the study/product/ruling actually DID in plain everyday words BEFORE citing percentages or sample sizes. Never start with author headcounts ("55 yazarlı ekip") or dry jargon.
   - TURKISH CALQUE BLOCKLIST (BAD -> GOOD):
     * \`öncü ajan\` / \`öncü model\` -> \`gelişmiş kodlama ajanı\` / \`yeni nesil model\`
     * \`durumlu akış\` / \`durumlu web akışı\` -> \`çok adımlı etkileşimli akış\` / \`oturum ve veri kaydı gerektiren işlemler\`
     * \`tam yığın\` -> \`uçtan uca web uygulaması\` / \`ön yüz ve arka yüz birlikte\`
     * \`sayfaları geçmek\` -> \`tekil sayfaları doğru oluşturmak\`
     * \`tartışma kopması\` -> \`tartışmanın sertleşmesi\` / \`raydan çıkması\`
     * \`maruziyetli meslek\` -> \`yapay zekadan etkilenen meslek\`
     * \`kara kutu tersine mühendislik\` -> \`kaynak koda bakmadan dışarıdan gözlemle yeniden kurma\`
   - STRICT TURKISH APOSTROPHES (TDK): ALWAYS put an apostrophe before suffixes attached to numbers, percentages, years, version labels, and proper nouns: \`%71'ini\`, \`%89,7'sinde\`, \`%21,8'de\`, \`2026'da\`, \`v2'yi\`, \`Claude'u\`, \`Grok 4.6'ya\`. Never write \`71ini\`, \`%89,7sinde\`, \`%78i\`, \`2026da\`, or \`v2yi\`.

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
     * \`verdict.comparisons\`: 3 to 5 crisp Excel-cell rows (\`{ metric, candidate, baseline }\`). Keep EVERY cell terse and formal (2 to 6 words or exact numeric figures—NEVER write full prose sentences or parentheses explanations inside cells). Compare standardized metrics (AA Intelligence Index v5, AA Decision Index, AA Video/Image/Voice Elo, SWE-bench / Terminal-Bench, latency, context window, pricing). Never invent missing numbers.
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
