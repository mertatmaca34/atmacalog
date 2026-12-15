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
import { fetchAaLeaderboard, findAaModelMatch } from '../pipeline/aa-benchmarks.mjs';
import { loadModelRegistry } from '../pipeline/model-registry.mjs';
import { isDuplicateCandidate, normalizeUrl, slugifyAscii } from '../pipeline/dedupe.mjs';

const USER_AGENT = 'AtmacaLog-Scout/2.0 (+https://atmacalog.com/en/legal/ai-transparency/)';

// Broad newsrooms/agencies publish non-tech items (e.g. food recalls, campus sports); keep only AI/tech/policy/scientific shifts.
const TOPIC_RELEVANCE_RE =
  /\b(ai|artificial intelligence|llm|language model|generative|machine learning|deep learning|neural|foundation model|chatbot|copilot|agent|agents|autonomous|automation|algorithm|algorithmic|compute|gpu|cuda|tensor|inference|quantization|robotics|software|cyber|ransomware|vulnerability|encryption|biotech|genomic|gene|crispr|radiology|pathology|diagnostic|wearable|digital health|ehr|telehealth|gdpr|privacy|data protection|biometric|copyright|intellectual property|licensing|deepfake|antitrust|workforce|hiring|job market|labor|assessment|exam|cheating|plagiarism|literacy|wcag|accessibility|design system|ui|ux|interface|multimodal|voice|speech|audio|dubbing|video generation|text-to-video|image-to-video|image generation|text-to-image|text-to-audio|text-to-speech|diffusion|flux|kling|runway|elevenlabs|mental health|therapy|psychotherapy|suicide|youth|adolescent|cognitive|cognition|benchmark)\b/i;

const HF_TRENDING_TAGS = new Set([
  'text-to-video',
  'image-to-video',
  'text-to-image',
  'image-to-image',
  'text-to-audio',
  'text-to-speech',
  'automatic-speech-recognition',
  'image-text-to-text',
  'video-text-to-text',
  'any-to-any',
  'text-generation',
]);

const HF_QUANT_MIRROR_RE = /-(?:gguf|fp8|awq|gptq|exl2|bnb|int4|int8|mlx|uncensored|abliterated)\b/i;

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

export function resolvePubMedDate(doc, todayIso = new Date().toISOString().slice(0, 10)) {
  const epub = toIsoDate(doc?.epubdate);
  if (epub && epub <= todayIso) return epub;
  const pub = toIsoDate(doc?.pubdate);
  if (pub) {
    // Medical journals set print issue dates months ahead (e.g. "2027 Feb"); clamp near-future print dates to today.
    const diffDays = (Date.parse(`${pub}T00:00:00Z`) - Date.parse(`${todayIso}T00:00:00Z`)) / 86400000;
    if (diffDays > 0 && diffDays <= 365) return todayIso;
    return pub;
  }
  return todayIso;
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
      professionHint: source.professionHint || 'medicine',
      title: stripXmlTags(doc.title),
      url: `https://pubmed.ncbi.nlm.nih.gov/${id}/`,
      publishedDate: resolvePubMedDate(doc),
      authors,
      summary: `${doc.fulljournalname || doc.source || 'PubMed'} · PubDate: ${doc.epubdate || doc.pubdate || ''}`,
    });
  }
  return items;
}

async function fetchHfDailyPapers(source) {
  const raw = await fetchText(source.url);
  const rows = JSON.parse(raw);
  if (!Array.isArray(rows)) return [];
  const items = [];
  for (const row of rows.slice(0, 25)) {
    const paper = row?.paper || row;
    const id = paper?.id;
    const title = stripXmlTags(row?.title || paper?.title || '');
    if (!id || !title) continue;
    const authors = (paper?.authors || []).map((a) => a?.name).filter(Boolean).slice(0, 5).join(', ');
    items.push({
      sourceId: source.id,
      sourceName: source.name,
      professionHint: source.professionHint || 'software',
      title,
      url: `https://arxiv.org/abs/${id}`,
      publishedDate: toIsoDate(row?.publishedAt || paper?.publishedAt),
      authors,
      summary: stripXmlTags(row?.summary || paper?.summary || '').slice(0, 420),
    });
  }
  return items;
}

