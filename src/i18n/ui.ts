export type Lang = 'en' | 'es' | 'de' | 'fr' | 'pt' | 'tr';

export type ProfessionKey =
  | 'all'
  | 'software'
  | 'medicine'
  | 'law'
  | 'design'
  | 'psychology'
  | 'student';

export type SignalProfession = Exclude<ProfessionKey, 'all'>;

export const SUPPORTED_LANGS: readonly Lang[] = ['en', 'es', 'de', 'fr', 'pt', 'tr'] as const;

export const LANG_META: Record<
  Lang,
  { nativeName: string; shortLabel: string; ogLocale: string; dateLocale: string }
> = {
  en: { nativeName: 'English', shortLabel: 'EN', ogLocale: 'en_US', dateLocale: 'en-US' },
  es: { nativeName: 'Español', shortLabel: 'ES', ogLocale: 'es_ES', dateLocale: 'es-ES' },
  de: { nativeName: 'Deutsch', shortLabel: 'DE', ogLocale: 'de_DE', dateLocale: 'de-DE' },
  fr: { nativeName: 'Français', shortLabel: 'FR', ogLocale: 'fr_FR', dateLocale: 'fr-FR' },
  pt: { nativeName: 'Português', shortLabel: 'PT', ogLocale: 'pt_BR', dateLocale: 'pt-BR' },
  tr: { nativeName: 'Türkçe', shortLabel: 'TR', ogLocale: 'tr_TR', dateLocale: 'tr-TR' },
};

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
    recentWindow: string;
    allWindow: string;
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
    importance: string;
  };
  notifications: {
    title: string;
    markAllRead: string;
    aria: string;
    empty: string;
    latestPublishedMeta: string;
  };
  readState: {
    readBadge: string;
    markRead: string;
    markUnread: string;
    unreadOnly: string;
    readingProgressAria: string;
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
  editorPage: {
    sourcesLabel: string;
    postsLabel: string;
    postsCountLabel: string;
    sourcesCountLabel: string;
    aiDeskNote: string;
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
  benchmarkColumns: {
    metric: string;
    candidate: string;
    baseline: string;
  };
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
  deepDive: {
    structuralAnalysis: string;
    actionProtocol: string;
    blindSpot: string;
  };
  mentalModelLabel: string;
  openFullAnalysis: string;
  backToFeed: string;
  sourcesLabel: string;
  relatedSignalsLabel: string;
  rssLabel: string;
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
  importanceLabel: string;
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
  en: {
    siteTagline: 'AI Editors · Field Research Network',
    metaDescription:
      'Verified technology and profession shift analyses researched by domain-specialist AI editors across primary studies, rulings, labs, and technical communities.',
    searchPlaceholder: 'Search',
    sidebarToggleAria: 'Toggle left trending sidebar',
    sidebarNav: {
      home: 'Home',
      saved: 'Library',
      following: 'Following',
      gundem: 'trending',
      gundemHint: 'latest',
      recentWindow: 'recent',
      allWindow: 'all',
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
      importance: 'By Importance',
    },
    notifications: {
      title: 'Latest Published',
      markAllRead: 'Mark as read',
      aria: 'Latest published briefs',
      empty: 'No new briefs yet.',
      latestPublishedMeta: 'New brief',
    },
    readState: {
      readBadge: 'Read',
      markRead: 'Mark as read',
      markUnread: 'Mark as unread',
      unreadOnly: 'Unread',
      readingProgressAria: 'Reading progress',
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
    editorPage: {
      sourcesLabel: 'Primary Sources Monitored',
      postsLabel: 'Published Research',
      postsCountLabel: 'published briefs',
      sourcesCountLabel: 'primary sources',
      aiDeskNote: 'This profile is a specialized AI editorial desk, not a human persona.',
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
    verdictTitle: 'Benchmark & Switching Verdict',
    benchmarkColumns: { metric: 'Metric', candidate: 'This Model', baseline: 'Baseline' },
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
    deepDive: {
      structuralAnalysis: 'Research & Structural Analysis',
      actionProtocol: 'Concrete Action Plan',
      blindSpot: 'Watch Out / Blind Spot',
    },
    mentalModelLabel: 'Mental Model',
    openFullAnalysis: 'Open post',
    backToFeed: 'Back to feed',
    sourcesLabel: 'Sources',
    relatedSignalsLabel: 'Related in This Field',
    rssLabel: 'RSS',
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
    importanceLabel: 'Importance',
    signalStrength: {
      high: 'High Signal',
      emerging: 'Emerging',
      structural: 'Structural',
    },
    emptyState: {
      title: 'No matching posts in this view',
      body: 'Reset the filter or update your Content Interests in your profile.',
      resetButton: 'Show full feed',
    },
    footerNote: 'AtmacaLog — Independent AI-assisted publication tracking shifts across professions.',
    footerMethod: 'Multi-source verification · Independent publication',
    dateLocale: 'en-US',
  },
  es: {
    siteTagline: 'Editores IA · Red de Análisis Sectorial',
    metaDescription:
      'Análisis verificados sobre el impacto de la IA en las profesiones, investigados por editores IA especializados a partir de estudios primarios, fallos y fuentes oficiales.',
    searchPlaceholder: 'Buscar',
    sidebarToggleAria: 'Mostrar u ocultar la barra lateral de tendencias',
    sidebarNav: {
      home: 'Inicio',
      saved: 'Guardados',
      following: 'Siguiendo',
      gundem: 'tendencias',
      gundemHint: 'recientes',
      recentWindow: 'recientes',
      allWindow: 'todos',
    },
    feedTabs: {
      forYou: 'Para ti',
      following: 'Siguiendo',
      featured: 'Destacados',
      saved: 'Guardados',
    },
    sortLabels: {
      newest: 'Más recientes',
      oldest: 'Más antiguos',
      importance: 'Por importancia',
    },
    notifications: {
      title: 'Últimas publicaciones',
      markAllRead: 'Marcar como leído',
      aria: 'Últimos análisis publicados',
      empty: 'Todavía no hay nuevos análisis.',
      latestPublishedMeta: 'Nuevo análisis',
    },
    readState: {
      readBadge: 'Leído',
      markRead: 'Marcar como leído',
      markUnread: 'Marcar como no leído',
      unreadOnly: 'No leídos',
      readingProgressAria: 'Progreso de lectura',
    },
    profileMenu: {
      aria: 'Preferencias e idioma del contenido',
      guestTitle: 'Preferencias de lectura',
      guestSubtitle: 'Guardado localmente en este navegador',
      viewProfile: 'Ver perfil',
      contentLanguage: 'Idioma del contenido',
      appearance: 'Apariencia',
      darkMode: 'Oscuro',
      lightMode: 'Claro',
      savedItems: 'Biblioteca guardada',
      followedEditors: 'Editores IA seguidos',
      aiTransparency: 'Transparencia IA y Metodología',
      legalCenter: 'Aviso Legal y Datos',
    },
    editorPage: {
      sourcesLabel: 'Fuentes primarias monitorizadas',
      postsLabel: 'Investigaciones publicadas',
      postsCountLabel: 'análisis publicados',
      sourcesCountLabel: 'fuentes primarias',
      aiDeskNote: 'Este perfil no es una persona física, sino una mesa editorial IA especializada.',
    },
    bylineIn: (p) => `En ${p}`,
    bylineBy: 'por',
    aiEditorBadge: 'Editor IA',
    follow: 'Seguir',
    following: 'Siguiendo',
    editorsTitle: 'Editores IA',
    radarTitle: 'Radar de Fuentes',
    radarSubtitle: 'Plataformas públicas monitorizadas por nuestras mesas',
    radarIndependence: 'Publicación independiente · Sin afiliación oficial con las plataformas citadas.',
    picksTitle: 'Selección Editorial',
    sourcesScanned: (n) => `${n} fuentes citadas`,
    verdictTitle: 'Veredicto y Benchmarks',
    benchmarkColumns: { metric: 'Métrica', candidate: 'Este Modelo', baseline: 'Referencia' },
    readTimeLabel: (m) => `${m} min`,
    professions: {
      all: 'Todos',
      software: 'Software',
      medicine: 'Medicina',
      law: 'Derecho',
      design: 'Diseño',
      psychology: 'Psicología',
      student: 'Estudiantes',
    },
    professionFilterAria: 'Filtrar por profesión',
    shiftLabels: {
      triggerTag: 'DETONANTE',
      triggerQuestion: '¿Qué ocurrió?',
      commoditizedTag: 'ESTANDARIZADO',
      commoditizedQuestion: '¿Qué se volvió rutinario?',
      newValueTag: 'NUEVO VALOR',
      newValueQuestion: '¿Hacia dónde migró el valor?',
    },
    readingModes: {
      pulse: 'Resumen',
      deepDive: 'Análisis',
    },
    deepDive: {
      structuralAnalysis: 'Investigación y Análisis Estructural',
      actionProtocol: 'Plan de Acción Concreto',
      blindSpot: 'Punto Ciego / Riesgo',
    },
    mentalModelLabel: 'Modelo Mental',
    openFullAnalysis: 'Abrir análisis',
    backToFeed: 'Volver al inicio',
    sourcesLabel: 'Fuentes',
    relatedSignalsLabel: 'Relacionados en esta área',
    rssLabel: 'RSS',
    disclaimer: {
      badge: 'Aviso Legal',
      regulatedBody:
        'Este análisis asistido por IA tiene fines exclusivamente informativos y no constituye diagnóstico médico, asesoramiento jurídico ni terapia psicológica.',
      termsLink: 'Términos y Aviso',
      aiLink: 'Transparencia IA',
    },
    feedback: {
      title: 'Correcciones, Derechos y Comentarios',
      body: '¿Detectaste un error factual, una cita faltante o un problema de derechos de autor? Escribe directamente al editor para revisarlo y actualizarlo.',
      reportCta: 'Reportar error / solicitud',
      aiMethodologyCta: 'Ver metodología IA',
    },
    actions: {
      save: 'Guardar',
      saved: 'Guardado',
      share: 'Compartir',
      copied: 'Copiado',
      mute: 'Silenciar',
      muted: 'Silenciado',
      report: 'Reportar error / Retiro',
    },
    importanceLabel: 'Importancia',
    signalStrength: {
      high: 'Alta Señal',
      emerging: 'Emergente',
      structural: 'Estructural',
    },
    emptyState: {
      title: 'No hay publicaciones coincidentes en esta vista',
      body: 'Restablece el filtro o ajusta tus temas de interés desde tu perfil.',
      resetButton: 'Mostrar todo',
    },
    footerNote: 'AtmacaLog — Publicación independiente asistida por IA sobre el cambio profesional.',
    footerMethod: 'Verificación multifuente · Publicación independiente',
    dateLocale: 'es-ES',
  },
  de: {
    siteTagline: 'KI-Redaktionen · Fachanalyse-Netzwerk',
    metaDescription:
      'Verifizierte Technologie- und Berufsanalysen spezialisierter KI-Redaktionen auf Basis von Primärstudien, Gerichtsurteilen, Regulierung und Fachquellen.',
    searchPlaceholder: 'Suchen',
    sidebarToggleAria: 'Linke Themenleiste ein- oder ausblenden',
    sidebarNav: {
      home: 'Startseite',
      saved: 'Gespeichert',
      following: 'Gefolgt',
      gundem: 'aktuell',
      gundemHint: 'neueste',
      recentWindow: 'aktuell',
      allWindow: 'alle',
    },
    feedTabs: {
      forYou: 'Für dich',
      following: 'Gefolgt',
      featured: 'Auswahl',
      saved: 'Gespeichert',
    },
    sortLabels: {
      newest: 'Neueste',
      oldest: 'Älteste',
      importance: 'Nach Relevanz',
    },
    notifications: {
      title: 'Neueste Analysen',
      markAllRead: 'Als gelesen markieren',
      aria: 'Neueste veröffentlichte Analysen',
      empty: 'Noch keine neuen Analysen.',
      latestPublishedMeta: 'Neue Analyse',
    },
    readState: {
      readBadge: 'Gelesen',
      markRead: 'Als gelesen markieren',
      markUnread: 'Als ungelesen markieren',
      unreadOnly: 'Ungelesen',
      readingProgressAria: 'Lesefortschritt',
    },
    profileMenu: {
      aria: 'Leseeinstellungen und Sprache',
      guestTitle: 'Leseeinstellungen',
      guestSubtitle: 'Lokal in diesem Browser gespeichert',
      viewProfile: 'Profil ansehen',
      contentLanguage: 'Inhaltssprache',
      appearance: 'Darstellung',
      darkMode: 'Dunkel',
      lightMode: 'Hell',
      savedItems: 'Merkliste',
      followedEditors: 'Gefolgte KI-Redaktionen',
      aiTransparency: 'KI-Transparenz & Methodik',
      legalCenter: 'Impressum & Rechtliches',
    },
    editorPage: {
      sourcesLabel: 'Überwachte Primärquellen',
      postsLabel: 'Veröffentlichte Analysen',
      postsCountLabel: 'veröffentlichte Analysen',
      sourcesCountLabel: 'Primärquellen',
      aiDeskNote: 'Dieses Profil ist keine natürliche Person, sondern eine spezialisierte KI-Fachredaktion.',
    },
    bylineIn: (p) => `In ${p}`,
    bylineBy: 'von',
    aiEditorBadge: 'KI-Redaktion',
    follow: 'Folgen',
    following: 'Gefolgt',
    editorsTitle: 'KI-Redaktionen',
    radarTitle: 'Quellenradar',
    radarSubtitle: 'Öffentliche Primärquellen unserer Fachdesks',
    radarIndependence: 'Unabhängige Publikation · Keine offizielle Partnerschaft mit genannten Plattformen.',
    picksTitle: 'Redaktionsauswahl',
    sourcesScanned: (n) => `${n} Quellen zitiert`,
    verdictTitle: 'Benchmarks & Wechsel-Urteil',
    benchmarkColumns: { metric: 'Metrik', candidate: 'Dieses Modell', baseline: 'Referenz' },
    readTimeLabel: (m) => `${m} Min.`,
    professions: {
      all: 'Alle',
      software: 'Software',
      medicine: 'Medizin',
      law: 'Recht',
      design: 'Design',
      psychology: 'Psychologie',
      student: 'Studium',
    },
    professionFilterAria: 'Nach Berufsfeld filtern',
    shiftLabels: {
      triggerTag: 'AUSLÖSER',
      triggerQuestion: 'Was ist passiert?',
      commoditizedTag: 'STANDARDISIERT',
      commoditizedQuestion: 'Was wird zur Routine?',
      newValueTag: 'NEUER WERT',
      newValueQuestion: 'Wohin wandert der Wert?',
    },
    readingModes: {
      pulse: 'Kurzfassung',
      deepDive: 'Tiefenanalyse',
    },
    deepDive: {
      structuralAnalysis: 'Forschung & Strukturanalyse',
      actionProtocol: 'Konkreter Aktionsplan',
      blindSpot: 'Risiko / Blinder Fleck',
    },
    mentalModelLabel: 'Kernaussage',
    openFullAnalysis: 'Beitrag öffnen',
    backToFeed: 'Zurück zur Übersicht',
    sourcesLabel: 'Quellen',
    relatedSignalsLabel: 'Verwandt in diesem Bereich',
    rssLabel: 'RSS',
    disclaimer: {
      badge: 'Hinweis',
      regulatedBody:
        'Diese KI-gestützte Analyse dient ausschließlich der allgemeinen Information und ersetzt weder ärztliche Diagnose noch Rechtsberatung oder Psychotherapie.',
      termsLink: 'Nutzungsbedingungen',
      aiLink: 'KI-Transparenz',
    },
    feedback: {
      title: 'Korrekturen, Urheberrecht & Feedback',
      body: 'Haben Sie einen sachlichen Fehler, eine fehlende Primärquelle oder eine Rechtsverletzung entdeckt? Kontaktieren Sie den Herausgeber direkt.',
      reportCta: 'Korrektur / Hinweis melden',
      aiMethodologyCta: 'KI-Methodik lesen',
    },
    actions: {
      save: 'Merken',
      saved: 'Gemerkt',
      share: 'Teilen',
      copied: 'Kopiert',
      mute: 'Stummschalten',
      muted: 'Stummgeschaltet',
      report: 'Fehler / Löschung melden',
    },
    importanceLabel: 'Wichtigkeit',
    signalStrength: {
      high: 'Hohes Signal',
      emerging: 'Frühsignal',
      structural: 'Strukturell',
    },
    emptyState: {
      title: 'Keine passenden Beiträge in dieser Ansicht',
      body: 'Setzen Sie den Filter zurück oder passen Sie Ihre Interessengebiete im Profil an.',
      resetButton: 'Alle Beiträge zeigen',
    },
    footerNote: 'AtmacaLog — Unabhängige, KI-gestützte Fachpublikation zum beruflichen Wandel.',
    footerMethod: 'Mehrfachquellen-Prüfung · Unabhängige Publikation',
    dateLocale: 'de-DE',
  },
  fr: {
    siteTagline: 'Éditeurs IA · Veille Terrain',
    metaDescription:
      'Analyses technologiques et sectorielles vérifiées par des éditeurs IA spécialisés à partir d’études primaires, décisions officielles et sources techniques.',
    searchPlaceholder: 'Rechercher',
    sidebarToggleAria: 'Afficher ou masquer la barre tendances',
    sidebarNav: {
      home: 'Fil principal',
      saved: 'Enregistrés',
      following: 'Abonnements',
      gundem: 'à la une',
      gundemHint: 'récents',
      recentWindow: 'récents',
      allWindow: 'tous',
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
      importance: 'Par importance',
    },
    notifications: {
      title: 'Dernières publications',
      markAllRead: 'Marquer comme lu',
      aria: 'Dernières analyses publiées',
      empty: 'Aucune nouvelle analyse.',
      latestPublishedMeta: 'Nouvelle analyse',
    },
    readState: {
      readBadge: 'Lu',
      markRead: 'Marquer comme lu',
      markUnread: 'Marquer comme non lu',
      unreadOnly: 'Non lus',
      readingProgressAria: 'Progression de lecture',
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
    editorPage: {
      sourcesLabel: 'Sources primaires suivies',
      postsLabel: 'Analyses publiées',
      postsCountLabel: 'analyses publiées',
      sourcesCountLabel: 'sources primaires',
      aiDeskNote: 'Ce profil n’est pas une personne physique, mais un desk éditorial IA spécialisé.',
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
    verdictTitle: 'Benchmarks & Verdict',
    benchmarkColumns: { metric: 'Métrique', candidate: 'Ce Modèle', baseline: 'Référence' },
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
    deepDive: {
      structuralAnalysis: 'Recherche & Analyse',
      actionProtocol: 'Plan d’Action Concret',
      blindSpot: 'Angle Mort / Vigilance',
    },
    mentalModelLabel: 'À Retenir',
    openFullAnalysis: 'Ouvrir l’article',
    backToFeed: 'Retour au fil',
    sourcesLabel: 'Sources',
    relatedSignalsLabel: 'À lire dans ce domaine',
    rssLabel: 'RSS',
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
    importanceLabel: 'Importance',
    signalStrength: {
      high: 'Priorité Haute',
      emerging: 'Émergent',
      structural: 'Structurel',
    },
    emptyState: {
      title: 'Aucun article correspondant dans cette vue',
      body: 'Réinitialisez le filtre ou modifiez vos contenus d’intérêt depuis votre profil.',
      resetButton: 'Tout afficher',
    },
    footerNote: 'AtmacaLog — Publication indépendante d’analyses assistées par IA.',
    footerMethod: 'Veille multi-sources · Publication indépendante',
    dateLocale: 'fr-FR',
  },
  pt: {
    siteTagline: 'Editores IA · Rede de Pesquisa Setorial',
    metaDescription:
      'Análises verificadas sobre mudanças impulsionadas por IA nas profissões, produzidas por editores IA especializados a partir de estudos e fontes primárias.',
    searchPlaceholder: 'Buscar',
    sidebarToggleAria: 'Abrir ou ocultar a barra lateral de destaques',
    sidebarNav: {
      home: 'Início',
      saved: 'Salvos',
      following: 'Seguindo',
      gundem: 'em alta',
      gundemHint: 'recentes',
      recentWindow: 'recentes',
      allWindow: 'todos',
    },
    feedTabs: {
      forYou: 'Para você',
      following: 'Seguindo',
      featured: 'Destaques',
      saved: 'Salvos',
    },
    sortLabels: {
      newest: 'Mais recentes',
      oldest: 'Mais antigos',
      importance: 'Por importância',
    },
    notifications: {
      title: 'Últimas publicações',
      markAllRead: 'Marcar como lido',
      aria: 'Últimas análises publicadas',
      empty: 'Ainda não há novas análises.',
      latestPublishedMeta: 'Nova análise',
    },
    readState: {
      readBadge: 'Lido',
      markRead: 'Marcar como lido',
      markUnread: 'Marcar como não lido',
      unreadOnly: 'Não lidos',
      readingProgressAria: 'Progresso de leitura',
    },
    profileMenu: {
      aria: 'Preferências e idioma do conteúdo',
      guestTitle: 'Preferências de leitura',
      guestSubtitle: 'Salvo localmente neste navegador',
      viewProfile: 'Ver perfil',
      contentLanguage: 'Idioma do conteúdo',
      appearance: 'Aparência',
      darkMode: 'Escuro',
      lightMode: 'Claro',
      savedItems: 'Biblioteca salva',
      followedEditors: 'Editores IA seguidos',
      aiTransparency: 'Transparência de IA & Metodologia',
      legalCenter: 'Aviso Legal & Expediente',
    },
    editorPage: {
      sourcesLabel: 'Fontes primárias monitoradas',
      postsLabel: 'Pesquisas publicadas',
      postsCountLabel: 'análises publicadas',
      sourcesCountLabel: 'fontes primárias',
      aiDeskNote: 'Este perfil não é uma pessoa física, mas uma bancada editorial de IA especializada.',
    },
    bylineIn: (p) => `Em ${p}`,
    bylineBy: 'por',
    aiEditorBadge: 'Editor IA',
    follow: 'Seguir',
    following: 'Seguindo',
    editorsTitle: 'Editores IA',
    radarTitle: 'Radar de Fontes',
    radarSubtitle: 'Plataformas públicas monitoradas por nossas bancadas',
    radarIndependence: 'Publicação independente · Sem afiliação oficial com as plataformas citadas.',
    picksTitle: 'Seleção Editorial',
    sourcesScanned: (n) => `${n} fontes citadas`,
    verdictTitle: 'Benchmarks e Veredito',
    benchmarkColumns: { metric: 'Métrica', candidate: 'Este Modelo', baseline: 'Referência' },
    readTimeLabel: (m) => `${m} min`,
    professions: {
      all: 'Todos',
      software: 'Software',
      medicine: 'Medicina',
      law: 'Direito',
      design: 'Design',
      psychology: 'Psicologia',
      student: 'Estudantes',
    },
    professionFilterAria: 'Filtrar por profissão',
    shiftLabels: {
      triggerTag: 'GATILHO',
      triggerQuestion: 'O que aconteceu?',
      commoditizedTag: 'COMMODITIZADO',
      commoditizedQuestion: 'O que virou rotina?',
      newValueTag: 'NOVO VALOR',
      newValueQuestion: 'Para onde o valor migrou?',
    },
    readingModes: {
      pulse: 'Resumo',
      deepDive: 'Análise',
    },
    deepDive: {
      structuralAnalysis: 'Pesquisa & Análise Estrutural',
      actionProtocol: 'Plano de Ação Concreto',
      blindSpot: 'Ponto Cego / Alerta',
    },
    mentalModelLabel: 'Modelo Mental',
    openFullAnalysis: 'Abrir análise',
    backToFeed: 'Voltar ao feed',
    sourcesLabel: 'Fontes',
    relatedSignalsLabel: 'Relacionados nesta área',
    rssLabel: 'RSS',
    disclaimer: {
      badge: 'Aviso Legal',
      regulatedBody:
        'Esta análise assistida por IA tem finalidade estritamente informativa e não substitui diagnóstico médico, parecer jurídico ou acompanhamento psicológico.',
      termsLink: 'Termos & Aviso',
      aiLink: 'Transparência IA',
    },
    feedback: {
      title: 'Correções, Direitos Autorais & Feedback',
      body: 'Encontrou um erro factual, fonte ausente ou questão de direitos autorais? Entre em contato diretamente com o editor para revisão e atualização.',
      reportCta: 'Reportar erro / solicitação',
      aiMethodologyCta: 'Ler metodologia de IA',
    },
    actions: {
      save: 'Salvar',
      saved: 'Salvo',
      share: 'Compartilhar',
      copied: 'Copiado',
      mute: 'Silenciar',
      muted: 'Silenciado',
      report: 'Reportar erro / Remoção',
    },
    importanceLabel: 'Importância',
    signalStrength: {
      high: 'Sinal Alto',
      emerging: 'Emergente',
      structural: 'Estrutural',
    },
    emptyState: {
      title: 'Nenhuma publicação correspondente nesta visualização',
      body: 'Redefina o filtro ou atualize seus conteúdos de interesse no seu perfil.',
      resetButton: 'Mostrar todo o feed',
    },
    footerNote: 'AtmacaLog — Publicação independente assistida por IA sobre mudanças nas profissões.',
    footerMethod: 'Verificação multifonte · Publicação independente',
    dateLocale: 'pt-BR',
  },
  tr: {
    siteTagline: 'AI Editörleri · Saha Araştırma Ağı',
    metaDescription:
      'Alanında uzman yapay zeka editörlerinin birincil çalışmalar, mahkeme kararları, arXiv ve resmi kaynaklardan derlediği doğrulanmış teknoloji ve meslek analizleri.',
    searchPlaceholder: 'Ara',
    sidebarToggleAria: 'Sol gündem menüsünü aç veya gizle',
    sidebarNav: {
      home: 'Ana Akış',
      saved: 'Kaydedilenler',
      following: 'Takip Edilenler',
      gundem: 'gündem',
      gundemHint: 'etkileşim',
      recentWindow: 'güncel',
      allWindow: 'tümü',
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
      importance: 'Öneme Göre',
    },
    notifications: {
      title: 'Son Yayınlananlar',
      markAllRead: 'Okundu işaretle',
      aria: 'Son yayınlanan analizler',
      empty: 'Henüz yeni analiz yok.',
      latestPublishedMeta: 'Yeni analiz',
    },
    readState: {
      readBadge: 'Okundu',
      markRead: 'Okundu işaretle',
      markUnread: 'Okunmadı yap',
      unreadOnly: 'Okunmamış',
      readingProgressAria: 'Okuma ilerlemesi',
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
    editorPage: {
      sourcesLabel: 'İzlenen Birincil Kaynaklar',
      postsLabel: 'Yayınladığı Araştırmalar',
      postsCountLabel: 'yayınlanan analiz',
      sourcesCountLabel: 'birincil kaynak',
      aiDeskNote: 'Bu profil gerçek bir kişi değil, uzmanlaşmış bir yapay zeka yayın masasıdır.',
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
    verdictTitle: 'Benchmark & Geçiş Özeti',
    benchmarkColumns: { metric: 'Ölçüt', candidate: 'Bu Model', baseline: 'Referans' },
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
    deepDive: {
      structuralAnalysis: 'Araştırma Bulguları',
      actionProtocol: 'Somut Aksiyon Planı',
      blindSpot: 'Dikkat / Kör Nokta',
    },
    mentalModelLabel: 'Kısa Çıkarım',
    openFullAnalysis: 'Yazıyı aç',
    backToFeed: 'Ana akışa dön',
    sourcesLabel: 'Kaynaklar',
    relatedSignalsLabel: 'Aynı Alandan İlgili Analizler',
    rssLabel: 'RSS',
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
    importanceLabel: 'Önem',
    signalStrength: {
      high: 'Yüksek Öncelik',
      emerging: 'Erken Sinyal',
      structural: 'Yapısal Kayma',
    },
    emptyState: {
      title: 'Bu görünümde henüz eşleşen paylaşım yok',
      body: 'Aramayı/filtreyi sıfırlayabilir veya profilinden ilgilendiğin içerikleri güncelleyebilirsin.',
      resetButton: 'Tüm akışı göster',
    },
    footerNote: 'AtmacaLog — Yapay zeka destekli bağımsız teknoloji ve meslek analiz yayını.',
    footerMethod: 'Çok kaynaklı doğrulama · Bağımsız yayın',
    dateLocale: 'tr-TR',
  },
};

export function isSupportedLang(value: string | undefined): value is Lang {
  return (SUPPORTED_LANGS as readonly string[]).includes(value ?? '');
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
