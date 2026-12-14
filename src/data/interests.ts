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

/**
 * Deterministically assigns granular sub-interest tags from signal metadata
 * (preferring English fields so every translation shares identical sub-interest tags).
 */
export function classifySignalSubInterests(signal: ClassifiableSignalFields): SubInterestId[] {
  const txt = `${signal.title} ${signal.subtitle} ${(signal.sourcePlatforms ?? []).join(' ')}`.toLowerCase();
  const profs = new Set<SignalProfession>([
    signal.profession,
    ...(signal.secondaryProfessions ?? []),
  ]);
  const subs: SubInterestId[] = [];

  if (profs.has('software')) {
    if (
      /(\bergo\b|launch|unveil|release|ship|announce|benchmark|context|\bmoe\b|gemini|gpt-|claude|qwen|deepseek|grok|glm-|llama|kimi|pricing|intelligence index|humaneval|arc-agi|reasoning model|fable|mythos|opus)/.test(
        txt
      )
    ) {
      subs.push('software:models');
    }
    if (
      /(agent|coding|code review|copilot|cursor|swe-|terminal-bench|skill\.md|harness|\bide\b|\bides\b|\bpr\b|\bprs\b|commit|developer|programming|\bmcp\b|reproboundary|subagent|duet|codex)/.test(
        txt
      )
    ) {
      subs.push('software:agents');
    }
    if (
      /(security|cyber|cve|ebpf|patch|vulnerability|exploit|jailbreak|containment|cheating|hazard|audit|cryptograph|breach|timing|leak|zero-day|rce|ransom|malware)/.test(
        txt
      )
    ) {
      subs.push('software:security');
    }
    if (
      /(inference|gpu|cuda|vllm|kernel|latency|tok\/s|tokens\/sec|distillation|\bkv\b|cache|ssd|memory|infire|compiler|\bgo\b|chip|ascend|cluster|cost|optimization)/.test(
        txt
      )
    ) {
      subs.push('software:infra');
    }
    if (
      /(open-weight|open weight|open-source|open source|apache 2|mit license|github|rust|laravel|typescript|lean|math|wikipedia|quantum|grid|huggingface|hugging face)/.test(
        txt
      )
    ) {
      subs.push('software:open');
    }
    if (signal.profession === 'software' && !subs.some((x) => x.startsWith('software:'))) {
      subs.push('software:agents');
    }
  }

  if (profs.has('medicine')) {
    if (
      /(hospital|clinic|patient|trial|rct|nejm|jama|lancet|triage|diagnos|urgent|cancer|coronary|autoimmune|renal|radiolog|specialist|1,)/.test(
        txt
      )
    ) {
      subs.push('medicine:clinical');
    }
    if (
      /(protein|genome|alphafold|alphagenome|cellgemma|kinome|drug|biotech|tumor|car t|cell|variant|molecular|pharma)/.test(
        txt
      )
    ) {
      subs.push('medicine:biotech');
    }
    if (
      /(implant|braingate|neuralink|device|mri|ct |mammog|retinal|screening|skin|app|imaging|sensor|wearable|ultrasound)/.test(
        txt
      )
    ) {
      subs.push('medicine:devices');
    }
    if (
      /(fda|nice|cms|medicare|mhra|clearance|approval|reimburs|outcome|policy|guideline|envelope|pay |privacy law|ab 1979)/.test(
        txt
      )
    ) {
      subs.push('medicine:policy');
    }
    if (
      /(scribe|ehr|consultation|clinician load|outpatient|discharge|previsit|minutes|revenue|ambient|workflow|doctor|physician)/.test(
        txt
      )
    ) {
      subs.push('medicine:workflow');
    }
    if (signal.profession === 'medicine' && !subs.some((x) => x.startsWith('medicine:'))) {
      subs.push('medicine:clinical');
    }
  }

  if (profs.has('law')) {
    if (
      /(ai act|colorado|sandbox|compliance|doj|labeling|high-risk|statute|bill|directive|rule|regulator|audit|guidance)/.test(
        txt
      )
    ) {
      subs.push('law:ai_laws');
    }
    if (
      /(copyright|bartz|fair use|gema|suno|cj|cjeu|tdm|rag|book|author|music|register|thomson reuters|ross)/.test(
        txt
      )
    ) {
      subs.push('law:copyright');
    }
    if (
      /(court|judge|sanction|hallucinat|citation|echr|bia|suspension|ban|attorney|lawyer|bar |firm|lawsuit|sue|privilege)/.test(
        txt
      )
    ) {
      subs.push('law:courts');
    }
    if (
      /(dsa|tiktok|meta|whatsapp|cma|privacy|gdpr|cookie|medical privacy|ab 1979|consumer protection|state ag)/.test(
        txt
      )
    ) {
      subs.push('law:privacy');
    }
    if (
      /(bis|export|compute|license|nspm|white house|cyber|emergency|federal|national guard|remote access)/.test(
        txt
      )
    ) {
      subs.push('law:security_export');
    }
    if (signal.profession === 'law' && !subs.some((x) => x.startsWith('law:'))) {
      subs.push('law:ai_laws');
    }
  }

  if (profs.has('design')) {
    if (
      /(ux|baymard|shopper|survey|trust|dark pattern|audit|human taste|usability|nngroup|nn\/g|persuasion)/.test(
        txt
      )
    ) {
      subs.push('design:ux_research');
    }
    if (
      /(figma|design system|svg|layout|creativity|completeness|frontend|prototype|nano banana|component|ui brief)/.test(
        txt
      )
    ) {
      subs.push('design:systems');
    }
    if (
      /(accessibility|wcag|screen-reader|screen reader|blind|a11y|contrast|landmark|disability|cookie notice)/.test(
        txt
      )
    ) {
      subs.push('design:accessibility');
    }
    if (
      /(agent|copilot|undo|control|preference picker|bounded ui|autonomy|interaction|steer|chat|prompt|interface)/.test(
        txt
      )
    ) {
      subs.push('design:agent_ux');
    }
    if (
      /(photo|image|voice|video|canva|multimodal|visual|audio|3d|media|cora)/.test(
        txt
      )
    ) {
      subs.push('design:multimodal');
    }
    if (signal.profession === 'design' && !subs.some((x) => x.startsWith('design:'))) {
      subs.push('design:ux_research');
    }
  }

  if (profs.has('psychology')) {
    if (
      /(therapy|cbt|therapist|psychiatr|counsel|clinical|apa bar|phi|psychotherap|mental health)/.test(
        txt
      )
    ) {
      subs.push('psychology:therapy');
    }
    if (
      /(teen|minor|youth|loneliness|companion|break|screen time|child|adolescent|18–24|student)/.test(
        txt
      )
    ) {
      subs.push('psychology:youth');
    }
    if (
      /(crisis|suicide|eating-disorder|distress|inpatient|safeguard|depression|self-harm|stereotype|drops by)/.test(
        txt
      )
    ) {
      subs.push('psychology:crisis');
    }
    if (
      /(confidence|deliberate|cognit|trust|dsm|personality|emotion|habit|attitude|burden|autonomy)/.test(
        txt
      )
    ) {
      subs.push('psychology:cognition');
    }
    if (
      /(490,074|interview|survey|countries|apa launches|yougov|society|public|workers|people across)/.test(
        txt
      )
    ) {
      subs.push('psychology:society');
    }
    if (signal.profession === 'psychology' && !subs.some((x) => x.startsWith('psychology:'))) {
      subs.push('psychology:cognition');
    }
  }

  if (profs.has('student')) {
    if (
      /(exam|essay|assessment|math|llm-proof|grading|homework|toefl|cumath|test|plagiarism|score)/.test(
        txt
      )
    ) {
      subs.push('student:exams');
    }
    if (
      /(university|faculty|aaup|mit|phd|iclr|peer review|dissertation|college|principal|k-12|school|teacher|breach)/.test(
        txt
      )
    ) {
      subs.push('student:universities');
    }
    if (
      /(tutor|student use|coding agent|simulation|medical student|learning|study|khanmigo|edtech|classroom)/.test(
        txt
      )
    ) {
      subs.push('student:tools');
    }
    if (
      /(résumé|resume|hiring|job application|screener|salary|applicant|employer|monoculture|shortlist|bias)/.test(
        txt
      )
    ) {
      subs.push('student:hiring');
    }
    if (
      /(entry-level|junior|grad|dallas fed|workforce|burning glass|career|wage|earn|master|labor)/.test(
        txt
      )
    ) {
      subs.push('student:early_career');
    }
    if (signal.profession === 'student' && !subs.some((x) => x.startsWith('student:'))) {
      subs.push('student:early_career');
    }
  }

  return subs;
}
