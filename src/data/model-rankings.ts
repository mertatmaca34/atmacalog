import { formatSignalDate, type Lang } from '../i18n/ui';
import type { SignalData } from '../lib/signals';
import registryData from './ai-models-registry.json';
import mediaRegistryData from './media-models-registry.json';

export type EffortLabel = 'high' | 'xhigh' | 'max';
export type MediaCategory = 'video' | 'image' | 'speech' | 'audio' | 'decision';
export type ModelRankingCategory = 'llm' | MediaCategory;
export type RankingsPageTab = ModelRankingCategory | 'value';

export interface MediaModelEntry {
  rank: number;
  id: string;
  name: string;
  lab: string;
  labColor: string;
  elo: number;
  released: string;
  pricing: string;
  translationKey: string | null;
}

export interface MediaPendingEntry {
  id: string;
  name: string;
  lab: string;
  labColor: string;
  releaseDate: string;
  translationKey: string;
  highlight: Record<Lang, string>;
}

export interface MediaLeaderboardData {
  name: string;
  sourceUrl: string;
  models: MediaModelEntry[];
  pending: MediaPendingEntry[];
}

export interface RegistryModelRecord {
  id: string;
  name: string;
  shortName: string;
  lab: string;
  labColor: string;
  releaseDate: string;
  indexScore: number | null;
  effortLabel: EffortLabel | null;
  blendedPriceUsd?: number | null;
  archivedFromAa?: boolean;
  translationKey: string;
  highlight: Record<Lang, string>;
}

export interface ModelReleaseEntry {
  id: string;
  name: string;
  shortName: string;
  lab: string;
  labColor: string;
  releaseDate: string;
  indexScore: number;
  effortLabel: EffortLabel;
  blendedPriceUsd?: number | null;
  translationKey: string;
  highlight: Record<Lang, string>;
}

export interface RankedModelRow {
  model: ModelReleaseEntry;
  rank: number;
  prevRank: number | null;
  rankDelta: number | null;
  isNew: boolean;
}

export interface RankingSnapshot {
  stepIndex: number;
  date: string;
  releasedModel: ModelReleaseEntry;
  releasedRank: number;
  isNewLeader: boolean;
  leader: ModelReleaseEntry;
  leaderScore: number;
  standings: RankedModelRow[];
}

export interface RankingCopy {
  pageTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  navLabel: string;
  fullViewLink: string;
  collapseAria: string;
  expandAria: string;
  modeBump: string;
  modeScore: string;
  bumpHint: string;
  scoreHint: string;
  frontierEnvelopeLabel: string;
  prevAria: string;
  nextAria: string;
  playAria: string;
  pauseAria: string;
  stepPrefix: string;
  newBadge: string;
  newLeaderBadge: string;
  readPost: string;
  postBadge: string;
  crownHistoryTitle: string;
  showAllRows: string;
  showTopRows: string;
  table: {
    rank: string;
    delta: string;
    model: string;
    developer: string;
    platform: string;
    latencyCost: string;
    date: string;
    score: string;
  };
  methodology: {
    title: string;
    body: string;
    pillars: string[];
    sourceCta: string;
  };
  pendingSection: {
    title: string;
    subtitle: string;
    badge: string;
  };
}

export const RANKING_BENCHMARK_META = {
  name: registryData.benchmarkMeta.name,
  sourceUrl: registryData.benchmarkMeta.sourceUrl,
  updatedAt: registryData.updatedAt,
} as const;

const RAW_MODELS = (registryData.models as RegistryModelRecord[]).slice();

export const MODEL_RELEASES: ModelReleaseEntry[] = RAW_MODELS.filter(
  (m): m is ModelReleaseEntry => typeof m.indexScore === 'number' && !m.archivedFromAa
)
  .map((m) => ({
    ...m,
    effortLabel: (m.effortLabel ?? 'high') as EffortLabel,
  }))
  .sort((a, b) => a.releaseDate.localeCompare(b.releaseDate) || a.id.localeCompare(b.id));

export const ALL_TRACKED_MODELS: RegistryModelRecord[] = [...RAW_MODELS].sort(
  (a, b) => b.releaseDate.localeCompare(a.releaseDate) || b.id.localeCompare(a.id)
);

export const TRACKED_PENDING_MODELS: RegistryModelRecord[] = ALL_TRACKED_MODELS.filter(
  (m) => typeof m.indexScore !== 'number' && !m.archivedFromAa
);

const TRACKED_COUNT = MODEL_RELEASES.length;

export function computeRankingSnapshots(releases: ModelReleaseEntry[]): RankingSnapshot[] {
  let prevRankMap = new Map<string, number>();

  return releases.map((releasedModel, stepIndex) => {
    const activeModels = releases.slice(0, stepIndex + 1);
    const sorted = [...activeModels].sort((a, b) => {
      if (b.indexScore !== a.indexScore) return b.indexScore - a.indexScore;
      return b.releaseDate.localeCompare(a.releaseDate);
    });

    const nextRankMap = new Map<string, number>();
    const standings: RankedModelRow[] = sorted.map((model, idx) => {
      const rank = idx + 1;
      nextRankMap.set(model.id, rank);
      const prevRank = prevRankMap.get(model.id) ?? null;
      return {
        model,
        rank,
        prevRank,
        rankDelta: prevRank !== null ? prevRank - rank : null,
        isNew: model.id === releasedModel.id,
      };
    });

    prevRankMap = nextRankMap;
    const releasedRow = standings.find((row) => row.isNew)!;
    const leaderRow = standings[0];

    return {
      stepIndex,
      date: releasedModel.releaseDate,
      releasedModel,
      releasedRank: releasedRow.rank,
      isNewLeader: releasedRow.rank === 1,
      leader: leaderRow.model,
      leaderScore: leaderRow.model.indexScore,
      standings,
    };
  });
}

