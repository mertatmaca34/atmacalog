import type { Lang, SignalProfession } from '../i18n/ui';

export type InterestCategoryId = SignalProfession;

export type SubInterestId =
  | 'software:models'
  | 'software:agents'
  | 'software:security'
  | 'software:infra'
  | 'software:open'
  | 'medicine:clinical'
  | 'medicine:biotech'
  | 'medicine:devices'
  | 'medicine:policy'
  | 'medicine:workflow'
  | 'law:ai_laws'
  | 'law:copyright'
  | 'law:courts'
  | 'law:privacy'
  | 'law:security_export'
  | 'design:ux_research'
  | 'design:systems'
  | 'design:accessibility'
  | 'design:agent_ux'
  | 'design:multimodal'
  | 'psychology:therapy'
  | 'psychology:youth'
  | 'psychology:crisis'
  | 'psychology:cognition'
  | 'psychology:society'
  | 'student:exams'
  | 'student:universities'
  | 'student:tools'
  | 'student:hiring'
  | 'student:early_career';

export type InterestSelectionId = InterestCategoryId | SubInterestId;

export interface SubInterestMeta {
  id: SubInterestId;
  parent: InterestCategoryId;
  labels: Record<Lang, string>;
}

export interface InterestCategoryMeta {
  id: InterestCategoryId;
  labels: Record<Lang, string>;
  subInterests: SubInterestMeta[];
}

export const INTEREST_STORAGE_KEY = 'atmacalog-interests-v1';

