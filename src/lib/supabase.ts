import { createClient, type Session, type SupabaseClient, type User } from '@supabase/supabase-js';

const rawUrl = (import.meta.env.PUBLIC_SUPABASE_URL ?? '').trim();
const rawAnonKey = (import.meta.env.PUBLIC_SUPABASE_ANON_KEY ?? '').trim();

export const isSupabaseConfigured =
  rawUrl.startsWith('http') &&
  !rawUrl.includes('YOUR_PROJECT_REF') &&
  rawAnonKey.length > 20 &&
  !rawAnonKey.includes('YOUR_SUPABASE');

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(rawUrl, rawAnonKey, {
      auth: {
        flowType: 'pkce',
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
        storageKey: 'atmacalog-supabase-auth',
      },
    })
  : null;

export type OAuthProvider = 'google' | 'github';

export interface AuthActionResult {
  ok: boolean;
  reason?: 'not_configured' | 'invalid_email' | 'error';
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const SUPPORTED_AUTH_LANGS = ['en', 'es', 'de', 'fr', 'pt', 'tr'] as const;

const IN_APP_BROWSER_RE =
  /\b(LinkedInApp|FBAN|FBAV|FB_IAB|FBIOS|Instagram|Line\/|MicroMessenger|Twitter|Snapchat|BytedanceWebview|musical_ly|TikTok)\b|;\s*wv\)/i;

export function isInAppBrowser(): boolean {
  if (typeof navigator === 'undefined') return false;
  return IN_APP_BROWSER_RE.test(navigator.userAgent || '');
}

export function rememberAuthReturn(lang: string, returnPath?: string) {
  try {
    const currentPath = window.location.pathname + window.location.search;
    const isAuthPage = /^\/(en|es|de|fr|pt|tr)\/auth\/?$/.test(window.location.pathname);
    const target = returnPath || (isAuthPage ? `/${lang}/profile/` : currentPath);
    sessionStorage.setItem('atmacalog-auth-return', target);
    sessionStorage.setItem('atmacalog-auth-lang', lang);
  } catch (_) {}
}

export function getSafeReturnPath(fallbackLang = 'tr'): string {
  try {
    const raw = sessionStorage.getItem('atmacalog-auth-return') || '';
    if (raw.startsWith('/') && !raw.startsWith('//') && !raw.startsWith('/auth/callback')) {
      return raw;
    }
  } catch (_) {}
  const lang = (SUPPORTED_AUTH_LANGS as readonly string[]).includes(fallbackLang)
    ? fallbackLang
    : 'tr';
  return `/${lang}/profile/`;
}

export async function signInWithProvider(
  provider: OAuthProvider,
  lang: string,
  returnPath?: string
): Promise<AuthActionResult> {
  if (!supabase) {
    return {
      ok: false,
      reason: 'not_configured',
      message: 'Supabase environment variables are not configured yet.',
    };
  }

  rememberAuthReturn(lang, returnPath);

  const redirectTo = `${window.location.origin}/auth/callback`;
  const { error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo,
      ...(provider === 'google' ? { queryParams: { prompt: 'select_account' } } : {}),
    },
  });

  if (error) {
    return { ok: false, reason: 'error', message: error.message };
  }

  return { ok: true };
}

export function signInWithGoogle(lang: string, returnPath?: string): Promise<AuthActionResult> {
  return signInWithProvider('google', lang, returnPath);
}

export async function sendMagicLink(
  rawEmail: string,
  lang: string,
  returnPath?: string
): Promise<AuthActionResult> {
  const email = rawEmail.trim().toLowerCase();
  if (!EMAIL_RE.test(email)) {
    return {
      ok: false,
      reason: 'invalid_email',
      message: 'Invalid email address.',
    };
  }

  if (!supabase) {
    return {
      ok: false,
      reason: 'not_configured',
      message: 'Supabase environment variables are not configured yet.',
    };
  }

  rememberAuthReturn(lang, returnPath);

  const emailRedirectTo = `${window.location.origin}/auth/callback`;
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo,
      shouldCreateUser: true,
    },
  });

  if (error) {
    return { ok: false, reason: 'error', message: error.message };
  }

  return { ok: true };
}

export async function signOutAccount(): Promise<AuthActionResult> {
  if (!supabase) return { ok: true };
  const { error } = await supabase.auth.signOut();
  if (error) {
    return { ok: false, reason: 'error', message: error.message };
  }
  return { ok: true };
}

export async function deleteCurrentAccount(): Promise<AuthActionResult> {
  if (!supabase) {
    return { ok: false, reason: 'not_configured' };
  }
  const { error } = await supabase.rpc('delete_my_account');
  if (error) {
    return { ok: false, reason: 'error', message: error.message };
  }
  await supabase.auth.signOut().catch(() => {});
  return { ok: true };
}

export type { Session, User };
