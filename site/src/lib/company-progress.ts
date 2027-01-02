"use client";
import { useCallback, useEffect, useState } from "react";
import { supabase, supabaseConfigured } from "./supabase";

export type Grade = "Nailed it" | "Partial" | "Missed";
export type ProgressMap = Record<string, Grade>;
/**
 * account = confirmed on the server; device = local only (signed out / not
 * configured); failed = signed in but the server write did not confirm
 * (retryable); auth-error = a session exists but could not be verified
 * (sign in again — never silently treated as signed out); unsaved = the
 * grade could not be persisted on this device either (storage full/blocked)
 * and lives only in memory for this session.
 */
export type ProgressSyncStatus = "account" | "device" | "failed" | "auth-error" | "unsaved";
export type SyncResult = { map: ProgressMap; synced: boolean; status: ProgressSyncStatus };

const KEY = "thiink-companies-progress-v1";
/** Per-question local write times (ms epoch), the local half of the
 *  last-writer-wins comparison against company_progress.updated_at. */
const TIMES_KEY = "thiink-companies-progress-times-v1";
/** Deletion tombstones (id -> ms epoch) so undoing a grade is not undone
 *  again by the next sync merging the server row back in. */
const TOMB_KEY = "thiink-companies-progress-tombstones-v1";
/** Whose grades the live bucket holds: a user id, or "device" for signed-out
 *  grades. Without this, one account's grades were visible to — and pushed
 *  into — the next account signed in on the same browser. */
const OWNER_KEY = "thiink-companies-progress-owner-v1";
/** Parked buckets for owners who are not currently active, so signing back
 *  in restores that account's grades instead of starting from another's. */
const STASH_KEY = "thiink-companies-progress-owners-v1";
const ALL_KEYS = [KEY, TIMES_KEY, TOMB_KEY, OWNER_KEY, STASH_KEY];
const LEGACY = "thiink-companies-";
const DEVICE = "device";
const GRADES: Grade[] = ["Nailed it", "Partial", "Missed"];
const isGrade = (v: unknown): v is Grade => GRADES.includes(v as Grade);

/* Question ids are `<company-slug>-<number>`. The exact id set lives in the
 * 892KB content module, which Practice deliberately does not import; callers
 * that already have it (Analytics) pass it in for exact validation, and the
 * pattern + known-slug check here keeps fabricated/stale ids out of the DB
 * on every other path. Update the slug list when a company is added. */
const COMPANY_SLUGS = new Set([
  "google", "meta", "amazon", "microsoft", "netflix", "apple", "uber",
  "airbnb", "linkedin", "openai", "anthropic", "flipkart", "razorpay",
  "swiggy", "zomato", "spotify",
]);
export function isValidQuestionId(id: unknown, validIds?: ReadonlySet<string>): id is string {
  if (typeof id !== "string" || id.length > 40) return false;
  if (validIds) return validIds.has(id);
  const m = /^([a-z]+)-(\d{1,6})$/.exec(id);
  return !!m && COMPANY_SLUGS.has(m[1]);
}

type Bucket = { map: ProgressMap; times: Record<string, number>; tomb: Record<string, number> };
const emptyBucket = (): Bucket => ({ map: {}, times: {}, tomb: {} });

function sanitizeBucket(raw: unknown, validIds?: ReadonlySet<string>): Bucket {
  const out = emptyBucket();
  if (!raw || typeof raw !== "object") return out;
  const r = raw as { map?: unknown; times?: unknown; tomb?: unknown };
  const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v > 0 ? v : 0);
  if (r.tomb && typeof r.tomb === "object") {
    for (const [id, v] of Object.entries(r.tomb as Record<string, unknown>)) {
      if (isValidQuestionId(id, validIds) && num(v)) out.tomb[id] = num(v);
    }
  }
  if (r.map && typeof r.map === "object") {
    for (const [id, v] of Object.entries(r.map as Record<string, unknown>)) {
      if (!isValidQuestionId(id, validIds) || !isGrade(v)) continue;
      const at = r.times && typeof r.times === "object"
        ? num((r.times as Record<string, unknown>)[id]) : 0;
      // A tombstone at least as new as the grade wins; a newer grade wins back.
      if (out.tomb[id] && out.tomb[id] >= at) continue;
      delete out.tomb[id];
      out.map[id] = v;
      if (at) out.times[id] = at;
    }
  }
  return out;
}

