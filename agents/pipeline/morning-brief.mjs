#!/usr/bin/env node
/**
 * AtmacaLog Morning Brief ("Sabah Özeti") Digest Generator & Multi-Channel Sender
 *
 * Selects the top high-signal analyses (default: importanceScore >= 85, top 3-5)
 * and delivers a crisp morning brief to connected channels:
 *   1. Telegram Channel / Bot (TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID)
 *   2. Email Subscribers via Resend + Supabase (RESEND_API_KEY + RESEND_FROM_EMAIL + SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY)
 *      or direct test recipient (MORNING_BRIEF_TEST_EMAIL)
 *   3. X / Twitter (X_API_KEY + X_API_SECRET + X_ACCESS_TOKEN + X_ACCESS_SECRET)
 *   4. Generic JSON Webhook for LinkedIn / Make / Zapier / Discord / Slack (DIGEST_WEBHOOK_URL)
 *
 * Usage:
 *   node agents/pipeline/morning-brief.mjs --dry-run [--lang=tr] [--min-score=85] [--max-items=5]
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '../..');
const CONTENT_DIR = path.join(ROOT, 'src/content');
const SITE_BASE = (process.env.ATMACALOG_SITE_URL || 'https://atmacalog.com').replace(/\/$/, '');

const BRIEF_LABELS = {
  tr: {
    locale: 'tr-TR',
    greeting: '☀️ Sabah Özeti',
    subjectPrefix: 'AtmacaLog Sabah Özeti',
    intro: 'Günün öne çıkan birincil kaynaklı teknoloji ve yapay zeka gelişmeleri:',
    footerCta: 'Tüm analizler ve model sıralaması',
    rankingsLabel: 'En İyi Modeller',
    unsubscribeHint: 'Bu e-postayı AtmacaLog profilinizden "Günlük Sabah Özeti" seçeneğini açtığınız için alıyorsunuz.',
  },
  en: {
    locale: 'en-US',
    greeting: '☀️ Morning Brief',
    subjectPrefix: 'AtmacaLog Morning Brief',
    intro: 'Top verified primary-source AI & technology signals:',
    footerCta: 'All briefs & AI model rankings',
    rankingsLabel: 'AI Model Rankings',
    unsubscribeHint: 'You are receiving this because "Daily Morning Brief" is enabled in your AtmacaLog profile.',
  },
  es: {
    locale: 'es-ES',
    greeting: '☀️ Resumen Matinal',
    subjectPrefix: 'AtmacaLog Resumen Matinal',
    intro: 'Las señales tecnológicas y de IA más relevantes con fuentes primarias:',
    footerCta: 'Todos los análisis y ranking de modelos',
    rankingsLabel: 'Ranking de Modelos IA',
    unsubscribeHint: 'Recibes este correo porque activaste "Resumen Matinal Diario" en tu perfil de AtmacaLog.',
  },
  de: {
    locale: 'de-DE',
    greeting: '☀️ Morning Brief',
    subjectPrefix: 'AtmacaLog Morning Brief',
    intro: 'Die wichtigsten verifizierten KI- und Tech-Signale des Tages:',
    footerCta: 'Alle Analysen & KI-Modell-Ranking',
    rankingsLabel: 'KI-Modell-Ranking',
    unsubscribeHint: 'Du erhältst diese E-Mail, weil „Tägliches Morning Brief“ in deinem AtmacaLog-Profil aktiviert ist.',
  },
  fr: {
    locale: 'fr-FR',
    greeting: '☀️ Brief du Matin',
    subjectPrefix: 'AtmacaLog Brief du Matin',
    intro: 'Les signaux IA et tech les plus marquants vérifiés à la source :',
    footerCta: 'Toutes les analyses et classement des modèles',
    rankingsLabel: 'Classement Modèles IA',
    unsubscribeHint: 'Vous recevez cet e-mail car « Brief du Matin quotidien » est activé sur votre profil AtmacaLog.',
  },
  pt: {
    locale: 'pt-BR',
    greeting: '☀️ Resumo Matinal',
    subjectPrefix: 'AtmacaLog Resumo Matinal',
    intro: 'Os principais sinais verificados de IA e tecnologia:',
    footerCta: 'Todas as análises e ranking de modelos',
    rankingsLabel: 'Ranking de Modelos IA',
    unsubscribeHint: 'Você recebe este e-mail porque ativou o "Resumo Matinal Diário" no seu perfil AtmacaLog.',
  },
};

function loadEnvFallback() {
  const envPath = path.join(ROOT, '.env');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!match) continue;
    const [, key, rawVal] = match;
    if (!process.env[key]) {
      process.env[key] = rawVal.replace(/^['"]|['"]$/g, '');
    }
  }
}

export function parseArgs(argv) {
  const opts = {
    dryRun: false,
    allowFallback: false,
    lang: process.env.MORNING_BRIEF_LANG || 'tr',
    dateIso: new Date().toISOString().slice(0, 10),
    minScore: Number(process.env.MORNING_BRIEF_MIN_SCORE || 85),
    maxItems: Number(process.env.MORNING_BRIEF_MAX_ITEMS || 5),
    minItems: Number(process.env.MORNING_BRIEF_MIN_ITEMS || 3),
    windowDays: Number(process.env.MORNING_BRIEF_WINDOW_DAYS || 2),
  };
  for (const arg of argv) {
    if (arg === '--dry-run') opts.dryRun = true;
    else if (arg === '--allow-fallback') opts.allowFallback = true;
    else if (arg.startsWith('--lang=')) opts.lang = arg.slice('--lang='.length).trim().toLowerCase();
    else if (arg.startsWith('--date=')) opts.dateIso = arg.slice('--date='.length).trim();
    else if (arg.startsWith('--min-score=')) opts.minScore = Number(arg.slice('--min-score='.length)) || opts.minScore;
    else if (arg.startsWith('--max-items=')) opts.maxItems = Number(arg.slice('--max-items='.length)) || opts.maxItems;
    else if (arg.startsWith('--window-days=')) opts.windowDays = Number(arg.slice('--window-days='.length)) || opts.windowDays;
  }
  return opts;
}

export function loadSignalsForLang(lang, contentDir = CONTENT_DIR) {
  const dir = path.join(contentDir, lang);
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json'));
  const signals = [];
  for (const file of files) {
    try {
      const raw = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
      if (raw && raw.slug && raw.publishedAt) signals.push(raw);
    } catch {
      // skip invalid JSON
    }
  }
  return signals;
}

function dayDiff(laterIso, earlierIso) {
  const a = Date.parse(`${laterIso}T00:00:00Z`);
  const b = Date.parse(`${earlierIso}T00:00:00Z`);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return 9999;
  return Math.round((a - b) / 86_400_000);
}

export function selectMorningBriefSignals(
  signals,
  { dateIso, minScore = 85, maxItems = 5, minItems = 3, windowDays = 2, allowFallback = false } = {}
) {
  const sorted = [...signals].sort(
    (a, b) =>
      String(b.publishedAt).localeCompare(String(a.publishedAt)) ||
      Number(b.importanceScore || 0) - Number(a.importanceScore || 0) ||
      String(a.id || '').localeCompare(String(b.id || ''))
  );

  if (!sorted.length) return [];

  const recent = sorted.filter((s) => {
    const diff = dayDiff(dateIso, s.publishedAt);
    return diff >= 0 && diff < windowDays;
  });

  const highRecent = recent.filter((s) => Number(s.importanceScore || 0) >= minScore);
  if (highRecent.length >= minItems) {
    return highRecent.slice(0, maxItems);
  }

  if (recent.length > 0) {
    const fallbackRecent = recent.filter((s) => Number(s.importanceScore || 0) >= Math.min(80, minScore));
    if (fallbackRecent.length > 0) return fallbackRecent.slice(0, maxItems);
    return recent.slice(0, maxItems);
  }

  if (!allowFallback) return [];

  const latestDate = sorted[0].publishedAt;
  const latestBatch = sorted.filter((s) => {
    const diff = dayDiff(latestDate, s.publishedAt);
    return diff >= 0 && diff < windowDays;
  });
  const highLatest = latestBatch.filter((s) => Number(s.importanceScore || 0) >= minScore);
  return (highLatest.length >= minItems ? highLatest : latestBatch).slice(0, maxItems);
}

function stripMdLinks(text) {
  return String(text || '').replace(/\[([^\]]+)\]\(https?:\/\/[^\s)]+\)/g, '$1').trim();
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatReadableDate(dateIso, locale) {
  const [y, m, d] = dateIso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, d || 1, 9, 0, 0));
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    weekday: 'long',
    timeZone: 'UTC',
  }).format(dt);
}

function shortenHeadline(title) {
  const clean = stripMdLinks(title);
  if (clean.length <= 72) return clean;
  const colonIdx = clean.indexOf(':');
  if (colonIdx > 16 && colonIdx <= 68) return clean.slice(0, colonIdx).trim();
  return clean.slice(0, 69).trimEnd() + '…';
}

export function buildXTweetText(signals, { lang = 'tr', dateIso, siteBase = SITE_BASE }) {
  const copy = BRIEF_LABELS[lang] || BRIEF_LABELS.en;
  const [y, m, d] = dateIso.split('-').map(Number);
  const shortDate = new Intl.DateTimeFormat(copy.locale, { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(
    new Date(Date.UTC(y, (m || 1) - 1, d || 1))
  );
  const header = `${copy.greeting} (${shortDate})\n\n`;
  const footer = `\n${siteBase}/${lang}/`;

  const lines = [];
  let running = header.length + footer.length;
  for (const s of signals.slice(0, 4)) {
    const bullet = `• ${shortenHeadline(s.title)}\n`;
    if (running + bullet.length <= 275) {
      lines.push(bullet);
      running += bullet.length;
    }
  }
  if (!lines.length && signals[0]) {
    lines.push(`• ${shortenHeadline(signals[0].title).slice(0, 180)}\n`);
  }
  return `${header}${lines.join('')}${footer}`;
}

export function formatMorningBrief(signals, { lang = 'tr', dateIso, siteBase = SITE_BASE } = {}) {
  const copy = BRIEF_LABELS[lang] || BRIEF_LABELS.en;
  const displayDate = formatReadableDate(dateIso, copy.locale);
  const subject = `${copy.subjectPrefix} — ${displayDate}`;
  const homeUrl = `${siteBase}/${lang}/`;
  const rankingsUrl = `${siteBase}/${lang}/rankings/`;

  const items = signals.map((s) => {
    const url = `${siteBase}/${lang}/${s.slug}/`;
    const lead = stripMdLinks(s.title);
    const summary = stripMdLinks(s.subtitle || s.fieldPulse?.summary?.[0] || '');
    const sourceLabel = s.sourcePlatforms?.[0] || 'AtmacaLog';
    return {
      id: s.id,
      slug: s.slug,
      title: lead,
      summary,
      sourceLabel,
      importanceScore: s.importanceScore,
      publishedAt: s.publishedAt,
      url,
    };
  });

  const markdown = [
    `**${copy.greeting} — ${displayDate}**`,
    '',
    ...items.map((it) => `• **${it.title}:** ${it.summary} ([${it.sourceLabel}](${it.url}))`),
    '',
    `${copy.footerCta}: ${homeUrl} · [${copy.rankingsLabel}](${rankingsUrl})`,
  ].join('\n');

  const telegramHtml = [
    `<b>${escapeHtml(copy.greeting)} — ${escapeHtml(displayDate)}</b>`,
    '',
    ...items.map(
      (it) =>
        `• <b>${escapeHtml(it.title)}:</b> ${escapeHtml(it.summary)} (<a href="${escapeHtml(it.url)}">${escapeHtml(it.sourceLabel)}</a>)`
    ),
    '',
    `→ <a href="${escapeHtml(homeUrl)}">${escapeHtml(copy.footerCta)}</a> · <a href="${escapeHtml(rankingsUrl)}">${escapeHtml(copy.rankingsLabel)}</a>`,
  ].join('\n');

  const emailHtml = `<!doctype html>
<html>
<body style="margin:0;padding:24px;background:#0e0e11;color:#f3f3f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <div style="max-width:620px;margin:0 auto;background:#16161b;border:1px solid #26262e;border-radius:14px;padding:28px;">
    <p style="margin:0 0 6px 0;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#a78bfa;font-weight:700;">ATMACALOG</p>
    <h1 style="margin:0 0 10px 0;font-size:21px;line-height:1.35;color:#ffffff;">${escapeHtml(copy.greeting)} — ${escapeHtml(displayDate)}</h1>
    <p style="margin:0 0 20px 0;font-size:14px;line-height:1.55;color:#a1a1aa;">${escapeHtml(copy.intro)}</p>
    <ul style="margin:0;padding:0;list-style:none;">
      ${items
        .map(
          (it) => `<li style="margin:0 0 16px 0;padding:0 0 16px 0;border-bottom:1px solid #24242c;font-size:14.5px;line-height:1.6;color:#d4d4d8;">
        <a href="${escapeHtml(it.url)}" style="color:#ffffff;font-weight:700;text-decoration:none;">${escapeHtml(it.title)}</a>:
        ${escapeHtml(it.summary)}
        <a href="${escapeHtml(it.url)}" style="color:#a78bfa;font-weight:600;text-decoration:none;white-space:nowrap;">(${escapeHtml(it.sourceLabel)} ↗)</a>
      </li>`
        )
        .join('\n      ')}
    </ul>
    <div style="margin-top:20px;font-size:13px;">
      <a href="${escapeHtml(homeUrl)}" style="display:inline-block;padding:10px 16px;background:#7c3aed;color:#ffffff;border-radius:999px;text-decoration:none;font-weight:600;">${escapeHtml(copy.footerCta)}</a>
      <a href="${escapeHtml(rankingsUrl)}" style="margin-left:12px;color:#a78bfa;text-decoration:none;font-weight:600;">${escapeHtml(copy.rankingsLabel)} →</a>
    </div>
    <p style="margin:22px 0 0 0;font-size:12px;color:#71717a;">${escapeHtml(copy.unsubscribeHint)}</p>
  </div>
</body>
</html>`;

  const xText = buildXTweetText(signals, { lang, dateIso, siteBase });

  return {
    lang,
    dateIso,
    subject,
    markdown,
    telegramHtml,
    emailHtml,
    xText,
    homeUrl,
    rankingsUrl,
    items,
  };
}

export function buildOAuth1Header({ method, url, apiKey, apiSecret, accessToken, accessSecret }) {
  const oauth = {
    oauth_consumer_key: apiKey,
    oauth_nonce: crypto.randomBytes(16).toString('hex'),
    oauth_signature_method: 'HMAC-SHA1',
    oauth_timestamp: String(Math.floor(Date.now() / 1000)),
    oauth_token: accessToken,
    oauth_version: '1.0',
  };
  const encode = (str) => encodeURIComponent(str).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
  const paramStr = Object.keys(oauth)
    .sort()
    .map((k) => `${encode(k)}=${encode(oauth[k])}`)
    .join('&');
  const baseStr = `${method.toUpperCase()}&${encode(url)}&${encode(paramStr)}`;
  const signingKey = `${encode(apiSecret)}&${encode(accessSecret)}`;
  oauth.oauth_signature = crypto.createHmac('sha1', signingKey).update(baseStr).digest('base64');
  return (
    'OAuth ' +
    Object.keys(oauth)
      .sort()
      .map((k) => `${encode(k)}="${encode(oauth[k])}"`)
      .join(', ')
  );
}

async function sendTelegram(brief) {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) return { skipped: 'TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID missing' };

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: brief.telegramHtml,
      parse_mode: 'HTML',
      disable_web_page_preview: false,
    }),
  });
  const body = await res.json();
  if (!res.ok || !body.ok) {
    throw new Error(`Telegram sendMessage failed (${res.status}): ${JSON.stringify(body)}`);
  }
  return { ok: true, messageId: body.result?.message_id };
}

async function sendWebhook(brief) {
  const webhookUrl = process.env.DIGEST_WEBHOOK_URL?.trim();
  if (!webhookUrl) return { skipped: 'DIGEST_WEBHOOK_URL missing' };

  const res = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      site: 'AtmacaLog',
      dateIso: brief.dateIso,
      lang: brief.lang,
      subject: brief.subject,
      text: brief.markdown,
      html: brief.emailHtml,
      xText: brief.xText,
      homeUrl: brief.homeUrl,
      rankingsUrl: brief.rankingsUrl,
      items: brief.items,
    }),
  });
  if (!res.ok) {
    throw new Error(`Webhook POST failed (${res.status}): ${await res.text()}`);
  }
  return { ok: true, status: res.status };
}

async function sendXPost(brief) {
  const apiKey = process.env.X_API_KEY?.trim();
  const apiSecret = process.env.X_API_SECRET?.trim();
  const accessToken = process.env.X_ACCESS_TOKEN?.trim();
  const accessSecret = process.env.X_ACCESS_SECRET?.trim();
  if (!apiKey || !apiSecret || !accessToken || !accessSecret) {
    return { skipped: 'X_API_KEY / X_API_SECRET / X_ACCESS_TOKEN / X_ACCESS_SECRET missing' };
  }

  const endpoint = 'https://api.x.com/2/tweets';
  const authHeader = buildOAuth1Header({
    method: 'POST',
    url: endpoint,
    apiKey,
    apiSecret,
    accessToken,
    accessSecret,
  });
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: authHeader,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text: brief.xText }),
  });
  const body = await res.json();
  if (!res.ok) {
    throw new Error(`X API failed (${res.status}): ${JSON.stringify(body)}`);
  }
  return { ok: true, tweetId: body.data?.id };
}

async function fetchOptedInEmailSubscribers() {
  const testEmail = process.env.MORNING_BRIEF_TEST_EMAIL?.trim();
  if (testEmail) {
    return [{ email: testEmail, lang: process.env.MORNING_BRIEF_LANG || 'tr' }];
  }

  const supabaseUrl = (process.env.SUPABASE_URL || process.env.PUBLIC_SUPABASE_URL || '').trim().replace(/\/$/, '');
  const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!supabaseUrl || !serviceRole) return null;

  const prefRes = await fetch(
    `${supabaseUrl}/rest/v1/user_preferences?morning_brief_opt_in=eq.true&select=user_id,preferred_lang`,
    {
      headers: {
        apikey: serviceRole,
        Authorization: `Bearer ${serviceRole}`,
      },
    }
  );
  if (!prefRes.ok) {
    throw new Error(`Supabase user_preferences query failed (${prefRes.status}): ${await prefRes.text()}`);
  }
  const prefs = await prefRes.json();
  if (!Array.isArray(prefs) || prefs.length === 0) return [];

  const prefById = new Map(prefs.map((row) => [row.user_id, row.preferred_lang || 'tr']));
  const recipients = [];
  let page = 1;
  while (true) {
    const usersRes = await fetch(`${supabaseUrl}/auth/v1/admin/users?page=${page}&per_page=200`, {
      headers: {
        apikey: serviceRole,
        Authorization: `Bearer ${serviceRole}`,
      },
    });
    if (!usersRes.ok) {
      throw new Error(`Supabase admin users query failed (${usersRes.status}): ${await usersRes.text()}`);
    }
    const payload = await usersRes.json();
    const users = payload?.users || [];
    for (const user of users) {
      if (user?.email && prefById.has(user.id)) {
        recipients.push({ email: user.email, lang: prefById.get(user.id) });
      }
    }
    if (users.length < 200) break;
    page += 1;
  }
  return recipients;
}

async function sendResendEmails({ dateIso, minScore, maxItems, minItems, windowDays, allowFallback }) {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = (process.env.RESEND_FROM_EMAIL || 'AtmacaLog <brief@atmacalog.com>').trim();
  if (!resendKey) return { skipped: 'RESEND_API_KEY missing' };

  const recipients = await fetchOptedInEmailSubscribers();
  if (recipients === null) return { skipped: 'SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY (or MORNING_BRIEF_TEST_EMAIL) missing' };
  if (recipients.length === 0) return { ok: true, sent: 0, note: 'No opted-in subscribers yet' };

  const byLang = new Map();
  for (const r of recipients) {
    const list = byLang.get(r.lang) || [];
    list.push(r.email);
    byLang.set(r.lang, list);
  }

  let sent = 0;
  for (const [lang, emails] of byLang.entries()) {
    const signals = selectMorningBriefSignals(loadSignalsForLang(lang), {
      dateIso,
      minScore,
      maxItems,
      minItems,
      windowDays,
      allowFallback,
    });
    if (!signals.length) continue;
    const brief = formatMorningBrief(signals, { lang, dateIso });

    for (const to of emails) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [to],
          subject: brief.subject,
          html: brief.emailHtml,
          text: brief.markdown,
        }),
      });
      if (!res.ok) {
        throw new Error(`Resend failed (${res.status}) for ${to}: ${await res.text()}`);
      }
      sent += 1;
    }
  }
  return { ok: true, sent };
}

async function main() {
  loadEnvFallback();
  const opts = parseArgs(process.argv.slice(2));
  const rawSignals = loadSignalsForLang(opts.lang);
  const selected = selectMorningBriefSignals(rawSignals, {
    dateIso: opts.dateIso,
    minScore: opts.minScore,
    maxItems: opts.maxItems,
    minItems: opts.minItems,
    windowDays: opts.windowDays,
    allowFallback: opts.allowFallback || opts.dryRun,
  });

  if (!selected.length) {
    console.log(`MORNING_BRIEF_SKIP: No high-signal briefs found for ${opts.lang} in ${opts.windowDays}d window ending ${opts.dateIso}.`);
    return;
  }

  const brief = formatMorningBrief(selected, { lang: opts.lang, dateIso: opts.dateIso });

  if (opts.dryRun) {
    console.log(`\n=== DRY RUN MORNING BRIEF (${opts.lang.toUpperCase()} | ${selected.length} items) ===\n`);
    console.log(brief.markdown);
    console.log(`\n--- X / Twitter Preview (${brief.xText.length}/280 chars) ---\n`);
    console.log(brief.xText);
    return;
  }

  const results = {
    telegram: await sendTelegram(brief),
    x: await sendXPost(brief),
    webhook: await sendWebhook(brief),
    email: await sendResendEmails(opts),
  };

  console.log('MORNING_BRIEF_RESULT:', JSON.stringify(results, null, 2));
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch((err) => {
    console.error('Morning Brief failed:', err?.message || err);
    process.exit(1);
  });
}
