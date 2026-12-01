export type TextSegment =
  | { type: 'text'; text: string }
  | { type: 'link'; label: string; url: string };

export interface ParsedParagraph {
  lead?: string;
  segments: TextSegment[];
}

const STEP_LEAD_RE = /^([1-4]\.\s+[^:?.]{2,48}[:?])\s+([\s\S]+)$/;
const MD_LINK_RE = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;

export function parseInlineSegments(input: string): TextSegment[] {
  const segments: TextSegment[] = [];
  let lastIndex = 0;
  for (const match of input.matchAll(MD_LINK_RE)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      segments.push({ type: 'text', text: input.slice(lastIndex, idx) });
    }
    const label = match[1];
    const url = match[2];
    try {
      const parsed = new URL(url);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        segments.push({ type: 'link', label, url: parsed.toString() });
      } else {
        segments.push({ type: 'text', text: label });
      }
    } catch {
      segments.push({ type: 'text', text: label });
    }
    lastIndex = idx + match[0].length;
  }
  if (lastIndex < input.length) {
    segments.push({ type: 'text', text: input.slice(lastIndex) });
  }
  return segments;
}

export function parseEditorialParagraph(paragraph: string): ParsedParagraph {
  const trimmed = paragraph.trim();
  const match = trimmed.match(STEP_LEAD_RE);
  if (match) {
    return {
      lead: match[1],
      segments: parseInlineSegments(match[2]),
    };
  }
  return {
    segments: parseInlineSegments(trimmed),
  };
}