/* In-memory cache is authoritative once loaded: it is what lets a grade
 * survive (for the session) when localStorage writes fail, instead of the
 * UI silently reverting. Cross-tab writes invalidate it via `storage`. */
let cache: { owner: string; bucket: Bucket; persisted: boolean } | null = null;
let stashCache: Record<string, Bucket> | null = null;

function storageGet(key: string): string | null {
  try { return localStorage.getItem(key); } catch { return null; }
}
function storageSet(key: string, value: string): boolean {
  try {
    localStorage.setItem(key, value);
    return localStorage.getItem(key) === value;
  } catch { return false; }
}
function parseJson(raw: string | null): unknown {
  try { return raw ? JSON.parse(raw) : null; } catch { return null; }
}

function loadStash(): Record<string, Bucket> {
  if (stashCache) return stashCache;
  const raw = parseJson(storageGet(STASH_KEY));
  const out: Record<string, Bucket> = {};
  if (raw && typeof raw === "object") {
    for (const [owner, bucket] of Object.entries(raw as Record<string, unknown>)) {
      if (owner && owner.length <= 128) out[owner] = sanitizeBucket(bucket);
    }
  }
  stashCache = out;
  return out;
}

function loadCache(): NonNullable<typeof cache> {
  if (cache) return cache;
  const ownerRaw = storageGet(OWNER_KEY);
  const owner = ownerRaw && ownerRaw.length <= 128 ? ownerRaw : DEVICE;
  const bucket = sanitizeBucket({
    map: parseJson(storageGet(KEY)),
    times: parseJson(storageGet(TIMES_KEY)),
    tomb: parseJson(storageGet(TOMB_KEY)),
  });
  // Migrate legacy per-question keys written by earlier Practice versions.
  // Only into the device bucket: their owner is unknown, and merging them
  // into a signed-in account is exactly the cross-account leak. They are
  // removed on the next write (see persist) so an undone grade stays undone.
  if (owner === DEVICE) {
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k?.startsWith(LEGACY) && !ALL_KEYS.includes(k)) {
          const id = k.slice(LEGACY.length);
          const v = localStorage.getItem(k);
          if (isValidQuestionId(id) && isGrade(v) && !bucket.map[id] && !bucket.tomb[id]) {
            bucket.map[id] = v;
          }
        }
      }
    } catch { /* storage blocked: memory-only session */ }
  }
  cache = { owner, bucket, persisted: true };
  return cache;
}

function dispatchChange() {
  window.dispatchEvent(new Event("thiink-progress"));
}

/** Persist the live bucket (+ stash). Returns false when storage refused;
 *  the in-memory cache still holds the grades for this session. */
function persist(): boolean {
  const c = loadCache();
  let ok = storageSet(STASH_KEY, JSON.stringify(loadStash()));
  ok = storageSet(OWNER_KEY, c.owner) && ok;
  ok = storageSet(KEY, JSON.stringify(c.bucket.map)) && ok;
  ok = storageSet(TIMES_KEY, JSON.stringify(c.bucket.times)) && ok;
  ok = storageSet(TOMB_KEY, JSON.stringify(c.bucket.tomb)) && ok;
  if (ok) {
    // Legacy keys have been migrated into the bucket by now; drop them so
    // they cannot resurrect a grade the user later undoes.
    try {
      const legacy: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k?.startsWith(LEGACY) && !ALL_KEYS.includes(k)) legacy.push(k);
      }
      legacy.forEach((k) => localStorage.removeItem(k));
    } catch { /* non-fatal */ }
  }
  c.persisted = ok;
  return ok;
}

function commit(): boolean {
  const ok = persist();
  dispatchChange();
  return ok;
}

if (typeof window !== "undefined") {
  // Registered at import, before any component subscribes, so the cache is
  // invalidated before React re-reads a snapshot for the same event.
  window.addEventListener("storage", (e) => {
    if (!e.key || ALL_KEYS.includes(e.key)) {
      cache = null;
      stashCache = null;
    }
  });
}

