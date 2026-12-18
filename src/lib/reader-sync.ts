import {
  deleteCurrentAccount,
  isInAppBrowser,
  isSupabaseConfigured,
  rememberAuthReturn,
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
  feedSort: 'atmacalog-feed-sort',
  unreadOnly: 'atmacalog-unread-only',
} as const;

export const DEFAULT_FOLLOWS: string[] = [];
const AUTH_STORAGE_KEY = 'atmacalog-supabase-auth';
const AUTH_PROFILE_HINT_KEY = 'atmacalog-auth-profile';
const SYNCED_UID_KEY = 'atmacalog-synced-uid';
const SYNCED_SCHEMA_VERSION = 'v2';
function getSyncedToken(uid: string): string {
  return `${uid}:${SYNCED_SCHEMA_VERSION}`;
}
const DIRTY_FIELDS_KEY = 'atmacalog-dirty-fields';
const AUTO_LANG_REDIRECT_KEY = 'atmacalog-auto-lang-redirect';
const DIRTY_PROF_KEY = 'atmacalog-profession-dirty';
const DIRTY_INTERESTS_KEY = 'atmacalog-interests-dirty';
const DIRTY_LANG_KEY = 'atmacalog-lang-dirty';
const DIRTY_PROF_TTL_MS = 30_000;
const REHYDRATE_MIN_INTERVAL_MS = 4_000;
const MAX_READ_HISTORY = 500;
const VALID_PROFESSIONS = new Set(['all', 'software', 'medicine', 'law', 'design', 'psychology', 'student']);
const VALID_LANGS = new Set(['en', 'es', 'de', 'fr', 'pt', 'tr']);
const VALID_FEED_SORTS = new Set(['newest', 'oldest', 'importance']);

interface DirtyFieldsState {
  savesAdd?: string[];
  savesRemove?: string[];
  readsAdd?: string[];
  readsRemove?: string[];
  interests?: boolean;
  profession?: boolean;
  theme?: boolean;
  lang?: boolean;
  feedSort?: boolean;
  unreadOnly?: boolean;
  ts?: number;
}

