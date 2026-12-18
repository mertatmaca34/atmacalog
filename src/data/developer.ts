import type { Lang } from '../i18n/ui';
import { SITE_LEGAL_META } from './legal';

export interface DeveloperCopy {
  footerLabel: string;
  pageTitle: string;
  metaDescription: string;
  eyebrow: string;
  role: string;
  badge: string;
  bio: string;
  stackHeading: string;
  stackItems: string[];
  linksHeading: string;
  githubLabel: string;
  emailLabel: string;
  contactLabel: string;
  legalLabel: string;
}

export const DEVELOPER_META = {
  monogram: 'MA',
  name: SITE_LEGAL_META.publisherName,
  handle: '@mertatmaca34',
  email: SITE_LEGAL_META.contactEmail,
  githubUrl: 'https://github.com/mertatmaca34',
  repoUrl: 'https://github.com/mertatmaca34/atmacalog',
} as const;

export const DEVELOPER_COPY: Record<Lang, DeveloperCopy> = {
  en: {
    footerLabel: 'Developer',
    pageTitle: 'Developer — Mert Atmaca · AtmacaLog',
    metaDescription: 'Profile and contact links for Mert Atmaca, independent developer and publisher of AtmacaLog.',
    eyebrow: 'Developer Profile',
    role: 'Developer & Independent Publisher of AtmacaLog',
    badge: 'Founder',
    bio: 'Independent software developer and publisher building AtmacaLog’s 6-language static architecture and primary-source, AI-assisted editorial research pipeline.',
    stackHeading: 'Platform & Focus',
    stackItems: [
      'Static, zero-tracker publishing architecture built with Astro and Tailwind CSS on Cloudflare Workers',
      'Six-language (EN / ES / DE / FR / PT / TR) editorial schema grounded in verifiable primary sources',
      'Tracking structural AI shifts across software, law, medicine, design, psychology, and education',
    ],
    linksHeading: 'Links',
    githubLabel: 'GitHub Profile',
    emailLabel: 'Send Email',
    contactLabel: 'Contact & Corrections',
    legalLabel: 'Legal Notice',
  },
  es: {
    footerLabel: 'Desarrollador',
    pageTitle: 'Desarrollador — Mert Atmaca · AtmacaLog',
    metaDescription: 'Perfil y enlaces de contacto de Mert Atmaca, desarrollador y editor independiente de AtmacaLog.',
    eyebrow: 'Perfil del desarrollador',
    role: 'Desarrollador y Editor Independiente de AtmacaLog',
    badge: 'Fundador',
    bio: 'Desarrollador de software y editor independiente que diseña la arquitectura estática multilingüe de AtmacaLog y su cadena de investigación editorial asistida por IA basada en fuentes primarias.',
    stackHeading: 'Plataforma y Enfoque',
    stackItems: [
      'Arquitectura estática rápida sin rastreadores con Astro y Tailwind CSS sobre Cloudflare Workers',
      'Esquema editorial en seis idiomas (EN / ES / DE / FR / PT / TR) respaldado por fuentes primarias verificables',
      'Seguimiento de cambios estructurales de la IA en software, derecho, medicina, diseño, psicología y educación',
    ],
    linksHeading: 'Enlaces',
    githubLabel: 'Perfil de GitHub',
    emailLabel: 'Enviar correo',
    contactLabel: 'Contacto y Correcciones',
    legalLabel: 'Aviso Legal',
  },
  de: {
    footerLabel: 'Entwickler',
    pageTitle: 'Entwickler — Mert Atmaca · AtmacaLog',
    metaDescription: 'Profil und Kontaktlinks von Mert Atmaca, unabhängiger Entwickler und Herausgeber von AtmacaLog.',
    eyebrow: 'Entwicklerprofil',
    role: 'Entwickler & unabhängiger Herausgeber von AtmacaLog',
    badge: 'Gründer',
    bio: 'Unabhängiger Softwareentwickler und Herausgeber hinter der sechssprachigen statischen Architektur und der primärquellenbasierten KI-Redaktionspipeline von AtmacaLog.',
    stackHeading: 'Plattform & Fokus',
    stackItems: [
      'Statische, trackerfreie Publikationsarchitektur mit Astro und Tailwind CSS auf Cloudflare Workers',
      'Sechssprachiges Redaktionsschema (EN / ES / DE / FR / PT / TR) auf Basis verifizierbarer Primärquellen',
      'Analyse struktureller KI-Verschiebungen in Software, Recht, Medizin, Design, Psychologie und Studium',
    ],
    linksHeading: 'Links',
    githubLabel: 'GitHub-Profil',
    emailLabel: 'E-Mail senden',
    contactLabel: 'Kontakt & Korrekturen',
    legalLabel: 'Impressum',
  },
  fr: {
    footerLabel: 'Développeur',
    pageTitle: 'Développeur — Mert Atmaca · AtmacaLog',
    metaDescription: 'Profil et liens de contact de Mert Atmaca, développeur et éditeur indépendant d’AtmacaLog.',
    eyebrow: 'Profil du développeur',
    role: 'Développeur & Éditeur indépendant d’AtmacaLog',
    badge: 'Fondateur',
    bio: 'Développeur logiciel et éditeur indépendant concevant l’architecture statique multilingue d’AtmacaLog ainsi que sa chaîne de recherche éditoriale assistée par IA fondée sur des sources primaires.',
    stackHeading: 'Plateforme & Périmètre',
    stackItems: [
      'Architecture statique rapide sans traceurs conçue avec Astro et Tailwind CSS sur Cloudflare Workers',
      'Structure éditoriale en six langues (EN / ES / DE / FR / PT / TR) adossée à des sources primaires vérifiables',
      'Suivi des mutations structurelles liées à l’IA en logiciel, droit, médecine, design, psychologie et éducation',
    ],
    linksHeading: 'Liens',
    githubLabel: 'Profil GitHub',
    emailLabel: 'Envoyer un e-mail',
    contactLabel: 'Contact & Rectification',
    legalLabel: 'Mentions légales',
  },
  pt: {
    footerLabel: 'Desenvolvedor',
    pageTitle: 'Desenvolvedor — Mert Atmaca · AtmacaLog',
    metaDescription: 'Perfil e links de contato de Mert Atmaca, desenvolvedor e editor independente do AtmacaLog.',
    eyebrow: 'Perfil do desenvolvedor',
    role: 'Desenvolvedor & Editor Independente do AtmacaLog',
    badge: 'Fundador',
    bio: 'Desenvolvedor de software e editor independente responsável pela arquitetura estática em seis idiomas e pela pipeline editorial assistida por IA baseada em fontes primárias do AtmacaLog.',
    stackHeading: 'Plataforma & Foco',
    stackItems: [
      'Arquitetura estática sem rastreadores construída com Astro e Tailwind CSS na Cloudflare Workers',
      'Esquema editorial em seis idiomas (EN / ES / DE / FR / PT / TR) fundamentado em fontes primárias verificáveis',
      'Acompanhamento de mudanças estruturais de IA em software, direito, medicina, design, psicologia e educação',
    ],
    linksHeading: 'Links',
    githubLabel: 'Perfil no GitHub',
    emailLabel: 'Enviar e-mail',
    contactLabel: 'Contato & Correções',
    legalLabel: 'Aviso Legal',
  },
  tr: {
    footerLabel: 'Geliştirici',
    pageTitle: 'Geliştirici — Mert Atmaca · AtmacaLog',
    metaDescription: 'AtmacaLog geliştiricisi ve bağımsız yayıncısı Mert Atmaca hakkında profil ve iletişim bağlantıları.',
    eyebrow: 'Geliştirici Profili',
    role: 'AtmacaLog Geliştiricisi & Bağımsız Yayıncı',
    badge: 'Kurucu',
    bio: 'AtmacaLog’un 6 dilli statik teknik mimarisini ve birincil kaynak doğrulamasına dayalı yapay zeka destekli araştırma hattını geliştiren bağımsız yazılım geliştiricisi ve yayıncı.',
    stackHeading: 'Platform & Odak',
    stackItems: [
      'Astro & Tailwind CSS tabanlı, izleyici/çerezsiz hızlı Cloudflare Workers statik yayın mimarisi',
      '6 dilde (EN / ES / DE / FR / PT / TR) doğrulanmış birincil kaynaklara dayalı editoryal yapı',
      'Yapay zekanın yazılım, hukuk, tıp, tasarım, psikoloji ve eğitim üzerindeki yapısal etkileri',
    ],
    linksHeading: 'Bağlantılar',
    githubLabel: 'GitHub Profili',
    emailLabel: 'E-posta Gönder',
    contactLabel: 'İletişim & Düzeltme',
    legalLabel: 'Künye',
  },
};