export function readLocalProgress(validIds?: ReadonlySet<string>): ProgressMap {
  if (typeof window === "undefined") return {};
  const { bucket } = loadCache();
  if (!validIds) return { ...bucket.map };
  return Object.fromEntries(Object.entries(bucket.map).filter(([id]) => validIds.has(id)));
}

export function readLocalProgressTimes(): Record<string, number> {
  if (typeof window === "undefined") return {};
  return { ...loadCache().bucket.times };
}

export function writeLocalProgress(map: ProgressMap, times?: Record<string, number>): boolean {
  const c = loadCache();
  c.bucket = sanitizeBucket({ map, times: times ?? c.bucket.times, tomb: c.bucket.tomb });
  return commit();
}

function saveLocalGrade(id: string, grade: Grade): { at: number; persisted: boolean } {
  const c = loadCache();
  const at = Date.now();
  c.bucket.map[id] = grade;
  c.bucket.times[id] = at;
  delete c.bucket.tomb[id];
  return { at, persisted: commit() };
}

function removeLocalGrade(id: string): { at: number; persisted: boolean } {
  const c = loadCache();
  const at = Date.now();
  delete c.bucket.map[id];
  delete c.bucket.times[id];
  c.bucket.tomb[id] = at;
  return { at, persisted: commit() };
}

/** Subscribe to local progress changes (this tab via thiink-progress,
 *  other tabs via the storage event). */
export function subscribeProgress(onChange: () => void): () => void {
  ensureAuthListener();
  window.addEventListener("thiink-progress", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener("thiink-progress", onChange);
    window.removeEventListener("storage", onChange);
  };
}

function mergeBuckets(base: Bucket, extra: Bucket): Bucket {
  const out: Bucket = { map: { ...base.map }, times: { ...base.times }, tomb: { ...base.tomb } };
  const ids = new Set([...Object.keys(extra.map), ...Object.keys(extra.tomb)]);
  for (const id of ids) {
    const extraAt = Math.max(extra.times[id] ?? 0, extra.tomb[id] ?? 0);
    const baseAt = Math.max(out.times[id] ?? 0, out.tomb[id] ?? 0);
    if (extraAt < baseAt) continue;
    if (extra.tomb[id] && extra.tomb[id] >= (extra.times[id] ?? 0)) {
      delete out.map[id]; delete out.times[id]; out.tomb[id] = extra.tomb[id];
    } else if (extra.map[id]) {
      out.map[id] = extra.map[id];
      if (extra.times[id]) out.times[id] = extra.times[id]; else delete out.times[id];
      delete out.tomb[id];
    }
  }
  return out;
}

/**
 * Switch the live bucket to `next` owner. The previous owner's grades are
 * parked in the stash, never shown to or pushed for the new owner.
 * Signed-out (device) grades are the one exception: they were made with no
 * account attached, so the first account to sign in claims them (merged
 * last-writer-wins into any bucket that account already has here).
 */
function ensureOwner(next: string) {
  const c = loadCache();
  if (c.owner === next) return;
  const stash = loadStash();
  const prev = c.owner;
  stash[prev] = c.bucket;
  let bucket = stash[next] ?? emptyBucket();
  if (prev === DEVICE && next !== DEVICE) {
    bucket = mergeBuckets(bucket, c.bucket);
    delete stash[DEVICE];
  }
  delete stash[next];
  cache = { owner: next, bucket, persisted: c.persisted };
  commit();
}

/* ---- Serialized writes -------------------------------------------------
 * The DB has no conditional-update guard we can rely on (and no migration
 * is being made), so sync/push/remove are serialized client-side: an
 * in-process chain plus the Web Locks API across tabs where available.
 * That stops two interleaved read-modify-write cycles clobbering each
 * other; the re-read-before-merge in sync covers the rest. */
let chain: Promise<unknown> = Promise.resolve();
function withProgressLock<T>(fn: () => Promise<T>): Promise<T> {
  const locks = typeof navigator !== "undefined"
    ? (navigator as { locks?: { request: (name: string, cb: () => Promise<T>) => Promise<T> } }).locks
    : undefined;
  if (locks?.request) return locks.request("thiink-companies-progress", fn);
  const run = chain.then(fn, fn);
  chain = run.then(() => undefined, () => undefined);
  return run;
}

