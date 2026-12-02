import type { Lang } from '../i18n/ui';

export interface ModelReleaseEntry {
  id: string;
  name: string;
  shortName: string;
  lab: string;
  labColor: string;
  releaseDate: string;
  indexScore: number;
  effortLabel: 'high' | 'xhigh' | 'max';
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
}

export const RANKING_BENCHMARK_META = {
  name: 'Artificial Analysis Intelligence Index v5',
  sourceUrl: 'https://artificialanalysis.ai/',
  updatedAt: '2026-11-18',
} as const;

export const MODEL_RELEASES: ModelReleaseEntry[] = [
  {
    id: 'deepseek-v4-pro',
    name: 'DeepSeek-V4-Pro',
    shortName: 'DeepSeek-V4',
    lab: 'DeepSeek',
    labColor: '#06B6D4',
    releaseDate: '2026-08-13',
    indexScore: 23.1,
    effortLabel: 'max',
    translationKey: 'deepseek-v4-pro-ga-launch',
    highlight: {
      en: 'GA launch with Codex API support and 50% off-peak pricing opens the Aug–Nov 2026 baseline at 23.1.',
      es: 'El lanzamiento general con soporte para la API Codex y 50% de descuento nocturno abre la línea base en 23.1.',
      de: 'Der GA-Start mit Codex-API-Support und 50 % Nachtrabatt eröffnet die August-November-Basis bei 23,1.',
      fr: 'La sortie GA avec support de l’API Codex et 50 % de remise hors pointe ouvre la base à 23,1.',
      pt: 'O lançamento GA com suporte à API Codex e 50% de desconto fora de pico abre a base em 23,1.',
      tr: 'Codex API desteği ve %50 gece indirimiyle GA sürümü Ağustos–Kasım tablosunu 23,1 puanla açtı.',
    },
  },
  {
    id: 'gpt-6-astra',
    name: 'GPT-6 Astra',
    shortName: 'GPT-6 Astra',
    lab: 'OpenAI',
    labColor: '#10A37F',
    releaseDate: '2026-09-03',
    indexScore: 57,
    effortLabel: 'max',
    translationKey: 'openai-gpt-6-astra-launch',
    highlight: {
      en: 'Captures #1 overall at 57 on Index v5 with 99.9% ARC-AGI-3 and 98% FrontierMath Tier 4.',
      es: 'Toma el #1 general con 57 en el Index v5 junto a 99,9% en ARC-AGI-3 y 98% en FrontierMath Tier 4.',
      de: 'Übernimmt Platz #1 mit 57 Punkten im Index v5 bei 99,9 % ARC-AGI-3 und 98 % FrontierMath Tier 4.',
      fr: 'Prend la 1re place à 57 sur l’Index v5 avec 99,9 % sur ARC-AGI-3 et 98 % sur FrontierMath Tier 4.',
      pt: 'Assume o 1º lugar geral com 57 pontos no Index v5, 99,9% no ARC-AGI-3 e 98% no FrontierMath Tier 4.',
      tr: 'Index v5’te 57 puan, %99,9 ARC-AGI-3 ve %98 FrontierMath Tier 4 performansıyla genel sıralamada #1’e çıktı.',
    },
  },
  {
    id: 'grok-4-7',
    name: 'Grok 4.7',
    shortName: 'Grok 4.7',
    lab: 'xAI',
    labColor: '#A855F7',
    releaseDate: '2026-09-21',
    indexScore: 46,
    effortLabel: 'xhigh',
    translationKey: 'xai-grok-4-7-launch',
    highlight: {
      en: 'Enters at #2 (46) at $2/$6 pricing with strong coding, legal, and office benchmark efficiency.',
      es: 'Entra en el #2 (46) a $2/$6 con alta eficiencia en programación, derecho y benchmarks de oficina.',
      de: 'Steigt bei $2/$6-Preisen auf Platz #2 (46) ein und überzeugt in Coding-, Rechts- und Office-Suites.',
      fr: 'Entre à la 2e place (46) au tarif $2/$6 avec une forte efficacité en code, droit et bureautique.',
      pt: 'Estreia em 2º lugar (46) por US$ 2/US$ 6 com forte eficiência em código, direito e tarefas de escritório.',
      tr: '$2/$6 fiyatıyla kodlama, hukuk ve ofis kıyaslamalarında 46 puanla genel tabloya #2 sıradan girdi.',
    },
  },
  {
    id: 'claude-opus-5-5',
    name: 'Claude Opus 5.5',
    shortName: 'Opus 5.5',
    lab: 'Anthropic',
    labColor: '#D97757',
    releaseDate: '2026-09-22',
    indexScore: 59,
    effortLabel: 'max',
    translationKey: 'anthropic-claude-opus-5-5-launch',
    highlight: {
      en: 'Takes #1 overall at 59 just 24 hours after Grok 4.7, cutting token cost 40% below Opus 5.',
      es: 'Alcanza el #1 general con 59 apenas 24 horas después de Grok 4.7, reduciendo el coste un 40% frente a Opus 5.',
      de: 'Erobert 24 Stunden nach Grok 4.7 Platz #1 mit 59 Punkten und senkt die Kosten gegenüber Opus 5 um 40 %.',
      fr: 'Prend la 1re place à 59 juste 24 h après Grok 4.7, avec un coût 40 % inférieur à Opus 5.',
      pt: 'Assume o 1º lugar geral com 59 apenas 24 horas após o Grok 4.7, com custo 40% menor que o Opus 5.',
      tr: 'Grok 4.7’den 24 saat sonra 59 puanla genel liderliğe yerleşti; Opus 5’e göre maliyeti %40 düşürdü.',
    },
  },
  {
    id: 'mistral-large-4',
    name: 'Mistral Large 4',
    shortName: 'Mistral L4',
    lab: 'Mistral',
    labColor: '#F97316',
    releaseDate: '2026-10-06',
    indexScore: 26,
    effortLabel: 'high',
    translationKey: 'mistral-large-4-launch',
    highlight: {
      en: '1T open-weight multimodal MoE debuts at #4 (26), built for sovereign infrastructure and cyber defense.',
      es: 'El MoE multimodal abierto de 1T debuta en el #4 (26), diseñado para infraestructura soberana y ciberdefensa.',
      de: 'Das offene 1T-Multimodal-MoE startet auf #4 (26), optimiert für souveräne Infrastruktur und Cyberabwehr.',
      fr: 'Ce MoE multimodal ouvert de 1T débute 4e (26), conçu pour le cloud souverain et la cyberdéfense.',
      pt: 'MoE multimodal aberto de 1T estreia em 4º (26), focado em infraestrutura soberana e ciberdefesa.',
      tr: 'Egemen altyapı ve siber savunma odaklı 1 trilyon parametreli açık ağırlıklı MoE modeli #4 (26) ile giriş yaptı.',
    },
  },
  {
    id: 'gemini-4-argon',
    name: 'Gemini 4 Argon',
    shortName: 'Gemini Argon',
    lab: 'Google DeepMind',
    labColor: '#4285F4',
    releaseDate: '2026-10-13',
    indexScore: 51,
    effortLabel: 'high',
    translationKey: 'deepmind-gemini-4-argon-launch',
    highlight: {
      en: 'Enters the overall top 3 at 51, topping the Vals Index and handling Chromium’s 40M-line repository.',
      es: 'Entra en el top 3 general con 51, liderando el Vals Index y trabajando sobre el repo Chromium de 40M líneas.',
      de: 'Steigt mit 51 Punkten in die Top 3 ein, führt den Vals Index an und meistert Chromium mit 40 Mio. Zeilen.',
      fr: 'Entre dans le top 3 à 51, en tête du Vals Index et validé sur le dépôt Chromium de 40 M de lignes.',
      pt: 'Entra no top 3 geral com 51, liderando o Vals Index e operando no repositório Chromium de 40M linhas.',
      tr: 'Vals Index’te #1 olan ve 40 milyon satırlık Chromium deposunda test edilen model 51 puanla ilk 3’e girdi.',
    },
  },
  {
    id: 'gemini-4-carbon',
    name: 'Gemini 4 Carbon',
    shortName: 'Gemini Carbon',
    lab: 'Google DeepMind',
    labColor: '#4285F4',
    releaseDate: '2026-10-28',
    indexScore: 60,
    effortLabel: 'high',
    translationKey: 'deepmind-gemini-4-carbon-launch',
    highlight: {
      en: 'Reclaims #1 overall for Google at 60 on Index v5.0.1 with 88.2% SEC-bench Pro and 0% indirect injection.',
      es: 'Recupera el #1 general para Google con 60 en el Index v5.0.1, 88,2% en SEC-bench Pro y 0% de inyección indirecta.',
      de: 'Holt Platz #1 mit 60 Punkten im Index v5.0.1 zurück für Google bei 88,2 % SEC-bench Pro und 0 % Prompt-Injektion.',
      fr: 'Reprend la 1re place pour Google à 60 sur l’Index v5.0.1 avec 88,2 % sur SEC-bench Pro et 0 % d’injection.',
      pt: 'Retoma o 1º lugar para o Google com 60 no Index v5.0.1, 88,2% no SEC-bench Pro e 0% de injeção indireta.',
      tr: 'Index v5.0.1’de 60 puan, %88,2 SEC-bench Pro ve %0 dolaylı enjeksiyonla Google adına #1’i geri aldı.',
    },
  },
  {
    id: 'claude-fable-5-2',
    name: 'Claude Fable 5.2',
    shortName: 'Fable 5.2',
    lab: 'Anthropic',
    labColor: '#D97757',
    releaseDate: '2026-11-09',
    indexScore: 65,
    effortLabel: 'max',
    translationKey: 'anthropic-claude-fable-5-2-launch',
    highlight: {
      en: 'Surges to #1 at 65 on Index v5, establishing an advisor tier above Opus 5.5 for multi-step agents.',
      es: 'Asciende al #1 con 65 en el Index v5, consolidando una capa superior a Opus 5.5 para agentes complejos.',
      de: 'Springt mit 65 Punkten auf Platz #1 im Index v5 und setzt sich als Advisor-Stufe über Opus 5.5.',
      fr: 'S’installe à la 1re place à 65 sur l’Index v5, formant un palier supérieur à Opus 5.5 pour les agents.',
      pt: 'Assume a liderança com 65 no Index v5, criando uma camada acima do Opus 5.5 para agentes complexos.',
      tr: 'Index v5’te 65 puana çıkarak genel liderliği devraldı ve çok adımlı ajanlarda Opus 5.5’in üzerine çıktı.',
    },
  },
  {
    id: 'qwen4-max',
    name: 'Qwen4-Max',
    shortName: 'Qwen4-Max',
    lab: 'Alibaba',
    labColor: '#F59E0B',
    releaseDate: '2026-11-16',
    indexScore: 43,
    effortLabel: 'xhigh',
    translationKey: 'alibaba-qwen4-max-launch',
    highlight: {
      en: '2.4T MoE with 1M context joins at #7 (43), trimming task cost by 60% against comparable proprietary tiers.',
      es: 'El MoE de 2,4T con 1M de contexto entra en el #7 (43), bajando un 60% el coste por tarea.',
      de: 'Das 2,4T-MoE mit 1M Kontext steigt auf #7 (43) ein und senkt die Aufgabenkosten um 60 %.',
      fr: 'Ce MoE 2,4T à contexte 1M entre 7e (43) en réduisant de 60 % le coût par tâche.',
      pt: 'MoE de 2,4T com 1M de contexto entra em 7º (43), cortando o custo por tarefa em 60%.',
      tr: '1M bağlamlı 2,4 trilyon parametreli MoE mimarisi görev maliyetini %60 azaltarak #7 (43) sıradan katıldı.',
    },
  },
  {
    id: 'gpt-6-2-astra',
    name: 'GPT-6.2 Astra',
    shortName: 'GPT-6.2 Astra',
    lab: 'OpenAI',
    labColor: '#10A37F',
    releaseDate: '2026-11-17',
    indexScore: 62,
    effortLabel: 'max',
    translationKey: 'openai-gpt-6-2-astra-sol-launch',
    highlight: {
      en: 'Enters directly at #2 (62), overtaking Gemini 4 Carbon and cutting API cost 20% alongside Sol.',
      es: 'Entra directo al #2 (62), superando a Gemini 4 Carbon y recortando el coste de API un 20% junto a Sol.',
      de: 'Steigt direkt auf Platz #2 (62) vor Gemini 4 Carbon ein und senkt die API-Kosten mit Sol um 20 %.',
      fr: 'Entre directement 2e (62), devant Gemini 4 Carbon, avec des tarifs API réduits de 20 % aux côtés de Sol.',
      pt: 'Estreia direto em 2º lugar (62), ultrapassando o Gemini 4 Carbon com API 20% mais barata ao lado do Sol.',
      tr: 'Gemini 4 Carbon’u geçerek doğrudan #2 sıraya (62) yerleşti ve Sol ile birlikte API maliyetini %20 düşürdü.',
    },
  },
  {
    id: 'gemini-4-neon',
    name: 'Gemini 4 Neon',
    shortName: 'Gemini Neon',
    lab: 'Google DeepMind',
    labColor: '#4285F4',
    releaseDate: '2026-11-18',
    indexScore: 61,
    effortLabel: 'xhigh',
    translationKey: 'deepmind-gemini-4-neon-launch',
    highlight: {
      en: 'Claims #3 overall (61) a day after GPT-6.2, beating Carbon at 32% lower coding-agent task cost ($3/$15).',
      es: 'Logra el #3 general (61) un día después de GPT-6.2, superando a Carbon con un 32% menos de coste en agentes.',
      de: 'Erreicht Platz #3 (61) einen Tag nach GPT-6.2 und schlägt Carbon bei 32 % geringeren Coding-Agent-Kosten.',
      fr: 'Prend la 3e place (61) le lendemain de GPT-6.2, battant Carbon à un coût agent réduit de 32 % ($3/$15).',
      pt: 'Alcança o 3º lugar geral (61) um dia após o GPT-6.2, superando o Carbon com custo 32% menor ($3/$15).',
      tr: 'GPT-6.2’den bir gün sonra #3 sırayı (61) aldı; kod ajanı maliyetini Carbon’a göre %32 düşürdü ($3/$15).',
    },
  },
];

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
    pageTitle: 'AI Model Overall Ranking Evolution (2026) — AtmacaLog',
    metaDescription:
      'Interactive timeline chart tracking how overall AI leaderboard standings shifted after every major model release between August and November 2026.',
    eyebrow: 'OVERALL LEADERBOARD TIMELINE',
    title: 'How Each New Release Shifted the Overall Ranking',
    subtitle: 'Unified Artificial Analysis Intelligence Index v5 trajectory across all 11 tracked launches (Aug–Nov 2026)',
    navLabel: 'Model Rankings',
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
      title: 'How the Overall Ranking Is Constructed',
      body: 'Each step isolates only the frontier models already shipped up to that release date, ranking them by highest published top-effort composite score on the Artificial Analysis Intelligence Index v5 / v5.0.1.',
      pillars: [
        '25% Knowledge Work (AA-Briefcase, AutomationBench-AA, GDP.pdf)',
        '25% Coding (FrontierCode-AA 2.0, Terminal-Bench)',
        '25% Science (Terminal-Bench-Science, CritPt Hard Subset)',
        '25% General Reasoning (HLE-Diamond, AA-Omniscience)',
      ],
      sourceCta: 'Verify live index at Artificial Analysis →',
    },
  },
  es: {
    pageTitle: 'Evolución del Ranking General de Modelos IA (2026) — AtmacaLog',
    metaDescription:
      'Gráfico cronológico interactivo que muestra cómo cambió la clasificación general de IA tras cada lanzamiento principal entre agosto y noviembre de 2026.',
    eyebrow: 'CRONOLOGÍA DEL RANKING GENERAL',
    title: 'Cómo Cada Lanzamiento Cambió la Clasificación General',
    subtitle: 'Trayectoria unificada en Artificial Analysis Intelligence Index v5 entre los 11 lanzamientos (ago–nov 2026)',
    navLabel: 'Ranking de Modelos',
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
      title: 'Cómo Se Calcula la Clasificación General',
      body: 'Cada paso incluye únicamente los modelos publicados hasta esa fecha y los ordena según la puntuación compuesta de máximo esfuerzo verificada en Artificial Analysis Intelligence Index v5 / v5.0.1.',
      pillars: [
        '25% Trabajo de Conocimiento (AA-Briefcase, AutomationBench-AA, GDP.pdf)',
        '25% Programación (FrontierCode-AA 2.0, Terminal-Bench)',
        '25% Ciencia (Terminal-Bench-Science, CritPt Hard Subset)',
        '25% Razonamiento General (HLE-Diamond, AA-Omniscience)',
      ],
      sourceCta: 'Verificar índice en Artificial Analysis →',
    },
  },
  de: {
    pageTitle: 'Entwicklung der KI-Gesamtrangliste (2026) — AtmacaLog',
    metaDescription:
      'Interaktive Zeitleiste zur Verschiebung der KI-Gesamtrangliste nach jeder großen Modellveröffentlichung von August bis November 2026.',
    eyebrow: 'ZEITLEISTE DER GESAMTRANGLISTE',
    title: 'Wie Jeder Modellstart das Gesamtranking Verändert Hat',
    subtitle: 'Einheitliche Entwicklung im Artificial Analysis Intelligence Index v5 über 11 Starts (Aug–Nov 2026)',
    navLabel: 'Modell-Ranking',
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
      title: 'Aufbau der Gesamtrangliste',
      body: 'Jeder Zeitschritt berücksichtigt ausschließlich die bis zu diesem Datum veröffentlichten Modelle und sortiert sie nach ihrem Top-Effort-Wert im Artificial Analysis Intelligence Index v5 / v5.0.1.',
      pillars: [
        '25 % Wissensarbeit (AA-Briefcase, AutomationBench-AA, GDP.pdf)',
        '25 % Coding (FrontierCode-AA 2.0, Terminal-Bench)',
        '25 % Wissenschaft (Terminal-Bench-Science, CritPt Hard Subset)',
        '25 % Allgemeines Denken (HLE-Diamond, AA-Omniscience)',
      ],
      sourceCta: 'Live-Index bei Artificial Analysis ansehen →',
    },
  },
  fr: {
    pageTitle: 'Évolution du Classement Général des Modèles IA (2026) — AtmacaLog',
    metaDescription:
      'Graphique chronologique interactif montrant comment le classement général de l’IA a évolué après chaque sortie majeure d’août à novembre 2026.',
    eyebrow: 'CHRONOLOGIE DU CLASSEMENT GÉNÉRAL',
    title: 'Comment Chaque Sortie a Redessiné le Classement Général',
    subtitle: 'Trajectoire unifiée sur l’Artificial Analysis Intelligence Index v5 sur 11 lancements (août–nov. 2026)',
    navLabel: 'Classement IA',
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
      title: 'Méthodologie du Classement Général',
      body: 'Chaque étape ne retient que les modèles déjà disponibles à cette date et les classe selon leur score composite maximal publié sur l’Artificial Analysis Intelligence Index v5 / v5.0.1.',
      pillars: [
        '25 % Travail de connaissance (AA-Briefcase, AutomationBench-AA, GDP.pdf)',
        '25 % Code (FrontierCode-AA 2.0, Terminal-Bench)',
        '25 % Sciences (Terminal-Bench-Science, CritPt Hard Subset)',
        '25 % Raisonnement général (HLE-Diamond, AA-Omniscience)',
      ],
      sourceCta: 'Vérifier l’index sur Artificial Analysis →',
    },
  },
  pt: {
    pageTitle: 'Evolução do Ranking Geral de Modelos de IA (2026) — AtmacaLog',
    metaDescription:
      'Linha do tempo interativa mostrando como a classificação geral da IA mudou após cada grande lançamento entre agosto e novembro de 2026.',
    eyebrow: 'LINHA DO TEMPO DO RANKING GERAL',
    title: 'Como Cada Lançamento Mudou a Classificação Geral',
    subtitle: 'Trajetória unificada no Artificial Analysis Intelligence Index v5 nos 11 lançamentos (ago–nov 2026)',
    navLabel: 'Ranking de Modelos',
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
      title: 'Como o Ranking Geral É Calculado',
      body: 'Cada etapa considera apenas os modelos já lançados até aquela data, ordenando pela pontuação composta de esforço máximo no Artificial Analysis Intelligence Index v5 / v5.0.1.',
      pillars: [
        '25% Trabalho de Conhecimento (AA-Briefcase, AutomationBench-AA, GDP.pdf)',
        '25% Programação (FrontierCode-AA 2.0, Terminal-Bench)',
        '25% Ciência (Terminal-Bench-Science, CritPt Hard Subset)',
        '25% Raciocínio Geral (HLE-Diamond, AA-Omniscience)',
      ],
      sourceCta: 'Conferir índice ao vivo na Artificial Analysis →',
    },
  },
  tr: {
    pageTitle: 'Yapay Zeka Modelleri Genel Sıralama Evrimi (2026) — AtmacaLog',
    metaDescription:
      'Ağustos–Kasım 2026 arasında her yeni model çıktığında genel yapay zeka sıralamasının nasıl değiştiğini gösteren etkileşimli zaman çizelgesi grafiği.',
    eyebrow: 'GENEL SIRALAMA ZAMAN ÇİZELGESİ',
    title: 'Her Yeni Model Çıktığında Genel Sıralama Nasıl Değişti?',
    subtitle: 'Takip edilen 11 model çıkışının Artificial Analysis Intelligence Index v5 genel sıralama yolculuğu (Ağu–Kas 2026)',
    navLabel: 'Model Sıralaması',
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
      title: 'Genel Sıralama Nasıl Hesaplandı?',
      body: 'Her zaman adımında yalnızca o tarihe kadar piyasaya çıkmış modeller dahil edilir ve Artificial Analysis Intelligence Index v5 / v5.0.1 en yüksek akıl yürütme (max/xhigh/high) bileşik puanına göre sıralanır.',
      pillars: [
        '%25 Bilgi İşi (AA-Briefcase, AutomationBench-AA, GDP.pdf)',
        '%25 Kodlama (FrontierCode-AA 2.0, Terminal-Bench)',
        '%25 Bilim (Terminal-Bench-Science, CritPt Hard Subset)',
        '%25 Genel Akıl Yürütme (HLE-Diamond, AA-Omniscience)',
      ],
      sourceCta: 'Canlı indeksi Artificial Analysis üzerinde incele →',
    },
  },
};

