import {
  deleteCurrentAccount,
  isSupabaseConfigured,
  sendMagicLink,
  signInWithGoogle,
  signInWithProvider,
  signOutAccount,
  supabase,
  type OAuthProvider,
  type User,
} from './supabase';
import { INTEREST_STORAGE_KEY, VALID_INTEREST_IDS } from '../data/interests';

export const STORAGE_KEYS = {
  saves: 'atmacalog-saves-v2',
  follows: 'atmacalog-follows-v2',
  mutes: 'atmacalog-mutes-v3',
  reads: 'atmacalog-read-v1',
  profession: 'atmacalog-profession',
  interests: INTEREST_STORAGE_KEY,
  theme: 'atmacalog-theme',
  lang: 'atmacalog-lang',
  morningBrief: 'atmacalog-morning-brief',
} as const;

export const DEFAULT_FOLLOWS: string[] = [];
const AUTH_STORAGE_KEY = 'atmacalog-supabase-auth';
const AUTH_PROFILE_HINT_KEY = 'atmacalog-auth-profile';
const DIRTY_PROF_KEY = 'atmacalog-profession-dirty';
const DIRTY_INTERESTS_KEY = 'atmacalog-interests-dirty';
const DIRTY_LANG_KEY = 'atmacalog-lang-dirty';
const DIRTY_PROF_TTL_MS = 30_000;
const VALID_PROFESSIONS = new Set(['all', 'software', 'medicine', 'law', 'design', 'psychology', 'student']);
const VALID_LANGS = new Set(['en', 'es', 'de', 'fr', 'pt', 'tr']);

function readPendingLang(): string | null {
  try {
    const raw = sessionStorage.getItem(DIRTY_LANG_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { lang?: unknown; ts?: unknown };
    if (
      typeof parsed?.lang === 'string' &&
      VALID_LANGS.has(parsed.lang) &&
      typeof parsed?.ts === 'number' &&
      Date.now() - parsed.ts < DIRTY_PROF_TTL_MS
    ) {
      return parsed.lang;
    }
    sessionStorage.removeItem(DIRTY_LANG_KEY);
  } catch (_) {}
  return null;
}

function clearPendingLang() {
  try {
    sessionStorage.removeItem(DIRTY_LANG_KEY);
  } catch (_) {}
}

function readPendingProfession(): string | null {
  try {
    const raw = sessionStorage.getItem(DIRTY_PROF_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { profession?: unknown; ts?: unknown };
    if (
      typeof parsed?.profession === 'string' &&
      VALID_PROFESSIONS.has(parsed.profession) &&
      typeof parsed?.ts === 'number' &&
      Date.now() - parsed.ts < DIRTY_PROF_TTL_MS
    ) {
      return parsed.profession;
    }
    sessionStorage.removeItem(DIRTY_PROF_KEY);
  } catch (_) {}
  return null;
}

function writePendingProfession(profession: string) {
  try {
    sessionStorage.setItem(DIRTY_PROF_KEY, JSON.stringify({ profession, ts: Date.now() }));
  } catch (_) {}
}

function clearPendingProfession(expected?: string) {
  try {
    if (expected) {
      const current = readPendingProfession();
      if (current && current !== expected) return;
    }
    sessionStorage.removeItem(DIRTY_PROF_KEY);
  } catch (_) {}
}

function sanitizeInterests(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return Array.from(
    new Set(raw.filter((x): x is string => typeof x === 'string' && VALID_INTEREST_IDS.has(x)))
  );
}

export function deriveProfessionFromInterests(interests: string[]): string {
  const parents = Array.from(
    new Set(interests.map((id) => id.split(':')[0]).filter((p) => p !== 'all' && VALID_PROFESSIONS.has(p)))
  );
  return parents.length === 1 ? parents[0] : 'all';
}

function readPendingInterests(): string[] | null {
  try {
    const raw = sessionStorage.getItem(DIRTY_INTERESTS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { interests?: unknown; ts?: unknown };
    if (
      Array.isArray(parsed?.interests) &&
      typeof parsed?.ts === 'number' &&
      Date.now() - parsed.ts < DIRTY_PROF_TTL_MS
    ) {
      return sanitizeInterests(parsed.interests);
    }
    sessionStorage.removeItem(DIRTY_INTERESTS_KEY);
  } catch (_) {}
  return null;
}

function writePendingInterests(interests: string[]) {
  try {
    sessionStorage.setItem(DIRTY_INTERESTS_KEY, JSON.stringify({ interests, ts: Date.now() }));
  } catch (_) {}
}

function clearPendingInterests() {
  try {
    sessionStorage.removeItem(DIRTY_INTERESTS_KEY);
  } catch (_) {}
}

export interface CloudPreferencesRow {
  user_id: string;
  display_name: string | null;
  avatar_url: string | null;
  profession: string;
  interests?: string[];
  saved_keys: string[];
  followed_editors: string[];
  muted_editors: string[];
  preferred_lang: string;
  theme: string;
  morning_brief_opt_in?: boolean;
  updated_at?: string;
}

export interface ReaderProfileState {
  configured: boolean;
  loading: boolean;
  user: User | null;
  displayName: string;
  avatarUrl: string;
  email: string;
  syncStatus: 'idle' | 'syncing' | 'synced' | 'error';
  lastSyncedAt: string | null;
}

let activeUser: User | null = null;
let activeProfileMeta = {
  displayName: '',
  avatarUrl: '',
  email: '',
};
let syncStatus: ReaderProfileState['syncStatus'] = 'idle';
let lastSyncedAt: string | null = null;
let isApplyingCloud = false;
let pushTimer: ReturnType<typeof setTimeout> | null = null;
let hydratedUserId: string | null = null;
let hydratingUserId: string | null = null;
let hydratingPromise: Promise<void> | null = null;
let localProfSeq = 0;
let localInterestsSeq = 0;
let supportsCloudInterests: boolean | null = null;
let supportsCloudMorningBrief: boolean | null = null;
let pushQueue: Promise<boolean> = Promise.resolve(true);
let initialized = false;
let sessionVerified = false;

function readJsonArray(key: string, fallback: string[]): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [...fallback];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [...fallback];
  } catch (_) {
    return [...fallback];
  }
}

function writeJsonArray(key: string, values: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(Array.from(new Set(values))));
  } catch (_) {}
}

