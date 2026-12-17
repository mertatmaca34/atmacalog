import { SITE_LEGAL_META } from '../data/legal';
import { UI, type Lang } from '../i18n/ui';
import type { SignalData } from './signals';

export function buildRootJsonLd(siteBase: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteBase}/#organization`,
        name: SITE_LEGAL_META.siteName,
        alternateName: ['atmacalog', 'Atmaca Log'],
        url: siteBase,
        description: UI.en.metaDescription,
        sameAs: ['https://github.com/mertatmaca34/atmacalog'],
        logo: {
          '@type': 'ImageObject',
          url: `${siteBase}/logo-mark.png`,
          width: 512,
          height: 512,
        },
        founder: {
          '@type': 'Person',
          name: SITE_LEGAL_META.publisherName,
        },
        contactPoint: {
          '@type': 'ContactPoint',
          email: SITE_LEGAL_META.contactEmail,
          contactType: 'editorial',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteBase}/#website`,
        url: `${siteBase}/`,
        name: SITE_LEGAL_META.siteName,
        alternateName: ['atmacalog', 'Atmaca Log'],
        description: UI.en.metaDescription,
        inLanguage: ['en', 'es', 'de', 'fr', 'pt', 'tr'],
        publisher: {
          '@id': `${siteBase}/#organization`,
        },
      },
    ],
  };
}

export function buildSiteJsonLd(siteBase: string, lang: Lang): Record<string, unknown> {
  const t = UI[lang];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteBase}/#organization`,
        name: SITE_LEGAL_META.siteName,
        alternateName: ['atmacalog', 'Atmaca Log'],
        url: siteBase,
        description: t.metaDescription,
        sameAs: ['https://github.com/mertatmaca34/atmacalog'],
        logo: {
          '@type': 'ImageObject',
          url: `${siteBase}/logo-mark.png`,
          width: 512,
          height: 512,
        },
        founder: {
          '@type': 'Person',
          name: SITE_LEGAL_META.publisherName,
        },
        contactPoint: {
          '@type': 'ContactPoint',
          email: SITE_LEGAL_META.contactEmail,
          contactType: 'editorial',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteBase}/${lang}/#website`,
        url: `${siteBase}/${lang}/`,
        name: SITE_LEGAL_META.siteName,
        alternateName: ['atmacalog', 'Atmaca Log'],
        description: t.metaDescription,
        inLanguage: lang,
        publisher: {
          '@id': `${siteBase}/#organization`,
        },
      },
    ],
  };
}

export function buildSignalJsonLd(
  siteBase: string,
  lang: Lang,
  signal: SignalData
): Record<string, unknown> {
  const t = UI[lang];
  const articleUrl = `${siteBase}/${lang}/${signal.slug}/`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'NewsArticle',
        '@id': `${articleUrl}#article`,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': articleUrl,
        },
        image: [
          {
            '@type': 'ImageObject',
            url: `${siteBase}/og/${lang}/${signal.slug}.png`,
            width: 1200,
            height: 630,
          },
        ],
        headline: signal.title,
        description: signal.subtitle,
        inLanguage: lang,
        datePublished: `${signal.publishedAt}T00:00:00Z`,
        dateModified: `${signal.publishedAt}T00:00:00Z`,
        articleSection: t.professions[signal.profession],
        keywords: [
          t.professions[signal.profession],
          ...signal.sourcePlatforms,
          signal.signalStrength,
        ].join(', '),
        isAccessibleForFree: true,
        author: {
          '@type': 'Organization',
          name: `${SITE_LEGAL_META.siteName} (${t.aiEditorBadge})`,
          url: `${siteBase}/${lang}/legal/ai-transparency/`,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_LEGAL_META.siteName,
          url: siteBase,
          logo: {
            '@type': 'ImageObject',
            url: `${siteBase}/logo-mark.png`,
            width: 512,
            height: 512,
          },
        },
        citation: signal.sources.map((src) => ({
          '@type': 'CreativeWork',
          name: src.name,
          url: src.url,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: SITE_LEGAL_META.siteName,
            item: `${siteBase}/${lang}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: t.professions[signal.profession],
            item: `${siteBase}/${lang}/topic/${signal.profession}/`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: signal.title,
            item: articleUrl,
          },
        ],
      },
    ],
  };
}

export function buildTopicJsonLd(
  siteBase: string,
  lang: Lang,
  profession: string,
  profLabel: string,
  description: string
): Record<string, unknown> {
  const topicUrl = `${siteBase}/${lang}/topic/${profession}/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${topicUrl}#collection`,
        url: topicUrl,
        name: `${profLabel} — ${SITE_LEGAL_META.siteName}`,
        description,
        inLanguage: lang,
        isPartOf: {
          '@id': `${siteBase}/${lang}/#website`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: SITE_LEGAL_META.siteName,
            item: `${siteBase}/${lang}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: profLabel,
            item: topicUrl,
          },
        ],
      },
    ],
  };
}