/* ---- Sync status store + retry ---------------------------------------- */
let lastStatus: ProgressSyncStatus | null = null;
let lastAttemptAt = 0;
function setStatus(status: ProgressSyncStatus) {
  lastStatus = status;
  if (typeof window !== "undefined") window.dispatchEvent(new Event("thiink-progress-sync"));
}

/**
 * Mount-time sync plus retry when the browser comes back online or the tab
 * becomes visible/focused again — but only after a retryable failure, and
 * throttled so visibility flapping cannot hammer the API.
 */
export function useProgressSync(validIds?: ReadonlySet<string>) {
  const [status, setLocalStatus] = useState<ProgressSyncStatus | null>(lastStatus);
  const retry = useCallback(() => syncProgress(validIds), [validIds]);
  useEffect(() => {
    let live = true;
    const onStatus = () => { if (live) setLocalStatus(lastStatus); };
    window.addEventListener("thiink-progress-sync", onStatus);
    syncProgress(validIds).then((r) => { if (live) setLocalStatus(r.status); });
    const maybeRetry = () => {
      if (document.visibilityState !== "visible") return;
      if (lastStatus !== "failed" && lastStatus !== "auth-error") return;
      if (Date.now() - lastAttemptAt < 5000) return;
      void syncProgress(validIds);
    };
    window.addEventListener("online", maybeRetry);
    window.addEventListener("focus", maybeRetry);
    document.addEventListener("visibilitychange", maybeRetry);
    return () => {
      live = false;
      window.removeEventListener("thiink-progress-sync", onStatus);
      window.removeEventListener("online", maybeRetry);
      window.removeEventListener("focus", maybeRetry);
      document.removeEventListener("visibilitychange", maybeRetry);
    };
  }, [validIds]);
  return { status, retry };
}

/* ---- Auth -------------------------------------------------------------- */
type AuthResolution =
  | { kind: "device" }
  | { kind: "user"; userId: string }
  | { kind: "failed" | "auth-error"; userId?: string };

async function resolveAuth(): Promise<AuthResolution> {
  if (!supabaseConfigured) return { kind: "device" };
  try {
    const { data: { session }, error: sessionError } = await supabase().auth.getSession();
    if (sessionError) return { kind: "failed" };
    if (!session?.user) return { kind: "device" };
    const sessionUserId = session.user.id;
    const { data: { user }, error } = await supabase().auth.getUser();
    if (error) {
      const e = error as { name?: string; status?: number };
      if (e.name === "AuthSessionMissingError") return { kind: "device" };
      if (e.status === 401 || e.status === 403) return { kind: "auth-error", userId: sessionUserId };
      // Network / 5xx: we cannot tell, so do not claim "signed out" and do
      // not move buckets — the grades stay scoped to the session's user.
      return { kind: "failed", userId: sessionUserId };
    }
    if (!user) return { kind: "device" };
    return { kind: "user", userId: user.id };
  } catch {
    return { kind: "failed" };
  }
}

let authListenerStarted = false;
function ensureAuthListener() {
  if (authListenerStarted || typeof window === "undefined" || !supabaseConfigured) return;
  authListenerStarted = true;
  try {
    supabase().auth.onAuthStateChange((event, session) => {
      // Deferred: supabase-js warns against calling back into it (locks)
      // from inside this callback.
      setTimeout(() => {
        if (event === "SIGNED_OUT") {
          ensureOwner(DEVICE);
          setStatus("device");
        } else if ((event === "SIGNED_IN" || event === "USER_UPDATED") && session?.user) {
          ensureOwner(session.user.id);
          void syncProgress();
        }
      }, 0);
    });
  } catch { /* auth listener is best-effort; sync still scopes owners */ }
}