export const RANKING_COPY: Record<Lang, RankingCopy> = {
  en: {
    pageTitle: 'Best AI Models Ranking (2026) - AtmacaLog',
    metaDescription:
      'Live Artificial Analysis Intelligence Index v5.1 leaderboard ranking top frontier and open-weight AI models in 2026.',
    eyebrow: 'BEST AI MODELS',
    title: 'Best AI Models Leaderboard',
    subtitle: `Current standings across ${TRACKED_COUNT} scored model launches on Artificial Analysis Intelligence Index v5.1`,
    navLabel: 'Best AI Models',
    fullViewLink: 'Full view',
    collapseAria: 'Collapse ranking chart',
    expandAria: 'Expand ranking chart',
    modeBump: 'Rank Bump',
    modeScore: 'Index Score',
    bumpHint: 'Lower curve = higher rank (#1 on top). Click any release column or scrub below to inspect standings at that date.',
    scoreHint: 'Dashed step line marks the active #1 frontier ceiling score after each model launch.',
    frontierEnvelopeLabel: '#1 Frontier Ceiling',
    prevAria: 'Previous release',
    nextAria: 'Next release',
    playAria: 'Play timeline animation',
    pauseAria: 'Pause timeline animation',
    stepPrefix: 'Release',
    newBadge: 'NEW',
    newLeaderBadge: 'NEW #1',
    readPost: 'Read brief',
    postBadge: 'Brief',
    crownHistoryTitle: '#1 Leadership Handoffs',
    showAllRows: 'Show all',
    showTopRows: 'Top 5',
    table: {
      rank: '#',
      delta: 'Shift',
      model: 'Model',
      developer: 'Developer',
      platform: 'Provider',
      latencyCost: 'Latency · Cost',
      date: 'Released',
      score: 'AA Index v5.1',
    },
    methodology: {
      title: 'How Best AI Models Is Ranked',
      body: 'Each step isolates only the frontier models already shipped up to that release date, ranking them by highest published top-effort composite score on the Artificial Analysis Intelligence Index v5.1.',
      pillars: [
        '25% Knowledge Work (AA-Briefcase, AutomationBench-AA, GDP.pdf)',
        '25% Coding (FrontierCode-AA 2.0, Terminal-Bench)',
        '25% Science (Terminal-Bench-Science, CritPt Hard Subset)',
        '25% General Reasoning (HLE-Diamond, AA-Omniscience)',
      ],
      sourceCta: 'Verify live index at Artificial Analysis →',
    },
    pendingSection: {
      title: 'Models awaiting benchmark scores',
      subtitle: 'Recently covered models whose composite benchmark rating has not been published yet.',
      badge: 'Pending',
    },
  },
  es: {
    pageTitle: 'Mejores Modelos de IA (2026) - AtmacaLog',
    metaDescription:
      'Clasificación actualizada de los mejores modelos de IA según Artificial Analysis Intelligence Index v5.1 en 2026.',
    eyebrow: 'MEJORES MODELOS',
    title: 'Clasificación de los Mejores Modelos de IA',
    subtitle: `Posiciones actuales de ${TRACKED_COUNT} modelos evaluados en Artificial Analysis Intelligence Index v5.1`,
    navLabel: 'Mejores Modelos',
    fullViewLink: 'Vista completa',
    collapseAria: 'Contraer gráfico de ranking',
    expandAria: 'Expandir gráfico de ranking',
    modeBump: 'Ranking (#)',
    modeScore: 'Puntuación',
    bumpHint: 'Más arriba = mejor puesto (#1 arriba). Haz clic en cualquier fecha o usa la barra temporal para ver esa clasificación.',
    scoreHint: 'La línea escalonada discontinua marca el techo #1 tras cada lanzamiento.',
    frontierEnvelopeLabel: 'Techo #1',
    prevAria: 'Lanzamiento anterior',
    nextAria: 'Siguiente lanzamiento',
    playAria: 'Reproducir cronología',
    pauseAria: 'Pausar cronología',
    stepPrefix: 'Lanzamiento',
    newBadge: 'NUEVO',
    newLeaderBadge: 'NUEVO #1',
    readPost: 'Leer análisis',
    postBadge: 'Nota',
    crownHistoryTitle: 'Relevos en el #1',
    showAllRows: 'Ver todos',
    showTopRows: 'Top 5',
    table: {
      rank: '#',
      delta: 'Cambio',
      model: 'Modelo',
      developer: 'Desarrollador',
      platform: 'Proveedor',
      latencyCost: 'Latencia · Coste',
      date: 'Salida',
      score: 'AA Index v5.1',
    },
    methodology: {
      title: 'Cómo Se Calcula el Ranking de Mejores Modelos',
      body: 'Cada paso incluye únicamente los modelos publicados hasta esa fecha y los ordena según la puntuación compuesta de máximo esfuerzo verificada en Artificial Analysis Intelligence Index v5.1.',
      pillars: [
        '25% Trabajo de Conocimiento (AA-Briefcase, AutomationBench-AA, GDP.pdf)',
        '25% Programación (FrontierCode-AA 2.0, Terminal-Bench)',
        '25% Ciencia (Terminal-Bench-Science, CritPt Hard Subset)',
        '25% Razonamiento General (HLE-Diamond, AA-Omniscience)',
      ],
      sourceCta: 'Verificar índice en Artificial Analysis →',
    },
    pendingSection: {
      title: 'Modelos aún sin puntuación',
      subtitle: 'Modelos recientes cuya evaluación oficial aún no ha sido publicada.',
      badge: 'Pendiente',
    },
  },
  de: {
    pageTitle: 'Beste KI-Modelle Rangliste (2026) - AtmacaLog',
    metaDescription:
      'Aktuelle Rangliste der besten KI-Modelle im Artificial Analysis Intelligence Index v5.1.',
    eyebrow: 'BESTE KI-MODELLE',
    title: 'Rangliste der besten KI-Modelle',
    subtitle: `Aktuelle Platzierung über ${TRACKED_COUNT} bewertete Modelle im Artificial Analysis Intelligence Index v5.1`,
    navLabel: 'Beste KI-Modelle',
    fullViewLink: 'Vollansicht',
    collapseAria: 'Ranking-Diagramm einklappen',
    expandAria: 'Ranking-Diagramm ausklappen',
    modeBump: 'Rangverlauf',
    modeScore: 'Indexwert',
    bumpHint: 'Weiter oben = besserer Rang (#1 oben). Auf ein Datum klicken oder den Regler verschieben, um den Stand zu prüfen.',
    scoreHint: 'Die gestrichelte Stufenlinie zeigt die jeweils führende #1-Marke nach jedem Release.',
    frontierEnvelopeLabel: '#1-Bestmarke',
    prevAria: 'Vorheriger Release',
    nextAria: 'Nächster Release',
    playAria: 'Animation abspielen',
    pauseAria: 'Animation pausieren',
    stepPrefix: 'Release',
    newBadge: 'NEU',
    newLeaderBadge: 'NEUE #1',
    readPost: 'Briefing lesen',
    postBadge: 'Bericht',
    crownHistoryTitle: '#1-Führungswechsel',
    showAllRows: 'Alle zeigen',
    showTopRows: 'Top 5',
    table: {
      rank: '#',
      delta: 'Trend',
      model: 'Modell',
      developer: 'Anbieter',
      platform: 'Plattform',
      latencyCost: 'Latenz · Preis',
      date: 'Start',
      score: 'AA Index v5.1',
    },
    methodology: {
      title: 'Aufbau der Beste-KI-Modelle-Rangliste',
      body: 'Jeder Zeitschritt berücksichtigt ausschließlich die bis zu diesem Datum veröffentlichten Modelle und sortiert sie nach ihrem Top-Effort-Wert im Artificial Analysis Intelligence Index v5.1.',
      pillars: [
        '25 % Wissensarbeit (AA-Briefcase, AutomationBench-AA, GDP.pdf)',
        '25 % Coding (FrontierCode-AA 2.0, Terminal-Bench)',
        '25 % Wissenschaft (Terminal-Bench-Science, CritPt Hard Subset)',
        '25 % Allgemeines Denken (HLE-Diamond, AA-Omniscience)',
      ],
      sourceCta: 'Live-Index bei Artificial Analysis ansehen →',
    },
    pendingSection: {
      title: 'Noch unbewertete Modelle',
      subtitle: 'Aktuelle Modelle, für die noch kein offizieller Benchmark-Wert vorliegt.',
      badge: 'Ausstehend',
    },
  },
  fr: {
    pageTitle: 'Meilleurs Modèles IA (2026) - AtmacaLog',
    metaDescription:
      'Classement actualisé des meilleurs modèles d’IA selon l’Artificial Analysis Intelligence Index v5.1.',
    eyebrow: 'MEILLEURS MODÈLES',
    title: 'Classement des Meilleurs Modèles IA',
    subtitle: `Classement actuel des ${TRACKED_COUNT} modèles évalués sur l’Artificial Analysis Intelligence Index v5.1`,
    navLabel: 'Meilleurs Modèles',
    fullViewLink: 'Vue complète',
    collapseAria: 'Réduire le graphique',
    expandAria: 'Déplier le graphique',
    modeBump: 'Rangs (#)',
    modeScore: 'Score Index',
    bumpHint: 'Plus haut = meilleur rang (#1 en haut). Cliquez sur une date ou déplacez le curseur pour inspecter le tableau.',
    scoreHint: 'La courbe en escalier pointillée indique le plafond #1 atteint après chaque lancement.',
    frontierEnvelopeLabel: 'Plafond #1',
    prevAria: 'Sortie précédente',
    nextAria: 'Sortie suivante',
    playAria: 'Lire la chronologie',
    pauseAria: 'Mettre en pause',
    stepPrefix: 'Sortie',
    newBadge: 'NOUVEAU',
    newLeaderBadge: 'NOUVEAU #1',
    readPost: 'Lire la fiche',
    postBadge: 'Note',
    crownHistoryTitle: 'Passages de relais au #1',
    showAllRows: 'Tout afficher',
    showTopRows: 'Top 5',
    table: {
      rank: '#',
      delta: 'Écart',
      model: 'Modèle',
      developer: 'Éditeur',
      platform: 'Fournisseur',
      latencyCost: 'Latence · Coût',
      date: 'Sortie',
      score: 'AA Index v5.1',
    },
    methodology: {
      title: 'Méthodologie des Meilleurs Modèles',
      body: 'Chaque étape ne retient que les modèles déjà disponibles à cette date et les classe selon leur score composite maximal publié sur l’Artificial Analysis Intelligence Index v5.1.',
      pillars: [
        '25 % Travail de connaissance (AA-Briefcase, AutomationBench-AA, GDP.pdf)',
        '25 % Code (FrontierCode-AA 2.0, Terminal-Bench)',
        '25 % Sciences (Terminal-Bench-Science, CritPt Hard Subset)',
        '25 % Raisonnement général (HLE-Diamond, AA-Omniscience)',
      ],
      sourceCta: 'Vérifier l’index sur Artificial Analysis →',
    },
    pendingSection: {
      title: 'Modèles pas encore notés',
      subtitle: 'Modèles récents dont le score officiel n’a pas encore été publié.',
      badge: 'En attente',
    },
  },
  pt: {
    pageTitle: 'Melhores Modelos de IA (2026) - AtmacaLog',
    metaDescription:
      'Classificação atualizada dos melhores modelos de IA no Artificial Analysis Intelligence Index v5.1.',
    eyebrow: 'MELHORES MODELOS',
    title: 'Ranking dos Melhores Modelos de IA',
    subtitle: `Classificação atual de ${TRACKED_COUNT} modelos avaliados no Artificial Analysis Intelligence Index v5.1`,
    navLabel: 'Melhores Modelos',
    fullViewLink: 'Visão completa',
    collapseAria: 'Recolher gráfico de ranking',
    expandAria: 'Expandir gráfico de ranking',
    modeBump: 'Posição (#)',
    modeScore: 'Pontuação',
    bumpHint: 'Mais acima = melhor posição (#1 no topo). Clique em qualquer data ou arraste a barra abaixo para ver a tabela.',
    scoreHint: 'A linha tracejada em degraus indica o teto #1 vigente após cada lançamento.',
    frontierEnvelopeLabel: 'Teto #1',
    prevAria: 'Lançamento anterior',
    nextAria: 'Próximo lançamento',
    playAria: 'Reproduzir linha do tempo',
    pauseAria: 'Pausar linha do tempo',
    stepPrefix: 'Lançamento',
    newBadge: 'NOVO',
    newLeaderBadge: 'NOVO #1',
    readPost: 'Ler resumo',
    postBadge: 'Nota',
    crownHistoryTitle: 'Trocas de Liderança (#1)',
    showAllRows: 'Mostrar tudo',
    showTopRows: 'Top 5',
    table: {
      rank: '#',
      delta: 'Variação',
      model: 'Modelo',
      developer: 'Desenvolvedor',
      platform: 'Provedor',
      latencyCost: 'Latência · Custo',
      date: 'Data',
      score: 'AA Index v5.1',
    },
    methodology: {
      title: 'Como o Ranking de Melhores Modelos É Calculado',
      body: 'Cada etapa considera apenas os modelos já lançados até aquela data, ordenando pela pontuação composta de esforço máximo no Artificial Analysis Intelligence Index v5.1.',
      pillars: [
        '25% Trabalho de Conhecimento (AA-Briefcase, AutomationBench-AA, GDP.pdf)',
        '25% Programação (FrontierCode-AA 2.0, Terminal-Bench)',
        '25% Ciência (Terminal-Bench-Science, CritPt Hard Subset)',
        '25% Raciocínio Geral (HLE-Diamond, AA-Omniscience)',
      ],
      sourceCta: 'Conferir índice ao vivo na Artificial Analysis →',
    },
    pendingSection: {
      title: 'Modelos ainda sem pontuação',
      subtitle: 'Modelos recentes cuja avaliação oficial ainda não foi publicada.',
      badge: 'Pendente',
    },
  },
  tr: {
    pageTitle: 'En İyi Yapay Zeka Modelleri Sıralaması (2026) - AtmacaLog',
    metaDescription:
      'Artificial Analysis Intelligence Index v5.1 sonuçlarına göre en iyi yapay zeka modellerinin güncel sıralaması.',
    eyebrow: 'EN İYİ MODELLER',
    title: 'En İyi Yapay Zeka Modelleri Sıralaması',
    subtitle: `Artificial Analysis Intelligence Index v5.1 ile puanlanan ${TRACKED_COUNT} modelin güncel sıralaması`,
    navLabel: 'En İyi Modeller',
    fullViewLink: 'Tam görünüm',
    collapseAria: 'Sıralama grafiğini daralt',
    expandAria: 'Sıralama grafiğini genişlet',
    modeBump: 'Sıralama (#)',
    modeScore: 'İndeks Puanı',
    bumpHint: 'Yukarıdaki çizgi = daha iyi sıra (#1 en üstte). İstediğiniz çıkış tarihine tıklayın veya aşağıdaki zaman çubuğunu kaydırın.',
    scoreHint: 'Kesikli basamak çizgisi, her model çıkışından sonra oluşan #1 genel liderlik tavanını gösterir.',
    frontierEnvelopeLabel: '#1 Liderlik Tavanı',
    prevAria: 'Önceki çıkış',
    nextAria: 'Sonraki çıkış',
    playAria: 'Zaman çizelgesini oynat',
    pauseAria: 'Duraklat',
    stepPrefix: 'Çıkış',
    newBadge: 'YENİ',
    newLeaderBadge: 'YENİ #1',
    readPost: 'Habere git',
    postBadge: 'Özet',
    crownHistoryTitle: '#1 Liderlik El Değiştirmeleri',
    showAllRows: 'Tümünü göster',
    showTopRows: 'İlk 5',
    table: {
      rank: '#',
      delta: 'Değişim',
      model: 'Model',
      developer: 'Geliştirici',
      platform: 'Sağlayıcı',
      latencyCost: 'Gecikme · Ücret',
      date: 'Çıkış',
      score: 'AA Index v5.1',
    },
    methodology: {
      title: 'En İyi Modeller Sıralaması Nasıl Hesaplandı?',
      body: 'Her zaman adımında yalnızca o tarihe kadar piyasaya çıkmış modeller dahil edilir ve Artificial Analysis Intelligence Index v5.1 en yüksek akıl yürütme (max/xhigh/high) bileşik puanına göre sıralanır.',
      pillars: [
        '%25 Bilgi İşi (AA-Briefcase, AutomationBench-AA, GDP.pdf)',
        '%25 Kodlama (FrontierCode-AA 2.0, Terminal-Bench)',
        '%25 Bilim (Terminal-Bench-Science, CritPt Hard Subset)',
        '%25 Genel Akıl Yürütme (HLE-Diamond, AA-Omniscience)',
      ],
      sourceCta: 'Canlı indeksi Artificial Analysis üzerinde incele →',
    },
    pendingSection: {
      title: 'Henüz puanı belirlenmemiş modeller',
      subtitle: 'AtmacaLog tarafından incelenen, henüz resmi sıralama puanı yayımlanmamış yeni modeller.',
      badge: 'Bekleniyor',
    },
  },
};