export function readLocalPreferences() {
  const docLang = document.documentElement.lang || 'tr';
  const storedLang = (() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.lang) || docLang;
    } catch (_) {
      return docLang;
    }
  })();
  const storedProf = (() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.profession) || 'all';
    } catch (_) {
      return 'all';
    }
  })();
  const storedInterests = (() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.interests);
      if (raw !== null) return sanitizeInterests(JSON.parse(raw));
    } catch (_) {}
    return storedProf !== 'all' && VALID_PROFESSIONS.has(storedProf) ? [storedProf] : [];
  })();
  const storedTheme = (() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.theme) || (document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    } catch (_) {
      return 'dark';
    }
  })();

  const storedMorningBrief = (() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.morningBrief) === 'true';
    } catch (_) {
      return false;
    }
  })();

  return {
    saves: readJsonArray(STORAGE_KEYS.saves, []),
    follows: readJsonArray(STORAGE_KEYS.follows, DEFAULT_FOLLOWS),
    mutes: readJsonArray(STORAGE_KEYS.mutes, []),
    profession: VALID_PROFESSIONS.has(storedProf) ? storedProf : 'all',
    interests: storedInterests,
    preferred_lang: VALID_LANGS.has(storedLang) ? storedLang : 'tr',
    theme: storedTheme === 'light' ? 'light' : 'dark',
    morning_brief_opt_in: storedMorningBrief,
  };
}

export function getInitials(name: string, email: string): string {
  const clean = (name || email || 'U').trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return clean.slice(0, 2).toUpperCase();
}