export const INTEREST_CATEGORIES: InterestCategoryMeta[] = [
  {
    id: 'software',
    labels: {
      en: 'Software & AI',
      es: 'Software e IA',
      de: 'Software & KI',
      fr: 'Logiciel & IA',
      pt: 'Software e IA',
      tr: 'Yazılım & AI',
    },
    subInterests: [
      {
        id: 'software:models',
        parent: 'software',
        labels: {
          en: 'Models & Benchmarks',
          es: 'Modelos y Benchmarks',
          de: 'Modelle & Benchmarks',
          fr: 'Modèles & Benchmarks',
          pt: 'Modelos e Benchmarks',
          tr: 'Modeller & Benchmark',
        },
      },
      {
        id: 'software:agents',
        parent: 'software',
        labels: {
          en: 'Coding Agents & IDE',
          es: 'Agentes y Entornos IDE',
          de: 'Coding-Agenten & IDE',
          fr: 'Agents de Code & IDE',
          pt: 'Agentes e IDEs',
          tr: 'Kodlama Ajanları & IDE',
        },
      },
      {
        id: 'software:security',
        parent: 'software',
        labels: {
          en: 'Security & Cyber Defense',
          es: 'Seguridad y Ciberdefensa',
          de: 'Sicherheit & Cyberabwehr',
          fr: 'Sécurité & Cyberdéfense',
          pt: 'Segurança e Ciberdefesa',
          tr: 'Güvenlik & Siber Savunma',
        },
      },
      {
        id: 'software:infra',
        parent: 'software',
        labels: {
          en: 'Infra, Inference & Chips',
          es: 'Infraestructura e Inferencia',
          de: 'Infra, Inferenz & Chips',
          fr: 'Infra, Inférence & Puces',
          pt: 'Infra, Inferência e Chips',
          tr: 'Altyapı, Performans & Donanım',
        },
      },
      {
        id: 'software:open',
        parent: 'software',
        labels: {
          en: 'Open Source, Web & Math',
          es: 'Código Abierto, Web y Ciencia',
          de: 'Open Source, Web & Forschung',
          fr: 'Open Source, Web & Science',
          pt: 'Open Source, Web e Ciência',
          tr: 'Açık Kaynak, Web & Bilim',
        },
      },
    ],
  },
  {
    id: 'medicine',
    labels: {
      en: 'Medicine & Health',
      es: 'Medicina y Salud',
      de: 'Medizin & Gesundheit',
      fr: 'Médecine & Santé',
      pt: 'Medicina e Saúde',
      tr: 'Tıp & Sağlık',
    },
    subInterests: [
      {
        id: 'medicine:clinical',
        parent: 'medicine',
        labels: {
          en: 'Clinical Care & Triage',
          es: 'Diagnóstico Clínico y Triaje',
          de: 'Klinik, Diagnose & Triage',
          fr: 'Diagnostic Clinique & Tri',
          pt: 'Diagnóstico Clínico e Triagem',
          tr: 'Klinik Tanı & Triyaj',
        },
      },
      {
        id: 'medicine:biotech',
        parent: 'medicine',
        labels: {
          en: 'Biotech & Genomics',
          es: 'Biotecnología y Genómica',
          de: 'Biotech & Genomik',
          fr: 'Biotech & Génomique',
          pt: 'Biotecnologia e Genômica',
          tr: 'Biyoteknoloji & Genomik',
        },
      },
      {
        id: 'medicine:devices',
        parent: 'medicine',
        labels: {
          en: 'Devices, Imaging & Implants',
          es: 'Dispositivos e Imagen Médica',
          de: 'Geräte, Bildgebung & Implantate',
          fr: 'Dispositifs & Imagerie',
          pt: 'Dispositivos e Imagem Médica',
          tr: 'Cihazlar, İmplant & Görüntüleme',
        },
      },
      {
        id: 'medicine:policy',
        parent: 'medicine',
        labels: {
          en: 'FDA, NICE & Approvals',
          es: 'FDA, NICE y Aprobaciones',
          de: 'FDA, NICE & Zulassungen',
          fr: 'FDA, NICE & Agréments',
          pt: 'FDA, NICE e Aprovações',
          tr: 'FDA, NICE & Sağlık Onayları',
        },
      },
      {
        id: 'medicine:workflow',
        parent: 'medicine',
        labels: {
          en: 'AI Scribes & Physician Flow',
          es: 'Flujo Médico y Escribas IA',
          de: 'Arzt-Workflow & KI-Dokumentation',
          fr: 'Flux Médical & Assistants IA',
          pt: 'Fluxo Médico e Escribas IA',
          tr: 'Hekim İş Akışı & AI Asistanlar',
        },
      },
    ],
  },
  {
    id: 'law',
    labels: {
      en: 'Law & Policy',
      es: 'Derecho y Regulación',
      de: 'Recht & Regulierung',
      fr: 'Droit & Régulation',
      pt: 'Direito e Regulação',
      tr: 'Hukuk & Regülasyon',
    },
    subInterests: [
      {
        id: 'law:ai_laws',
        parent: 'law',
        labels: {
          en: 'AI Acts & Compliance',
          es: 'Leyes de IA y Cumplimiento',
          de: 'KI-Gesetze & Compliance',
          fr: 'Lois IA & Conformité',
          pt: 'Leis de IA e Conformidade',
          tr: 'AI Yasaları & Uyum',
        },
      },
      {
        id: 'law:copyright',
        parent: 'law',
        labels: {
          en: 'Copyright & Training Data',
          es: 'Copyright y Datos de Entrenamiento',
          de: 'Urheberrecht & Trainingsdaten',
          fr: 'Droit d’Auteur & Données',
          pt: 'Direitos Autorais e Treinamento',
          tr: 'Telif Hakları & Eğitim Verisi',
        },
      },
      {
        id: 'law:courts',
        parent: 'law',
        labels: {
          en: 'Courts, Sanctions & Ethics',
          es: 'Tribunales, Sanciones y Ética',
          de: 'Gerichte, Sanktionen & Ethik',
          fr: 'Tribunaux, Sanctions & Éthique',
          pt: 'Tribunais, Sanções e Ética',
          tr: 'Mahkemeler & Avukatlık Etiği',
        },
      },
      {
        id: 'law:privacy',
        parent: 'law',
        labels: {
          en: 'Privacy, Platforms & DSA',
          es: 'Privacidad, Plataformas y DSA',
          de: 'Datenschutz, Plattformen & DSA',
          fr: 'Vie Privée, Plateformes & DSA',
          pt: 'Privacidade, Plataformas e DSA',
          tr: 'Gizlilik, Platform & DSA',
        },
      },
      {
        id: 'law:security_export',
        parent: 'law',
        labels: {
          en: 'Cyber Law & Export Controls',
          es: 'Ciberley y Control de Exportación',
          de: 'Cyberrecht & Exportkontrollen',
          fr: 'Cyberdroit & Contrôles Export',
          pt: 'Ciberlei e Controle de Exportação',
          tr: 'Siber Hukuk & İhracat Kontrolü',
        },
      },
    ],
  },
  {
    id: 'design',
    labels: {
      en: 'Design & UX',
      es: 'Diseño y UX',
      de: 'Design & UX',
      fr: 'Design & UX',
      pt: 'Design e UX',
      tr: 'Tasarım & UX',
    },
    subInterests: [
      {
        id: 'design:ux_research',
        parent: 'design',
        labels: {
          en: 'UX Research & User Trust',
          es: 'Investigación UX y Confianza',
          de: 'UX-Forschung & Nutzervertrauen',
          fr: 'Recherche UX & Confiance',
          pt: 'Pesquisa UX e Confiança',
          tr: 'UX Araştırma & Kullanıcı Güveni',
        },
      },
      {
        id: 'design:systems',
        parent: 'design',
        labels: {
          en: 'Design Systems & UI Gen',
          es: 'Sistemas de Diseño y UI',
          de: 'Design-Systeme & UI-Generierung',
          fr: 'Design Systems & Génération UI',
          pt: 'Design Systems e Geração de UI',
          tr: 'Tasarım Sistemleri & UI Üretimi',
        },
      },
      {
        id: 'design:accessibility',
        parent: 'design',
        labels: {
          en: 'Accessibility & WCAG',
          es: 'Accesibilidad y WCAG',
          de: 'Barrierefreiheit & WCAG',
          fr: 'Accessibilité & WCAG',
          pt: 'Acessibilidade e WCAG',
          tr: 'Erişilebilirlik & WCAG',
        },
      },
      {
        id: 'design:agent_ux',
        parent: 'design',
        labels: {
          en: 'Agent UI & Human Control',
          es: 'Interfaces de Agentes y Control',
          de: 'Agenten-UI & Kontrolle',
          fr: 'Interfaces Agents & Contrôle',
          pt: 'Interfaces de Agentes e Controle',
          tr: 'Ajan Arayüzleri & İnsan Kontrolü',
        },
      },
      {
        id: 'design:multimodal',
        parent: 'design',
        labels: {
          en: 'Visual, Voice & Multimodal',
          es: 'Visual, Voz y Multimodal',
          de: 'Visuell, Sprache & Multimodal',
          fr: 'Visuel, Voix & Multimodal',
          pt: 'Visual, Voz e Multimodal',
          tr: 'Görsel, Ses & Çok Modlu UX',
        },
      },
    ],
  },
  {
    id: 'psychology',
    labels: {
      en: 'Psychology & Behavior',
      es: 'Psicología y Conducta',
      de: 'Psychologie & Verhalten',
      fr: 'Psychologie & Comportement',
      pt: 'Psicologia e Comportamento',
      tr: 'Psikoloji & Davranış',
    },
    subInterests: [
      {
        id: 'psychology:therapy',
        parent: 'psychology',
        labels: {
          en: 'Therapy Bots & Clinical Safety',
          es: 'Bots Terapéuticos y Clínica',
          de: 'Therapie-Bots & Klinische Sicherheit',
          fr: 'Bots Thérapeutiques & Clinique',
          pt: 'Bots Terapêuticos e Clínica',
          tr: 'Terapi Botları & Klinik Güvenlik',
        },
      },
      {
        id: 'psychology:youth',
        parent: 'psychology',
        labels: {
          en: 'Youth, Loneliness & Habits',
          es: 'Jóvenes, Soledad y Hábitos',
          de: 'Jugend, Einsamkeit & Gewohnheiten',
          fr: 'Jeunesse, Solitude & Habitudes',
          pt: 'Jovens, Solidão e Hábitos',
          tr: 'Gençlik, Yalnızlık & Alışkanlık',
        },
      },
      {
        id: 'psychology:crisis',
        parent: 'psychology',
        labels: {
          en: 'Crisis, Suicide & Bias Risk',
          es: 'Crisis, Riesgo y Sesgos',
          de: 'Krise, Suizid & Bias-Risiko',
          fr: 'Crise, Risque & Biais',
          pt: 'Crise, Risco e Viés',
          tr: 'Kriz Müdahalesi & Güvenlik Riski',
        },
      },
      {
        id: 'psychology:cognition',
        parent: 'psychology',
        labels: {
          en: 'Cognition & Skill Confidence',
          es: 'Cognición y Confianza',
          de: 'Kognition & Kompetenzgefühl',
          fr: 'Cognition & Confiance en Soi',
          pt: 'Cognição e Confiança',
          tr: 'Biliş, Güven & Beceri Etkisi',
        },
      },
      {
        id: 'psychology:society',
        parent: 'psychology',
        labels: {
          en: 'Public Attitudes & Surveys',
          es: 'Encuestas y Sociedad',
          de: 'Gesellschaft & Umfragen',
          fr: 'Enquêtes & Société',
          pt: 'Pesquisas e Sociedade',
          tr: 'Toplumsal Etki & Büyük Anketler',
        },
      },
    ],
  },
  {
    id: 'student',
    labels: {
      en: 'Education & Career',
      es: 'Educación y Carrera',
      de: 'Bildung & Karriere',
      fr: 'Éducation & Carrière',
      pt: 'Educação e Carreira',
      tr: 'Eğitim & Kariyer',
    },
    subInterests: [
      {
        id: 'student:exams',
        parent: 'student',
        labels: {
          en: 'Exams, Grading & Essays',
          es: 'Exámenes, Evaluación y Ensayos',
          de: 'Prüfungen & Bewertung',
          fr: 'Examens & Évaluation',
          pt: 'Provas, Correção e Redação',
          tr: 'Sınavlar, Ödevler & Ölçme',
        },
      },
      {
        id: 'student:universities',
        parent: 'student',
        labels: {
          en: 'Universities, Faculty & PhDs',
          es: 'Universidades, Docentes e I+D',
          de: 'Hochschulen, Lehre & Forschung',
          fr: 'Universités, Enseignants & Thèses',
          pt: 'Universidades, Docentes e Pesquisa',
          tr: 'Üniversite, Akademi & Araştırma',
        },
      },
      {
        id: 'student:tools',
        parent: 'student',
        labels: {
          en: 'AI Tutors & Study Tools',
          es: 'Tutores IA y Aprendizaje',
          de: 'KI-Tutoren & Lerntools',
          fr: 'Tuteurs IA & Outils d’Étude',
          pt: 'Tutores IA e Estudo',
          tr: 'AI Ders Asistanları & Öğrenme',
        },
      },
      {
        id: 'student:hiring',
        parent: 'student',
        labels: {
          en: 'Hiring AI, Résumés & Bias',
          es: 'Contratación IA, CV y Sesgos',
          de: 'KI-Recruiting, Lebensläufe & Bias',
          fr: 'Recrutement IA, CV & Biais',
          pt: 'Contratação IA, Currículos e Viés',
          tr: 'İşe Alım, CV & Ücret Farkları',
        },
      },
      {
        id: 'student:early_career',
        parent: 'student',
        labels: {
          en: 'Early Career & Job Market',
          es: 'Primer Empleo y Mercado Laboral',
          de: 'Berufseinstieg & Arbeitsmarkt',
          fr: 'Début de Carrière & Emploi',
          pt: 'Início de Carreira e Mercado',
          tr: 'Yeni Mezun & İş Piyasası',
        },
      },
    ],
  },
];