export const GENERAL_LLM_CHART_KEYS = new Set<string>([
  'november-2026-frontier-pricing-routing',
]);

export const MEDIA_LEADERBOARDS: Record<MediaCategory, MediaLeaderboardData> = {
  video: mediaRegistryData.video as MediaLeaderboardData,
  image: mediaRegistryData.image as MediaLeaderboardData,
  speech: mediaRegistryData.speech as MediaLeaderboardData,
  audio: mediaRegistryData.audio as MediaLeaderboardData,
  decision: mediaRegistryData.decision as MediaLeaderboardData,
};

export interface CategoryMetaCopy {
  tabLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  scoreLabel: string;
}

export const MODEL_CATEGORY_COPY: Record<Lang, Record<ModelRankingCategory, CategoryMetaCopy>> = {
  en: {
    llm: {
      tabLabel: 'Text & Reasoning (LLM)',
      eyebrow: 'BEST AI MODELS · LLM',
      title: 'Best Text & Reasoning AI Models',
      subtitle: 'Composite capability leaderboard on Artificial Analysis Intelligence Index v5.1',
      scoreLabel: 'AA Index v5.1',
    },
    video: {
      tabLabel: 'Video',
      eyebrow: 'BEST VIDEO MODELS',
      title: 'Best AI Video Generation Models',
      subtitle: 'Pairwise human-preference Elo leaderboard on Artificial Analysis Video Arena',
      scoreLabel: 'Elo',
    },
    image: {
      tabLabel: 'Image',
      eyebrow: 'BEST IMAGE MODELS',
      title: 'Best AI Image Generation Models',
      subtitle: 'Pairwise human-preference Elo leaderboard on Artificial Analysis Image Arena',
      scoreLabel: 'Elo',
    },
    speech: {
      tabLabel: 'Live Voice (S2S)',
      eyebrow: 'BEST LIVE VOICE MODELS',
      title: 'Best Real-Time Speech-to-Speech Models',
      subtitle: 'Composite quality, reasoning & task success on Artificial Analysis Speech to Speech Index v2',
      scoreLabel: 'S2S Index',
    },
    audio: {
      tabLabel: 'Text-to-Speech (TTS)',
      eyebrow: 'BEST AUDIO & VOICE MODELS',
      title: 'Best AI Speech & Voice Models',
      subtitle: 'Quality Elo leaderboard on Artificial Analysis Provider Voice Arena',
      scoreLabel: 'Elo',
    },
    decision: {
      tabLabel: 'Decision & Routing',
      eyebrow: 'BEST DECISION MODELS',
      title: 'Best AI Decision & Routing Models',
      subtitle: 'Accuracy & calibration standings on Artificial Analysis Decision Index v2.1',
      scoreLabel: 'Decision Index',
    },
  },
  es: {
    llm: {
      tabLabel: 'Texto y Razonamiento (LLM)',
      eyebrow: 'MEJORES MODELOS · LLM',
      title: 'Mejores Modelos de Texto y Razonamiento',
      subtitle: 'Clasificación compuesta en Artificial Analysis Intelligence Index v5.1',
      scoreLabel: 'AA Index v5.1',
    },
    video: {
      tabLabel: 'Video',
      eyebrow: 'MEJORES MODELOS DE VIDEO',
      title: 'Mejores Modelos de Generación de Video',
      subtitle: 'Clasificación Elo por preferencia humana en Artificial Analysis Video Arena',
      scoreLabel: 'Elo',
    },
    image: {
      tabLabel: 'Imagen',
      eyebrow: 'MEJORES MODELOS DE IMAGEN',
      title: 'Mejores Modelos de Generación de Imagen',
      subtitle: 'Clasificación Elo por preferencia humana en Artificial Analysis Image Arena',
      scoreLabel: 'Elo',
    },
    speech: {
      tabLabel: 'Voz en Vivo (S2S)',
      eyebrow: 'MEJORES MODELOS DE VOZ EN VIVO',
      title: 'Mejores Modelos Speech-to-Speech en Tiempo Real',
      subtitle: 'Clasificación compuesta en Artificial Analysis Speech to Speech Index v2',
      scoreLabel: 'S2S Index',
    },
    audio: {
      tabLabel: 'Texto a Voz (TTS)',
      eyebrow: 'MEJORES MODELOS DE VOZ Y AUDIO',
      title: 'Mejores Modelos de Voz y Audio',
      subtitle: 'Clasificación Elo de calidad en Artificial Analysis Provider Voice Arena',
      scoreLabel: 'Elo',
    },
    decision: {
      tabLabel: 'Decisión y Enrutado',
      eyebrow: 'MEJORES MODELOS DE DECISIÓN',
      title: 'Mejores Modelos de Decisión y Enrutamiento',
      subtitle: 'Clasificación en Artificial Analysis Decision Index v2.1',
      scoreLabel: 'Decision Index',
    },
  },
  de: {
    llm: {
      tabLabel: 'Text & Reasoning (LLM)',
      eyebrow: 'BESTE KI-MODELLE · LLM',
      title: 'Beste Text- & Reasoning-KI-Modelle',
      subtitle: 'Gesamtrangliste nach Artificial Analysis Intelligence Index v5.1',
      scoreLabel: 'AA Index v5.1',
    },
    video: {
      tabLabel: 'Video',
      eyebrow: 'BESTE VIDEO-MODELLE',
      title: 'Beste KI-Videomodelle',
      subtitle: 'Elo-Rangliste nach menschlicher Präferenz in der Artificial Analysis Video Arena',
      scoreLabel: 'Elo',
    },
    image: {
      tabLabel: 'Bild',
      eyebrow: 'BESTE BILD-MODELLE',
      title: 'Beste KI-Bildmodelle',
      subtitle: 'Elo-Rangliste nach menschlicher Präferenz in der Artificial Analysis Image Arena',
      scoreLabel: 'Elo',
    },
    speech: {
      tabLabel: 'Live-Sprache (S2S)',
      eyebrow: 'BESTE LIVE-SPRACHMODELLE',
      title: 'Beste Echtzeit-Speech-to-Speech-Modelle',
      subtitle: 'Gesamtrangliste im Artificial Analysis Speech to Speech Index v2',
      scoreLabel: 'S2S Index',
    },
    audio: {
      tabLabel: 'Text-to-Speech (TTS)',
      eyebrow: 'BESTE AUDIO- & SPRACHMODELLE',
      title: 'Beste KI-Sprach- & Audiomodelle',
      subtitle: 'Qualitäts-Elo-Rangliste in der Artificial Analysis Voice Arena',
      scoreLabel: 'Elo',
    },
    decision: {
      tabLabel: 'Decision & Routing',
      eyebrow: 'BESTE DECISION-MODELLE',
      title: 'Beste KI-Entscheidungs- & Routing-Modelle',
      subtitle: 'Rangliste nach dem Artificial Analysis Decision Index v2.1',
      scoreLabel: 'Decision Index',
    },
  },
  fr: {
    llm: {
      tabLabel: 'Texte & Raisonnement (LLM)',
      eyebrow: 'MEILLEURS MODÈLES · LLM',
      title: 'Meilleurs Modèles Texte & Raisonnement',
      subtitle: 'Classement composite sur Artificial Analysis Intelligence Index v5.1',
      scoreLabel: 'AA Index v5.1',
    },
    video: {
      tabLabel: 'Vidéo',
      eyebrow: 'MEILLEURS MODÈLES VIDÉO',
      title: 'Meilleurs Modèles de Génération Vidéo',
      subtitle: 'Classement Elo par préférence humaine sur Artificial Analysis Video Arena',
      scoreLabel: 'Elo',
    },
    image: {
      tabLabel: 'Image',
      eyebrow: 'MEILLEURS MODÈLES IMAGE',
      title: 'Meilleurs Modèles de Génération d’Image',
      subtitle: 'Classement Elo par préférence humaine sur Artificial Analysis Image Arena',
      scoreLabel: 'Elo',
    },
    speech: {
      tabLabel: 'Voix Temps Réel (S2S)',
      eyebrow: 'MEILLEURS MODÈLES VOIX TEMPS RÉEL',
      title: 'Meilleurs Modèles Speech-to-Speech Temps Réel',
      subtitle: 'Classement composite sur Artificial Analysis Speech to Speech Index v2',
      scoreLabel: 'S2S Index',
    },
    audio: {
      tabLabel: 'Synthèse Vocale (TTS)',
      eyebrow: 'MEILLEURS MODÈLES AUDIO & VOIX',
      title: 'Meilleurs Modèles Voix & Audio IA',
      subtitle: 'Classement Elo de qualité sur Artificial Analysis Voice Arena',
      scoreLabel: 'Elo',
    },
    decision: {
      tabLabel: 'Décision & Routage',
      eyebrow: 'MEILLEURS MODÈLES DÉCISIONNELS',
      title: 'Meilleurs Modèles de Décision et Routage',
      subtitle: 'Classement sur l’Artificial Analysis Decision Index v2.1',
      scoreLabel: 'Decision Index',
    },
  },
  pt: {
    llm: {
      tabLabel: 'Texto e Raciocínio (LLM)',
      eyebrow: 'MELHORES MODELOS · LLM',
      title: 'Melhores Modelos de Texto e Raciocínio',
      subtitle: 'Ranking composto no Artificial Analysis Intelligence Index v5.1',
      scoreLabel: 'AA Index v5.1',
    },
    video: {
      tabLabel: 'Vídeo',
      eyebrow: 'MELHORES MODELOS DE VÍDEO',
      title: 'Melhores Modelos de Geração de Vídeo',
      subtitle: 'Ranking Elo por preferência humana na Artificial Analysis Video Arena',
      scoreLabel: 'Elo',
    },
    image: {
      tabLabel: 'Imagem',
      eyebrow: 'MELHORES MODELOS DE IMAGEM',
      title: 'Melhores Modelos de Geração de Imagem',
      subtitle: 'Ranking Elo por preferência humana na Artificial Analysis Image Arena',
      scoreLabel: 'Elo',
    },
    speech: {
      tabLabel: 'Voz ao Vivo (S2S)',
      eyebrow: 'MELHORES MODELOS DE VOZ AO VIVO',
      title: 'Melhores Modelos Speech-to-Speech em Tempo Real',
      subtitle: 'Ranking composto no Artificial Analysis Speech to Speech Index v2',
      scoreLabel: 'S2S Index',
    },
    audio: {
      tabLabel: 'Texto para Voz (TTS)',
      eyebrow: 'MELHORES MODELOS DE VOZ E ÁUDIO',
      title: 'Melhores Modelos de Voz e Áudio IA',
      subtitle: 'Ranking Elo de qualidade na Artificial Analysis Voice Arena',
      scoreLabel: 'Elo',
    },
    decision: {
      tabLabel: 'Decisão e Roteamento',
      eyebrow: 'MELHORES MODELOS DE DECISÃO',
      title: 'Melhores Modelos de Decisão e Roteamento',
      subtitle: 'Classificação no Artificial Analysis Decision Index v2.1',
      scoreLabel: 'Decision Index',
    },
  },
  tr: {
    llm: {
      tabLabel: 'Dil Modelleri (LLM)',
      eyebrow: 'EN İYİ MODELLER · LLM',
      title: 'En İyi Dil ve Akıl Yürütme Modelleri',
      subtitle: 'Artificial Analysis Intelligence Index v5.1 sonuçlarına göre güncel LLM sıralaması',
      scoreLabel: 'AA Index v5.1',
    },
    video: {
      tabLabel: 'Video Modelleri',
      eyebrow: 'EN İYİ VİDEO MODELLERİ',
      title: 'En İyi Yapay Zeka Video Modelleri',
      subtitle: 'Artificial Analysis Video Arena insan tercihi Elo sıralaması',
      scoreLabel: 'Elo',
    },
    image: {
      tabLabel: 'Görsel Modelleri',
      eyebrow: 'EN İYİ GÖRSEL MODELLERİ',
      title: 'En İyi Yapay Zeka Görsel Modelleri',
      subtitle: 'Artificial Analysis Image Arena insan tercihi Elo sıralaması',
      scoreLabel: 'Elo',
    },
    speech: {
      tabLabel: 'Canlı Ses (S2S)',
      eyebrow: 'EN İYİ CANLI SES MODELLERİ',
      title: 'En İyi Canlı Ses (Speech-to-Speech) Modelleri',
      subtitle: 'Artificial Analysis Speech to Speech Index v2 kalite, akıl yürütme ve görev başarısı sıralaması',
      scoreLabel: 'S2S Index',
    },
    audio: {
      tabLabel: 'Seslendirme (TTS)',
      eyebrow: 'EN İYİ SES & KONUŞMA MODELLERİ',
      title: 'En İyi Ses ve Konuşma Modelleri',
      subtitle: 'Artificial Analysis Provider Voice Arena kalite Elo sıralaması',
      scoreLabel: 'Elo',
    },
    decision: {
      tabLabel: 'Karar Modelleri',
      eyebrow: 'EN İYİ KARAR MODELLERİ',
      title: 'En İyi Yapay Zeka Karar ve Yönlendirme Modelleri',
      subtitle: 'Artificial Analysis Decision Index v2.1 doğruluk ve kalibrasyon sıralaması',
      scoreLabel: 'Decision Index',
    },
  },
};

