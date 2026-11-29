export interface PlatformMeta {
  label: string;
  url: string;
  iconSvg: string;
}

const ICONS = {
  github: `<svg viewBox="0 0 24 24" class="h-3.5 w-3.5 shrink-0" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05a9.35 9.35 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"/></svg>`,
  medium: `<svg viewBox="0 0 24 24" class="h-3.5 w-3.5 shrink-0" fill="currentColor" aria-hidden="true"><circle cx="6.6" cy="12" r="4.6"/><ellipse cx="15.2" cy="12" rx="2.5" ry="4.3"/><ellipse cx="20.4" cy="12" rx="1.1" ry="3.8"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" class="h-3.5 w-3.5 shrink-0" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.12 2.12 0 1 1 0 4.24 2.12 2.12 0 0 1 0-4.24ZM3.2 9.4h3.56V20.5H3.2V9.4Zm5.84 0h3.41v1.52h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.26 2.37 4.26 5.45v5.98h-3.55v-5.3c0-1.26-.02-2.89-1.76-2.89-1.76 0-2.03 1.38-2.03 2.8v5.39H9.04V9.4Z"/></svg>`,
  reddit: `<svg viewBox="0 0 24 24" class="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="14" rx="7.5" ry="5.5"/><path d="M12 8.5 13.6 4l3.6.9"/><circle cx="18.2" cy="5.2" r="1.1" fill="currentColor" stroke="none"/><circle cx="9.3" cy="13.5" r="1" fill="currentColor" stroke="none"/><circle cx="14.7" cy="13.5" r="1" fill="currentColor" stroke="none"/><path d="M9.6 16.5c.7.6 1.5.9 2.4.9s1.7-.3 2.4-.9"/></svg>`,
  hn: `<svg viewBox="0 0 24 24" class="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8.5 7.5 12 13l3.5-5.5M12 13v4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  x: `<svg viewBox="0 0 24 24" class="h-3.5 w-3.5 shrink-0" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z"/></svg>`,
  substack: `<svg viewBox="0 0 24 24" class="h-3.5 w-3.5 shrink-0" fill="currentColor" aria-hidden="true"><path d="M4 4h16v2.2H4V4Zm0 4.4h16v2.2H4V8.4Zm0 4.4h16V21l-8-4.4L4 21v-8.2Z"/></svg>`,
  ai: `<svg viewBox="0 0 24 24" class="h-3.5 w-3.5 shrink-0" fill="currentColor" aria-hidden="true"><path d="M12 2.5 14.4 9.6 21.5 12l-7.1 2.4L12 21.5l-2.4-7.1L2.5 12l7.1-2.4L12 2.5Z"/></svg>`,
  chart: `<svg viewBox="0 0 24 24" class="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 19v-6M12 19V5M19 19v-9"/></svg>`,
  paper: `<svg viewBox="0 0 24 24" class="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z"/><path d="M8 8h7M8 12h5"/></svg>`,
  medical: `<svg viewBox="0 0 24 24" class="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg>`,
  legal: `<svg viewBox="0 0 24 24" class="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M5 7h14M7 7 4 13h6L7 7Zm10 0-3 6h6l-3-6ZM8 21h8"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" class="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18"/></svg>`,
};