/* ---- Remote ------------------------------------------------------------ */
type RemoteRow = { question_id: string; grade: Grade; updated_at: string | null };
type RowResult = { data: RemoteRow[] | null; error: unknown };
type WriteResult = { error: unknown };
type ProgressClient = {
  from: (t: string) => {
    select: (cols: string) => {
      eq: (col: string, v: string) => Promise<RowResult> & {
        eq: (col: string, v: string) => Promise<RowResult>;
      };
    };
    upsert: (rows: unknown, opts: { onConflict: string }) => Promise<WriteResult>;
    delete: () => {
      eq: (col: string, v: string) => {
        eq: (col: string, v: string) => Promise<WriteResult>;
      };
    };
  };
};
const progressClient = () => supabase() as unknown as ProgressClient;
const remoteTime = (row: RemoteRow) => {
  const t = row.updated_at ? Date.parse(row.updated_at) : NaN;
  return Number.isFinite(t) ? t : 0;
};
function classifyDbError(error: unknown): ProgressSyncStatus {
  const e = (error ?? {}) as { code?: string; message?: string; status?: number };
  if (e.status === 401 || e.status === 403 || e.code === "42501" || e.code === "PGRST301"
    || /jwt|permission denied|row-level security/i.test(e.message ?? "")) return "auth-error";
  return "failed";
}

/** Re-read storage before merging, in case another tab wrote while we were
 *  fetching. Skipped when our own writes are not persisting (memory is the
 *  only copy then). */
function reloadBucket() {
  if (!loadCache().persisted) return;
  cache = null;
  stashCache = null;
  loadCache();
}

/**
 * Account sync (migration 0008), last-writer-wins per question, scoped to
 * the signed-in owner. Local grades carry write timestamps; a remote row
 * only replaces a local grade when its updated_at is newer, and only
 * local-only / locally-newer grades are pushed up (with their local
 * timestamp as updated_at, since the column default only fires on insert).
 * Tombstoned ids delete their server row instead of merging back.
 * Concurrent calls share one run; a failed push keeps the local timestamps
 * and tombstones, so the next sync retries exactly those rows.
 */
let syncInFlight: Promise<SyncResult> | null = null;
let syncInFlightExact = false;
export function syncProgress(validIds?: ReadonlySet<string>): Promise<SyncResult> {
  ensureAuthListener();
  if (syncInFlight) {
    // A caller with the exact id set should not be fobbed off with a
    // pattern-validated run; queue an exact one behind it.
    if (validIds && !syncInFlightExact) {
      return syncInFlight.then(() => syncProgress(validIds));
    }
    return syncInFlight;
  }
  syncInFlightExact = !!validIds;
  syncInFlight = withProgressLock(() => syncInternal(validIds))
    .finally(() => { syncInFlight = null; syncInFlightExact = false; });
  return syncInFlight;
}