export interface RankingChartContext {
  shouldShow: boolean;
  category: ModelRankingCategory;
  focusStep: number | null;
}

export function getRankingChartContext(translationKey: string): RankingChartContext {
  const stepIdx = MODEL_RELEASES.findIndex((m) => m.translationKey === translationKey);
  if (stepIdx >= 0) {
    return { shouldShow: true, category: 'llm', focusStep: stepIdx };
  }
  if (GENERAL_LLM_CHART_KEYS.has(translationKey)) {
    return { shouldShow: true, category: 'llm', focusStep: null };
  }
  // Only render a Video/Image/Speech/Audio/Decision leaderboard on an article page when that article's model actually appears in the ranked table.
  for (const cat of ['video', 'image', 'speech', 'audio', 'decision'] as MediaCategory[]) {
    const bucket = MEDIA_LEADERBOARDS[cat];
    if (bucket.models.some((m) => m.translationKey === translationKey)) {
      return { shouldShow: true, category: cat, focusStep: null };
    }
  }
  return { shouldShow: false, category: 'llm', focusStep: null };
}

export function formatFocusedRankingHeadline(
  lang: Lang,
  modelName: string,
  rank: number,
  score: number,
  dateLabel: string,
  activeModelCount: number
): { title: string; subtitle: string } {
  switch (lang) {
    case 'tr':
      return {
        title: `${modelName} Çıkışıyla En İyi Modeller Sıralaması (#${rank} · ${score} puan)`,
        subtitle: `${dateLabel} itibarıyla o güne kadar çıkan ${activeModelCount} model arasındaki konum ve değişim`,
      };
    case 'es':
      return {
        title: `Mejores Modelos tras el Lanzamiento de ${modelName} (#${rank} · ${score} pts)`,
        subtitle: `Posición y variación entre los ${activeModelCount} modelos lanzados hasta el ${dateLabel}`,
      };
    case 'de':
      return {
        title: `Beste KI-Modelle zum Start von ${modelName} (Platz #${rank} · ${score} Pkt.)`,
        subtitle: `Positionierung und Verschiebung unter den ${activeModelCount} bis ${dateLabel} gestarteten Modellen`,
      };
    case 'fr':
      return {
        title: `Meilleurs Modèles à la Sortie de ${modelName} (#${rank} · ${score} pts)`,
        subtitle: `Positionnement et évolution parmi les ${activeModelCount} modèles lancés jusqu’au ${dateLabel}`,
      };
    case 'pt':
      return {
        title: `Melhores Modelos no Lançamento do ${modelName} (#${rank} · ${score} pts)`,
        subtitle: `Posição e variação entre os ${activeModelCount} modelos lançados até ${dateLabel}`,
      };
    case 'en':
    default:
      return {
        title: `Best AI Models Ranking on ${modelName} Launch (#${rank} · ${score} pts)`,
        subtitle: `Standing and rank shifts across all ${activeModelCount} tracked models shipped by ${dateLabel}`,
      };
  }
}

