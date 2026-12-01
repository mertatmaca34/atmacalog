import { getEditorById } from '../data/editors';
import { SITE_LEGAL_META } from '../data/legal';
import { UI, type Lang } from '../i18n/ui';
import type { SignalData } from './signals';

export function buildSiteJsonLd(siteBase: string, lang: Lang): Record<string, unknown> {
  const t = UI[lang];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteBase}/#organization`,
        name: SITE_LEGAL_META.siteName,
        url: siteBase,
        logo: {
          '@type': 'ImageObject',
          url: `${siteBase}/logo-mark.svg`,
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
  const editor = getEditorById(signal.editorId);
  const articleUrl = `${siteBase}/${lang}/${signal.slug}/`;
  const editorUrl = `${siteBase}/${lang}/editor/${editor.id}/`;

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
          name: `${editor.name} (${t.aiEditorBadge})`,
          url: editorUrl,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_LEGAL_META.siteName,
          url: siteBase,
          logo: {
            '@type': 'ImageObject',
            url: `${siteBase}/logo-mark.svg`,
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
            item: `${siteBase}/${lang}/?profession=${signal.profession}`,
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