async function syncInternal(validIds?: ReadonlySet<string>): Promise<SyncResult> {
  lastAttemptAt = Date.now();
  const finish = (status: ProgressSyncStatus): SyncResult => {
    const c = loadCache();
    // Signed-out grades that only exist in memory must not be reported as
    // safely "on this device".
    const final = status === "device" && !c.persisted && Object.keys(c.bucket.map).length
      ? "unsaved" : status;
    setStatus(final);
    return { map: readLocalProgress(validIds), synced: final === "account", status: final };
  };
  const auth = await resolveAuth();
  if (auth.kind === "device") { ensureOwner(DEVICE); return finish("device"); }
  if (auth.kind !== "user") {
    if (auth.userId) ensureOwner(auth.userId);
    return finish(auth.kind);
  }
  ensureOwner(auth.userId);
  try {
    const client = progressClient();
    const { data, error } = await client
      .from("company_progress")
      .select("question_id,grade,updated_at")
      .eq("user_id", auth.userId);
    if (error) return finish(classifyDbError(error));

    reloadBucket();
    if (loadCache().owner !== auth.userId) ensureOwner(auth.userId);
    const local = loadCache().bucket;
    const merged: Bucket = { map: { ...local.map }, times: { ...local.times }, tomb: { ...local.tomb } };
    const remoteById = new Map<string, RemoteRow>();
    const deletes: string[] = [];
    for (const row of data ?? []) {
      if (!isGrade(row.grade) || !isValidQuestionId(row.question_id, validIds)) continue;
      remoteById.set(row.question_id, row);
      const at = remoteTime(row);
      const tombAt = merged.tomb[row.question_id] ?? 0;
      if (tombAt && tombAt >= at) { deletes.push(row.question_id); continue; }
      if (tombAt) delete merged.tomb[row.question_id];
      const localAt = merged.times[row.question_id] ?? 0;
      if (!(row.question_id in merged.map) || at > localAt) {
        merged.map[row.question_id] = row.grade;
        if (at > 0) merged.times[row.question_id] = at;
        else delete merged.times[row.question_id];
      }
    }
    loadCache().bucket = sanitizeBucket(merged, validIds);
    commit();

    const rows = Object.entries(local.map)
      .filter(([id, grade]) => {
        if (!isValidQuestionId(id, validIds) || local.tomb[id]) return false;
        const remote = remoteById.get(id);
        return !remote || ((local.times[id] ?? 0) > remoteTime(remote) && grade !== remote.grade);
      })
      .map(([question_id, grade]) => ({
        user_id: auth.userId,
        question_id,
        grade,
        updated_at: new Date(local.times[question_id] || Date.now()).toISOString(),
      }));
    if (rows.length) {
      const { error: pushError } = await client
        .from("company_progress")
        .upsert(rows, { onConflict: "user_id,question_id" });
      if (pushError) return finish(classifyDbError(pushError));
    }
    for (const id of deletes) {
      const { error: delError } = await client
        .from("company_progress")
        .delete()
        .eq("user_id", auth.userId)
        .eq("question_id", id);
      if (delError) return finish(classifyDbError(delError));
    }
    return finish("account");
  } catch {
    return finish("failed");
  }
}

/** A grade saved just before an owner switch landed in the previous
 *  owner's bucket; move it to the current bucket and scrub the stash copy
 *  so it neither leaks nor is lost. */
function healAfterOwnerSwitch(prevOwner: string, id: string, at: number, grade: Grade | null) {
  const c = loadCache();
  if (prevOwner !== c.owner) {
    const parked = loadStash()[prevOwner];
    if (parked && (parked.times[id] === at || parked.tomb[id] === at)) {
      delete parked.map[id];
      delete parked.times[id];
      delete parked.tomb[id];
    }
  }
  if (grade) {
    if ((c.bucket.times[id] ?? 0) <= at && c.bucket.map[id] !== grade) {
      c.bucket.map[id] = grade;
      c.bucket.times[id] = at;
      delete c.bucket.tomb[id];
    }
  } else if ((c.bucket.tomb[id] ?? 0) < at && (c.bucket.times[id] ?? 0) <= at) {
    delete c.bucket.map[id];
    delete c.bucket.times[id];
    c.bucket.tomb[id] = at;
  }
  commit();
}

type SettledAuth =
  | { status: ProgressSyncStatus }
  | { userId: string };

/** Resolve auth inside the write lock and scope the bucket to whoever is
 *  actually signed in now, healing a grade saved under a stale owner. */
async function settleOwner(
  prevOwner: string, id: string, at: number, grade: Grade | null, persisted: boolean,
): Promise<SettledAuth> {
  const auth = await resolveAuth();
  if (auth.kind === "device") {
    ensureOwner(DEVICE);
    healAfterOwnerSwitch(prevOwner, id, at, grade);
    const status: ProgressSyncStatus = persisted && loadCache().persisted ? "device" : "unsaved";
    setStatus(status);
    return { status };
  }
  if (auth.kind !== "user") {
    if (auth.userId) ensureOwner(auth.userId);
    healAfterOwnerSwitch(prevOwner, id, at, grade);
    setStatus(auth.kind);
    return { status: auth.kind };
  }
  ensureOwner(auth.userId);
  healAfterOwnerSwitch(prevOwner, id, at, grade);
  return { userId: auth.userId };
}

async function fetchRemoteRow(userId: string, id: string) {
  const { data, error } = await progressClient()
    .from("company_progress")
    .select("question_id,grade,updated_at")
    .eq("user_id", userId)
    .eq("question_id", id);
  return { row: (data ?? []).find((r) => r.question_id === id), error };
}