export const MODEL_PUBLISHER_URLS: Record<string, string> = {
  'hyperflow-h3': 'https://huggingface.co/VideoRebirthAI/hyperflow',
  'magi-2': 'https://sand.ai/blog/magi-2',
  'minimax-h3-768p': 'https://huggingface.co/MiniMaxAI/MiniMax-H3',
  'minimax-h3-max': 'https://huggingface.co/MiniMaxAI/MiniMax-H3',
  'mai-image-2-7': 'https://microsoft.ai/models/mai-image-2-7',
  'mai-image-2-7-flash': 'https://microsoft.ai/models/mai-image-2-7',
  'mai-image-2-6': 'https://microsoft.ai/introducing-mai-image-2-for-limitless-creativity/',
  'fish-audio-drama-3': 'https://huggingface.co/fishaudio/drama-3',
  'fish-audio-drama-3-preview': 'https://huggingface.co/fishaudio/drama-3',
};

export const LAB_PUBLISHER_URLS: Record<string, string> = {
  OpenAI: 'https://openai.com/',
  Anthropic: 'https://www.anthropic.com/',
  'Google DeepMind': 'https://deepmind.google/',
  Google: 'https://ai.google/',
  Alibaba: 'https://qwen.ai/',
  ByteDance: 'https://seed.bytedance.com/en/',
  Kuaishou: 'https://kling.ai/',
  'Black Forest Labs': 'https://bfl.ai/',
  PixVerse: 'https://pixverse.ai/',
  MiniMax: 'https://www.minimax.io/',
  HeyGen: 'https://www.heygen.com/',
  ElevenLabs: 'https://elevenlabs.io/',
  Cartesia: 'https://cartesia.ai/',
  'Fish Audio': 'https://fish.audio/',
  StepFun: 'https://platform.stepfun.ai/',
  Microsoft: 'https://microsoft.ai/',
  NVIDIA: 'https://developer.nvidia.com/',
  Meta: 'https://ai.meta.com/',
  Mistral: 'https://mistral.ai/',
  DeepSeek: 'https://www.deepseek.com/',
  'Moonshot AI': 'https://www.kimi.ai/',
  xAI: 'https://x.ai/',
  'Z.ai': 'https://chat.z.ai/',
  Amazon: 'https://aws.amazon.com/bedrock/',
  Cloudflare: 'https://developers.cloudflare.com/workers-ai/',
  Perplexity: 'https://www.perplexity.ai/',
  'Liquid AI': 'https://www.liquid.ai/',
  Inception: 'https://www.inceptionlabs.ai/',
  'Agnes AI': 'https://agnes-ai.com/',
  'Utopai Studios': 'https://www.utopaistudios.com/en',
  'Video Rebirth': 'https://huggingface.co/VideoRebirthAI/hyperflow',
  'Sand.ai': 'https://sand.ai/blog/magi-2',
  Canva: 'https://www.canva.com/',
  Fastino: 'https://fastino.ai/',
  'Nace.AI': 'https://nace.ai/',
  Subquadratic: 'https://subq.ai/',
  'Base Labs': 'https://labs.baseten.co/',
  Sciforium: 'https://www.sciforium.ai/',
  TypeSafe: 'https://typesafe.ai/',
  Celeris: 'https://celeris.ai/',
  Speechify: 'https://speechify.com/',
  'Smallest AI': 'https://smallest.ai/',
  'Inworld AI': 'https://inworld.ai/',
  Phonic: 'https://phonic.co/',
  'Thinking Machines': 'https://thinkingmachines.ai/',
  SpaceXAI: 'https://x.ai/',
  'Alibaba Cloud': 'https://qwen.ai/',
};

