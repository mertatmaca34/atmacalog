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
  tr: {
    footerLabel: 'Geliştirici',
    pageTitle: 'Geliştirici — Mert Atmaca · AtmacaLog',
    metaDescription: 'AtmacaLog geliştiricisi ve bağımsız yayıncısı Mert Atmaca hakkında profil ve iletişim bağlantıları.',
    eyebrow: 'Geliştirici Profili',
    role: 'AtmacaLog Geliştiricisi & Bağımsız Yayıncı',
    badge: 'Kurucu',
    bio: 'AtmacaLog’un teknik mimarisini, çok dilli yayın altyapısını ve birincil kaynak doğrulamasına dayalı yapay zeka destekli araştırma hattını geliştiren bağımsız yazılım geliştiricisi ve yayıncı.',
    stackHeading: 'Platform & Odak',
    stackItems: [
      'Astro & Tailwind CSS tabanlı statik, izleyici/çerezsiz hızlı yayın mimarisi',
      'TR / EN / FR dillerinde doğrulanmış birincil kaynaklara dayalı editoryal yapı',
      'Yapay zekanın yazılım, hukuk, tıp, tasarım, psikoloji ve eğitim üzerindeki yapısal etkileri',
    ],
    linksHeading: 'Bağlantılar',
    githubLabel: 'GitHub Profili',
    emailLabel: 'E-posta Gönder',
    contactLabel: 'İletişim & Düzeltme',
    legalLabel: 'Künye',
  },
  en: {
    footerLabel: 'Developer',
    pageTitle: 'Developer — Mert Atmaca · AtmacaLog',
    metaDescription: 'Profile and contact links for Mert Atmaca, independent developer and publisher of AtmacaLog.',
    eyebrow: 'Developer Profile',
    role: 'Developer & Independent Publisher of AtmacaLog',
    badge: 'Founder',
    bio: 'Independent software developer and publisher building AtmacaLog’s multilingual static architecture and primary-source, AI-assisted editorial research pipeline.',
    stackHeading: 'Platform & Focus',
    stackItems: [
      'Static, zero-tracker publishing architecture built with Astro and Tailwind CSS',
      'Multilingual (TR / EN / FR) editorial schema grounded in verifiable primary sources',
      'Tracking structural AI shifts across software, law, medicine, design, psychology, and education',
    ],
    linksHeading: 'Links',
    githubLabel: 'GitHub Profile',
    emailLabel: 'Send Email',
    contactLabel: 'Contact & Corrections',
    legalLabel: 'Legal Notice',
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
      'Architecture statique rapide sans traceurs conçue avec Astro et Tailwind CSS',
      'Structure éditoriale multilingue (TR / EN / FR) adossée à des sources primaires vérifiables',
      'Suivi des mutations structurelles liées à l’IA en logiciel, droit, médecine, design, psychologie et éducation',
    ],
    linksHeading: 'Liens',
    githubLabel: 'Profil GitHub',
    emailLabel: 'Envoyer un e-mail',
    contactLabel: 'Contact & Rectification',
    legalLabel: 'Mentions légales',
  },
};