function readDirtyFields(): DirtyFieldsState {
  try {
    const raw = localStorage.getItem(DIRTY_FIELDS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as DirtyFieldsState;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (_) {
    return {};
  }
}

function hasDirtyFields(next: DirtyFieldsState): boolean {
  return Boolean(
    (next.savesAdd && next.savesAdd.length > 0) ||
      (next.savesRemove && next.savesRemove.length > 0) ||
      (next.readsAdd && next.readsAdd.length > 0) ||
      (next.readsRemove && next.readsRemove.length > 0) ||
      next.interests ||
      next.profession ||
      next.theme ||
      next.lang ||
      next.feedSort ||
      next.unreadOnly
  );
}

function writeDirtyFields(next: DirtyFieldsState) {
  try {
    if (!hasDirtyFields(next)) {
      localStorage.removeItem(DIRTY_FIELDS_KEY);
    } else {
      localStorage.setItem(DIRTY_FIELDS_KEY, JSON.stringify({ ...next, ts: Date.now() }));
    }
  } catch (_) {}
}

function markDirtyField(field: keyof Omit<DirtyFieldsState, 'savesAdd' | 'savesRemove' | 'readsAdd' | 'readsRemove' | 'ts'>) {
  const cur = readDirtyFields();
  cur[field] = true;
  writeDirtyFields(cur);
}

function clearAllDirtyFields() {
  try {
    localStorage.removeItem(DIRTY_FIELDS_KEY);
  } catch (_) {}
}

function readSyncedUid(): string | null {
  try {
    const v = localStorage.getItem(SYNCED_UID_KEY);
    return v && v.length > 0 ? v : null;
  } catch (_) {
    return null;
  }
}

function writeSyncedUid(uid: string | null) {
  try {
    if (uid) localStorage.setItem(SYNCED_UID_KEY, uid);
    else localStorage.removeItem(SYNCED_UID_KEY);
  } catch (_) {}
}

function applyDeltaKeys(base: string[], add: string[] = [], remove: string[] = [], cap = 0): string[] {
  const removeSet = new Set(remove);
  const out = base.filter((k) => !removeSet.has(k));
  const seen = new Set(out);
  for (const k of add) {
    if (!removeSet.has(k) && !seen.has(k)) {
      seen.add(k);
      out.push(k);
    }
  }
  if (cap > 0 && out.length > cap) {
    return out.slice(out.length - cap);
  }
  return out;
}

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
  read_keys?: string[];
  followed_editors: string[];
  muted_editors: string[];
  preferred_lang: string;
  theme: string;
  feed_sort?: string;
  unread_only?: boolean;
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
let supportsCloudReadsAndViewPrefs: boolean | null = null;
let lastHydrateAt = 0;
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
  const storedFeedSort = (() => {
    try {
      const s = localStorage.getItem(STORAGE_KEYS.feedSort) || 'newest';
      return VALID_FEED_SORTS.has(s) ? s : 'newest';
    } catch (_) {
      return 'newest';
    }
  })();
  const storedUnreadOnly = (() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.unreadOnly) === 'true';
    } catch (_) {
      return false;
    }
  })();

  return {
    saves: readJsonArray(STORAGE_KEYS.saves, []),
    reads: readJsonArray(STORAGE_KEYS.reads, []).slice(-MAX_READ_HISTORY),
    follows: readJsonArray(STORAGE_KEYS.follows, DEFAULT_FOLLOWS),
    mutes: readJsonArray(STORAGE_KEYS.mutes, []),
    profession: VALID_PROFESSIONS.has(storedProf) ? storedProf : 'all',
    interests: storedInterests,
    preferred_lang: VALID_LANGS.has(storedLang) ? storedLang : 'tr',
    theme: storedTheme === 'light' ? 'light' : 'dark',
    feed_sort: storedFeedSort,
    unread_only: storedUnreadOnly,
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

function applyCloudToLocal(
  row: CloudPreferencesRow,
  mergedSaves: string[],
  mergedReads: string[],
  resolvedInterests: string[]
) {
  isApplyingCloud = true;
  try {
    writeJsonArray(STORAGE_KEYS.saves, mergedSaves);
    if (supportsCloudReadsAndViewPrefs === true) {
      writeJsonArray(STORAGE_KEYS.reads, mergedReads.slice(-MAX_READ_HISTORY));
    }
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

    if (supportsCloudReadsAndViewPrefs === true && row.feed_sort && VALID_FEED_SORTS.has(row.feed_sort)) {
      localStorage.setItem(STORAGE_KEYS.feedSort, row.feed_sort);
    }

    if (supportsCloudReadsAndViewPrefs === true && typeof row.unread_only === 'boolean') {
      localStorage.setItem(STORAGE_KEYS.unreadOnly, row.unread_only ? 'true' : 'false');
    }

    const syncFn = (window as unknown as Record<string, unknown>).__atmacalogSyncDom;
    if (typeof syncFn === 'function') {
      (syncFn as () => void)();
    }

    // Always broadcast cloud source so listeners (ProfessionBar, RightRail, Profile) re-render
    window.dispatchEvent(
      new CustomEvent('atmacalog:state-sync', {
        detail: {
          source: 'cloud',
          saves: new Set(mergedSaves),
          reads: new Set(mergedReads),
          follows: new Set(row.followed_editors ?? DEFAULT_FOLLOWS),
          mutes: new Set(row.muted_editors ?? []),
          profession: row.profession,
          interests: resolvedInterests,
        },
      })
    );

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
    window.dispatchEvent(
      new CustomEvent('atmacalog:feed-prefs-sync', {
        detail: {
          feedSort: row.feed_sort && VALID_FEED_SORTS.has(row.feed_sort) ? row.feed_sort : 'newest',
          unreadOnly: Boolean(row.unread_only),
        },
      })
    );
  } catch (_) {
  } finally {
    isApplyingCloud = false;
  }
}

async function executePushPreferencesToCloud(overrides?: {
  displayName?: string;
  skipHydrateCheck?: boolean;
}): Promise<boolean> {
  if (!supabase || !activeUser || isApplyingCloud) return false;

  // Never push unhydrated local defaults over existing cloud preferences
  if (!overrides?.skipHydrateCheck && hydratedUserId !== activeUser.id) {
    return false;
  }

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
    ...(supportsCloudReadsAndViewPrefs === true
      ? {
          read_keys: local.reads,
          feed_sort: local.feed_sort,
          unread_only: local.unread_only,
        }
      : {}),
    saved_keys: local.saves,
    followed_editors: local.follows,
    muted_editors: local.mutes,
    preferred_lang: local.preferred_lang,
    theme: local.theme,
  };

  const dirtyBeforePushTs = readDirtyFields().ts ?? 0;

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

  if (supportsCloudInterests === false) {
    const userMeta = (activeUser.user_metadata ?? {}) as Record<string, unknown>;
    const metaPatch: Record<string, unknown> = {};
    if (JSON.stringify(userMeta.atmacalog_interests ?? null) !== JSON.stringify(local.interests)) {
      metaPatch.atmacalog_interests = local.interests;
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
  if ((readDirtyFields().ts ?? 0) <= dirtyBeforePushTs) {
    clearAllDirtyFields();
  }
  if (supportsCloudInterests === true && supportsCloudReadsAndViewPrefs === true) {
    writeSyncedUid(getSyncedToken(activeUser.id));
  }
  setSyncStatus('synced', data?.updated_at ?? new Date().toISOString());
  return true;
}

export async function pushPreferencesToCloud(overrides?: {
  displayName?: string;
  skipHydrateCheck?: boolean;
}): Promise<boolean> {
  if (!supabase || !activeUser || isApplyingCloud) return false;
  if (!overrides?.skipHydrateCheck && hydratedUserId !== activeUser.id) {
    const targetUid = activeUser.id;
    if (hydratingPromise) {
      await hydratingPromise;
    } else {
      await hydrateUserFromCloud(activeUser);
    }
    if (!activeUser || activeUser.id !== targetUid || hydratedUserId !== targetUid || isApplyingCloud) {
      return false;
    }
    if (overrides?.displayName === undefined && !hasDirtyFields(readDirtyFields())) {
      return true;
    }
  }
  const next = pushQueue.then(
    () => executePushPreferencesToCloud(overrides),
    () => executePushPreferencesToCloud(overrides)
  );
  pushQueue = next;
  return next;
}

export function scheduleCloudPush(immediate = false) {
  if (!supabase || !activeUser || isApplyingCloud) return;
  if (pushTimer) {
    clearTimeout(pushTimer);
    pushTimer = null;
  }
  if (immediate) {
    void pushPreferencesToCloud();
    return;
  }
  pushTimer = setTimeout(() => {
    pushTimer = null;
    void pushPreferencesToCloud();
  }, 200);
}

function maybeRedirectToPreferredLang(preferredLang: string) {
  if (!VALID_LANGS.has(preferredLang)) return;
  const docLang = document.documentElement.lang || 'tr';
  if (preferredLang === docLang) {
    try {
      sessionStorage.removeItem(AUTO_LANG_REDIRECT_KEY);
    } catch (_) {}
    return;
  }
  // Redirect top-level shell pages (Home, Profile, Rankings, Models) so desktop & mobile match
  const m = window.location.pathname.match(/^\/(en|es|de|fr|pt|tr)(\/(?:profile|rankings|models)\/?|\/)$/);
  if (!m) return;
  try {
    if (sessionStorage.getItem(AUTO_LANG_REDIRECT_KEY) === preferredLang) return;
    sessionStorage.setItem(AUTO_LANG_REDIRECT_KEY, preferredLang);
  } catch (_) {}
  const subPath = m[2] || '/';
  window.location.replace(`/${preferredLang}${subPath}${window.location.search}${window.location.hash}`);
}

export async function hydrateUserFromCloud(
  user: User,
  options?: { force?: boolean }
): Promise<void> {
  if (!supabase) return;
  if (hydratingPromise && hydratingUserId === user.id) {
    return hydratingPromise;
  }
  if (!options?.force && hydratedUserId === user.id && Date.now() - lastHydrateAt < REHYDRATE_MIN_INTERVAL_MS) {
    return;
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

    lastHydrateAt = Date.now();

    // Re-read pending overrides after the async fetch so selections made during hydration are never clobbered
    const dirty = readDirtyFields();
    const dirtyBeforeMergeTs = dirty.ts ?? 0;
    const pendingProf = readPendingProfession();
    const pendingInterests = readPendingInterests();
    const pendingLang = readPendingLang();
    const latestLocalProf = localProfSeq !== seqAtStart ? readLocalPreferences().profession : null;
    const latestLocalInterests = localInterestsSeq !== interestsSeqAtStart ? readLocalPreferences().interests : null;

    if (!data) {
      // First time row missing: create from current local guest preferences
      supportsCloudInterests = true;
      supportsCloudReadsAndViewPrefs = true;
      hydratedUserId = user.id;
      const ok = await pushPreferencesToCloud({ skipHydrateCheck: true });
      if (ok) {
        clearPendingLang();
        writeSyncedUid(getSyncedToken(user.id));
      }
      return;
    }

    supportsCloudInterests = 'interests' in data;
    supportsCloudReadsAndViewPrefs = 'read_keys' in data && 'feed_sort' in data && 'unread_only' in data;
    activeProfileMeta = deriveUserMeta(user, data);

    const syncedUid = readSyncedUid();
    const syncedToken = getSyncedToken(user.id);
    const isSameAccountDevice = syncedUid === syncedToken;

    // Saved bookmarks: merge guest saves on first login; once synced, apply only explicit local deltas so deletions propagate across devices
    const cloudSaves = Array.isArray(data.saved_keys) ? data.saved_keys : [];
    const saveDeltaAdd = Array.isArray(dirty.savesAdd) ? dirty.savesAdd : [];
    const saveDeltaRemove = Array.isArray(dirty.savesRemove) ? dirty.savesRemove : [];
    const baseSaves = isSameAccountDevice
      ? cloudSaves
      : Array.from(new Set([...cloudSaves, ...localBefore.saves]));
    const mergedSaves = applyDeltaKeys(baseSaves, saveDeltaAdd, saveDeltaRemove);
    const hasSaveChanges = JSON.stringify(mergedSaves) !== JSON.stringify(cloudSaves);

    // Read history: merge guest reads on first login or offline read/unread deltas cleanly
    const cloudReads = Array.isArray(data.read_keys) ? data.read_keys : [];
    const readDeltaAdd = Array.isArray(dirty.readsAdd) ? dirty.readsAdd : [];
    const readDeltaRemove = Array.isArray(dirty.readsRemove) ? dirty.readsRemove : [];
    const baseReads = isSameAccountDevice
      ? cloudReads
      : applyDeltaKeys(cloudReads, localBefore.reads, [], MAX_READ_HISTORY);
    const mergedReads = applyDeltaKeys(baseReads, readDeltaAdd, readDeltaRemove, MAX_READ_HISTORY);
    const hasReadChanges =
      supportsCloudReadsAndViewPrefs && JSON.stringify(mergedReads) !== JSON.stringify(cloudReads);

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
    const effectivePendingInterests =
      latestLocalInterests || pendingInterests || (dirty.interests ? localBefore.interests : null);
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

    const effectivePendingProf = latestLocalProf || pendingProf || (dirty.profession ? localBefore.profession : null);
    const hasPendingProfOverride = !!effectivePendingProf && effectivePendingProf !== data.profession;
    const effectivePendingLang = pendingLang || (dirty.lang ? localBefore.preferred_lang : null);
    const hasPendingLangOverride = !!effectivePendingLang && effectivePendingLang !== data.preferred_lang;
    const hasPendingThemeOverride = !!dirty.theme && localBefore.theme !== data.theme;
    const hasPendingFeedSortOverride =
      supportsCloudReadsAndViewPrefs && !!dirty.feedSort && localBefore.feed_sort !== (data.feed_sort || 'newest');
    const hasPendingUnreadOverride =
      supportsCloudReadsAndViewPrefs && !!dirty.unreadOnly && localBefore.unread_only !== Boolean(data.unread_only);

    const effectiveRow: CloudPreferencesRow = {
      ...data,
      ...(hasPendingProfOverride ? { profession: effectivePendingProf! } : {}),
      ...(hasPendingLangOverride ? { preferred_lang: effectivePendingLang! } : {}),
      ...(hasPendingThemeOverride ? { theme: localBefore.theme } : {}),
      ...(hasPendingFeedSortOverride ? { feed_sort: localBefore.feed_sort } : {}),
      ...(hasPendingUnreadOverride ? { unread_only: localBefore.unread_only } : {}),
    };

    applyCloudToLocal(effectiveRow, mergedSaves, mergedReads, resolvedInterests);
    hydratedUserId = user.id;

    if (
      hasSaveChanges ||
      hasReadChanges ||
      hasPendingProfOverride ||
      hasPendingInterestsOverride ||
      hasPendingLangOverride ||
      hasPendingThemeOverride ||
      hasPendingFeedSortOverride ||
      hasPendingUnreadOverride ||
      (!supportsCloudInterests && !hasMetaInterests && localBefore.interests.length > 0)
    ) {
      const ok = await pushPreferencesToCloud({ skipHydrateCheck: true });
      if (ok) {
        clearPendingLang();
        if (supportsCloudInterests === true && supportsCloudReadsAndViewPrefs === true) {
          writeSyncedUid(syncedToken);
        }
      }
    } else {
      clearPendingProfession();
      clearPendingInterests();
      clearPendingLang();
      if ((readDirtyFields().ts ?? 0) <= dirtyBeforeMergeTs) {
        clearAllDirtyFields();
      }
      if (supportsCloudInterests === true && supportsCloudReadsAndViewPrefs === true) {
        writeSyncedUid(syncedToken);
      }
      setSyncStatus('synced', data.updated_at ?? new Date().toISOString());
    }

    if (!hasPendingLangOverride && VALID_LANGS.has(effectiveRow.preferred_lang)) {
      maybeRedirectToPreferredLang(effectiveRow.preferred_lang);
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
  markDirtyField('interests');
  markDirtyField('profession');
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
  markDirtyField('profession');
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

function clearLocalAccountPreferencesAndResetUi() {
  if (pushTimer) {
    clearTimeout(pushTimer);
    pushTimer = null;
  }
  writeSyncedUid(null);
  clearAllDirtyFields();
  clearPendingProfession();
  clearPendingInterests();
  clearPendingLang();
  try {
    sessionStorage.removeItem(AUTO_LANG_REDIRECT_KEY);
  } catch (_) {}
  try {
    localStorage.removeItem(STORAGE_KEYS.saves);
    localStorage.removeItem(STORAGE_KEYS.reads);
    localStorage.removeItem(STORAGE_KEYS.follows);
    localStorage.removeItem(STORAGE_KEYS.mutes);
    localStorage.removeItem(STORAGE_KEYS.profession);
    localStorage.removeItem(STORAGE_KEYS.interests);
    localStorage.removeItem(STORAGE_KEYS.feedSort);
    localStorage.removeItem(STORAGE_KEYS.unreadOnly);
    localStorage.removeItem(STORAGE_KEYS.theme);
    localStorage.removeItem(STORAGE_KEYS.lang);
  } catch (_) {}

  isApplyingCloud = true;
  try {
    const prefersDark =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-color-scheme: dark)').matches
        : true;
    document.documentElement.classList.toggle('dark', prefersDark);

    const syncFn = (window as unknown as Record<string, unknown>).__atmacalogSyncDom;
    if (typeof syncFn === 'function') {
      (syncFn as () => void)();
    }

    window.dispatchEvent(
      new CustomEvent('atmacalog:state-sync', {
        detail: {
          source: 'cloud',
          saves: new Set<string>(),
          reads: new Set<string>(),
          follows: new Set<string>(DEFAULT_FOLLOWS),
          mutes: new Set<string>(),
          profession: 'all',
          interests: [] as string[],
        },
      })
    );
    window.dispatchEvent(
      new CustomEvent('atmacalog:profession-sync', {
        detail: { profession: 'all' },
      })
    );
    window.dispatchEvent(
      new CustomEvent('atmacalog:interests-sync', {
        detail: { interests: [] as string[] },
      })
    );
    window.dispatchEvent(
      new CustomEvent('atmacalog:feed-prefs-sync', {
        detail: { feedSort: 'newest', unreadOnly: false },
      })
    );
  } catch (_) {
  } finally {
    isApplyingCloud = false;
  }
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
      if (activeUser && (pushTimer || hasDirtyFields(readDirtyFields()))) {
        if (pushTimer) {
          clearTimeout(pushTimer);
          pushTimer = null;
        }
        await Promise.race([
          pushPreferencesToCloud(),
          new Promise<boolean>((resolve) => setTimeout(() => resolve(false), 1000)),
        ]);
      }
      const res = await signOutAccount();
      sessionVerified = true;
      activeUser = null;
      hydratedUserId = null;
      lastHydrateAt = 0;
      activeProfileMeta = { displayName: '', avatarUrl: '', email: '' };
      syncAuthProfileHint(false);
      clearLocalAccountPreferencesAndResetUi();
      setSyncStatus('idle', null);
      return res;
    },
    deleteAccount: async () => {
      const res = await deleteCurrentAccount();
      if (res.ok) {
        sessionVerified = true;
        activeUser = null;
        hydratedUserId = null;
        lastHydrateAt = 0;
        activeProfileMeta = { displayName: '', avatarUrl: '', email: '' };
        syncAuthProfileHint(false);
        clearLocalAccountPreferencesAndResetUi();
        setSyncStatus('idle', null);
      }
      return res;
    },
    pushPreferences: pushPreferencesToCloud,
    scheduleCloudPush,
    setProfessionPreference,
    setInterestsPreference,
    hydrateCurrentSession: async (force = false) => {
      if (!supabase) return null;
      const { data } = await supabase.auth.getSession();
      if (data.session?.user) {
        await hydrateUserFromCloud(data.session.user, { force });
        return data.session.user;
      }
      return null;
    },
  };

  (window as unknown as Record<string, unknown>).__atmacalogAuth = api;

  // Push local preference changes when signed in (only on real user mutations)
  window.addEventListener('atmacalog:state-sync', (ev) => {
    const detail = (ev as CustomEvent).detail as { source?: string; immediate?: boolean } | undefined;
    if (detail?.source !== 'mutation') return;
    scheduleCloudPush(Boolean(detail?.immediate));
  });

  window.addEventListener('atmacalog:pref-change', (ev) => {
    const detail = (ev as CustomEvent).detail as { immediate?: boolean } | undefined;
    scheduleCloudPush(Boolean(detail?.immediate));
  });

  // Flush pending language change cleanly before navigation completes
  document.addEventListener('click', async (e) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    const langLink = target.closest<HTMLAnchorElement>('[data-lang-link]');
    if (
      langLink &&
      supabase &&
      activeUser &&
      !e.defaultPrevented &&
      e.button === 0 &&
      !e.metaKey &&
      !e.ctrlKey &&
      !e.shiftKey &&
      !e.altKey &&
      (!langLink.target || langLink.target === '_self')
    ) {
      const code = langLink.getAttribute('data-lang-link');
      const href = langLink.getAttribute('href');
      if (code && href && VALID_LANGS.has(code)) {
        e.preventDefault();
        try {
          localStorage.setItem(STORAGE_KEYS.lang, code);
          sessionStorage.setItem(DIRTY_LANG_KEY, JSON.stringify({ lang: code, ts: Date.now() }));
          sessionStorage.removeItem(AUTO_LANG_REDIRECT_KEY);
          markDirtyField('lang');
        } catch (_) {}
        if (pushTimer) {
          clearTimeout(pushTimer);
          pushTimer = null;
        }
        await Promise.race([
          pushPreferencesToCloud(),
          new Promise<boolean>((resolve) => setTimeout(() => resolve(false), 550)),
        ]);
        window.location.href = href;
      }
    }
  });

  // Re-hydrate from cloud whenever the user returns to an open/backgrounded mobile or desktop tab
  const refreshFromCloudIfStale = async () => {
    if (!supabase) return;
    if (Date.now() - lastHydrateAt < REHYDRATE_MIN_INTERVAL_MS) return;
    try {
      const { data } = await supabase.auth.getSession();
      if (data.session?.user) {
        activeUser = data.session.user;
        await hydrateUserFromCloud(data.session.user, { force: true });
      }
    } catch (_) {}
  };

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      void refreshFromCloudIfStale();
    } else if (document.visibilityState === 'hidden' && pushTimer) {
      clearTimeout(pushTimer);
      pushTimer = null;
      void pushPreferencesToCloud();
    }
  });

  window.addEventListener('focus', () => {
    void refreshFromCloudIfStale();
  });

  window.addEventListener('pageshow', (ev) => {
    if (ev.persisted) {
      void refreshFromCloudIfStale();
    }
  });

  window.addEventListener('pagehide', () => {
    if (pushTimer) {
      clearTimeout(pushTimer);
      pushTimer = null;
      void pushPreferencesToCloud();
    }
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

      if (provider === 'google' && isInAppBrowser()) {
        const inAppBanner = document.getElementById('auth-inapp-banner');
        if (inAppBanner) {
          inAppBanner.hidden = false;
          inAppBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
          rememberAuthReturn(lang);
          window.location.href = `/${lang}/auth/?inapp=1`;
        }
        return;
      }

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
      const isProfileOrSaved =
        /^\/(en|es|de|fr|pt|tr)\/profile\/?$/.test(window.location.pathname) ||
        new URLSearchParams(window.location.search).get('tab') === 'saved';
      if (isProfileOrSaved) {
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
        const hadSyncedAccount = activeUser !== null || readSyncedUid() !== null;
        activeUser = null;
        hydratedUserId = null;
        lastHydrateAt = 0;
        activeProfileMeta = { displayName: '', avatarUrl: '', email: '' };
        syncAuthProfileHint(false);
        if (hadSyncedAccount) {
          clearLocalAccountPreferencesAndResetUi();
        }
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
      const hadSyncedAccount = activeUser !== null || readSyncedUid() !== null;
      activeUser = null;
      hydratedUserId = null;
      lastHydrateAt = 0;
      activeProfileMeta = { displayName: '', avatarUrl: '', email: '' };
      syncAuthProfileHint(false);
      if (hadSyncedAccount) {
        clearLocalAccountPreferencesAndResetUi();
      }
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