function deriveUserMeta(user: User, cloudRow?: Partial<CloudPreferencesRow> | null) {
  const meta = (user.user_metadata ?? {}) as Record<string, unknown>;
  const providerName =
    (typeof meta.full_name === 'string' && meta.full_name) ||
    (typeof meta.name === 'string' && meta.name) ||
    (typeof meta.user_name === 'string' && meta.user_name) ||
    (user.email ? user.email.split('@')[0] : 'Reader');
  const providerAvatar =
    (typeof meta.avatar_url === 'string' && meta.avatar_url) ||
    (typeof meta.picture === 'string' && meta.picture) ||
    '';

  return {
    displayName: (cloudRow?.display_name && cloudRow.display_name.trim()) || providerName,
    avatarUrl: (cloudRow?.avatar_url && cloudRow.avatar_url.trim()) || providerAvatar,
    email: user.email || '',
  };
}

export function getReaderState(): ReaderProfileState {
  return {
    configured: isSupabaseConfigured,
    loading: !sessionVerified,
    user: activeUser,
    displayName: activeProfileMeta.displayName,
    avatarUrl: activeProfileMeta.avatarUrl,
    email: activeProfileMeta.email,
    syncStatus,
    lastSyncedAt,
  };
}

function readStoredSupabaseUser(): User | null {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { user?: User | null; refresh_token?: unknown };
    if (
      parsed &&
      parsed.user &&
      typeof parsed.user.id === 'string' &&
      parsed.user.id.length > 0 &&
      typeof parsed.refresh_token === 'string' &&
      parsed.refresh_token.length > 0
    ) {
      return parsed.user;
    }
  } catch (_) {}
  return null;
}

