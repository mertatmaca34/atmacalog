/**
 * Stage 01 — Scout
 * Polls real primary RSS/Atom/PubMed/Hacker-News-primary-domain sources,
 * deduplicates against existing AtmacaLog content, and triages the top
 * high-signal candidates strictly grounded in fetched primary URLs.
 */

import {
  CANDIDATES_RESPONSE_SCHEMA,
  EDITORIAL_CHARTER,
  PRIMARY_FEED_SOURCES,
  PRIMARY_RADAR_BY_PROFESSION,
  PROFESSIONS,
  TRUSTED_PRIMARY_DOMAINS,
} from '../pipeline/editorial-rules.mjs';
import { isDuplicateCandidate, normalizeUrl } from '../pipeline/dedupe.mjs';

const USER_AGENT = 'AtmacaLog-Scout/2.0 (+https://atmacalog.com/en/legal/ai-transparency/)';

function stripXmlTags(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTag(block, tag) {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const m = block.match(re);
  return m ? stripXmlTags(m[1]) : '';
}

function extractAtomLink(block) {
  const alt = block.match(/<link[^>]*rel=["']alternate["'][^>]*href=["']([^"']+)["'][^>]*\/?>/i);
  if (alt) return alt[1].trim();
  const any = block.match(/<link[^>]*href=["']([^"']+)["'][^>]*\/?>/i);
  if (any) return any[1].trim();
  return extractTag(block, 'id');
}

function toIsoDate(rawDate) {
  if (!rawDate) return '';
  const normalized = !/[:T]/.test(rawDate) ? `${rawDate.trim()} UTC` : rawDate;
  const ts = Date.parse(normalized);
  if (Number.isNaN(ts)) return '';
  return new Date(ts).toISOString().slice(0, 10);
}

function isRecentEnough(isoDate, maxAgeDays = 180) {
  if (!isoDate) return true;
  const ageMs = Date.now() - Date.parse(`${isoDate}T00:00:00Z`);
  return !Number.isNaN(ageMs) && ageMs <= maxAgeDays * 86400 * 1000 && ageMs >= -2 * 86400 * 1000;
}

function domainAllowed(url) {
  try {
    const host = new URL(url).hostname.toLowerCase().replace(/^www\./, '');
    return TRUSTED_PRIMARY_DOMAINS.some((d) => host === d || host.endsWith(`.${d}`));
  } catch {
    return false;
  }
}

async function fetchText(url, timeoutMs = 12_000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': USER_AGENT, Accept: 'application/rss+xml, application/atom+xml, application/xml, application/json, text/xml, */*' },
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

function parseRssItems(xml, source) {
  const items = [];
  const matches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  for (const block of matches.slice(0, 40)) {
    const title = extractTag(block, 'title');
    const url = extractTag(block, 'link');
    const publishedDate = toIsoDate(extractTag(block, 'pubDate') || extractTag(block, 'dc:date'));
    const summary = extractTag(block, 'description').slice(0, 420);
    if (title && /^https?:\/\//i.test(url)) {
      items.push({
        sourceId: source.id,
        sourceName: source.name,
        professionHint: source.professionHint,
        title,
        url,
        publishedDate,
        summary,
      });
    }
  }
  return items;
}

function parseAtomEntries(xml, source) {
  const items = [];
  const matches = xml.match(/<entry\b[\s\S]*?<\/entry>/gi) || [];
  for (const block of matches.slice(0, 40)) {
    const title = extractTag(block, 'title');
    const url = extractAtomLink(block);
    const publishedDate = toIsoDate(extractTag(block, 'published') || extractTag(block, 'updated'));
    const summary = extractTag(block, 'summary').slice(0, 420);
    const authorMatches = [...block.matchAll(/<name>([\s\S]*?)<\/name>/gi)].map((m) => stripXmlTags(m[1]));
    if (title && /^https?:\/\//i.test(url)) {
      items.push({
        sourceId: source.id,
        sourceName: source.name,
        professionHint: source.professionHint,
        title,
        url,
        publishedDate,
        authors: authorMatches.slice(0, 5).join(', '),
        summary,
      });
    }
  }
  return items;
}

async function fetchPubMedItems(source) {
  const raw = await fetchText(source.url);
  const search = JSON.parse(raw);
  const ids = search?.esearchresult?.idlist || [];
  if (!ids.length) return [];

  const summaryUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=${ids.join(',')}&retmode=json`;
  const summaryRaw = await fetchText(summaryUrl);
  const summaryJson = JSON.parse(summaryRaw);
  const result = summaryJson?.result || {};

  const items = [];
  for (const id of ids) {
    const doc = result[id];
    if (!doc?.title) continue;
    const authors = (doc.authors || []).map((a) => a.name).slice(0, 5).join(', ');
    items.push({
      sourceId: source.id,
      sourceName: `${source.name} (${doc.fulljournalname || doc.source || 'PubMed'})`,
      professionHint: 'medicine',
      title: stripXmlTags(doc.title),
      url: `https://pubmed.ncbi.nlm.nih.gov/${id}/`,
      publishedDate: toIsoDate(doc.pubdate) || new Date().toISOString().slice(0, 10),
      authors,
      summary: `${doc.fulljournalname || doc.source || 'PubMed'} · PubDate: ${doc.pubdate || ''}`,
    });
  }
  return items;
}

async function fetchHnPrimaryItems(source, maxAgeDays = 180) {
  let targetUrl = source.url;
  if (source.type === 'hn-algolia-6m') {
    const cutoffSec = Math.floor((Date.now() - maxAgeDays * 86400 * 1000) / 1000);
    targetUrl = `${source.url}&numericFilters=created_at_i>${cutoffSec},points>250`;
  }
  const raw = await fetchText(targetUrl);
  const json = JSON.parse(raw);
  const items = [];
  for (const hit of json?.hits || []) {
    if (!hit?.url || !hit?.title) continue;
    if (!domainAllowed(hit.url)) continue;
    items.push({
      sourceId: source.id,
      sourceName: `Primary via HN (${new URL(hit.url).hostname})`,
      professionHint: 'software',
      title: hit.title,
      url: hit.url,
      publishedDate: toIsoDate(hit.created_at),
      summary: `HN engagement: ${hit.points || 0} points, ${hit.num_comments || 0} comments.`,
    });
  }
  return items;
}

/**
 * Interleave items round-robin across feed buckets so no single prolific feed
 * starves downstream professions when slicing the Scout context window.
 */
export function interleaveSourceItems(buckets) {
  const interleaved = [];
  const maxLen = buckets.reduce((max, b) => Math.max(max, b.length), 0);
  for (let idx = 0; idx < maxLen; idx += 1) {
    for (const bucket of buckets) {
      if (idx < bucket.length) interleaved.push(bucket[idx]);
    }
  }
  return interleaved;
}

export function prioritizeFreshItems(items, freshDays = 7) {
  const cutoffTs = Date.now() - freshDays * 86400 * 1000;
  const fresh = [];
  const older = [];
  for (const item of items) {
    const ts = item?.publishedDate ? Date.parse(`${item.publishedDate}T00:00:00Z`) : NaN;
    if (!Number.isNaN(ts) && ts >= cutoffTs) {
      fresh.push(item);
    } else {
      older.push(item);
    }
  }
  const byDateDesc = (a, b) => (b?.publishedDate || '').localeCompare(a?.publishedDate || '');
  fresh.sort(byDateDesc);
  older.sort(byDateDesc);
  return { fresh, older, combined: [...fresh, ...older] };
}

function parseClaudeArticles(html, source) {
  const items = [];
  const rx = /<a[^>]+href="(\/resources\/articles\/[a-z0-9-]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  const seen = new Set();
  for (const m of html.matchAll(rx)) {
    const slug = m[1];
    if (seen.has(slug)) continue;
    const raw = stripXmlTags(m[2]);
    if (raw.length < 15) continue;
    seen.add(slug);
    const dateMatch = raw.match(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{1,2},\s+\d{4}\b/);
    const publishedDate = dateMatch ? toIsoDate(dateMatch[0]) : '';
    const cleaned = dateMatch
      ? raw.slice(raw.indexOf(dateMatch[0]) + dateMatch[0].length).trim()
      : raw.replace(/^Article\s+/i, '').trim();
    const title = cleaned.slice(0, 140);
    if (!title) continue;
    items.push({
      sourceId: source.id,
      sourceName: source.name,
      professionHint: source.professionHint,
      title,
      url: `https://claude.com${slug}`,
      publishedDate,
      summary: cleaned.slice(0, 420),
    });
    if (items.length >= 25) break;
  }
  return items;
}

function parseAnthropicSitemap(xml, source, maxAgeDays = 180) {
  const items = [];
  const matches = xml.match(/<url>[\s\S]*?<\/url>/gi) || [];
  for (const block of matches) {
    const url = extractTag(block, 'loc');
    if (!/^https:\/\/www\.anthropic\.com\/(?:news|research)\/[a-z0-9-]+$/i.test(url)) continue;
    const publishedDate = toIsoDate(extractTag(block, 'lastmod'));
    if (!publishedDate || !isRecentEnough(publishedDate, maxAgeDays)) continue;
    const slugPart = url.split('/').pop() || '';
    const title = slugPart
      .split('-')
      .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ''))
      .join(' ');
    if (!title) continue;
    items.push({
      sourceId: source.id,
      sourceName: source.name,
      professionHint: source.professionHint,
      title,
      url,
      publishedDate,
      summary: `${source.name}: ${title}`,
    });
  }
  items.sort((a, b) => (b.publishedDate || '').localeCompare(a.publishedDate || ''));
  return items.slice(0, 30);
}

export async function fetchAllPrimaryFeeds(inventory, { maxAgeDays = 180 } = {}) {
  const results = await Promise.allSettled(
    PRIMARY_FEED_SOURCES.map(async (source) => {
      try {
        if (source.type === 'pubmed') return await fetchPubMedItems(source);
        if (source.type === 'hn-algolia' || source.type === 'hn-algolia-6m') {
          return await fetchHnPrimaryItems(source, maxAgeDays);
        }
        const text = await fetchText(source.url);
        if (source.type === 'claude-articles') return parseClaudeArticles(text, source);
        if (source.type === 'anthropic-sitemap') return parseAnthropicSitemap(text, source, maxAgeDays);
        return source.type === 'atom' ? parseAtomEntries(text, source) : parseRssItems(text, source);
      } catch (err) {
        console.warn(`[01 SCOUT] Feed skipped (${source.id}): ${err.message}`);
        return [];
      }
    })
  );

  const seenUrls = new Set();
  const freshBuckets = [];
  const archiveBuckets = [];
  const freshCutoffTs = Date.now() - 7 * 86400 * 1000;

  for (const r of results) {
    if (r.status !== 'fulfilled') continue;
    const freshBucket = [];
    const archiveBucket = [];
    const sortedValue = [...r.value].sort((a, b) => (b.publishedDate || '').localeCompare(a.publishedDate || ''));
    for (const item of sortedValue) {
      const norm = normalizeUrl(item.url);
      if (!norm || seenUrls.has(norm)) continue;
      if (!isRecentEnough(item.publishedDate, maxAgeDays)) continue;

      const dup = isDuplicateCandidate({ title: item.title, primaryUrls: [item.url] }, inventory);
      if (dup.duplicate) continue;

      seenUrls.add(norm);
      const ts = item.publishedDate ? Date.parse(`${item.publishedDate}T00:00:00Z`) : NaN;
      if (!Number.isNaN(ts) && ts >= freshCutoffTs) {
        freshBucket.push(item);
      } else {
        archiveBucket.push(item);
      }
    }
    if (freshBucket.length) freshBuckets.push(freshBucket);
    if (archiveBucket.length) archiveBuckets.push(archiveBucket);
  }

  return [...interleaveSourceItems(freshBuckets), ...interleaveSourceItems(archiveBuckets)];
}

export async function runScout(llm, inventory, opts = {}) {
  const maxAgeDays = Number(opts.lookbackDays || process.env.ATMACALOG_LOOKBACK_DAYS || 180);
  const maxFeedItems = Number(opts.maxFeedItems || process.env.ATMACALOG_SCOUT_FEED_LIMIT || 90);
  const maxCandidates = Number(opts.maxCandidates || process.env.ATMACALOG_MAX_CANDIDATES || 12);
  console.log(`\n[01 SCOUT] Polling primary sources (6h fresh-first sweep | lookback: ${maxAgeDays}d | maxFeedItems: ${maxFeedItems} | maxCandidates: ${maxCandidates})...`);

  const rawItems = await fetchAllPrimaryFeeds(inventory, { maxAgeDays });
  console.log(`[01 SCOUT] Collected ${rawItems.length} deduplicated primary feed item(s) within ${maxAgeDays} days.`);

  if (!rawItems.length && !opts.topic) {
    return [];
  }

  const allowedUrlSet = new Set(rawItems.map((i) => normalizeUrl(i.url)));

  const focusBlock = opts.topic
    ? `Manual topic override requested: "${opts.topic}". Prefer matching primary items from the feed list below if relevant.`
    : opts.profession
      ? `Focus primarily on profession "${opts.profession}" (${PRIMARY_RADAR_BY_PROFESSION[opts.profession].join('; ')}).`
      : `Under-covered priority professions: ${inventory.priorityProfessions.join(', ')}. Cover multiple professions when strong evidence exists across ALL professions: ${PROFESSIONS.join(', ')}.`;

  const prompt = `
Today is ${inventory.todayIso}. You run on a 6-HOUR fresh-first research cadence.
Review the REAL fetched primary-source feed items below (ordered newest/last-7-days first) and select AT MOST ${maxCandidates} genuinely high-signal candidates that materially impact professional work (software, medicine, law, design, psychology, student).

CRITICAL RULES:
- FRESHNESS FIRST: Strongly prioritize breaking items from today and the last 24-72 hours (or at most the last 7 days) so the homepage stays anchored on current news. Only select older items (>7 days) if fewer than 2 fresh items pass or if a major landmark release was missed.
- If NONE of the items below represent a substantial, data-backed, or high-engagement professional shift, return {"candidates": []}. Do NOT force weak items.
- Only include items with genuine milestone value, concrete metrics, or major regulatory/clinical/pricing impact — Stage 02 Skeptic will reject anything below 75/100.
- EVERY candidate's "primaryUrls" MUST come verbatim from the fetched feed items below. NEVER invent or guess URLs.
- Preserve each item's REAL original publication date in "publishedDate" (YYYY-MM-DD).
- Classify each candidate into its most accurate profession (software, medicine, law, design, psychology, student).
- Reject minor patch releases, generic blog opinions, tutorials, or anything duplicating existing AtmacaLog articles.

${focusBlock}

ALREADY PUBLISHED IN ATMACALOG (MUST NOT DUPLICATE):
${inventory.existingTitles.map((t) => `- ${t}`).join('\n')}

FETCHED PRIMARY-SOURCE ITEMS:
${JSON.stringify(rawItems.slice(0, maxFeedItems), null, 2)}
`.trim();

  const parsed = await llm.generateJson({
    system: EDITORIAL_CHARTER,
    prompt,
    schema: CANDIDATES_RESPONSE_SCHEMA,
    temperature: 0.15,
  });

  const candidates = (parsed.candidates || []).filter((c) => {
    if (!Array.isArray(c.primaryUrls) || !c.primaryUrls.length) return false;
    // Enforce zero hallucinated URLs when real feed items were provided
    if (allowedUrlSet.size > 0) {
      const grounded = c.primaryUrls.filter((u) => allowedUrlSet.has(normalizeUrl(u)));
      if (!grounded.length) return false;
      c.primaryUrls = grounded;
    }
    const dup = isDuplicateCandidate(c, inventory);
    return !dup.duplicate;
  });

  console.log(`[01 SCOUT] Triage produced ${candidates.length} verified, non-duplicate candidate(s).`);
  return candidates;
}