export const VALID_INTEREST_IDS = new Set<string>([
  ...INTEREST_CATEGORIES.map((c) => c.id),
  ...INTEREST_CATEGORIES.flatMap((c) => c.subInterests.map((s) => s.id)),
]);

export interface ClassifiableSignalFields {
  profession: SignalProfession;
  secondaryProfessions?: SignalProfession[];
  title: string;
  subtitle: string;
  sourcePlatforms?: string[];
}

function scoreSubTopics<T extends SubInterestId>(
  titleLower: string,
  restLower: string,
  specs: Array<{ id: T; re: RegExp }>,
  fallbackId?: T,
  minScore = 1
): T[] {
  let bestId: T | null = null;
  let bestScore = 0;

  for (const spec of specs) {
    const titleMatches = (titleLower.match(spec.re) ?? []).length;
    const restMatches = (restLower.match(spec.re) ?? []).length;
    const score = titleMatches * 3 + restMatches;
    if (score > bestScore) {
      bestScore = score;
      bestId = spec.id;
    }
  }

  if (bestId && bestScore >= minScore) return [bestId];
  return fallbackId ? [fallbackId] : [];
}

/**
 * Deterministically assigns the dominant sub-interest tag per profession from English
 * signal metadata so unrelated safety/security posts do not leak into model/agent feeds.
 */