export const GENERAL_LLM_CHART_KEYS = new Set<string>([
  'november-2026-frontier-pricing-routing',
]);

export interface RankingChartContext {
  shouldShow: boolean;
  focusStep: number | null;
}

export function getRankingChartContext(translationKey: string): RankingChartContext {
  const stepIdx = MODEL_RELEASES.findIndex((m) => m.translationKey === translationKey);
  if (stepIdx >= 0) {
    return { shouldShow: true, focusStep: stepIdx };
  }
  if (GENERAL_LLM_CHART_KEYS.has(translationKey)) {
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
        title: `${modelName} Çıkışıyla Genel Sıralama (#${rank} · ${score} puan)`,
        subtitle: `${dateLabel} itibarıyla o güne kadar çıkan ${activeModelCount} model arasındaki genel konum ve değişim`,
      };
    case 'es':
      return {
        title: `Ranking General tras el Lanzamiento de ${modelName} (#${rank} · ${score} pts)`,
        subtitle: `Posición general y variación entre los ${activeModelCount} modelos lanzados hasta el ${dateLabel}`,
      };
    case 'de':
      return {
        title: `Gesamtrangliste zum Start von ${modelName} (Platz #${rank} · ${score} Pkt.)`,
        subtitle: `Positionierung und Verschiebung unter den ${activeModelCount} bis ${dateLabel} gestarteten Modellen`,
      };
    case 'fr':
      return {
        title: `Classement Général à la Sortie de ${modelName} (#${rank} · ${score} pts)`,
        subtitle: `Positionnement et évolution parmi les ${activeModelCount} modèles lancés jusqu’au ${dateLabel}`,
      };
    case 'pt':
      return {
        title: `Ranking Geral no Lançamento do ${modelName} (#${rank} · ${score} pts)`,
        subtitle: `Posição geral e variação entre os ${activeModelCount} modelos lançados até ${dateLabel}`,
      };
    case 'en':
    default:
      return {
        title: `Overall Ranking on ${modelName} Launch (#${rank} · ${score} pts)`,
        subtitle: `Standing and rank shifts across all ${activeModelCount} tracked models shipped by ${dateLabel}`,
      };
  }
}