/**
 * Save a grade locally (stamped now), then push it. Returns "account" only
 * when the server confirmed the write — callers must not claim account
 * saving on any other status. An explicit grade click is the newest intent
 * in real time, so it wins over a server row stamped within clock-skew
 * distance of the click (written with a bumped updated_at); a row stamped
 * well after the click came from another device and is adopted instead.
 */
export async function pushGrade(id: string, grade: Grade): Promise<ProgressSyncStatus> {
  ensureAuthListener();
  if (!isValidQuestionId(id) || !isGrade(grade)) return "unsaved";
  const prevOwner = loadCache().owner;
  const { at, persisted } = saveLocalGrade(id, grade);
  return withProgressLock(async (): Promise<ProgressSyncStatus> => {
    lastAttemptAt = Date.now();
    const settled = await settleOwner(prevOwner, id, at, grade, persisted);
    if ("status" in settled) return settled.status;
    // A newer local grade superseded this one while we waited; its own
    // queued push carries the current value, so do not write the stale one.
    if ((loadCache().bucket.times[id] ?? 0) > at) return "failed";
    try {
      const { row: remote, error } = await fetchRemoteRow(settled.userId, id);
      if (error) { const s = classifyDbError(error); setStatus(s); return s; }
      if (remote && isGrade(remote.grade) && remoteTime(remote) > at + 5000) {
        const c = loadCache();
        if ((c.bucket.times[id] ?? 0) <= remoteTime(remote)) {
          c.bucket.map[id] = remote.grade;
          c.bucket.times[id] = remoteTime(remote);
          delete c.bucket.tomb[id];
          commit();
        }
        setStatus("account");
        return "account";
      }
      if (remote && remote.grade === grade && remoteTime(remote) >= at) {
        setStatus("account");
        return "account";
      }
      const writtenAt = Math.max(at, remote ? remoteTime(remote) + 1 : at);
      const { error: pushError } = await progressClient().from("company_progress").upsert(
        { user_id: settled.userId, question_id: id, grade, updated_at: new Date(writtenAt).toISOString() },
        { onConflict: "user_id,question_id" },
      );
      if (pushError) { const s = classifyDbError(pushError); setStatus(s); return s; }
      const c = loadCache();
      if (c.bucket.map[id] === grade && (c.bucket.times[id] ?? 0) <= writtenAt) {
        c.bucket.times[id] = writtenAt;
        commit();
      }
      setStatus("account");
      return "account";
    } catch {
      setStatus("failed");
      return "failed";
    }
  });
}

/** Undo a grade: tombstone locally, delete the server row. Same status
 *  contract as pushGrade; a failed delete retries on the next sync. */
export async function removeGrade(id: string): Promise<ProgressSyncStatus> {
  ensureAuthListener();
  if (!isValidQuestionId(id)) return "unsaved";
  const prevOwner = loadCache().owner;
  const { at, persisted } = removeLocalGrade(id);
  return withProgressLock(async (): Promise<ProgressSyncStatus> => {
    lastAttemptAt = Date.now();
    const settled = await settleOwner(prevOwner, id, at, null, persisted);
    if ("status" in settled) return settled.status;
    if ((loadCache().bucket.times[id] ?? 0) > at) return "failed";
    try {
      const { row: remote, error } = await fetchRemoteRow(settled.userId, id);
      if (error) { const s = classifyDbError(error); setStatus(s); return s; }
      if (remote && isGrade(remote.grade) && remoteTime(remote) > at + 5000) {
        // Graded again on another device after this undo click; adopt it.
        const c = loadCache();
        c.bucket.map[id] = remote.grade;
        c.bucket.times[id] = remoteTime(remote);
        delete c.bucket.tomb[id];
        commit();
        setStatus("account");
        return "account";
      }
      if (remote) {
        const { error: delError } = await progressClient()
          .from("company_progress")
          .delete()
          .eq("user_id", settled.userId)
          .eq("question_id", id);
        if (delError) { const s = classifyDbError(delError); setStatus(s); return s; }
      }
      setStatus("account");
      return "account";
    } catch {
      setStatus("failed");
      return "failed";
    }
  });
}