export function buildSignalSourceUrlMap(signals: SignalData[]): Map<string, string> {
  const map = new Map<string, string>();
  for (const s of signals) {
    const primary = s.sources?.[0]?.url;
    if (s.translationKey && primary) {
      map.set(s.translationKey, primary);
    }
  }
  return map;
}

export function resolveModelPublisherUrl(
  modelId: string,
  lab: string,
  translationKey?: string | null,
  signalSourceUrlByKey?: Map<string, string>,
  fallbackUrl?: string
): string {
  if (translationKey && signalSourceUrlByKey?.has(translationKey)) {
    return signalSourceUrlByKey.get(translationKey)!;
  }
  if (MODEL_PUBLISHER_URLS[modelId]) {
    return MODEL_PUBLISHER_URLS[modelId];
  }
  if (LAB_PUBLISHER_URLS[lab]) {
    return LAB_PUBLISHER_URLS[lab];
  }
  return fallbackUrl ?? RANKING_BENCHMARK_META.sourceUrl;
}

export interface LatestModelReleaseItem {
  id: string;
  name: string;
  developer: string;
  category: ModelRankingCategory;
  releaseDate: string;
  dateLabel: string;
  scoreLabel: string;
  publisherUrl: string;
  articleHref: string | null;
}

export interface LatestModelsPageCopy {
  pageTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  navLabel: string;
  allTab: string;
  pendingBadge: string;
  table: {
    index: string;
    model: string;
    developer: string;
    category: string;
    date: string;
    score: string;
  };
  categories: Record<ModelRankingCategory, string>;
}

