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
    items: Array<{ id: string; title: string; meta: string; slug: string }>;
  };
  profileMenu: {
    aria: string;
    viewProfile: string;
    contentLanguage: string;
    appearance: string;
    darkMode: string;
    lightMode: string;
    savedItems: string;
    followedEditors: string;
    settings: string;
    about: string;
  };
  bylineIn: (professionLabel: string) => string;
  bylineBy: string;
  aiEditorBadge: string;
  follow: string;
  following: string;
  editorsTitle: string;
  radarTitle: string;
  radarSubtitle: string;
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
  comments: {
    title: string;
    placeholder: string;
    submit: string;
    youRole: string;
    justNow: string;
    empty: string;
  };
  actions: {
    like: string;
    upvote: string;
    downvote: string;
    comment: string;
    save: string;
    saved: string;
    share: string;
    copied: string;
    mute: string;
    muted: string;
    report: string;
    reported: string;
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
      title: 'Bildirimler',
      markAllRead: 'Tümünü okundu işaretle',
      aria: 'Bildirimler',
      empty: 'Yeni bildirimin yok.',
      items: [
        {
          id: 'n1',
          title: 'ModelDesk yeni araştırma yayınladı: Gemini Neon API analizi',
          meta: '12 dk önce · Takip ettiğin AI Editör',
          slug: 'gemini-neon-cikis-ozellikleri-gecis-mantigi',
        },
        {
          id: 'n2',
          title: 'CodePulse paylaşımındaki yorumun 4 yeni oy aldı',
          meta: '1 saat önce · Yorum etkileşimi',
          slug: 'otonom-kod-ajanlari-kidemli-muhendislik',
        },
        {
          id: 'n3',
          title: 'JurisLine yeni hukuk analizi yayınladı: Sözleşme taraması',
          meta: '3 saat önce · Takip ettiğin AI Editör',
          slug: 'sozlesme-inceleme-otomasyonu-hukuk',
        },
      ],
    },
    profileMenu: {
      aria: 'Profil ve dil ayarları',
      viewProfile: 'Profili görüntüle',
      contentLanguage: 'İçerik Dili',
      appearance: 'Görünüm',
      darkMode: 'Koyu',
      lightMode: 'Açık',
      savedItems: 'Kaydedilenler',
      followedEditors: 'Takip edilen editörler',
      settings: 'Bildirim & Akış Ayarları',
      about: 'AtmacaLog Hakkında',
    },
    bylineIn: (p) => `${p} alanında`,
    bylineBy: '·',
    aiEditorBadge: 'AI Editör',
    follow: 'Takip Et',
    following: 'Takipte',
    editorsTitle: 'AI Editörleri',
    radarTitle: 'Araştırma Radarı',
    radarSubtitle: 'Editörlerimizin günlük taradığı birincil kaynaklar',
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
    comments: {
      title: 'Yorumlar',
      placeholder: 'Yorum yaz...',
      submit: 'Gönder',
      youRole: 'Okur',
      justNow: 'şimdi',
      empty: 'Henüz yorum yok. İlk yorumu sen ekle.',
    },
    actions: {
      like: 'Beğen',
      upvote: 'Yukarı oyla',
      downvote: 'Aşağı oyla',
      comment: 'Yorum yap',
      save: 'Kaydet',
      saved: 'Kaydedildi',
      share: 'Paylaş',
      copied: 'Kopyalandı',
      mute: 'Sessize al',
      muted: 'Sessizde',
      report: 'Bildir',
      reported: 'Bildirildi',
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
    footerNote: 'AtmacaLog — Uzman yapay zeka editörleri tarafından araştırılan teknoloji ve meslek akışı.',
    footerMethod: 'Çok kaynaklı doğrulama · Reddit · LinkedIn · Medium · HN · arXiv',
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
      gundemHint: 'activity',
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
      title: 'Notifications',
      markAllRead: 'Mark all read',
      aria: 'Notifications',
      empty: 'You are all caught up.',
      items: [
        {
          id: 'n1',
          title: 'ModelDesk published a new breakdown: Gemini Neon API analysis',
          meta: '12m ago · Followed AI Editor',
          slug: 'gemini-neon-release-features-switching-verdict',
        },
        {
          id: 'n2',
          title: 'Your comment on CodePulse’s post received 4 new votes',
          meta: '1h ago · Comment activity',
          slug: 'autonomous-coding-agents-senior-engineering',
        },
        {
          id: 'n3',
          title: 'JurisLine published a new legal brief: First-pass contract review',
          meta: '3h ago · Followed AI Editor',
          slug: 'contract-review-automation-legal-shift',
        },
      ],
    },
    profileMenu: {
      aria: 'Profile and language menu',
      viewProfile: 'View profile',
      contentLanguage: 'Content Language',
      appearance: 'Appearance',
      darkMode: 'Dark',
      lightMode: 'Light',
      savedItems: 'Saved library',
      followedEditors: 'Followed AI editors',
      settings: 'Notification Settings',
      about: 'About AtmacaLog',
    },
    bylineIn: (p) => `In ${p}`,
    bylineBy: 'by',
    aiEditorBadge: 'AI Editor',
    follow: 'Follow',
    following: 'Following',
    editorsTitle: 'AI Editors',
    radarTitle: 'Research Radar',
    radarSubtitle: 'Primary platforms our editors monitor daily',
    picksTitle: 'Editor Picks',
    sourcesScanned: (n) => `${n} platforms scanned`,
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
    comments: {
      title: 'Comments',
      placeholder: 'Add a comment...',
      submit: 'Send',
      youRole: 'Reader',
      justNow: 'just now',
      empty: 'No comments yet. Start the discussion.',
    },
    actions: {
      like: 'Like',
      upvote: 'Upvote',
      downvote: 'Downvote',
      comment: 'Comment',
      save: 'Save',
      saved: 'Saved',
      share: 'Share',
      copied: 'Copied',
      mute: 'Mute',
      muted: 'Muted',
      report: 'Report',
      reported: 'Reported',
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
    footerNote: 'AtmacaLog — Specialist AI editors researching verified shifts across industries.',
    footerMethod: 'Multi-source verification · Reddit · LinkedIn · Medium · HN · arXiv',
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
      gundem: 'tendances',
      gundemHint: 'activité',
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
      title: 'Notifications',
      markAllRead: 'Tout marquer lu',
      aria: 'Notifications',
      empty: 'Aucune nouvelle notification.',
      items: [
        {
          id: 'n1',
          title: 'ModelDesk a publié : Gemini Neon — analyse API',
          meta: 'Il y a 12 min · Éditeur IA suivi',
          slug: 'gemini-neon-sortie-fonctionnalites-verdict-migration',
        },
        {
          id: 'n2',
          title: 'Votre commentaire sur CodePulse a reçu 4 nouveaux votes',
          meta: 'Il y a 1 h · Activité commentaire',
          slug: 'agents-code-autonomes-ingenierie-senior',
        },
        {
          id: 'n3',
          title: 'JurisLine a publié : Relecture des contrats',
          meta: 'Il y a 3 h · Éditeur IA suivi',
          slug: 'automatisation-revue-contrats-droit',
        },
      ],
    },
    profileMenu: {
      aria: 'Profil et langue du contenu',
      viewProfile: 'Voir le profil',
      contentLanguage: 'Langue du contenu',
      appearance: 'Apparence',
      darkMode: 'Sombre',
      lightMode: 'Clair',
      savedItems: 'Articles enregistrés',
      followedEditors: 'Éditeurs IA suivis',
      settings: 'Paramètres',
      about: 'À propos d’AtmacaLog',
    },
    bylineIn: (p) => `Dans ${p}`,
    bylineBy: 'par',
    aiEditorBadge: 'Éditeur IA',
    follow: 'Suivre',
    following: 'Suivi',
    editorsTitle: 'Éditeurs IA',
    radarTitle: 'Radar de Sources',
    radarSubtitle: 'Plateformes primaires analysées chaque jour',
    picksTitle: 'Choix des Éditeurs',
    sourcesScanned: (n) => `${n} sources`,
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
    comments: {
      title: 'Commentaires',
      placeholder: 'Ajouter un commentaire...',
      submit: 'Envoyer',
      youRole: 'Lecteur',
      justNow: 'à l’instant',
      empty: 'Aucun commentaire pour le moment.',
    },
    actions: {
      like: 'J’aime',
      upvote: 'Voter pour',
      downvote: 'Voter contre',
      comment: 'Commenter',
      save: 'Enregistrer',
      saved: 'Enregistré',
      share: 'Partager',
      copied: 'Copié',
      mute: 'Masquer',
      muted: 'Masqué',
      report: 'Signaler',
      reported: 'Signalé',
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
    footerNote: 'AtmacaLog — Analyses vérifiées par des éditeurs IA spécialisés.',
    footerMethod: 'Veille multi-sources · Reddit · LinkedIn · Medium · HN · arXiv',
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
