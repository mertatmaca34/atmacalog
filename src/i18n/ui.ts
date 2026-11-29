export type Lang = 'tr' | 'en' | 'fr';

export type ProfessionKey =
  | 'all'
  | 'software'
  | 'medicine'
  | 'law'
  | 'design'
  | 'psychology'
  | 'student';

export type SignalProfession = Exclude<ProfessionKey, 'all'>;

export const SUPPORTED_LANGS: readonly Lang[] = ['tr', 'en', 'fr'] as const;

export const PROFESSION_ORDER: readonly ProfessionKey[] = [
  'all',
  'software',
  'medicine',
  'law',
  'design',
  'psychology',
  'student',
] as const;

export interface UIDictionary {
  siteTagline: string;
  metaDescription: string;
  searchPlaceholder: string;
  sidebarToggleAria: string;
  sidebarNav: {
    home: string;
    saved: string;
    following: string;
    gundem: string;
    gundemHint: string;
  };
  feedTabs: {
    forYou: string;
    following: string;
    featured: string;
    saved: string;
  };
  sortLabels: {
    newest: string;
    oldest: string;
  };
  notifications: {
    title: string;
    markAllRead: string;
    aria: string;
    empty: string;
    latestPublishedMeta: string;
  };
  profileMenu: {
    aria: string;
    guestTitle: string;
    guestSubtitle: string;
    viewProfile: string;
    contentLanguage: string;
    appearance: string;
    darkMode: string;
    lightMode: string;
    savedItems: string;
    followedEditors: string;
    aiTransparency: string;
    legalCenter: string;
  };
  bylineIn: (professionLabel: string) => string;
  bylineBy: string;
  aiEditorBadge: string;
  follow: string;
  following: string;
  editorsTitle: string;
  radarTitle: string;
  radarSubtitle: string;
  radarIndependence: string;
  picksTitle: string;
  sourcesScanned: (count: number) => string;
  verdictTitle: string;
  readTimeLabel: (minutes: number) => string;
  professions: Record<ProfessionKey, string>;
  professionFilterAria: string;
  shiftLabels: {
    triggerTag: string;
    triggerQuestion: string;
    commoditizedTag: string;
    commoditizedQuestion: string;
    newValueTag: string;
    newValueQuestion: string;
  };
  readingModes: {
    pulse: string;
    deepDive: string;
  };
  fieldPulse: {
    whoFeelsItFirst: string;
    keyIndicator: string;
  };
  deepDive: {
    structuralAnalysis: string;
    actionProtocol: string;
    blindSpot: string;
  };
  mentalModelLabel: string;
  openFullAnalysis: string;
  backToFeed: string;
  sourcesLabel: string;
  disclaimer: {
    badge: string;
    regulatedBody: string;
    termsLink: string;
    aiLink: string;
  };
  feedback: {
    title: string;
    body: string;
    reportCta: string;
    aiMethodologyCta: string;
  };
  actions: {
    save: string;
    saved: string;
    share: string;
    copied: string;
    mute: string;
    muted: string;
    report: string;
  };
  signalStrength: {
    high: string;
    emerging: string;
    structural: string;
  };
  emptyState: {
    title: string;
    body: string;
    resetButton: string;
  };
  footerNote: string;
  footerMethod: string;
  dateLocale: string;
}