export const LATEST_MODELS_PAGE_COPY: Record<Lang, LatestModelsPageCopy> = {
  en: {
    pageTitle: 'Latest AI Model Releases (2026) - AtmacaLog',
    metaDescription:
      'Chronological catalog of the newest text, video, image, audio, and decision AI model releases with official publisher links.',
    eyebrow: 'NEW RELEASES',
    title: 'Latest AI Model Releases',
    navLabel: 'Latest Releases',
    allTab: 'All',
    pendingBadge: 'Pending AA',
    table: {
      index: '#',
      model: 'Model',
      developer: 'Developer',
      category: 'Type',
      date: 'Released',
      score: 'Score',
    },
    categories: {
      llm: 'LLM',
      video: 'Video',
      image: 'Image',
      speech: 'Live Voice',
      audio: 'Audio',
      decision: 'Decision',
    },
  },
  es: {
    pageTitle: 'Últimos Modelos de IA (2026) - AtmacaLog',
    metaDescription:
      'Listado cronológico de los últimos lanzamientos de IA en texto, video, imagen, voz y decisión con enlace al publicador oficial.',
    eyebrow: 'ÚLTIMOS LANZAMIENTOS',
    title: 'Últimos Modelos de IA',
    navLabel: 'Últimos Modelos',
    allTab: 'Todos',
    pendingBadge: 'Pendiente AA',
    table: {
      index: '#',
      model: 'Modelo',
      developer: 'Desarrollador',
      category: 'Tipo',
      date: 'Salida',
      score: 'Puntuación',
    },
    categories: {
      llm: 'LLM',
      video: 'Video',
      image: 'Imagen',
      speech: 'Voz en Vivo',
      audio: 'Audio',
      decision: 'Decisión',
    },
  },
  de: {
    pageTitle: 'Neueste KI-Modelle (2026) - AtmacaLog',
    metaDescription:
      'Chronologische Übersicht der neuesten Text-, Video-, Bild-, Audio- und Decision-KI-Modelle mit offiziellen Hersteller-Links.',
    eyebrow: 'NEUE RELEASES',
    title: 'Neueste KI-Modelle',
    navLabel: 'Neueste Modelle',
    allTab: 'Alle',
    pendingBadge: 'AA offen',
    table: {
      index: '#',
      model: 'Modell',
      developer: 'Anbieter',
      category: 'Typ',
      date: 'Start',
      score: 'Wert',
    },
    categories: {
      llm: 'LLM',
      video: 'Video',
      image: 'Bild',
      speech: 'Live-Sprache',
      audio: 'Audio',
      decision: 'Decision',
    },
  },
  fr: {
    pageTitle: 'Derniers Modèles IA (2026) - AtmacaLog',
    metaDescription:
      'Liste chronologique des dernières sorties de modèles IA (texte, vidéo, image, audio, décision) avec liens éditeurs officiels.',
    eyebrow: 'DERNIÈRES SORTIES',
    title: 'Derniers Modèles IA',
    navLabel: 'Derniers Modèles',
    allTab: 'Tous',
    pendingBadge: 'En attente',
    table: {
      index: '#',
      model: 'Modèle',
      developer: 'Éditeur',
      category: 'Type',
      date: 'Sortie',
      score: 'Score',
    },
    categories: {
      llm: 'LLM',
      video: 'Vidéo',
      image: 'Image',
      speech: 'Voix Live',
      audio: 'Audio',
      decision: 'Décision',
    },
  },
  pt: {
    pageTitle: 'Modelos de IA Recentes (2026) - AtmacaLog',
    metaDescription:
      'Lista cronológica dos lançamentos mais recentes de IA em texto, vídeo, imagem, áudio e decisão com links oficiais dos editores.',
    eyebrow: 'LANÇAMENTOS',
    title: 'Modelos de IA Recentes',
    navLabel: 'Modelos Recentes',
    allTab: 'Todos',
    pendingBadge: 'Aguardando AA',
    table: {
      index: '#',
      model: 'Modelo',
      developer: 'Desenvolvedor',
      category: 'Tipo',
      date: 'Data',
      score: 'Nota',
    },
    categories: {
      llm: 'LLM',
      video: 'Vídeo',
      image: 'Imagem',
      speech: 'Voz ao Vivo',
      audio: 'Áudio',
      decision: 'Decisão',
    },
  },
  tr: {
    pageTitle: 'Son Çıkan Yapay Zeka Modelleri (2026) - AtmacaLog',
    metaDescription:
      'En son çıkan dil, video, görsel, ses ve karar modellerinin çıkış sırasına göre listesi ve resmi yayıncı bağlantıları.',
    eyebrow: 'SON ÇIKANLAR',
    title: 'Son Çıkan Modeller',
    navLabel: 'Son Çıkan Modeller',
    allTab: 'Tümü',
    pendingBadge: 'Puan bekleniyor',
    table: {
      index: '#',
      model: 'Model',
      developer: 'Geliştirici',
      category: 'Tür',
      date: 'Çıkış',
      score: 'Puan',
    },
    categories: {
      llm: 'Dil (LLM)',
      video: 'Video',
      image: 'Görsel',
      speech: 'Canlı Ses',
      audio: 'Ses',
      decision: 'Karar',
    },
  },
};

export function getLatestModelReleases(
  lang: Lang,
  signals: SignalData[]
): LatestModelReleaseItem[] {
  const copy = LATEST_MODELS_PAGE_COPY[lang];
  const slugByTkey = new Map<string, string>(
    signals.filter((s) => s.lang === lang).map((s) => [s.translationKey, s.slug])
  );
  const dateByTkey = new Map<string, string>(
    signals.map((s) => [s.translationKey, s.publishedAt])
  );
  const sourceByTkey = buildSignalSourceUrlMap(signals);
  const seenIds = new Set<string>();
  const items: LatestModelReleaseItem[] = [];

  for (const m of ALL_TRACKED_MODELS) {
    if (seenIds.has(m.id)) continue;
    seenIds.add(m.id);
    const slug = slugByTkey.get(m.translationKey);
    items.push({
      id: m.id,
      name: m.name,
      developer: m.lab,
      category: 'llm',
      releaseDate: m.releaseDate,
      dateLabel: formatSignalDate(m.releaseDate, lang),
      scoreLabel: typeof m.indexScore === 'number' ? `${m.indexScore}` : m.archivedFromAa ? '—' : copy.pendingBadge,
      publisherUrl: resolveModelPublisherUrl(m.id, m.lab, m.translationKey, sourceByTkey),
      articleHref: slug ? `/${lang}/${slug}/` : null,
    });
  }

  for (const cat of ['video', 'image', 'speech', 'audio', 'decision'] as MediaCategory[]) {
    const bucket = MEDIA_LEADERBOARDS[cat];
    for (const p of bucket.pending) {
      if (seenIds.has(p.id)) continue;
      seenIds.add(p.id);
      const slug = slugByTkey.get(p.translationKey);
      items.push({
        id: p.id,
        name: p.name,
        developer: p.lab,
        category: cat,
        releaseDate: p.releaseDate,
        dateLabel: formatSignalDate(p.releaseDate, lang),
        scoreLabel: copy.pendingBadge,
        publisherUrl: resolveModelPublisherUrl(p.id, p.lab, p.translationKey, sourceByTkey, bucket.sourceUrl),
        articleHref: slug ? `/${lang}/${slug}/` : null,
      });
    }
    for (const r of bucket.models) {
      if (!r.translationKey || seenIds.has(r.id)) continue;
      seenIds.add(r.id);
      const relDate = dateByTkey.get(r.translationKey) ?? mediaRegistryData.updatedAt;
      const slug = slugByTkey.get(r.translationKey);
      items.push({
        id: r.id,
        name: r.name,
        developer: r.lab,
        category: cat,
        releaseDate: relDate,
        dateLabel: formatSignalDate(relDate, lang),
        scoreLabel: cat === 'decision' || cat === 'speech' ? `${r.elo}` : `${r.elo} Elo`,
        publisherUrl: resolveModelPublisherUrl(r.id, r.lab, r.translationKey, sourceByTkey, bucket.sourceUrl),
        articleHref: slug ? `/${lang}/${slug}/` : null,
      });
    }
  }

  items.sort((a, b) => b.releaseDate.localeCompare(a.releaseDate) || a.name.localeCompare(b.name));
  return items;
}

export interface ValueRankedModelRow {
  rank: number;
  model: ModelReleaseEntry & { blendedPriceUsd: number };
  blendedPriceUsd: number;
  valueRatio: number;
  isParetoFrontier: boolean;
}

export function formatPriceUsd(price: number): string {
  if (!Number.isFinite(price)) return '--';
  if (price < 0.2) return `$${price.toFixed(3).replace(/0$/, '')}`;
  return `$${price.toFixed(2)}`;
}

export function formatValueRatio(ratio: number): string {
  if (!Number.isFinite(ratio)) return '--';
  return ratio >= 100 ? ratio.toFixed(0) : ratio.toFixed(1);
}

