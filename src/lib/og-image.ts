import sharp from 'sharp';
import { formatSignalDate, UI, type Lang, type SignalProfession } from '../i18n/ui';
import type { SignalData } from './signals';

const ACCENT_BY_PROFESSION: Record<SignalProfession, { hex: string; soft: string; border: string }> = {
  software: { hex: '#A78BFA', soft: '#1D1730', border: '#4C3B7A' },
  medicine: { hex: '#34D399', soft: '#10261F', border: '#215A45' },
  law: { hex: '#FBBF24', soft: '#29200C', border: '#6B5117' },
  design: { hex: '#F472B6', soft: '#2B1422', border: '#6E2B50' },
  psychology: { hex: '#60A5FA', soft: '#132136', border: '#2A4D7E' },
  student: { hex: '#FB923C', soft: '#2C1B0F', border: '#75411D' },
};

const FONT_STACK = "Inter, 'DejaVu Sans', 'Liberation Sans', 'Noto Sans', Arial, Helvetica, sans-serif";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapText(text: string, maxCharsPerLine: number, maxLines: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const next = current ? `${current} ${word}` : word;
    if (next.length <= maxCharsPerLine) {
      current = next;
    } else {
      if (current) {
        lines.push(current);
        current = word;
      } else {
        lines.push(word.slice(0, maxCharsPerLine - 1) + '…');
        current = '';
      }
      if (lines.length === maxLines) {
        const last = lines[maxLines - 1];
        if (i < words.length || current) {
          lines[maxLines - 1] =
            last.length > maxCharsPerLine - 1
              ? last.slice(0, maxCharsPerLine - 1).trimEnd() + '…'
              : last.replace(/[.,;:!?-]+$/, '') + '…';
        }
        return lines;
      }
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

export function buildSignalOgSvg(signal: SignalData, lang: Lang): string {
  const t = UI[lang];
  const accent = ACCENT_BY_PROFESSION[signal.profession] ?? ACCENT_BY_PROFESSION.software;
  const profLabel = t.professions[signal.profession].toUpperCase();
  const strengthLabel = t.signalStrength[signal.signalStrength].toUpperCase();
  const scoreText = `${t.importanceLabel.toUpperCase()} ${signal.importanceScore}/100`;
  const dateText = formatSignalDate(signal.publishedAt, lang);
  const platformsText = signal.sourcePlatforms.slice(0, 2).join(' · ');
  const footerRightText = platformsText ? `${dateText}  ·  ${platformsText}` : dateText;

  const titleLen = signal.title.length;
  const titleFontSize = titleLen > 92 ? 40 : titleLen > 68 ? 46 : 52;
  const titleCharsPerLine = titleLen > 92 ? 40 : titleLen > 68 ? 34 : 30;
  const titleLines = wrapText(signal.title, titleCharsPerLine, 3);
  const titleLineHeight = Math.round(titleFontSize * 1.24);
  const titleStartY = titleLines.length <= 2 ? 212 : 186;

  const subtitleLines = wrapText(signal.subtitle, 62, 2);
  const subtitleStartY = titleStartY + titleLines.length * titleLineHeight + 26;

  const profBadgeWidth = Math.max(125, Math.round(profLabel.length * 10.8 + 44));
  const strengthBadgeX = 68 + profBadgeWidth + 12;
  const strengthBadgeWidth = Math.max(120, Math.round(strengthLabel.length * 9.8 + 34));
  const scoreBadgeWidth = Math.max(150, Math.round(scoreText.length * 10.2 + 38));
  const scoreBadgeX = 1132 - scoreBadgeWidth;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0B0B0E"/>
  <rect x="0" y="0" width="1200" height="6" fill="${accent.hex}"/>
  <rect x="28" y="28" width="1144" height="574" rx="22" fill="#111115" stroke="#222228" stroke-width="1.5"/>

  <rect x="68" y="68" width="${profBadgeWidth}" height="38" rx="19" fill="${accent.soft}" stroke="${accent.border}" stroke-width="1.5"/>
  <circle cx="88" cy="87" r="4.5" fill="${accent.hex}"/>
  <text x="102" y="92" font-family="${FONT_STACK}" font-size="14" font-weight="700" letter-spacing="1.1" fill="${accent.hex}">${escapeXml(profLabel)}</text>

  <rect x="${strengthBadgeX}" y="68" width="${strengthBadgeWidth}" height="38" rx="19" fill="#17171D" stroke="#2B2B34" stroke-width="1.2"/>
  <text x="${strengthBadgeX + Math.round(strengthBadgeWidth / 2)}" y="92" text-anchor="middle" font-family="${FONT_STACK}" font-size="13" font-weight="600" letter-spacing="0.8" fill="#A1A1AA">${escapeXml(strengthLabel)}</text>

  <rect x="${scoreBadgeX}" y="68" width="${scoreBadgeWidth}" height="38" rx="19" fill="${accent.soft}" stroke="${accent.border}" stroke-width="1.5"/>
  <text x="${scoreBadgeX + Math.round(scoreBadgeWidth / 2)}" y="92" text-anchor="middle" font-family="${FONT_STACK}" font-size="14" font-weight="700" letter-spacing="0.7" fill="${accent.hex}">${escapeXml(scoreText)}</text>

  ${titleLines
    .map(
      (line, idx) =>
        `<text x="68" y="${titleStartY + idx * titleLineHeight}" font-family="${FONT_STACK}" font-size="${titleFontSize}" font-weight="700" fill="#F4F4F6">${escapeXml(line)}</text>`
    )
    .join('\n  ')}

  ${subtitleLines
    .map(
      (line, idx) =>
        `<text x="68" y="${subtitleStartY + idx * 32}" font-family="${FONT_STACK}" font-size="22" font-weight="400" fill="#9E9EA9">${escapeXml(line)}</text>`
    )
    .join('\n  ')}

  <line x1="68" y1="518" x2="1132" y2="518" stroke="#222228" stroke-width="1.5"/>

  <g transform="translate(68, 540)">
    <rect x="0" y="0" width="32" height="32" rx="8" fill="${accent.soft}" stroke="${accent.border}" stroke-width="1.2"/>
    <path d="M8 21 C12 13, 18 10, 24 11 C21 15, 19 19, 14 23 Z" fill="${accent.hex}"/>
    <text x="44" y="22" font-family="${FONT_STACK}" font-size="18" font-weight="700" letter-spacing="1.6" fill="#F4F4F6">ATMACALOG</text>
    <text x="188" y="22" font-family="${FONT_STACK}" font-size="17" font-weight="400" fill="#71717A">·  atmacalog.com/${lang}/</text>
  </g>

  <text x="1132" y="562" text-anchor="end" font-family="${FONT_STACK}" font-size="17" font-weight="500" fill="#A1A1AA">${escapeXml(footerRightText)}</text>
</svg>`;
}

export async function renderSignalOgPng(signal: SignalData, lang: Lang): Promise<Buffer> {
  const svg = buildSignalOgSvg(signal, lang);
  return sharp(Buffer.from(svg))
    .png({ palette: false, compressionLevel: 6 })
    .toBuffer();
}