async function fetchMedRxivItems(source) {
  const end = new Date();
  const start = new Date(end.getTime() - 21 * 86400 * 1000);
  const url = `${source.url.replace(/\/+$/, '')}/${start.toISOString().slice(0, 10)}/${end.toISOString().slice(0, 10)}/0/json`;
  const raw = await fetchText(url);
  const json = JSON.parse(raw);
  const docs = Array.isArray(json?.collection) ? json.collection : [];
  const items = [];
  for (const doc of docs.slice(0, 80)) {
    if (!doc?.doi || !doc?.title) continue;
    items.push({
      sourceId: source.id,
      sourceName: `${source.name} (${doc.category || 'medRxiv'})`,
      professionHint: source.professionHint || 'medicine',
      title: stripXmlTags(doc.title),
      url: `https://www.medrxiv.org/content/${doc.doi}v${doc.version || 1}`,
      publishedDate: toIsoDate(doc.date),
      authors: stripXmlTags(doc.authors || '').slice(0, 120),
      summary: stripXmlTags(doc.abstract || '').slice(0, 420),
    });
  }
  return items;
}

export function filterHfTrendingModels(rows, source, maxAgeDays = 180) {
  if (!Array.isArray(rows)) return [];
  const items = [];
  for (const row of rows) {
    const id = String(row?.id || '').trim();
    const tag = String(row?.pipeline_tag || '').trim();
    const likes = Number(row?.likes || 0);
    if (!id || !HF_TRENDING_TAGS.has(tag) || likes < 150) continue;
    if (HF_QUANT_MIRROR_RE.test(id) || /^unsloth\//i.test(id)) continue;
    const publishedDate = toIsoDate(row?.createdAt);
    if (!publishedDate || !isRecentEnough(publishedDate, maxAgeDays)) continue;
    items.push({
      sourceId: source.id,
      sourceName: `${source.name} (${tag})`,
      professionHint: /^(?:text-to-video|image-to-video|text-to-image|image-to-image)$/.test(tag)
        ? 'design'
        : source.professionHint || 'software',
      title: `Open Weights Trending: ${id} (${tag}, ${likes} likes)`,
      url: `https://huggingface.co/${id}`,
      publishedDate,
      summary: `Official Hugging Face Hub trending ${tag} release: ${id} · ${likes} likes · ${Number(row?.downloads || 0)} downloads.`,
    });
    if (items.length >= 10) break;
  }
  return items;
}

async function fetchHfTrendingModels(source, maxAgeDays = 180) {
  const raw = await fetchText(source.url);
  return filterHfTrendingModels(JSON.parse(raw), source, maxAgeDays);
}

async function fetchFederalRegisterItems(source) {
  const raw = await fetchText(source.url);
  const json = JSON.parse(raw);
  const docs = Array.isArray(json?.results) ? json.results : [];
  const items = [];
  for (const doc of docs) {
    if (!doc?.title || !doc?.html_url) continue;
    const agencies = (doc.agencies || []).map((a) => a?.name).filter(Boolean).slice(0, 3).join(', ');
    items.push({
      sourceId: source.id,
      sourceName: agencies ? `${source.name} (${agencies})` : source.name,
      professionHint: source.professionHint || 'law',
      title: stripXmlTags(doc.title),
      url: doc.html_url,
      publishedDate: toIsoDate(doc.publication_date),
      summary: stripXmlTags(doc.abstract || doc.title).slice(0, 420),
    });
  }
  return items;
}

async function fetchAaDiscoveryItems(source) {
  const entries = await fetchAaLeaderboard();
  if (!entries.length) return [];
  let existingModels = [];
  try {
    existingModels = loadModelRegistry()?.models || [];
  } catch {
    existingModels = [];
  }
  const todayIso = new Date().toISOString().slice(0, 10);
  const uncovered = [];
  for (const entry of entries) {
    if (entry.indexScore < 45) continue;
    const covered = existingModels.some(
      (m) => findAaModelMatch([entry], m.name) || findAaModelMatch([entry], m.shortName)
    );
    if (covered) continue;
    uncovered.push({
      sourceId: source.id,
      sourceName: source.name,
      professionHint: 'software',
      title: `AI Model Benchmark Release: ${entry.name} scores ${entry.indexScore} on Artificial Analysis Index v5`,
      url: `https://artificialanalysis.ai/leaderboards/models?model=${slugifyAscii(entry.name)}`,
      publishedDate: todayIso,
      summary: `Live Artificial Analysis v5 leaderboard entry: ${entry.rawName} · AA Index ${entry.indexScore}${entry.blendedPriceUsd ? ` · Blended $${entry.blendedPriceUsd}/1M` : ''}${entry.tokensPerSec ? ` · ${entry.tokensPerSec} tok/s` : ''}${entry.contextWindow ? ` · ${entry.contextWindow} context` : ''}.`,
    });
    if (uncovered.length >= 6) break;
  }
  return uncovered;
}

export function matchesSourceTopicFilter(item, source) {
  if (!source?.topicFilter) return true;
  const text = `${item?.title || ''} ${item?.summary || ''}`;
  return TOPIC_RELEVANCE_RE.test(text);
}

export function selectBalancedFeedSlice(
  rawItems,
  { maxFeedItems = 120, minPerProfession = 15, focusProfession = null } = {}
) {
  if (!Array.isArray(rawItems) || !rawItems.length) return [];
  const selected = [];
  const pickedSet = new Set();

  if (focusProfession) {
    for (const item of rawItems) {
      if (selected.length >= maxFeedItems) break;
      if (item.professionHint === focusProfession) {
        selected.push(item);
        pickedSet.add(item);
      }
    }
  } else {
    const takenPerProf = Object.fromEntries(PROFESSIONS.map((p) => [p, 0]));
    for (const item of rawItems) {
      if (selected.length >= maxFeedItems) break;
      const prof = item.professionHint || 'software';
      if ((takenPerProf[prof] || 0) < minPerProfession) {
        selected.push(item);
        pickedSet.add(item);
        takenPerProf[prof] = (takenPerProf[prof] || 0) + 1;
      }
    }
  }

  for (const item of rawItems) {
    if (selected.length >= maxFeedItems) break;
    if (!pickedSet.has(item)) {
      selected.push(item);
      pickedSet.add(item);
    }
  }
  return selected;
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

export function parseRunwareModels(html, source, todayIso = new Date().toISOString().slice(0, 10)) {
  const items = [];
  const seen = new Set();
  const rx = /href="(\/docs\/models\/[a-z0-9-]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  for (const m of html.matchAll(rx)) {
    const slug = m[1];
    if (seen.has(slug)) continue;
    const name = stripXmlTags(m[2]).slice(0, 100);
    if (!name || name.length < 3) continue;
    seen.add(slug);
    items.push({
      sourceId: source.id,
      sourceName: source.name,
      professionHint: source.professionHint || 'software',
      title: `New AI Model Release: ${name}`,
      url: `https://runware.ai${slug}/guides`,
      publishedDate: todayIso,
      summary: `Newly indexed multimodal/foundation model on Runware: ${name}. Verify primary release date and multimodal capabilities in the model guide.`,
    });
    if (items.length >= 12) break;
  }
  return items;
}

export function parseSitemapUrls(xml, source, maxAgeDays = 180) {
  const pattern = source?.urlPattern
    ? new RegExp(source.urlPattern, 'i')
    : /^https:\/\/www\.anthropic\.com\/(?:news|research)\/[a-z0-9-]+$/i;
  const items = [];
  const seen = new Set();
  const matches = xml.match(/<url>[\s\S]*?<\/url>/gi) || [];
  for (const block of matches) {
    const url = extractTag(block, 'loc');
    if (!url || !pattern.test(url) || seen.has(url)) continue;
    seen.add(url);
    const publishedDate = toIsoDate(extractTag(block, 'lastmod'));
    if (!publishedDate || !isRecentEnough(publishedDate, maxAgeDays)) continue;
    const slugPart = url.replace(/\/+$/, '').split('/').pop() || '';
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
  const pubmedSources = PRIMARY_FEED_SOURCES.filter((s) => s.type === 'pubmed');
  const parallelSources = PRIMARY_FEED_SOURCES.filter((s) => s.type !== 'pubmed');

  const pollSingleSource = async (source) => {
    try {
      let fetched = [];
      if (source.type === 'pubmed') fetched = await fetchPubMedItems(source);
      else if (source.type === 'hf-papers') fetched = await fetchHfDailyPapers(source);
      else if (source.type === 'hf-models') fetched = await fetchHfTrendingModels(source, maxAgeDays);
      else if (source.type === 'medrxiv') fetched = await fetchMedRxivItems(source);
      else if (source.type === 'federalregister') fetched = await fetchFederalRegisterItems(source);
      else if (source.type === 'aa-leaderboard') fetched = await fetchAaDiscoveryItems(source);
      else if (source.type === 'hn-algolia' || source.type === 'hn-algolia-6m') {
        fetched = await fetchHnPrimaryItems(source, maxAgeDays);
      } else {
        const text = await fetchText(source.url);
        if (source.type === 'claude-articles') fetched = parseClaudeArticles(text, source);
        else if (source.type === 'runware-models') fetched = parseRunwareModels(text, source);
        else if (source.type === 'anthropic-sitemap' || source.type === 'xml-sitemap') {
          fetched = parseSitemapUrls(text, source, maxAgeDays);
        }
        else fetched = source.type === 'atom' ? parseAtomEntries(text, source) : parseRssItems(text, source);
      }
      return fetched.filter((item) => matchesSourceTopicFilter(item, source));
    } catch (err) {
      console.warn(`[01 SCOUT] Feed skipped (${source.id}): ${err.message}`);
      return [];
    }
  };

  // NCBI E-utilities enforces 3 req/s without an API key; serialize PubMed calls to avoid HTTP 429.
  const pubmedPromise = (async () => {
    const out = [];
    for (let i = 0; i < pubmedSources.length; i += 1) {
      if (i > 0) await new Promise((r) => setTimeout(r, 450));
      out.push({ status: 'fulfilled', value: await pollSingleSource(pubmedSources[i]) });
    }
    return out;
  })();

  const [parallelResults, pubmedResults] = await Promise.all([
    Promise.allSettled(parallelSources.map(pollSingleSource)),
    pubmedPromise,
  ]);
  const results = [...parallelResults, ...pubmedResults];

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
  const maxFeedItems = Number(opts.maxFeedItems || process.env.ATMACALOG_SCOUT_FEED_LIMIT || 120);
  const maxCandidates = Number(opts.maxCandidates || process.env.ATMACALOG_MAX_CANDIDATES || 12);
  console.log(`\n[01 SCOUT] Polling primary sources (6h fresh-first sweep | lookback: ${maxAgeDays}d | maxFeedItems: ${maxFeedItems} | maxCandidates: ${maxCandidates})...`);

  const rawItems = await fetchAllPrimaryFeeds(inventory, { maxAgeDays });
  console.log(`[01 SCOUT] Collected ${rawItems.length} deduplicated primary feed item(s) within ${maxAgeDays} days.`);

  if (!rawItems.length && !opts.topic) {
    return [];
  }

  const slicedFeedItems = selectBalancedFeedSlice(rawItems, {
    maxFeedItems,
    minPerProfession: 15,
    focusProfession: opts.profession || null,
  });
  const allowedUrlSet = new Set(slicedFeedItems.map((i) => normalizeUrl(i.url)));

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
${JSON.stringify(slicedFeedItems, null, 2)}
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