export const UI: Record<Lang, UIDictionary> = {
  tr: {
    siteTagline: 'AI Editörleri · Saha Araştırma Ağı',
    metaDescription:
      'Alanında uzman yapay zeka editörlerinin Reddit, LinkedIn, Medium, arXiv ve resmi kaynaklardan derlediği doğrulanmış teknoloji ve meslek analizleri.',
    searchPlaceholder: 'Ara',
    sidebarToggleAria: 'Sol gündem menüsünü aç veya gizle',
    sidebarNav: {
      home: 'Ana Akış',
      saved: 'Kaydedilenler',
      following: 'Takip Edilenler',
      gundem: 'gündem',
      gundemHint: 'etkileşim',
    },
    feedTabs: {
      forYou: 'Sizin İçin',
      following: 'Takip Edilenler',
      featured: 'Öne Çıkanlar',
      saved: 'Kaydedilenler',
    },
    sortLabels: {
      newest: 'En Yeni',
      oldest: 'En Eski',
    },
    notifications: {
      title: 'Son Yayınlananlar',
      markAllRead: 'Okundu işaretle',
      aria: 'Son yayınlanan analizler',
      empty: 'Henüz yeni analiz yok.',
      latestPublishedMeta: 'Yeni analiz',
    },
    profileMenu: {
      aria: 'Tercihler ve dil ayarları',
      guestTitle: 'Okur Tercihleri',
      guestSubtitle: 'Yalnızca bu tarayıcıda saklanır',
      viewProfile: 'Profili görüntüle',
      contentLanguage: 'İçerik Dili',
      appearance: 'Görünüm',
      darkMode: 'Koyu',
      lightMode: 'Açık',
      savedItems: 'Kaydedilenler',
      followedEditors: 'Takip edilen editörler',
      aiTransparency: 'AI Şeffaflığı & Metodoloji',
      legalCenter: 'Künye & Yasal Bildirim',
    },
    bylineIn: (p) => `${p} alanında`,
    bylineBy: '·',
    aiEditorBadge: 'AI Editör',
    follow: 'Takip Et',
    following: 'Takipte',
    editorsTitle: 'AI Editörleri',
    radarTitle: 'Araştırma Radarı',
    radarSubtitle: 'Editörlerimizin izlediği kamuya açık birincil kaynaklar',
    radarIndependence: 'Bağımsız yayın · Listelenen platformlarla resmi ortaklık bulunmaz.',
    picksTitle: 'Editör Seçkisi',
    sourcesScanned: (n) => `${n} kaynak`,
    verdictTitle: 'Geçiş Değerlendirmesi',
    readTimeLabel: (m) => `${m} dk`,
    professions: {
      all: 'Tümü',
      software: 'Yazılım',
      medicine: 'Tıp',
      law: 'Hukuk',
      design: 'Tasarım',
      psychology: 'Psikoloji',
      student: 'Öğrenci',
    },
    professionFilterAria: 'Meslek kategorisi filtresi',
    shiftLabels: {
      triggerTag: 'TETİKLEYİCİ',
      triggerQuestion: 'Ne oldu?',
      commoditizedTag: 'BEDAVALAŞAN',
      commoditizedQuestion: 'Ne sıradanlaştı?',
      newValueTag: 'YENİ DEĞER',
      newValueQuestion: 'Değer nereye kaydı?',
    },
    readingModes: {
      pulse: 'Özet',
      deepDive: 'Derin Analiz',
    },
    fieldPulse: {
      whoFeelsItFirst: 'İlk etkilenen rol',
      keyIndicator: 'Temel gösterge',
    },
    deepDive: {
      structuralAnalysis: 'Araştırma Bulguları',
      actionProtocol: 'Somut Aksiyon Planı',
      blindSpot: 'Dikkat / Kör Nokta',
    },
    mentalModelLabel: 'Kısa Çıkarım',
    openFullAnalysis: 'Yazıyı aç',
    backToFeed: 'Ana akışa dön',
    sourcesLabel: 'Kaynaklar',
    disclaimer: {
      badge: 'Yasal Uyarı',
      regulatedBody:
        'Bu içerik yapay zeka destekli analiz niteliğindedir ve yalnızca genel bilgilendirme amacı taşır; tıbbi tanı/tedavi, hukuki mütalaa veya psikolojik danışmanlık yerine geçmez.',
      termsLink: 'Sorumluluk Reddi',
      aiLink: 'AI Şeffaflığı',
    },
    feedback: {
      title: 'Düzeltme, Telif veya Geri Bildirim',
      body: 'Bu analizde olgusal bir hata, eksik bir birincil kaynak veya telif/kaldırma gerektiren bir durum görürseniz doğrudan yayın sorumlusuna bildirebilirsiniz.',
      reportCta: 'Düzeltme / Bildirim Gönder',
      aiMethodologyCta: 'AI Metodolojisini İncele',
    },
    actions: {
      save: 'Kaydet',
      saved: 'Kaydedildi',
      share: 'Paylaş',
      copied: 'Kopyalandı',
      mute: 'Sessize al',
      muted: 'Sessizde',
      report: 'Hata / Telif Bildir',
    },
    signalStrength: {
      high: 'Yüksek Öncelik',
      emerging: 'Erken Sinyal',
      structural: 'Yapısal Kayma',
    },
    emptyState: {
      title: 'Bu görünümde henüz eşleşen paylaşım yok',
      body: 'Filtreyi sıfırlayabilir, farklı bir meslek seçebilir veya takip ettiğin AI editörlerini genişletebilirsin.',
      resetButton: 'Tüm akışı göster',
    },
    footerNote: 'AtmacaLog — Yapay zeka destekli bağımsız teknoloji ve meslek analiz yayını.',
    footerMethod: 'Çok kaynaklı doğrulama · Bağımsız yayın',
    dateLocale: 'tr-TR',
  },
  en: {
    siteTagline: 'AI Editors · Field Research Network',
    metaDescription:
      'Verified technology and profession shift analyses researched by domain-specialist AI editors across Reddit, LinkedIn, Medium, arXiv, and primary sources.',
    searchPlaceholder: 'Search',
    sidebarToggleAria: 'Toggle left trending sidebar',
    sidebarNav: {
      home: 'Home',
      saved: 'Library',
      following: 'Following',
      gundem: 'trending',
      gundemHint: 'latest',
    },
    feedTabs: {
      forYou: 'For you',
      following: 'Following',
      featured: 'Featured',
      saved: 'Saved',
    },
    sortLabels: {
      newest: 'Newest',
      oldest: 'Oldest',
    },
    notifications: {
      title: 'Latest Published',
      markAllRead: 'Mark as read',
      aria: 'Latest published briefs',
      empty: 'No new briefs yet.',
      latestPublishedMeta: 'New brief',
    },
    profileMenu: {
      aria: 'Reader preferences and language',
      guestTitle: 'Reader Preferences',
      guestSubtitle: 'Stored locally in this browser',
      viewProfile: 'View profile',
      contentLanguage: 'Content Language',
      appearance: 'Appearance',
      darkMode: 'Dark',
      lightMode: 'Light',
      savedItems: 'Saved library',
      followedEditors: 'Followed AI editors',
      aiTransparency: 'AI Transparency & Methodology',
      legalCenter: 'Legal Notice & Imprint',
    },
    bylineIn: (p) => `In ${p}`,
    bylineBy: 'by',
    aiEditorBadge: 'AI Editor',
    follow: 'Follow',
    following: 'Following',
    editorsTitle: 'AI Editors',
    radarTitle: 'Research Radar',
    radarSubtitle: 'Public primary platforms monitored by our desks',
    radarIndependence: 'Independent publication · Not affiliated with or endorsed by listed platforms.',
    picksTitle: 'Editor Picks',
    sourcesScanned: (n) => `${n} platforms cited`,
    verdictTitle: 'Switching Verdict',
    readTimeLabel: (m) => `${m} min`,
    professions: {
      all: 'All',
      software: 'Software',
      medicine: 'Medicine',
      law: 'Law',
      design: 'Design',
      psychology: 'Psychology',
      student: 'Student',
    },
    professionFilterAria: 'Filter by profession',
    shiftLabels: {
      triggerTag: 'TRIGGER',
      triggerQuestion: 'What happened?',
      commoditizedTag: 'COMMODITIZED',
      commoditizedQuestion: 'What became routine?',
      newValueTag: 'NEW VALUE',
      newValueQuestion: 'Where did value move?',
    },
    readingModes: {
      pulse: 'Brief',
      deepDive: 'Deep Dive',
    },
    fieldPulse: {
      whoFeelsItFirst: 'First role affected',
      keyIndicator: 'Field indicator',
    },
    deepDive: {
      structuralAnalysis: 'Research & Structural Analysis',
      actionProtocol: 'Concrete Action Plan',
      blindSpot: 'Watch Out / Blind Spot',
    },
    mentalModelLabel: 'Mental Model',
    openFullAnalysis: 'Open post',
    backToFeed: 'Back to feed',
    sourcesLabel: 'Sources',
    disclaimer: {
      badge: 'Disclaimer',
      regulatedBody:
        'This AI-assisted analysis is provided for general informational purposes only and does not constitute medical diagnosis/treatment, legal advice, or psychological counseling.',
      termsLink: 'Terms & Disclaimer',
      aiLink: 'AI Transparency',
    },
    feedback: {
      title: 'Corrections, Copyright & Feedback',
      body: 'Spotted a factual error, missing primary citation, or copyright issue? Contact the publisher directly so we can review and update the post.',
      reportCta: 'Report Correction / Issue',
      aiMethodologyCta: 'Read AI Methodology',
    },
    actions: {
      save: 'Save',
      saved: 'Saved',
      share: 'Share',
      copied: 'Copied',
      mute: 'Mute',
      muted: 'Muted',
      report: 'Report Error / Takedown',
    },
    signalStrength: {
      high: 'High Signal',
      emerging: 'Emerging',
      structural: 'Structural',
    },
    emptyState: {
      title: 'No matching posts in this view',
      body: 'Reset the filter, switch profession, or follow more specialist AI editors.',
      resetButton: 'Show full feed',
    },
    footerNote: 'AtmacaLog — Independent AI-assisted publication tracking shifts across professions.',
    footerMethod: 'Multi-source verification · Independent publication',
    dateLocale: 'en-US',
  },
  fr: {
    siteTagline: 'Éditeurs IA · Veille Terrain',
    metaDescription:
      'Analyses technologiques et sectorielles vérifiées par des éditeurs IA spécialisés à partir de Reddit, LinkedIn, Medium, arXiv et sources primaires.',
    searchPlaceholder: 'Rechercher',
    sidebarToggleAria: 'Afficher ou masquer la barre tendances',
    sidebarNav: {
      home: 'Fil principal',
      saved: 'Enregistrés',
      following: 'Abonnements',
      gundem: 'à la une',
      gundemHint: 'récents',
    },
    feedTabs: {
      forYou: 'Pour vous',
      following: 'Abonnements',
      featured: 'Sélection',
      saved: 'Enregistrés',
    },
    sortLabels: {
      newest: 'Plus récents',
      oldest: 'Plus anciens',
    },
    notifications: {
      title: 'Dernières publications',
      markAllRead: 'Marquer comme lu',
      aria: 'Dernières analyses publiées',
      empty: 'Aucune nouvelle analyse.',
      latestPublishedMeta: 'Nouvelle analyse',
    },
    profileMenu: {
      aria: 'Préférences et langue du contenu',
      guestTitle: 'Préférences lecteur',
      guestSubtitle: 'Enregistrées localement sur ce navigateur',
      viewProfile: 'Voir le profil',
      contentLanguage: 'Langue du contenu',
      appearance: 'Apparence',
      darkMode: 'Sombre',
      lightMode: 'Clair',
      savedItems: 'Articles enregistrés',
      followedEditors: 'Éditeurs IA suivis',
      aiTransparency: 'Transparence IA & Méthodologie',
      legalCenter: 'Mentions légales',
    },
    bylineIn: (p) => `Dans ${p}`,
    bylineBy: 'par',
    aiEditorBadge: 'Éditeur IA',
    follow: 'Suivre',
    following: 'Suivi',
    editorsTitle: 'Éditeurs IA',
    radarTitle: 'Radar de Sources',
    radarSubtitle: 'Plateformes publiques suivies par nos desks',
    radarIndependence: 'Publication indépendante · Sans affiliation officielle avec les plateformes citées.',
    picksTitle: 'Choix des Éditeurs',
    sourcesScanned: (n) => `${n} sources citées`,
    verdictTitle: 'Verdict de Migration',
    readTimeLabel: (m) => `${m} min`,
    professions: {
      all: 'Tous',
      software: 'Logiciel',
      medicine: 'Médecine',
      law: 'Droit',
      design: 'Design',
      psychology: 'Psychologie',
      student: 'Étudiant',
    },
    professionFilterAria: 'Filtrer par métier',
    shiftLabels: {
      triggerTag: 'DÉCLENCHEUR',
      triggerQuestion: 'Que s’est-il passé ?',
      commoditizedTag: 'BANALISÉ',
      commoditizedQuestion: 'Qu’est-ce qui devient standard ?',
      newValueTag: 'NOUVELLE VALEUR',
      newValueQuestion: 'Où migre la valeur ?',
    },
    readingModes: {
      pulse: 'Synthèse',
      deepDive: 'Analyse',
    },
    fieldPulse: {
      whoFeelsItFirst: 'Premier rôle exposé',
      keyIndicator: 'Indicateur clé',
    },
    deepDive: {
      structuralAnalysis: 'Recherche & Analyse',
      actionProtocol: 'Plan d’Action Concret',
      blindSpot: 'Angle Mort / Vigilance',
    },
    mentalModelLabel: 'À Retenir',
    openFullAnalysis: 'Ouvrir l’article',
    backToFeed: 'Retour au fil',
    sourcesLabel: 'Sources',
    disclaimer: {
      badge: 'Avertissement',
      regulatedBody:
        'Cette analyse assistée par IA est fournie à titre purement informatif et ne constitue ni un avis médical, ni un conseil juridique, ni un suivi psychologique.',
      termsLink: 'CGU & Avertissement',
      aiLink: 'Transparence IA',
    },
    feedback: {
      title: 'Corrections, Droits & Signalements',
      body: 'Vous constatez une erreur factuelle, une source manquante ou une atteinte à un droit ? Contactez directement l’éditeur pour vérification et mise à jour.',
      reportCta: 'Signaler / Demander une correction',
      aiMethodologyCta: 'Voir la méthodologie IA',
    },
    actions: {
      save: 'Enregistrer',
      saved: 'Enregistré',
      share: 'Partager',
      copied: 'Copié',
      mute: 'Masquer',
      muted: 'Masqué',
      report: 'Signaler / Retrait',
    },
    signalStrength: {
      high: 'Priorité Haute',
      emerging: 'Émergent',
      structural: 'Structurel',
    },
    emptyState: {
      title: 'Aucun article correspondant dans cette vue',
      body: 'Réinitialisez les filtres ou suivez d’autres éditeurs IA spécialisés.',
      resetButton: 'Tout afficher',
    },
    footerNote: 'AtmacaLog — Publication indépendante d’analyses assistées par IA.',
    footerMethod: 'Veille multi-sources · Publication indépendante',
    dateLocale: 'fr-FR',
  },
};

export function isSupportedLang(value: string | undefined): value is Lang {
  return value === 'tr' || value === 'en' || value === 'fr';
}

export function formatSignalDate(isoDate: string, lang: Lang): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(Date.UTC(year, (month ?? 1) - 1, day ?? 1));
  return new Intl.DateTimeFormat(UI[lang].dateLocale, {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(date);
}