function readAuthProfileHint(user: User) {
  const fallback = deriveUserMeta(user);
  try {
    const raw = localStorage.getItem(AUTH_PROFILE_HINT_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as {
      userId?: unknown;
      displayName?: unknown;
      avatarUrl?: unknown;
      email?: unknown;
    };
    if (parsed && parsed.userId === user.id) {
      return {
        displayName:
          typeof parsed.displayName === 'string' && parsed.displayName.trim()
            ? parsed.displayName.trim()
            : fallback.displayName,
        avatarUrl:
          typeof parsed.avatarUrl === 'string' && parsed.avatarUrl.trim()
            ? parsed.avatarUrl.trim()
            : fallback.avatarUrl,
        email:
          typeof parsed.email === 'string' && parsed.email.trim()
            ? parsed.email.trim()
            : fallback.email,
      };
    }
  } catch (_) {}
  return fallback;
}

function syncAuthProfileHint(signedIn: boolean, user?: User | null, meta?: { displayName: string; avatarUrl: string; email: string }) {
  try {
    document.documentElement.classList.toggle('al-has-auth', signedIn);
    if (signedIn && user?.id && meta) {
      localStorage.setItem(
        AUTH_PROFILE_HINT_KEY,
        JSON.stringify({
          userId: user.id,
          displayName: meta.displayName,
          avatarUrl: meta.avatarUrl,
          email: meta.email,
        })
      );
    } else if (!signedIn) {
      localStorage.removeItem(AUTH_PROFILE_HINT_KEY);
    }
  } catch (_) {}
}

function emitAuthState() {
  const state = getReaderState();
  updateGlobalAuthUI(state);
  window.dispatchEvent(new CustomEvent('atmacalog:auth-change', { detail: state }));
}

function setSyncStatus(next: ReaderProfileState['syncStatus'], timestamp?: string | null) {
  syncStatus = next;
  if (timestamp !== undefined) lastSyncedAt = timestamp;
  emitAuthState();
}

export function updateGlobalAuthUI(state: ReaderProfileState) {
  const signedIn = !!state.user;
  const initials = getInitials(state.displayName, state.email);

  syncAuthProfileHint(signedIn, state.user, {
    displayName: state.displayName,
    avatarUrl: state.avatarUrl,
    email: state.email,
  });

  document.querySelectorAll<HTMLElement>('[data-auth-guest]').forEach((el) => {
    el.hidden = signedIn;
  });

  document.querySelectorAll<HTMLElement>('[data-auth-user]').forEach((el) => {
    el.hidden = !signedIn;
  });

  document.querySelectorAll<HTMLElement>('[data-user-name]').forEach((el) => {
    el.textContent = state.displayName || state.email || '';
  });

  document.querySelectorAll<HTMLElement>('[data-user-email]').forEach((el) => {
    el.textContent = state.email || '';
  });

  document.querySelectorAll<HTMLElement>('[data-user-initials]').forEach((el) => {
    el.textContent = initials;
    el.hidden = !!(signedIn && state.avatarUrl);
  });

  document.querySelectorAll<HTMLImageElement>('[data-user-avatar]').forEach((img) => {
    if (signedIn && state.avatarUrl) {
      if (img.src !== state.avatarUrl) img.src = state.avatarUrl;
      img.alt = state.displayName || 'Profile';
      img.hidden = false;
      img.onerror = () => {
        img.hidden = true;
        const wrap = img.parentElement;
        const fallback = wrap?.querySelector<HTMLElement>('[data-user-initials]');
        if (fallback) fallback.hidden = false;
      };
    } else {
      img.hidden = true;
    }
  });
}

function applyCloudToLocal(row: CloudPreferencesRow, mergedSaves: string[], resolvedInterests: string[]) {
  isApplyingCloud = true;
  try {
    writeJsonArray(STORAGE_KEYS.saves, mergedSaves);
    writeJsonArray(
      STORAGE_KEYS.follows,
      Array.isArray(row.followed_editors) ? row.followed_editors : DEFAULT_FOLLOWS
    );
    writeJsonArray(
      STORAGE_KEYS.mutes,
      Array.isArray(row.muted_editors) ? row.muted_editors : []
    );

    if (row.profession && VALID_PROFESSIONS.has(row.profession)) {
      localStorage.setItem(STORAGE_KEYS.profession, row.profession);
    }

    writeJsonArray(STORAGE_KEYS.interests, resolvedInterests);

    if (row.theme === 'dark' || row.theme === 'light') {
      localStorage.setItem(STORAGE_KEYS.theme, row.theme);
      document.documentElement.classList.toggle('dark', row.theme === 'dark');
    }

    if (row.preferred_lang && VALID_LANGS.has(row.preferred_lang)) {
      localStorage.setItem(STORAGE_KEYS.lang, row.preferred_lang);
    }

    if (typeof row.morning_brief_opt_in === 'boolean') {
      localStorage.setItem(STORAGE_KEYS.morningBrief, row.morning_brief_opt_in ? 'true' : 'false');
    } else if (typeof (activeUser?.user_metadata as Record<string, unknown> | undefined)?.atmacalog_morning_brief === 'boolean') {
      localStorage.setItem(
        STORAGE_KEYS.morningBrief,
        (activeUser?.user_metadata as Record<string, unknown>).atmacalog_morning_brief ? 'true' : 'false'
      );
    }

    const syncFn = (window as unknown as Record<string, unknown>).__atmacalogSyncDom;
    if (typeof syncFn === 'function') {
      (syncFn as () => void)();
    } else {
      window.dispatchEvent(
        new CustomEvent('atmacalog:state-sync', {
          detail: {
            source: 'cloud',
            saves: new Set(mergedSaves),
            follows: new Set(row.followed_editors ?? DEFAULT_FOLLOWS),
            mutes: new Set(row.muted_editors ?? []),
            profession: row.profession,
            interests: resolvedInterests,
          },
        })
      );
    }

    window.dispatchEvent(
      new CustomEvent('atmacalog:profession-sync', {
        detail: { profession: row.profession || 'all' },
      })
    );
    window.dispatchEvent(
      new CustomEvent('atmacalog:interests-sync', {
        detail: { interests: resolvedInterests },
      })
    );
  } catch (_) {
  } finally {
    isApplyingCloud = false;
  }
}

async function executePushPreferencesToCloud(overrides?: { displayName?: string }): Promise<boolean> {
  if (!supabase || !activeUser || isApplyingCloud) return false;

  const local = readLocalPreferences();
  const nextDisplayName =
    overrides?.displayName !== undefined
      ? overrides.displayName.trim() || activeProfileMeta.displayName
      : activeProfileMeta.displayName;

  if (overrides?.displayName !== undefined) {
    activeProfileMeta.displayName = nextDisplayName;
  }

  setSyncStatus('syncing');

  const payload: CloudPreferencesRow = {
    user_id: activeUser.id,
    display_name: nextDisplayName,
    avatar_url: activeProfileMeta.avatarUrl || null,
    profession: local.profession,
    ...(supportsCloudInterests === true ? { interests: local.interests } : {}),
    saved_keys: local.saves,
    followed_editors: local.follows,
    muted_editors: local.mutes,
    preferred_lang: local.preferred_lang,
    theme: local.theme,
    ...(supportsCloudMorningBrief === true ? { morning_brief_opt_in: local.morning_brief_opt_in } : {}),
  };

  const { data, error } = await supabase
    .from('user_preferences')
    .upsert(payload, { onConflict: 'user_id' })
    .select('updated_at')
    .maybeSingle();

  if (error) {
    setSyncStatus('error');
    return false;
  }

  let interestsPersistedToCloud = supportsCloudInterests === true;

  if (supportsCloudInterests !== true || supportsCloudMorningBrief !== true) {
    const userMeta = (activeUser.user_metadata ?? {}) as Record<string, unknown>;
    const metaPatch: Record<string, unknown> = {};
    if (
      supportsCloudInterests !== true &&
      JSON.stringify(userMeta.atmacalog_interests ?? null) !== JSON.stringify(local.interests)
    ) {
      metaPatch.atmacalog_interests = local.interests;
    }
    if (
      supportsCloudMorningBrief !== true &&
      userMeta.atmacalog_morning_brief !== local.morning_brief_opt_in
    ) {
      metaPatch.atmacalog_morning_brief = local.morning_brief_opt_in;
    }

    if (Object.keys(metaPatch).length > 0) {
      const { data: authUpdate, error: authErr } = await supabase.auth.updateUser({ data: metaPatch });
      if (!authErr) {
        if (authUpdate?.user) activeUser = authUpdate.user;
        interestsPersistedToCloud = true;
      }
    } else {
      interestsPersistedToCloud = true;
    }
  }

  clearPendingProfession(payload.profession);
  if (interestsPersistedToCloud) {
    clearPendingInterests();
  }
  setSyncStatus('synced', data?.updated_at ?? new Date().toISOString());
  return true;
}

export function pushPreferencesToCloud(overrides?: { displayName?: string }): Promise<boolean> {
  if (!supabase || !activeUser || isApplyingCloud) return Promise.resolve(false);
  const next = pushQueue.then(
    () => executePushPreferencesToCloud(overrides),
    () => executePushPreferencesToCloud(overrides)
  );
  pushQueue = next;
  return next;
}

export function scheduleCloudPush() {
  if (!supabase || !activeUser || isApplyingCloud) return;
  if (pushTimer) clearTimeout(pushTimer);
  pushTimer = setTimeout(() => {
    pushTimer = null;
    void pushPreferencesToCloud();
  }, 350);
}

export async function hydrateUserFromCloud(user: User): Promise<void> {
  if (!supabase) return;
  if (hydratingPromise && hydratingUserId === user.id) {
    return hydratingPromise;
  }

  hydratingUserId = user.id;
  const run = (async () => {
    activeUser = user;
    activeProfileMeta = deriveUserMeta(user);
    setSyncStatus('syncing');

    const seqAtStart = localProfSeq;
    const interestsSeqAtStart = localInterestsSeq;
    const localBefore = readLocalPreferences();

    const { data, error } = await supabase
      .from('user_preferences')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle<CloudPreferencesRow>();

    if (error) {
      setSyncStatus('error');
      return;
    }

    // Re-read pending overrides after the async fetch so selections made during hydration are never clobbered
    const pendingProf = readPendingProfession();
    const pendingInterests = readPendingInterests();
    const pendingLang = readPendingLang();
    const latestLocalProf = localProfSeq !== seqAtStart ? readLocalPreferences().profession : null;
    const latestLocalInterests = localInterestsSeq !== interestsSeqAtStart ? readLocalPreferences().interests : null;

    if (!data) {
      // First time row missing: create from current local guest preferences
      await pushPreferencesToCloud();
      clearPendingLang();
      hydratedUserId = user.id;
      return;
    }

    supportsCloudInterests = 'interests' in data;
    supportsCloudMorningBrief = 'morning_brief_opt_in' in data;
    activeProfileMeta = deriveUserMeta(user, data);

    // Merge guest saves with cloud saves so nothing saved pre-login is lost
    const cloudSaves = Array.isArray(data.saved_keys) ? data.saved_keys : [];
    const mergedSaves = Array.from(new Set([...cloudSaves, ...localBefore.saves]));
    const hasNewLocalSaves = mergedSaves.length > cloudSaves.length;

    const userMeta = (user.user_metadata ?? {}) as Record<string, unknown>;
    const hasMetaInterests = Array.isArray(userMeta.atmacalog_interests);
    const metaInterests = hasMetaInterests ? sanitizeInterests(userMeta.atmacalog_interests) : [];
    const hasLocalInterestsKey = (() => {
      try {
        return localStorage.getItem(STORAGE_KEYS.interests) !== null;
      } catch (_) {
        return false;
      }
    })();

    const cloudInterests = supportsCloudInterests
      ? sanitizeInterests(data.interests)
      : hasMetaInterests
        ? metaInterests
        : !hasLocalInterestsKey && data.profession && data.profession !== 'all'
          ? [data.profession]
          : localBefore.interests;
    const effectivePendingInterests = latestLocalInterests || pendingInterests;
    const hasPendingInterestsOverride =
      !!effectivePendingInterests &&
      JSON.stringify(effectivePendingInterests) !== JSON.stringify(cloudInterests);
    const resolvedInterests = hasPendingInterestsOverride
      ? effectivePendingInterests
      : supportsCloudInterests || hasMetaInterests
        ? cloudInterests
        : hasLocalInterestsKey
          ? localBefore.interests
          : cloudInterests;

    const effectiveMorningBrief =
      supportsCloudMorningBrief && typeof data.morning_brief_opt_in === 'boolean'
        ? data.morning_brief_opt_in
        : typeof userMeta.atmacalog_morning_brief === 'boolean'
          ? userMeta.atmacalog_morning_brief
          : localBefore.morning_brief_opt_in;

    // Preserve a just-selected profile default or manual language switch across navigation
    const effectivePendingProf = latestLocalProf || pendingProf;
    const hasPendingProfOverride = !!effectivePendingProf && effectivePendingProf !== data.profession;
    const hasPendingLangOverride = !!pendingLang && pendingLang !== data.preferred_lang;
    const effectiveRow: CloudPreferencesRow = {
      ...data,
      morning_brief_opt_in: effectiveMorningBrief,
      ...(hasPendingProfOverride ? { profession: effectivePendingProf } : {}),
      ...(hasPendingLangOverride ? { preferred_lang: pendingLang } : {}),
    };

    applyCloudToLocal(effectiveRow, mergedSaves, resolvedInterests);
    hydratedUserId = user.id;

    if (
      hasNewLocalSaves ||
      hasPendingProfOverride ||
      hasPendingInterestsOverride ||
      hasPendingLangOverride ||
      (!supportsCloudInterests && !hasMetaInterests && localBefore.interests.length > 0) ||
      (!supportsCloudMorningBrief && typeof userMeta.atmacalog_morning_brief !== 'boolean' && localBefore.morning_brief_opt_in)
    ) {
      await pushPreferencesToCloud();
      clearPendingLang();
    } else {
      clearPendingProfession();
      clearPendingInterests();
      clearPendingLang();
      setSyncStatus('synced', data.updated_at ?? new Date().toISOString());
    }
  })();

  hydratingPromise = run;
  try {
    await run;
  } finally {
    if (hydratingPromise === run) {
      hydratingPromise = null;
      hydratingUserId = null;
    }
  }
}

export async function setInterestsPreference(interests: string[]): Promise<boolean> {
  const clean = sanitizeInterests(interests);
  const derivedProf = deriveProfessionFromInterests(clean);
  localInterestsSeq += 1;
  localProfSeq += 1;
  writeJsonArray(STORAGE_KEYS.interests, clean);
  try {
    localStorage.setItem(STORAGE_KEYS.profession, derivedProf);
  } catch (_) {}
  writePendingInterests(clean);
  writePendingProfession(derivedProf);
  window.dispatchEvent(new CustomEvent('atmacalog:interests-sync', { detail: { interests: clean } }));
  window.dispatchEvent(new CustomEvent('atmacalog:profession-sync', { detail: { profession: derivedProf } }));
  if (pushTimer) {
    clearTimeout(pushTimer);
    pushTimer = null;
  }
  if (!supabase) return false;

  if (hydratingPromise) {
    await hydratingPromise;
  }

  if (!activeUser) {
    const { data } = await supabase.auth.getSession();
    if (data.session?.user) {
      if (hydratingPromise) {
        await hydratingPromise;
      } else if (hydratedUserId !== data.session.user.id) {
        await hydrateUserFromCloud(data.session.user);
      } else {
        activeUser = data.session.user;
      }
    }
  }

  if (!activeUser) return false;
  return pushPreferencesToCloud();
}

export async function setProfessionPreference(profession: string): Promise<boolean> {
  if (!VALID_PROFESSIONS.has(profession)) return false;
  localProfSeq += 1;
  try {
    localStorage.setItem(STORAGE_KEYS.profession, profession);
  } catch (_) {}
  writePendingProfession(profession);
  window.dispatchEvent(new CustomEvent('atmacalog:profession-sync', { detail: { profession } }));
  if (pushTimer) {
    clearTimeout(pushTimer);
    pushTimer = null;
  }
  if (!supabase) return false;

  if (hydratingPromise) {
    await hydratingPromise;
  }

  if (!activeUser) {
    const { data } = await supabase.auth.getSession();
    if (data.session?.user) {
      if (hydratingPromise) {
        await hydratingPromise;
      } else if (hydratedUserId !== data.session.user.id) {
        await hydrateUserFromCloud(data.session.user);
      } else {
        activeUser = data.session.user;
      }
    }
  }

  if (!activeUser) return false;
  return pushPreferencesToCloud();
}

export async function setMorningBriefPreference(enabled: boolean): Promise<boolean> {
  try {
    localStorage.setItem(STORAGE_KEYS.morningBrief, enabled ? 'true' : 'false');
  } catch (_) {}
  window.dispatchEvent(new CustomEvent('atmacalog:pref-change'));
  if (!supabase) return false;
  if (hydratingPromise) {
    await hydratingPromise;
  }
  if (!activeUser) return false;
  return pushPreferencesToCloud();
}

export function initReaderAuthSync() {
  if (initialized) return;
  initialized = true;

  // Expose clean helper for inline scripts & profile/auth pages
  const api = {
    isConfigured: isSupabaseConfigured,
    getState: getReaderState,
    readLocalPreferences,
    signInWithGoogle,
    signInWithProvider,
    sendMagicLink,
    signOut: async () => {
      const res = await signOutAccount();
      sessionVerified = true;
      activeUser = null;
      hydratedUserId = null;
      activeProfileMeta = { displayName: '', avatarUrl: '', email: '' };
      syncAuthProfileHint(false);
      setSyncStatus('idle', null);
      return res;
    },
    deleteAccount: async () => {
      const res = await deleteCurrentAccount();
      if (res.ok) {
        sessionVerified = true;
        activeUser = null;
        hydratedUserId = null;
        activeProfileMeta = { displayName: '', avatarUrl: '', email: '' };
        syncAuthProfileHint(false);
        try {
          localStorage.removeItem(STORAGE_KEYS.saves);
          localStorage.removeItem(STORAGE_KEYS.follows);
          localStorage.removeItem(STORAGE_KEYS.mutes);
          localStorage.removeItem(STORAGE_KEYS.profession);
          localStorage.removeItem(STORAGE_KEYS.interests);
        } catch (_) {}
        setSyncStatus('idle', null);
      }
      return res;
    },
    pushPreferences: pushPreferencesToCloud,
    scheduleCloudPush,
    setProfessionPreference,
    setInterestsPreference,
    setMorningBriefPreference,
    hydrateCurrentSession: async () => {
      if (!supabase) return null;
      const { data } = await supabase.auth.getSession();
      if (data.session?.user) {
        await hydrateUserFromCloud(data.session.user);
        return data.session.user;
      }
      return null;
    },
  };

  (window as unknown as Record<string, unknown>).__atmacalogAuth = api;

  // Push local preference changes when signed in
  window.addEventListener('atmacalog:state-sync', (ev) => {
    const detail = (ev as CustomEvent).detail as { source?: string } | undefined;
    if (detail?.source === 'cloud') return;
    scheduleCloudPush();
  });

  window.addEventListener('atmacalog:pref-change', () => {
    scheduleCloudPush();
  });

  // Delegated click handlers for OAuth (Google / GitHub) & Sign-Out across all pages
  document.addEventListener('click', async (e) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;

    const oauthBtn =
      target.closest<HTMLElement>('[data-oauth-signin]') ||
      target.closest<HTMLElement>('[data-google-signin]');
    if (oauthBtn) {
      e.preventDefault();
      const lang = document.documentElement.lang || 'tr';
      const rawProv = oauthBtn.getAttribute('data-oauth-signin');
      const provider: OAuthProvider = rawProv === 'github' ? 'github' : 'google';

      if (!isSupabaseConfigured) {
        const notice = document.querySelector<HTMLElement>('[data-auth-config-notice]');
        if (notice) {
          notice.hidden = false;
          notice.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
          window.location.href = `/${lang}/auth/`;
        }
        return;
      }

      oauthBtn.setAttribute('aria-busy', 'true');
      oauthBtn.classList.add('opacity-70', 'pointer-events-none');
      const res = await signInWithProvider(provider, lang);
      if (!res.ok) {
        oauthBtn.removeAttribute('aria-busy');
        oauthBtn.classList.remove('opacity-70', 'pointer-events-none');
        const errBox = document.querySelector<HTMLElement>('[data-auth-error]');
        if (errBox) {
          errBox.textContent = res.message || 'Authentication error';
          errBox.hidden = false;
        }
      }
      return;
    }

    const signOutBtn = target.closest<HTMLElement>('[data-signout-btn]');
    if (signOutBtn) {
      e.preventDefault();
      await api.signOut();
      const isProfilePage = /^\/(en|es|de|fr|pt|tr)\/profile\/?$/.test(window.location.pathname);
      if (isProfilePage) {
        const lang = document.documentElement.lang || 'tr';
        window.location.href = `/${lang}/`;
      }
    }
  });

  // Hydrate optimistically from stored session immediately so refreshes never flash Sign-In
  const cachedUser = supabase ? readStoredSupabaseUser() : null;
  if (cachedUser) {
    activeUser = cachedUser;
    activeProfileMeta = readAuthProfileHint(cachedUser);
    syncStatus = 'syncing';
    sessionVerified = false;
  } else {
    sessionVerified = true;
  }

  emitAuthState();

  if (!supabase) return;

  // Verify existing session & listen for cross-tab auth changes
  void supabase.auth
    .getSession()
    .then(({ data, error }) => {
      sessionVerified = true;
      if (data.session?.user) {
        activeUser = data.session.user;
        if (hydratedUserId !== data.session.user.id) {
          void hydrateUserFromCloud(data.session.user);
        } else {
          emitAuthState();
        }
      } else if (!error && !readStoredSupabaseUser()) {
        activeUser = null;
        hydratedUserId = null;
        activeProfileMeta = { displayName: '', avatarUrl: '', email: '' };
        syncAuthProfileHint(false);
        setSyncStatus('idle', null);
      } else {
        emitAuthState();
      }
    })
    .catch(() => {
      sessionVerified = true;
      emitAuthState();
    });

  supabase.auth.onAuthStateChange((event, session) => {
    sessionVerified = true;
    if (event === 'SIGNED_OUT' || (!session?.user && event === 'INITIAL_SESSION' && !readStoredSupabaseUser())) {
      activeUser = null;
      hydratedUserId = null;
      activeProfileMeta = { displayName: '', avatarUrl: '', email: '' };
      syncAuthProfileHint(false);
      setSyncStatus('idle', null);
      return;
    }

    if (
      session?.user &&
      (event === 'SIGNED_IN' || event === 'INITIAL_SESSION' || event === 'USER_UPDATED' || event === 'TOKEN_REFRESHED')
    ) {
      activeUser = session.user;
      if (hydratedUserId !== session.user.id) {
        void hydrateUserFromCloud(session.user);
      } else {
        emitAuthState();
      }
    }
  });
}