export function computeValueRankings(): ValueRankedModelRow[] {
  const priced = MODEL_RELEASES.filter(
    (m): m is ModelReleaseEntry & { blendedPriceUsd: number } =>
      typeof m.blendedPriceUsd === 'number' && Number.isFinite(m.blendedPriceUsd) && m.blendedPriceUsd > 0
  );

  // Compute Pareto frontier (ascending price, strictly improving AA Index score)
  const byPrice = [...priced].sort(
    (a, b) => a.blendedPriceUsd - b.blendedPriceUsd || b.indexScore - a.indexScore
  );
  const paretoIds = new Set<string>();
  let bestScore = -Infinity;
  for (const m of byPrice) {
    if (m.indexScore > bestScore) {
      paretoIds.add(m.id);
      bestScore = m.indexScore;
    }
  }

  // Sort leaderboard descending by points per $1 / 1M blended tokens (Index / $/1M)
  const ranked = [...priced].sort((a, b) => {
    const va = a.indexScore / a.blendedPriceUsd;
    const vb = b.indexScore / b.blendedPriceUsd;
    if (Math.abs(vb - va) > 1e-6) return vb - va;
    if (b.indexScore !== a.indexScore) return b.indexScore - a.indexScore;
    return a.blendedPriceUsd - b.blendedPriceUsd;
  });

  return ranked.map((model, idx) => ({
    rank: idx + 1,
    model,
    blendedPriceUsd: model.blendedPriceUsd,
    valueRatio: model.indexScore / model.blendedPriceUsd,
    isParetoFrontier: paretoIds.has(model.id),
  }));
}

export interface ValueRankingCopy {
  tabLabel: string;
  eyebrow: string;
  chartTitle: string;
  chartSubtitle: string;
  listTitle: string;
  xAxisLabel: string;
  yAxisLabel: string;
  paretoLegend: string;
  otherLegend: string;
  priceCol: string;
  scoreCol: string;
  valueCol: string;
  paretoBadge: string;
  formulaNote: string;
}

export const VALUE_RANKING_COPY: Record<Lang, ValueRankingCopy> = {
  en: {
    tabLabel: 'Best Value',
    eyebrow: 'PRICE / PERFORMANCE',
    chartTitle: 'Price vs. Performance Frontier (USD / 1M Tokens vs. AA Index v5.1)',
    chartSubtitle: 'Log-scale blended cost against Intelligence Index v5.1. Dashed line connects Pareto-optimal models.',
    listTitle: 'Best Value AI Models',
    xAxisLabel: 'Blended Price ($ / 1M tokens, log)',
    yAxisLabel: 'AA Index v5.1',
    paretoLegend: 'Pareto Frontier',
    otherLegend: 'Tracked Models',
    priceCol: 'Price ($/1M)',
    scoreCol: 'AA Index v5.1',
    valueCol: 'Value (Pts/$)',
    paretoBadge: 'Frontier',
    formulaNote: 'Ranked by Intelligence Index v5.1 points per $1 / 1M blended tokens from Artificial Analysis.',
  },
  es: {
    tabLabel: 'Mejor Calidad/Precio',
    eyebrow: 'CALIDAD / PRECIO',
    chartTitle: 'Frontera Calidad-Precio (USD / 1M tokens vs. AA Index v5.1)',
    chartSubtitle: 'Coste mixto (escala logarítmica) frente al Intelligence Index v5.1. La línea marca la frontera de Pareto.',
    listTitle: 'Modelos con Mejor Calidad/Precio',
    xAxisLabel: 'Precio mixto ($ / 1M tokens, log)',
    yAxisLabel: 'AA Index v5.1',
    paretoLegend: 'Frontera Pareto',
    otherLegend: 'Otros modelos',
    priceCol: 'Precio ($/1M)',
    scoreCol: 'AA Index v5.1',
    valueCol: 'Valor (Pts/$)',
    paretoBadge: 'Frontera',
    formulaNote: 'Ordenado por puntos AA Index v5.1 por cada $1 / 1M de tokens mixtos.',
  },
  de: {
    tabLabel: 'Preis-Leistung',
    eyebrow: 'PREIS / LEISTUNG',
    chartTitle: 'Preis-Leistungs-Diagramm (USD / 1M Tokens vs. AA Index v5.1)',
    chartSubtitle: 'Mischpreis (logarithmisch) gegen Intelligence Index v5.1. Gestrichelte Linie zeigt die Pareto-Front.',
    listTitle: 'Top Preis-Leistungs-Modelle',
    xAxisLabel: 'Mischpreis ($ / 1M Tokens, log)',
    yAxisLabel: 'AA Index v5.1',
    paretoLegend: 'Pareto-Front',
    otherLegend: 'Weitere Modelle',
    priceCol: 'Preis ($/1M)',
    scoreCol: 'AA Index v5.1',
    valueCol: 'Wert (Pkt/$)',
    paretoBadge: 'Front',
    formulaNote: 'Sortiert nach Intelligence-Index-Punkten pro 1 $ / 1M Mischtokens.',
  },
  fr: {
    tabLabel: 'Rapport Qualité/Prix',
    eyebrow: 'QUALITÉ / PRIX',
    chartTitle: 'Courbe Qualité-Prix (USD / 1M jetons vs. AA Index v5.1)',
    chartSubtitle: 'Coût mixte (échelle log) face à Intelligence Index v5.1. Pointillés : frontière de Pareto.',
    listTitle: 'Meilleurs Modèles Qualité/Prix',
    xAxisLabel: 'Prix mixte ($ / 1M jetons, log)',
    yAxisLabel: 'AA Index v5.1',
    paretoLegend: 'Frontière Pareto',
    otherLegend: 'Autres modèles',
    priceCol: 'Prix ($/1M)',
    scoreCol: 'AA Index v5.1',
    valueCol: 'Ratio (Pts/$)',
    paretoBadge: 'Frontière',
    formulaNote: 'Classé par points Intelligence Index v5.1 par dollar / 1M de jetons mixtes.',
  },
  pt: {
    tabLabel: 'Custo-Benefício',
    eyebrow: 'CUSTO / BENEFÍCIO',
    chartTitle: 'Fronteira Custo-Benefício (USD / 1M tokens vs. AA Index v5.1)',
    chartSubtitle: 'Preço misto (escala log) vs. Intelligence Index v5.1. Linha pontilhada mostra a fronteira de Pareto.',
    listTitle: 'Melhores Modelos Custo-Benefício',
    xAxisLabel: 'Preço misto ($ / 1M tokens, log)',
    yAxisLabel: 'AA Index v5.1',
    paretoLegend: 'Fronteira Pareto',
    otherLegend: 'Outros modelos',
    priceCol: 'Preço ($/1M)',
    scoreCol: 'AA Index v5.1',
    valueCol: 'Valor (Pts/$)',
    paretoBadge: 'Fronteira',
    formulaNote: 'Classificado por pontos AA Index v5.1 por cada US$ 1 / 1M de tokens mistos.',
  },
  tr: {
    tabLabel: 'En F/P Modeller',
    eyebrow: 'FİYAT / PERFORMANS',
    chartTitle: 'Fiyat / Performans Grafiği ($ / 1M Token vs. AA Index v5.1)',
    chartSubtitle: 'Karma token maliyeti (log ölçek) ve zeka puanı. Kesikli çizgi her fiyat bandındaki en verimli Pareto sınırını gösterir.',
    listTitle: 'En F/P Modeller',
    xAxisLabel: 'Karma Fiyat ($ / 1M token, log)',
    yAxisLabel: 'AA Index v5.1',
    paretoLegend: 'Pareto Sınırı (En Verimli)',
    otherLegend: 'Diğer Modeller',
    priceCol: 'Fiyat ($/1M)',
    scoreCol: 'AA Index v5.1',
    valueCol: 'F/P (Puan/$)',
    paretoBadge: 'Verimli',
    formulaNote: 'Sıralama, Artificial Analysis karma $1/1M token maliyeti başına düşen AA Index v5.1 puanına göredir.',
  },
};
