import type { Lang } from '../i18n/ui';
import registryData from './ai-models-registry.json';

export type EffortLabel = 'high' | 'xhigh' | 'max';

export interface RegistryModelRecord {
  id: string;
  name: string;
  shortName: string;
  lab: string;
  labColor: string;
  releaseDate: string;
  indexScore: number | null;
  effortLabel: EffortLabel | null;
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
  crownHistoryTitle: string;
  showAllRows: string;
  showTopRows: string;
  table: {
    rank: string;
    delta: string;
    model: string;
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
  (m): m is ModelReleaseEntry => typeof m.indexScore === 'number'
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
  (m) => typeof m.indexScore !== 'number'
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
    pageTitle: 'Best AI Models Ranking Evolution (2026) — AtmacaLog',
    metaDescription:
      'Interactive timeline chart tracking how the Best AI Models leaderboard shifted after every major model release in 2026.',
    eyebrow: 'BEST AI MODELS TIMELINE',
    title: 'How Each Release Shifted the Best AI Models Ranking',
    subtitle: `Unified Artificial Analysis Intelligence Index v5 trajectory across ${TRACKED_COUNT} scored launches`,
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
    crownHistoryTitle: '#1 Leadership Handoffs',
    showAllRows: 'Show all',
    showTopRows: 'Top 5',
    table: {
      rank: 'Rank',
      delta: 'Shift',
      model: 'Model',
      date: 'Released',
      score: 'AA Index v5',
    },
    methodology: {
      title: 'How Best AI Models Is Ranked',
      body: 'Each step isolates only the frontier models already shipped up to that release date, ranking them by highest published top-effort composite score on the Artificial Analysis Intelligence Index v5 / v5.0.1.',
      pillars: [
        '25% Knowledge Work (AA-Briefcase, AutomationBench-AA, GDP.pdf)',
        '25% Coding (FrontierCode-AA 2.0, Terminal-Bench)',
        '25% Science (Terminal-Bench-Science, CritPt Hard Subset)',
        '25% General Reasoning (HLE-Diamond, AA-Omniscience)',
      ],
      sourceCta: 'Verify live index at Artificial Analysis →',
    },
    pendingSection: {
      title: 'Recently Tracked & Specialized Releases',
      subtitle: 'Models covered by AtmacaLog whose composite Artificial Analysis Intelligence Index v5 score is pending or domain-specific.',
      badge: 'Tracked',
    },
  },
  es: {
    pageTitle: 'Evolución de los Mejores Modelos IA (2026) — AtmacaLog',
    metaDescription:
      'Gráfico cronológico interactivo que muestra cómo cambió la clasificación de Mejores Modelos IA tras cada lanzamiento principal.',
    eyebrow: 'CRONOLOGÍA DE MEJORES MODELOS',
    title: 'Cómo Cada Lanzamiento Cambió los Mejores Modelos',
    subtitle: `Trayectoria unificada en Artificial Analysis Intelligence Index v5 entre ${TRACKED_COUNT} lanzamientos evaluados`,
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
    crownHistoryTitle: 'Relevos en el #1',
    showAllRows: 'Ver todos',
    showTopRows: 'Top 5',
    table: {
      rank: 'Puesto',
      delta: 'Cambio',
      model: 'Modelo',
      date: 'Salida',
      score: 'AA Index v5',
    },
    methodology: {
      title: 'Cómo Se Calcula el Ranking de Mejores Modelos',
      body: 'Cada paso incluye únicamente los modelos publicados hasta esa fecha y los ordena según la puntuación compuesta de máximo esfuerzo verificada en Artificial Analysis Intelligence Index v5 / v5.0.1.',
      pillars: [
        '25% Trabajo de Conocimiento (AA-Briefcase, AutomationBench-AA, GDP.pdf)',
        '25% Programación (FrontierCode-AA 2.0, Terminal-Bench)',
        '25% Ciencia (Terminal-Bench-Science, CritPt Hard Subset)',
        '25% Razonamiento General (HLE-Diamond, AA-Omniscience)',
      ],
      sourceCta: 'Verificar índice en Artificial Analysis →',
    },
    pendingSection: {
      title: 'Lanzamientos Recientes y Especializados',
      subtitle: 'Modelos cubiertos por AtmacaLog cuyo índice compuesto Artificial Analysis Intelligence Index v5 aún está pendiente o es de nicho.',
      badge: 'En seguimiento',
    },
  },
  de: {
    pageTitle: 'Entwicklung der Beste KI-Modelle Rangliste (2026) — AtmacaLog',
    metaDescription:
      'Interaktive Zeitleiste zur Verschiebung der Beste-KI-Modelle-Rangliste nach jeder großen Modellveröffentlichung.',
    eyebrow: 'ZEITLEISTE · BESTE KI-MODELLE',
    title: 'Wie Jeder Start die Beste-KI-Modelle-Liste Verändert Hat',
    subtitle: `Einheitliche Entwicklung im Artificial Analysis Intelligence Index v5 über ${TRACKED_COUNT} bewertete Starts`,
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
    crownHistoryTitle: '#1-Führungswechsel',
    showAllRows: 'Alle zeigen',
    showTopRows: 'Top 5',
    table: {
      rank: 'Rang',
      delta: 'Trend',
      model: 'Modell',
      date: 'Start',
      score: 'AA Index v5',
    },
    methodology: {
      title: 'Aufbau der Beste-KI-Modelle-Rangliste',
      body: 'Jeder Zeitschritt berücksichtigt ausschließlich die bis zu diesem Datum veröffentlichten Modelle und sortiert sie nach ihrem Top-Effort-Wert im Artificial Analysis Intelligence Index v5 / v5.0.1.',
      pillars: [
        '25 % Wissensarbeit (AA-Briefcase, AutomationBench-AA, GDP.pdf)',
        '25 % Coding (FrontierCode-AA 2.0, Terminal-Bench)',
        '25 % Wissenschaft (Terminal-Bench-Science, CritPt Hard Subset)',
        '25 % Allgemeines Denken (HLE-Diamond, AA-Omniscience)',
      ],
      sourceCta: 'Live-Index bei Artificial Analysis ansehen →',
    },
    pendingSection: {
      title: 'Weitere Verfolgte & Spezialisierte Modelle',
      subtitle: 'Von AtmacaLog erfasste Modelle, deren zusammengesetzter Artificial Analysis Intelligence Index v5 noch aussteht oder domänenspezifisch ist.',
      badge: 'Verfolgt',
    },
  },
  fr: {
    pageTitle: 'Évolution des Meilleurs Modèles IA (2026) — AtmacaLog',
    metaDescription:
      'Graphique chronologique interactif montrant comment le classement des Meilleurs Modèles IA a évolué après chaque sortie majeure.',
    eyebrow: 'CHRONOLOGIE · MEILLEURS MODÈLES',
    title: 'Comment Chaque Sortie a Redessiné les Meilleurs Modèles',
    subtitle: `Trajectoire unifiée sur l’Artificial Analysis Intelligence Index v5 sur ${TRACKED_COUNT} lancements évalués`,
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
    crownHistoryTitle: 'Passages de relais au #1',
    showAllRows: 'Tout afficher',
    showTopRows: 'Top 5',
    table: {
      rank: 'Rang',
      delta: 'Écart',
      model: 'Modèle',
      date: 'Sortie',
      score: 'AA Index v5',
    },
    methodology: {
      title: 'Méthodologie des Meilleurs Modèles',
      body: 'Chaque étape ne retient que les modèles déjà disponibles à cette date et les classe selon leur score composite maximal publié sur l’Artificial Analysis Intelligence Index v5 / v5.0.1.',
      pillars: [
        '25 % Travail de connaissance (AA-Briefcase, AutomationBench-AA, GDP.pdf)',
        '25 % Code (FrontierCode-AA 2.0, Terminal-Bench)',
        '25 % Sciences (Terminal-Bench-Science, CritPt Hard Subset)',
        '25 % Raisonnement général (HLE-Diamond, AA-Omniscience)',
      ],
      sourceCta: 'Vérifier l’index sur Artificial Analysis →',
    },
    pendingSection: {
      title: 'Sorties Récentes & Modèles Spécialisés',
      subtitle: 'Modèles suivis par AtmacaLog dont le score composite Artificial Analysis Intelligence Index v5 est en attente ou spécialisé.',
      badge: 'Suivi',
    },
  },
  pt: {
    pageTitle: 'Evolução dos Melhores Modelos de IA (2026) — AtmacaLog',
    metaDescription:
      'Linha do tempo interativa mostrando como a classificação dos Melhores Modelos de IA mudou após cada grande lançamento.',
    eyebrow: 'LINHA DO TEMPO · MELHORES MODELOS',
    title: 'Como Cada Lançamento Mudou os Melhores Modelos',
    subtitle: `Trajetória unificada no Artificial Analysis Intelligence Index v5 nos ${TRACKED_COUNT} lançamentos avaliados`,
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
    crownHistoryTitle: 'Trocas de Liderança (#1)',
    showAllRows: 'Mostrar tudo',
    showTopRows: 'Top 5',
    table: {
      rank: 'Pos.',
      delta: 'Variação',
      model: 'Modelo',
      date: 'Data',
      score: 'AA Index v5',
    },
    methodology: {
      title: 'Como o Ranking de Melhores Modelos É Calculado',
      body: 'Cada etapa considera apenas os modelos já lançados até aquela data, ordenando pela pontuação composta de esforço máximo no Artificial Analysis Intelligence Index v5 / v5.0.1.',
      pillars: [
        '25% Trabalho de Conhecimento (AA-Briefcase, AutomationBench-AA, GDP.pdf)',
        '25% Programação (FrontierCode-AA 2.0, Terminal-Bench)',
        '25% Ciência (Terminal-Bench-Science, CritPt Hard Subset)',
        '25% Raciocínio Geral (HLE-Diamond, AA-Omniscience)',
      ],
      sourceCta: 'Conferir índice ao vivo na Artificial Analysis →',
    },
    pendingSection: {
      title: 'Lançamentos Recentes e Especializados',
      subtitle: 'Modelos acompanhados pelo AtmacaLog cuja pontuação composta no Artificial Analysis Intelligence Index v5 ainda está pendente ou é especializada.',
      badge: 'Monitorado',
    },
  },
  tr: {
    pageTitle: 'En İyi Yapay Zeka Modelleri Sıralama Evrimi (2026) — AtmacaLog',
    metaDescription:
      'Her yeni model çıktığında En İyi Modeller sıralamasının nasıl değiştiğini gösteren etkileşimli zaman çizelgesi grafiği.',
    eyebrow: 'EN İYİ MODELLER ZAMAN ÇİZELGESİ',
    title: 'Her Yeni Model Çıktığında En İyi Modeller Sıralaması Nasıl Değişti?',
    subtitle: `Puanlanan ${TRACKED_COUNT} model çıkışının Artificial Analysis Intelligence Index v5 sıralama yolculuğu`,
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
    crownHistoryTitle: '#1 Liderlik El Değiştirmeleri',
    showAllRows: 'Tümünü göster',
    showTopRows: 'İlk 5',
    table: {
      rank: 'Sıra',
      delta: 'Değişim',
      model: 'Model',
      date: 'Çıkış',
      score: 'AA Index v5',
    },
    methodology: {
      title: 'En İyi Modeller Sıralaması Nasıl Hesaplandı?',
      body: 'Her zaman adımında yalnızca o tarihe kadar piyasaya çıkmış modeller dahil edilir ve Artificial Analysis Intelligence Index v5 / v5.0.1 en yüksek akıl yürütme (max/xhigh/high) bileşik puanına göre sıralanır.',
      pillars: [
        '%25 Bilgi İşi (AA-Briefcase, AutomationBench-AA, GDP.pdf)',
        '%25 Kodlama (FrontierCode-AA 2.0, Terminal-Bench)',
        '%25 Bilim (Terminal-Bench-Science, CritPt Hard Subset)',
        '%25 Genel Akıl Yürütme (HLE-Diamond, AA-Omniscience)',
      ],
      sourceCta: 'Canlı indeksi Artificial Analysis üzerinde incele →',
    },
    pendingSection: {
      title: 'Takip Edilen Yeni & Özelleşmiş Modeller',
      subtitle: 'AtmacaLog tarafından incelenen, Artificial Analysis Intelligence Index v5 bileşik puanı henüz yayınlanmamış veya ses/görüntü odaklı yeni model çıkışları.',
      badge: 'Takipte',
    },
  },
};

export const GENERAL_LLM_CHART_KEYS = new Set<string>([
  'november-2026-frontier-pricing-routing',
]);

const PENDING_CHART_KEYS = new Set<string>(
  TRACKED_PENDING_MODELS.map((m) => m.translationKey)
);

export interface RankingChartContext {
  shouldShow: boolean;
  focusStep: number | null;
}

export function getRankingChartContext(translationKey: string): RankingChartContext {
  const stepIdx = MODEL_RELEASES.findIndex((m) => m.translationKey === translationKey);
  if (stepIdx >= 0) {
    return { shouldShow: true, focusStep: stepIdx };
  }
  if (GENERAL_LLM_CHART_KEYS.has(translationKey) || PENDING_CHART_KEYS.has(translationKey)) {
    return { shouldShow: true, focusStep: null };
  }
  return { shouldShow: false, focusStep: null };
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