export function classifySignalSubInterests(signal: ClassifiableSignalFields): SubInterestId[] {
  const titleLower = signal.title.toLowerCase();
  const restLower = `${signal.subtitle} ${(signal.sourcePlatforms ?? []).join(' ')}`.toLowerCase();
  const profs = new Set<SignalProfession>([
    signal.profession,
    ...(signal.secondaryProfessions ?? []),
  ]);
  const subs: SubInterestId[] = [];

  if (profs.has('software')) {
    const isPrimarySoftware = signal.profession === 'software';
    const isTechnicalDomain =
      isPrimarySoftware || signal.profession === 'design';
    const modelReleasePattern = isPrimarySoftware
      ? /\b(launches|launch|unveils|unveil|releases|release|ships|ship|pricing|context|moe|intelligence index|aa index|humaneval|arc-agi|paperbench|osworld|gpqa|aime|benchmark|benchmarks|reasoning model|frontier model|foundation model|open-weights|open-weight|api pricing|gpt-6|gpt-5|qwen[0-9]|deepseek|grok|glm-[0-9]|llama|kimi|ergo|fable|mythos|opus|sonnet|haiku|gemini [0-9]|gemini decision|nemotron|transcribe|nano banana|muse ember|muse wonder|minimax|step 5|mistral large|kling|pixverse|lyria|elevenlabs|flux)\b/g
      : /\b(intelligence index|frontier model|open-weights|open-weight|api pricing|video model|audio model|image model|nano banana|muse ember|kling [0-9]|pixverse|lyria|elevenlabs|flux [0-9])\b/g;
    const agentPattern = isPrimarySoftware
      ? /\b(agent|agents|agentic|coding|code review|copilot|cursor|windsurf|claude code|codex|devin|opencode|swe-bench|swe-cowork|terminal-bench|skill\.md|harness|ide|ides|pr|prs|commit|developer|developers|programming|mcp|reproboundary|subagent|duet|sdk|cli|workflow|workflows|pull request)\b/g
      : /\b(coding agent|coding agents|code agent|code agents|developer|developers|programming|swe-bench|terminal-bench|copilot|cursor|claude code|codex|skill\.md|ide|ides|code layers|figma-to-code|sdk|cli|mcp)\b/g;

    // Require clear software evidence when classifying secondaryProfessions; clinical/policy/psych studies never leak into Coding Agents.
    const minSecondaryScore = isPrimarySoftware ? 1 : isTechnicalDomain ? 3 : 6;

    subs.push(
      ...scoreSubTopics(
        titleLower,
        restLower,
        [
          {
            id: 'software:security',
            re: /\b(security|safety|cyber|cybersecurity|cve|ebpf|patch|patches|vulnerability|flaw|flaws|bug|bugs|exploit|exploited|jailbreak|containment|cheating|hazard|hazards|cryptograph|cryptographers|breach|timing|leak|zero-day|rce|ransom|malware|safeguard|safeguards|audit|auditing|deception|attack|attackers|defensive)\b/g,
          },
          {
            id: 'software:models',
            re: modelReleasePattern,
          },
          {
            id: 'software:infra',
            re: /\b(inference|gpu|gpus|cuda|vllm|kernel|kernels|latency|tok\/s|tokens\/sec|distillation|kv|cache|ssd|memory|infire|compiler|compilers|h200|chip|chips|ascend|cluster|prefill|sglang|rdma|throughput|parallel|tensor|quantization)\b/g,
          },
          {
            id: 'software:agents',
            re: agentPattern,
          },
          {
            id: 'software:open',
            re: /\b(open-source|open source|apache 2|mit license|rust|laravel|typescript|lean|wikipedia|quantum|grid|huggingface|hugging face|manuscripts|math|archive)\b/g,
          },
        ],
        isPrimarySoftware ? 'software:agents' : undefined,
        minSecondaryScore
      )
    );
  }

  if (profs.has('medicine')) {
    subs.push(
      ...scoreSubTopics(
        titleLower,
        restLower,
        [
          {
            id: 'medicine:biotech',
            re: /\b(protein|proteins|genome|genomics|alphafold|alphagenome|cellgemma|kinome|drug|drugs|biotech|tumor|tumors|car t|variant|variants|molecular|pharma)\b/g,
          },
          {
            id: 'medicine:devices',
            re: /\b(implant|implants|braingate|neuralink|device|devices|mri|ct|mammography|retinal|screening|skin cancer|app|apps|imaging|sensor|wearable|ultrasound)\b/g,
          },
          {
            id: 'medicine:policy',
            re: /\b(fda|nice|cms|medicare|mhra|clearance|approval|reimbursement|outcome|policy|guideline|envelope|privacy law|ab 1979)\b/g,
          },
          {
            id: 'medicine:workflow',
            re: /\b(scribe|scribes|ehr|consultation|clinician load|outpatient|discharge|previsit|minutes|revenue|ambient|workflow)\b/g,
          },
          {
            id: 'medicine:clinical',
            re: /\b(hospital|hospitals|clinic|clinical|patient|patients|trial|trials|rct|nejm|jama|lancet|triage|diagnosis|diagnostic|urgent care|cancer|coronary|autoimmune|renal|radiologist|radiologists)\b/g,
          },
        ],
        signal.profession === 'medicine' ? 'medicine:clinical' : undefined
      )
    );
  }

  if (profs.has('law')) {
    subs.push(
      ...scoreSubTopics(
        titleLower,
        restLower,
        [
          {
            id: 'law:copyright',
            re: /\b(copyright|bartz|fair use|gema|suno|cjeu|tdm|rag|book|books|author|music|register|thomson reuters|ross)\b/g,
          },
          {
            id: 'law:courts',
            re: /\b(court|courts|judge|judges|sanction|sanctions|hallucinated|citation|citations|echr|bia|suspension|ban|attorney|lawyer|bar|law firm|lawsuit|sue|privilege)\b/g,
          },
          {
            id: 'law:privacy',
            re: /\b(dsa|tiktok|meta|whatsapp|cma|privacy|gdpr|cookie|medical privacy|ab 1979|consumer protection|state ags)\b/g,
          },
          {
            id: 'law:security_export',
            re: /\b(bis|export|compute|license|nspm-19|nspm|white house|cyber|emergency|federal|national guard|remote access)\b/g,
          },
          {
            id: 'law:ai_laws',
            re: /\b(ai act|colorado|sandbox|compliance|doj|labeling|high-risk|statute|bill|directive|rule|rules|regulator|guidance)\b/g,
          },
        ],
        signal.profession === 'law' ? 'law:ai_laws' : undefined
      )
    );
  }

  if (profs.has('design')) {
    subs.push(
      ...scoreSubTopics(
        titleLower,
        restLower,
        [
          {
            id: 'design:accessibility',
            re: /\b(accessibility|wcag|screen-reader|screen reader|blind|a11y|contrast|landmark|landmarks|disability|cookie notice|cookie notices)\b/g,
          },
          {
            id: 'design:systems',
            re: /\b(figma|design system|svg|layout|layouts|creativity|completeness|frontend|prototype|nano banana|component|ui brief)\b/g,
          },
          {
            id: 'design:agent_ux',
            re: /\b(agent|agents|copilot|undo|control|preference picker|bounded ui|autonomy|interaction|steer|chat|chats|prompt|prompts|interface|interfaces)\b/g,
          },
          {
            id: 'design:multimodal',
            re: /\b(photo|photos|image|images|voice|video|canva|multimodal|visual|audio|3d|media|cora)\b/g,
          },
          {
            id: 'design:ux_research',
            re: /\b(ux|baymard|shopper|shoppers|survey|trust|dark pattern|dark-pattern|audit|human taste|usability|nngroup|persuasion)\b/g,
          },
        ],
        signal.profession === 'design' ? 'design:ux_research' : undefined
      )
    );
  }

  if (profs.has('psychology')) {
    subs.push(
      ...scoreSubTopics(
        titleLower,
        restLower,
        [
          {
            id: 'psychology:crisis',
            re: /\b(crisis|suicide|eating-disorder|distress|inpatient|safeguard|safeguards|depression|self-harm|stereotype|drops by)\b/g,
          },
          {
            id: 'psychology:therapy',
            re: /\b(therapy|cbt|therapist|psychiatrists|psychiatry|counseling|clinical|apa|phi|psychotherapy|mental health)\b/g,
          },
          {
            id: 'psychology:youth',
            re: /\b(teen|teens|minor|minors|youth|loneliness|companion|break|screen time|child|adolescent|18–24)\b/g,
          },
          {
            id: 'psychology:cognition',
            re: /\b(confidence|deliberate|cognitive|cognition|trust|dsm|personality|emotion|habit|habits|attitude|burden|autonomy)\b/g,
          },
          {
            id: 'psychology:society',
            re: /\b(490,074|interview|interviews|survey|countries|yougov|society|public|workers|people across)\b/g,
          },
        ],
        signal.profession === 'psychology' ? 'psychology:cognition' : undefined
      )
    );
  }

  if (profs.has('student')) {
    subs.push(
      ...scoreSubTopics(
        titleLower,
        restLower,
        [
          {
            id: 'student:exams',
            re: /\b(exam|exams|essay|essays|assessment|math|llm-proof|grading|homework|toefl|cumath|plagiarism|score)\b/g,
          },
          {
            id: 'student:hiring',
            re: /\b(résumé|résumés|resume|hiring|job applications|screener|salary|applicant|employer|monoculture|shortlisting|bias)\b/g,
          },
          {
            id: 'student:tools',
            re: /\b(tutor|tutors|student use|coding agent|simulation|medical students|learning|study|khanmigo|edtech|classroom)\b/g,
          },
          {
            id: 'student:universities',
            re: /\b(university|universities|faculty|aaup|mit|phd|iclr|peer review|dissertation|college|principal|principals|k-12|school|schools|teacher|teachers|breach)\b/g,
          },
          {
            id: 'student:early_career',
            re: /\b(entry-level|junior|grad|grads|dallas fed|workforce|burning glass|career|wage|earn|master|labor)\b/g,
          },
        ],
        signal.profession === 'student' ? 'student:early_career' : undefined
      )
    );
  }

  return subs;
}
