import type { Lang, SignalProfession } from '../i18n/ui';

export type InterestCategoryId = SignalProfession;

export type SubInterestId =
  | 'software:models'
  | 'software:agents'
  | 'software:security'
  | 'medicine:clinical'
  | 'medicine:pharma'
  | 'law:regulation'
  | 'law:courts'
  | 'design:ux'
  | 'design:interfaces'
  | 'psychology:therapy'
  | 'psychology:wellbeing'
  | 'student:education'
  | 'student:career';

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
          en: 'Coding Agents & Dev Tools',
          es: 'Agentes y Herramientas Dev',
          de: 'Coding-Agenten & Dev-Tools',
          fr: 'Agents de Code & Outils',
          pt: 'Agentes e Ferramentas Dev',
          tr: 'Kodlama Ajanları & Geliştirme',
        },
      },
      {
        id: 'software:security',
        parent: 'software',
        labels: {
          en: 'Security, Infra & Performance',
          es: 'Seguridad, Infra y Rendimiento',
          de: 'Sicherheit, Infra & Leistung',
          fr: 'Sécurité, Infra & Perf',
          pt: 'Segurança, Infra e Performance',
          tr: 'Güvenlik, Altyapı & Performans',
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
          en: 'Clinical Care & Hospitals',
          es: 'Práctica Clínica y Hospitales',
          de: 'Klinik & Patientenversorgung',
          fr: 'Soins Cliniques & Hôpitaux',
          pt: 'Prática Clínica e Hospitais',
          tr: 'Klinik Tanı & Hastane',
        },
      },
      {
        id: 'medicine:pharma',
        parent: 'medicine',
        labels: {
          en: 'Biotech, Devices & Clearances',
          es: 'Biotecnología y Aprobaciones',
          de: 'Biotech, Geräte & Zulassungen',
          fr: 'Biotech, Dispositifs & Agréments',
          pt: 'Biotecnologia e Aprovações',
          tr: 'Biyoteknoloji, Cihaz & Onaylar',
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
        id: 'law:regulation',
        parent: 'law',
        labels: {
          en: 'AI Laws & Compliance',
          es: 'Leyes de IA y Cumplimiento',
          de: 'KI-Gesetze & Compliance',
          fr: 'Lois IA & Conformité',
          pt: 'Leis de IA e Conformidade',
          tr: 'AI Yasaları & Uyum',
        },
      },
      {
        id: 'law:courts',
        parent: 'law',
        labels: {
          en: 'Courts, Copyright & Ethics',
          es: 'Tribunales, Copyright y Ética',
          de: 'Gerichte, Urheberrecht & Ethik',
          fr: 'Tribunaux, Droit d’Auteur & Éthique',
          pt: 'Tribunais, Copyright e Ética',
          tr: 'Mahkemeler, Telif & Etik',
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
        id: 'design:ux',
        parent: 'design',
        labels: {
          en: 'Product UX & Accessibility',
          es: 'UX de Producto y Accesibilidad',
          de: 'Produkt-UX & Barrierefreiheit',
          fr: 'UX Produit & Accessibilité',
          pt: 'UX de Produto e Acessibilidade',
          tr: 'Ürün Tasarımı & Erişilebilirlik',
        },
      },
      {
        id: 'design:interfaces',
        parent: 'design',
        labels: {
          en: 'Human-AI Interaction & UI',
          es: 'Interacción Humano-IA e Interfaces',
          de: 'Mensch-KI-Interaktion & UI',
          fr: 'Interaction Humain-IA & UI',
          pt: 'Interação Humano-IA e UI',
          tr: 'İnsan-AI Etkileşimi & Arayüz',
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
          es: 'Bots Terapéuticos y Seguridad',
          de: 'Therapie-Bots & Sicherheit',
          fr: 'Bots Thérapeutiques & Sécurité',
          pt: 'Bots Terapêuticos e Segurança',
          tr: 'Terapi Botları & Klinik Güvenlik',
        },
      },
      {
        id: 'psychology:wellbeing',
        parent: 'psychology',
        labels: {
          en: 'Cognition, Youth & Social Impact',
          es: 'Cognición, Jóvenes e Impacto',
          de: 'Kognition, Jugend & Gesellschaft',
          fr: 'Cognition, Jeunesse & Impact',
          pt: 'Cognição, Jovens e Impacto',
          tr: 'Biliş, Gençlik & Dijital Etki',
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
        id: 'student:education',
        parent: 'student',
        labels: {
          en: 'Universities, Exams & Learning',
          es: 'Universidad, Exámenes y Estudio',
          de: 'Hochschule, Prüfungen & Lernen',
          fr: 'Université, Examens & Études',
          pt: 'Universidade, Provas e Ensino',
          tr: 'Üniversite, Sınav & Öğrenme',
        },
      },
      {
        id: 'student:career',
        parent: 'student',
        labels: {
          en: 'Job Market & Early Career',
          es: 'Mercado Laboral y Carrera',
          de: 'Arbeitsmarkt & Berufseinstieg',
          fr: 'Marché du Travail & Carrière',
          pt: 'Mercado de Trabalho e Carreira',
          tr: 'İş Piyasası & Erken Kariyer',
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
 * Deterministically assigns sub-interest tags from signal metadata (preferring English fields
 * so every translation of the same signal receives identical sub-interest tags).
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
      /(launch|unveil|release|ship|announce|benchmark|context|moe|open-weight|gemini|gpt-|claude|qwen|deepseek|grok|glm-|llama|kimi|ergo|pricing|token|intelligence index|humaneval|arc-agi|math|reasoning model)/.test(
        txt
      )
    ) {
      subs.push('software:models');
    }
    if (
      /(agent|coding|code review|copilot|cursor|swe-|terminal-bench|skill|harness|ide|pr |prs|commit|developer|programming|github|rust|laravel|reproboundary|subagent|bash)/.test(
        txt
      )
    ) {
      subs.push('software:agents');
    }
    if (
      /(security|cyber|quantum|cve|ebpf|patch|vulnerability|exploit|jailbreak|distillation|inference|gpu|vllm|kernel|containment|cheating|hazard|audit|privacy|policy|compliance)/.test(
        txt
      )
    ) {
      subs.push('software:security');
    }
    if (!subs.some((x) => x.startsWith('software:'))) {
      subs.push('software:agents');
    }
  }

  if (profs.has('medicine')) {
    if (
      /(fda|nice|cms|medicare|clearance|drug|protein|genome|cellgemma|alphagenome|implant|braingate|neuralink|mammo|retinal|screening|mri|ct |cancer|skin|tumor|prescrib)/.test(
        txt
      )
    ) {
      subs.push('medicine:pharma');
    }
    if (
      /(hospital|clinic|patient|doctor|physician|clinician|ehr|trial|rct|nejm|jama|lancet|triage|scribe|discharge|diagnos|outpatient|urgent|visit|copd|autoimmune)/.test(
        txt
      )
    ) {
      subs.push('medicine:clinical');
    }
    if (!subs.some((x) => x.startsWith('medicine:'))) {
      subs.push('medicine:clinical');
    }
  }

  if (profs.has('law')) {
    if (
      /(court|judge|bar |attorney|lawyer|lawsuit|sue|copyright|fair use|bartz|thomson reuters|ross|gema|suno|sanction|ban|hallucinated citation|privilege|billing|arbitrat|civil justice|echr|cjeu)/.test(
        txt
      )
    ) {
      subs.push('law:courts');
    }
    if (
      /(eu |ai act|dsa|directive|regulation|rule|statute|bill|ab |sb |article 48|bis |export control|liability|act |compliance|regulator|privacy|audit|sandbox)/.test(
        txt
      )
    ) {
      subs.push('law:regulation');
    }
    if (!subs.some((x) => x.startsWith('law:'))) {
      subs.push('law:regulation');
    }
  }

  if (profs.has('design')) {
    if (
      /(ux|ui|figma|accessibility|wcag|visual|product|ecommerce|baymard|design|creativity|layout|shopping|dark pattern|prototype|frontend)/.test(
        txt
      )
    ) {
      subs.push('design:ux');
    }
    if (
      /(interface|chat|copilot|agent|control|undo|alignment|preference|human|trust|interaction|steer|prompt|voice|video|mobile|desktop)/.test(
        txt
      )
    ) {
      subs.push('design:interfaces');
    }
    if (!subs.some((x) => x.startsWith('design:'))) {
      subs.push('design:ux');
    }
  }

  if (profs.has('psychology')) {
    if (
      /(therapy|therapist|psychiatr|clinical|suicide|crisis|depression|eating-disorder|distress|mental health|inpatient|counsel|apa |psychotherap)/.test(
        txt
      )
    ) {
      subs.push('psychology:therapy');
    }
    if (
      /(loneliness|teen|minor|child|wellbeing|companion|social|habit|trust|emotion|internet use|human|attitude|break)/.test(
        txt
      )
    ) {
      subs.push('psychology:wellbeing');
    }
    if (!subs.some((x) => x.startsWith('psychology:'))) {
      subs.push('psychology:wellbeing');
    }
  }

  if (profs.has('student')) {
    if (
      /(university|college|student|exam|school|k-12|teacher|principal|undergrad|phd|dissertation|admission|khanmigo|education|math|study|homework|learning|faculty)/.test(
        txt
      )
    ) {
      subs.push('student:education');
    }
    if (
      /(job|hiring|wage|earn|grad|career|employer|workforce|linkedin|labor|junior|entry-level|applicant|skill|firm|worker|office)/.test(
        txt
      )
    ) {
      subs.push('student:career');
    }
    if (!subs.some((x) => x.startsWith('student:'))) {
      subs.push('student:career');
    }
  }

  return subs;
}
