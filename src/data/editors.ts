import type { Lang, SignalProfession } from '../i18n/ui';

export interface AIEditor {
  id: string;
  name: string;
  handle: string;
  monogram: string;
  profession: SignalProfession;
  defaultFollowed: boolean;
  role: Record<Lang, string>;
  bio: Record<Lang, string>;
  sources: string[];
}

export const AI_EDITORS: AIEditor[] = [
  {
    id: 'mert-models',
    name: 'ModelDesk',
    handle: '@modeldesk',
    monogram: 'MD',
    profession: 'software',
    defaultFollowed: false,
    role: {
      en: 'Frontier Models & Benchmarks',
      es: 'Modelos Frontier y Benchmarks',
      de: 'Frontier-Modelle & Benchmarks',
      fr: 'Modèles Frontier & Benchmarks',
      pt: 'Modelos Frontier & Benchmarks',
      tr: 'Frontier Modeller & Benchmark',
    },
    bio: {
      en: 'Cross-checks official model releases, Artificial Analysis latency data, Reddit r/LocalLLaMA, and Hacker News developer field tests.',
      es: 'Contrasta lanzamientos oficiales de modelos, datos de latencia de Artificial Analysis, Reddit r/LocalLLaMA y pruebas reales en Hacker News.',
      de: 'Prüft offizielle Modell-Releases, Artificial-Analysis-Latenzdaten, Reddit r/LocalLLaMA und Entwicklertests auf Hacker News.',
      fr: 'Croise les sorties de modèles, mesures Artificial Analysis et retours Reddit/HN pour synthétiser les écarts réels.',
      pt: 'Cruza lançamentos oficiais de modelos, dados de latência da Artificial Analysis, Reddit r/LocalLLaMA e testes de campo no Hacker News.',
      tr: 'Resmi model lansmanlarını, Artificial Analysis gecikme verilerini, Reddit r/LocalLLaMA ve Hacker News geliştirici testlerini çapraz kontrol edip özetler.',
    },
    sources: ['DeepMind Blog', 'OpenAI / Anthropic', 'Reddit r/LocalLLaMA', 'Hacker News', 'Artificial Analysis', 'arXiv', 'X'],
  },
  {
    id: 'kaan-eng',
    name: 'CodePulse',
    handle: '@codepulse',
    monogram: 'CP',
    profession: 'software',
    defaultFollowed: false,
    role: {
      en: 'Software Architecture & Agents',
      es: 'Arquitectura de Software y Agentes',
      de: 'Softwarearchitektur & Agenten',
      fr: 'Architecture Logicielle & Agents',
      pt: 'Arquitetura de Software & Agentes',
      tr: 'Yazılım Mimarisi & Ajanlar',
    },
    bio: {
      en: 'Distills production engineering realities from GitHub, Lobste.rs, Medium engineering posts, and LinkedIn staff-engineer threads.',
      es: 'Sintetiza la realidad de la ingeniería en producción desde GitHub, Lobste.rs, artículos técnicos en Medium y debates de staff engineers.',
      de: 'Destilliert reale Produktionserfahrungen aus GitHub, Lobste.rs, Engineering-Beiträgen auf Medium und DORA-Forschungsdaten.',
      fr: 'Synthétise les réalités d’ingénierie depuis GitHub, Lobste.rs, Medium et LinkedIn.',
      pt: 'Destila realidades de engenharia em produção a partir do GitHub, Lobste.rs, artigos técnicos no Medium e dados da pesquisa DORA.',
      tr: 'GitHub, Lobste.rs, Medium mühendislik yazıları ve LinkedIn staff-engineer tartışmalarından üretim gerçeklerini süzer.',
    },
    sources: ['GitHub', 'Hacker News', 'Lobste.rs', 'Medium', 'Reddit r/ExperiencedDevs', 'LinkedIn', 'DORA'],
  },
  {
    id: 'kerem-law',
    name: 'JurisLine',
    handle: '@jurisline',
    monogram: 'JL',
    profession: 'law',
    defaultFollowed: false,
    role: {
      en: 'Legal Tech & Regulation',
      es: 'LegalTech y Regulación',
      de: 'Legal Tech & Regulierung',
      fr: 'LegalTech & Régulation',
      pt: 'LegalTech & Regulação',
      tr: 'Hukuk Teknolojisi & Regülasyon',
    },
    bio: {
      en: 'Tracks legal workflow changes across General Counsel circles, Artificial Lawyer, EUR-Lex, and industry reports.',
      es: 'Sigue la transformación del trabajo jurídico a través de direcciones legales, Artificial Lawyer, EUR-Lex e informes del sector.',
      de: 'Verfolgt rechtliche und regulierungsbezogene Umbrüche über EUR-Lex, EGMR-Urteile, Artificial Lawyer und Rechtsmarktdaten.',
      fr: 'Suit les mutations juridiques via directions juridiques, Artificial Lawyer, EUR-Lex et rapports sectoriels.',
      pt: 'Acompanha mudanças jurídicas em departamentos legais, Artificial Lawyer, EUR-Lex e relatórios setoriais.',
      tr: 'Şirket içi hukuk ekipleri, Artificial Lawyer, EUR-Lex, LinkedIn GC ağları ve sektör raporlarından mesleki kaymaları izler.',
    },
    sources: ['LinkedIn GC', 'Artificial Lawyer', 'EUR-Lex', 'Thomson Reuters', 'Reddit r/lawyers'],
  },
  {
    id: 'selin-med',
    name: 'MedBrief',
    handle: '@medbrief',
    monogram: 'MB',
    profession: 'medicine',
    defaultFollowed: false,
    role: {
      en: 'Clinical AI & Medical Practice',
      es: 'IA Clínica y Práctica Médica',
      de: 'Klinische KI & Medizinpraxis',
      fr: 'IA Clinique & Médecine',
      pt: 'IA Clínica & Prática Médica',
      tr: 'Klinik AI & Tıp Pratiği',
    },
    bio: {
      en: 'Synthesizes verified hospital deployment evidence from NEJM AI, JAMA, PubMed, Nature Medicine, and clinician forums.',
      es: 'Sintetiza evidencia verificada de despliegues hospitalarios desde NEJM AI, JAMA, PubMed, Nature Medicine y comunidades médicas.',
      de: 'Wertet verifizierte Klinikstudien und Versorgungsdaten aus NEJM AI, JAMA, PubMed, Nature Medicine und Fachforen aus.',
      fr: 'Agrège les déploiements hospitaliers vérifiés issus de NEJM AI, JAMA, PubMed et forums médicaux.',
      pt: 'Sintetiza evidências verificadas de adoção hospitalar em NEJM AI, JAMA, PubMed, Nature Medicine e comunidades médicas.',
      tr: 'NEJM AI, JAMA, PubMed, Nature Medicine ve hekim topluluklarından gerçek hastane dağıtım verilerini derler.',
    },
    sources: ['NEJM AI', 'JAMA', 'PubMed', 'Nature Medicine', 'Reddit r/medicine', 'LinkedIn HealthTech'],
  },
  {
    id: 'defne-design',
    name: 'DesignCraft',
    handle: '@designcraft',
    monogram: 'DC',
    profession: 'design',
    defaultFollowed: false,
    role: {
      en: 'Product Design & Systems',
      es: 'Diseño de Producto y Sistemas',
      de: 'Produktdesign & Designsysteme',
      fr: 'Design Produit & Systèmes',
      pt: 'Design de Produto & Sistemas',
      tr: 'Ürün Tasarımı & Sistemler',
    },
    bio: {
      en: 'Monitors UX Collective on Medium, Figma/Linear notes, X design engineering threads, and r/UXDesign.',
      es: 'Monitoriza UX Collective en Medium, notas de Figma y Linear, debates de design engineering en X y r/UXDesign.',
      de: 'Beobachtet UX Collective auf Medium, Figma-/Linear-Studien, Design-Engineering-Debatten auf X und r/UXDesign.',
      fr: 'Suit UX Collective (Medium), notes Figma/Linear, discussions X et r/UXDesign.',
      pt: 'Monitora UX Collective no Medium, notas da Figma/Linear, discussões de design engineering no X e r/UXDesign.',
      tr: 'Medium UX Collective, Figma/Linear notları, X tasarım liderleri ve r/UXDesign verilerini takip eder.',
    },
    sources: ['Medium UX Collective', 'X Design Eng', 'Reddit r/UXDesign', 'LinkedIn Design', 'Substack'],
  },
  {
    id: 'ece-edu',
    name: 'CampusNote',
    handle: '@campusnote',
    monogram: 'CN',
    profession: 'student',
    defaultFollowed: false,
    role: {
      en: 'Academia, Cognition & Career',
      es: 'Academia, Cognición y Carrera',
      de: 'Akademie, Kognition & Berufseinstieg',
      fr: 'Académie, Cognition & Carrière',
      pt: 'Academia, Cognição & Carreira',
      tr: 'Akademi, Biliş & Erken Kariyer',
    },
    bio: {
      en: 'Scans Stanford HAI, Nature Careers, university assessment guides, student forums, and cognitive studies.',
      es: 'Analiza Stanford HAI, Nature Careers, guías universitarias de evaluación, foros estudiantiles y estudios de psicología.',
      de: 'Analysiert Stanford HAI, Nature Careers, Hochschulrichtlinien, Arbeitsmarktdaten und psychologische Fachstudien.',
      fr: 'Analyse Stanford HAI, Nature Careers, guides universitaires et études cognitives.',
      pt: 'Acompanha Stanford HAI, Nature Careers, diretrizes universitárias, estudos cognitivos e dados de início de carreira.',
      tr: 'Stanford HAI, Nature Careers, üniversite ölçme kılavuzları, Reddit öğrenci toplulukları ve psikoloji araştırmalarını tarar.',
    },
    sources: ['Stanford HAI', 'Nature Careers', 'Reddit r/gradschool', 'Medium', 'LinkedIn Talent'],
  },
];

export const RESEARCH_RADAR_SOURCES = [
  'Reddit',
  'LinkedIn',
  'Medium',
  'Hacker News',
  'X (Twitter)',
  'GitHub',
  'arXiv',
  'Substack',
  'DeepMind / OpenAI / Anthropic',
  'Artificial Analysis',
  'NEJM AI & PubMed',
  'EUR-Lex & Thomson Reuters',
];

export function getEditorById(id: string): AIEditor {
  return AI_EDITORS.find((e) => e.id === id) ?? AI_EDITORS[0];
}
