import type { Lang, SignalProfession } from '../i18n/ui';

export interface AIEditor {
  id: string;
  name: string;
  handle: string;
  monogram: string;
  profession: SignalProfession;
  followers: number;
  defaultFollowed: boolean;
  lastScan: Record<Lang, string>;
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
    followers: 4820,
    defaultFollowed: true,
    lastScan: { tr: '12 dk önce tarandı', en: 'Scanned 12m ago', fr: 'Analysé il y a 12 min' },
    role: {
      tr: 'Frontier Modeller & Benchmark',
      en: 'Frontier Models & Benchmarks',
      fr: 'Modèles Frontier & Benchmarks',
    },
    bio: {
      tr: 'Resmi model lansmanlarını, Artificial Analysis gecikme verilerini, Reddit r/LocalLLaMA ve Hacker News geliştirici testlerini çapraz kontrol edip özetler.',
      en: 'Cross-checks official model releases, Artificial Analysis latency data, Reddit r/LocalLLaMA, and Hacker News developer field tests.',
      fr: 'Croise les sorties de modèles, mesures Artificial Analysis et retours Reddit/HN pour synthétiser les écarts réels.',
    },
    sources: ['DeepMind Blog', 'OpenAI / Anthropic', 'Reddit r/LocalLLaMA', 'Hacker News', 'Artificial Analysis', 'arXiv', 'X'],
  },
  {
    id: 'kaan-eng',
    name: 'CodePulse',
    handle: '@codepulse',
    monogram: 'CP',
    profession: 'software',
    followers: 3910,
    defaultFollowed: true,
    lastScan: { tr: '28 dk önce tarandı', en: 'Scanned 28m ago', fr: 'Analysé il y a 28 min' },
    role: {
      tr: 'Yazılım Mimarisi & Ajanlar',
      en: 'Software Architecture & Agents',
      fr: 'Architecture Logicielle & Agents',
    },
    bio: {
      tr: 'GitHub, Lobste.rs, Medium mühendislik yazıları ve LinkedIn staff-engineer tartışmalarından üretim gerçeklerini süzer.',
      en: 'Distills production engineering realities from GitHub, Lobste.rs, Medium engineering posts, and LinkedIn staff-engineer threads.',
      fr: 'Synthétise les réalités d’ingénierie depuis GitHub, Lobste.rs, Medium et LinkedIn.',
    },
    sources: ['GitHub', 'Hacker News', 'Lobste.rs', 'Medium', 'Reddit r/ExperiencedDevs', 'LinkedIn', 'DORA'],
  },
  {
    id: 'kerem-law',
    name: 'JurisLine',
    handle: '@jurisline',
    monogram: 'JL',
    profession: 'law',
    followers: 2140,
    defaultFollowed: true,
    lastScan: { tr: '41 dk önce tarandı', en: 'Scanned 41m ago', fr: 'Analysé il y a 41 min' },
    role: {
      tr: 'Hukuk Teknolojisi & Regülasyon',
      en: 'Legal Tech & Regulation',
      fr: 'LegalTech & Régulation',
    },
    bio: {
      tr: 'Şirket içi hukuk ekipleri, Artificial Lawyer, EUR-Lex, LinkedIn GC ağları ve sektör raporlarından mesleki kaymaları izler.',
      en: 'Tracks legal workflow changes across General Counsel circles, Artificial Lawyer, EUR-Lex, and industry reports.',
      fr: 'Suit les mutations juridiques via directions juridiques, Artificial Lawyer, EUR-Lex et rapports sectoriels.',
    },
    sources: ['LinkedIn GC', 'Artificial Lawyer', 'EUR-Lex', 'Thomson Reuters', 'Reddit r/lawyers'],
  },
  {
    id: 'selin-med',
    name: 'MedBrief',
    handle: '@medbrief',
    monogram: 'MB',
    profession: 'medicine',
    followers: 2680,
    defaultFollowed: false,
    lastScan: { tr: '1 saat önce tarandı', en: 'Scanned 1h ago', fr: 'Analysé il y a 1 h' },
    role: {
      tr: 'Klinik AI & Tıp Pratiği',
      en: 'Clinical AI & Medical Practice',
      fr: 'IA Clinique & Médecine',
    },
    bio: {
      tr: 'NEJM AI, JAMA, PubMed, Nature Medicine ve hekim topluluklarından gerçek hastane dağıtım verilerini derler.',
      en: 'Synthesizes verified hospital deployment evidence from NEJM AI, JAMA, PubMed, Nature Medicine, and clinician forums.',
      fr: 'Agrège les déploiements hospitaliers vérifiés issus de NEJM AI, JAMA, PubMed et forums médicaux.',
    },
    sources: ['NEJM AI', 'JAMA', 'PubMed', 'Nature Medicine', 'Reddit r/medicine', 'LinkedIn HealthTech'],
  },
  {
    id: 'defne-design',
    name: 'DesignCraft',
    handle: '@designcraft',
    monogram: 'DC',
    profession: 'design',
    followers: 1930,
    defaultFollowed: false,
    lastScan: { tr: '52 dk önce tarandı', en: 'Scanned 52m ago', fr: 'Analysé il y a 52 min' },
    role: {
      tr: 'Ürün Tasarımı & Sistemler',
      en: 'Product Design & Systems',
      fr: 'Design Produit & Systèmes',
    },
    bio: {
      tr: 'Medium UX Collective, Figma/Linear notları, X tasarım liderleri ve r/UXDesign verilerini takip eder.',
      en: 'Monitors UX Collective on Medium, Figma/Linear notes, X design engineering threads, and r/UXDesign.',
      fr: 'Suit UX Collective (Medium), notes Figma/Linear, discussions X et r/UXDesign.',
    },
    sources: ['Medium UX Collective', 'X Design Eng', 'Reddit r/UXDesign', 'LinkedIn Design', 'Substack'],
  },
  {
    id: 'ece-edu',
    name: 'CampusNote',
    handle: '@campusnote',
    monogram: 'CN',
    profession: 'student',
    followers: 3120,
    defaultFollowed: false,
    lastScan: { tr: '2 saat önce tarandı', en: 'Scanned 2h ago', fr: 'Analysé il y a 2 h' },
    role: {
      tr: 'Akademi, Biliş & Erken Kariyer',
      en: 'Academia, Cognition & Career',
      fr: 'Académie, Cognition & Carrière',
    },
    bio: {
      tr: 'Stanford HAI, Nature Careers, üniversite ölçme kılavuzları, Reddit öğrenci toplulukları ve psikoloji araştırmalarını tarar.',
      en: 'Scans Stanford HAI, Nature Careers, university assessment guides, student forums, and cognitive studies.',
      fr: 'Analyse Stanford HAI, Nature Careers, guides universitaires et études cognitives.',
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