export function getPlatformMeta(name: string): PlatformMeta {
  const n = name.toLowerCase();

  if (n.includes('github')) {
    return { label: name, url: 'https://github.com/trending', iconSvg: ICONS.github };
  }
  if (n.includes('medium')) {
    const url = n.includes('ux') ? 'https://uxdesign.cc/' : 'https://medium.com/tag/artificial-intelligence';
    return { label: name, url, iconSvg: ICONS.medium };
  }
  if (n.includes('linkedin')) {
    return { label: name, url: 'https://www.linkedin.com/', iconSvg: ICONS.linkedin };
  }
  if (n.includes('reddit')) {
    const subMatch = name.match(/r\/([A-Za-z0-9_]+)/);
    const url = subMatch ? `https://www.reddit.com/r/${subMatch[1]}/` : 'https://www.reddit.com/r/MachineLearning/';
    return { label: name, url, iconSvg: ICONS.reddit };
  }
  if (n.includes('hacker news') || n.includes('lobste')) {
    const url = n.includes('lobste') ? 'https://lobste.rs/' : 'https://news.ycombinator.com/';
    return { label: name, url, iconSvg: ICONS.hn };
  }
  if (n === 'x' || n.startsWith('x ') || n.includes('twitter')) {
    return { label: name, url: 'https://x.com/', iconSvg: ICONS.x };
  }
  if (n.includes('substack')) {
    return { label: name, url: 'https://substack.com/browse/technology', iconSvg: ICONS.substack };
  }
  if (n.includes('deepmind') || n.includes('google blog') || n.includes('google ai')) {
    return { label: name, url: 'https://blog.google/technology/ai/', iconSvg: ICONS.ai };
  }
  if (n.includes('openai')) {
    return { label: name, url: 'https://openai.com/news/', iconSvg: ICONS.ai };
  }
  if (n.includes('anthropic')) {
    return { label: name, url: 'https://www.anthropic.com/research', iconSvg: ICONS.ai };
  }
  if (n.includes('artificial analysis') || n.includes('dora') || n.includes('metr') || n.includes('figma')) {
    const url = n.includes('dora')
      ? 'https://dora.dev/'
      : n.includes('metr')
        ? 'https://metr.org/'
        : n.includes('figma')
          ? 'https://www.figma.com/'
          : 'https://artificialanalysis.ai/';
    return { label: name, url, iconSvg: ICONS.chart };
  }
  if (
    n.includes('nejm') ||
    n.includes('jama') ||
    n.includes('pubmed') ||
    n.includes('nature medicine') ||
    n.includes('apa') ||
    n.includes('fda')
  ) {
    const url = n.includes('nejm')
      ? 'https://ai.nejm.org/'
      : n.includes('jama')
        ? 'https://jamanetwork.com/'
        : n.includes('pubmed')
          ? 'https://pubmed.ncbi.nlm.nih.gov/'
          : n.includes('apa')
            ? 'https://www.apa.org/'
            : n.includes('fda')
              ? 'https://www.fda.gov/'
              : 'https://www.nature.com/nm/';
    return { label: name, url, iconSvg: ICONS.medical };
  }
  if (
    n.includes('eur-lex') ||
    n.includes('thomson') ||
    n.includes('lawyer') ||
    n.includes('echr') ||
    n.includes('aihm') ||
    n.includes('cedh') ||
    n.includes('european commission') ||
    n.includes('illinois') ||
    n.includes('utah')
  ) {
    const url = n.includes('eur-lex')
      ? 'https://eur-lex.europa.eu/'
      : n.includes('echr') || n.includes('aihm') || n.includes('cedh')
        ? 'https://hudoc.echr.coe.int/'
        : n.includes('european commission')
          ? 'https://digital-strategy.ec.europa.eu/'
          : n.includes('illinois')
            ? 'https://www.ilga.gov/'
            : n.includes('utah')
              ? 'https://le.utah.gov/'
              : n.includes('lawyer')
                ? 'https://www.artificiallawyer.com/'
                : 'https://www.thomsonreuters.com/en/insights.html';
    return { label: name, url, iconSvg: ICONS.legal };
  }
  if (n.includes('arxiv') || n.includes('stanford') || n.includes('nature') || n.includes('harvard')) {
    const url = n.includes('arxiv')
      ? 'https://arxiv.org/list/cs.AI/recent'
      : n.includes('stanford')
        ? 'https://hai.stanford.edu/'
        : n.includes('harvard')
          ? 'https://www.harvard.edu/'
          : 'https://www.nature.com/nature/articles?type=careers';
    return { label: name, url, iconSvg: ICONS.paper };
  }

  return { label: name, url: 'https://atmacalog.com/', iconSvg: ICONS.globe };
}
