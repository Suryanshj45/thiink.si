"use client";
import { supabase, supabaseConfigured } from "./supabase";

export type Grade = "Nailed it" | "Partial" | "Missed";
export type ProgressMap = Record<string, Grade>;
/** account = confirmed on the server; device = local only (signed out / not
 *  configured); failed = signed in but the server write did not confirm. */
export type ProgressSyncStatus = "account" | "device" | "failed";
const KEY = "thiink-companies-progress-v1";
/** Per-question local write times (ms epoch), the local half of the
 *  last-writer-wins comparison against company_progress.updated_at. */
const TIMES_KEY = "thiink-companies-progress-times-v1";
const LEGACY = "thiink-companies-";
const GRADES: Grade[] = ["Nailed it", "Partial", "Missed"];
const isGrade = (v: unknown): v is Grade => GRADES.includes(v as Grade);

export function readLocalProgress(): ProgressMap {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(KEY) || "{}");
    const out: ProgressMap = {};
    if (raw && typeof raw === "object") {
      for (const [id, v] of Object.entries(raw as Record<string, unknown>)) {
        if (isGrade(v)) out[id] = v;
      }
    }
    // Migrate legacy per-question keys written by earlier Practice versions.
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k?.startsWith(LEGACY) && k !== KEY && k !== TIMES_KEY) {
        const id = k.slice(LEGACY.length);
        const v = localStorage.getItem(k);
        if (isGrade(v) && !out[id]) out[id] = v;
      }
    }
    return out;
  } catch { return {}; }
}

export function readLocalProgressTimes(): Record<string, number> {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(TIMES_KEY) || "{}");
    const out: Record<string, number> = {};
    if (raw && typeof raw === "object") {
      for (const [id, v] of Object.entries(raw as Record<string, unknown>)) {
        if (typeof v === "number" && Number.isFinite(v) && v > 0) out[id] = v;
      }
    }
    return out;
  } catch { return {}; }
}

export function writeLocalProgress(map: ProgressMap, times?: Record<string, number>) {
  try {
    localStorage.setItem(KEY, JSON.stringify(map));
    // Keep timestamps only for grades that still exist; without an explicit
    // times map, preserve what is stored rather than wiping the LWW clock.
    const kept = Object.fromEntries(
      Object.entries(times ?? readLocalProgressTimes()).filter(([id]) => id in map),
    );
    localStorage.setItem(TIMES_KEY, JSON.stringify(kept));
  } catch {}
  window.dispatchEvent(new Event("thiink-progress"));
}

export function saveLocalGrade(id: string, grade: Grade): number {
  const map = readLocalProgress();
  const times = readLocalProgressTimes();
  const at = Date.now();
  map[id] = grade;
  times[id] = at;
  writeLocalProgress(map, times);
  return at;
}

/** Subscribe to local progress changes (this tab via thiink-progress,
 *  other tabs via the storage event). */
export function subscribeProgress(onChange: () => void): () => void {
  window.addEventListener("thiink-progress", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener("thiink-progress", onChange);
    window.removeEventListener("storage", onChange);
  };
}

type RemoteRow = { question_id: string; grade: Grade; updated_at: string | null };
type ProgressClient = {
  from: (t: string) => {
    select: (cols: string) => { eq: (col: string, v: string) => Promise<{ data: RemoteRow[] | null; error: unknown }> };
    upsert: (rows: unknown, opts: { onConflict: string }) => Promise<{ error: unknown }>;
  };
};
const progressClient = () => supabase() as unknown as ProgressClient;
const remoteTime = (row: RemoteRow) => {
  const t = row.updated_at ? Date.parse(row.updated_at) : NaN;
  return Number.isFinite(t) ? t : 0;
};

/**
 * Account sync (migration 0008), last-writer-wins per question.
 * Local grades carry write timestamps; a remote row only replaces a local
 * grade when its updated_at is newer, and only local-only / locally-newer
 * grades are pushed up (with their local timestamp as updated_at, since the
 * column default only fires on insert). Local state is re-read after the
 * fetch, immediately before merging/writing, so a grade saved while the
 * fetch was in flight is merged — never clobbered by the stale snapshot.
 * synced is true only when the push (if any) confirmed; a failed push keeps
 * the local timestamps, so the next sync retries exactly those rows.
 */
export async function syncProgress(): Promise<{ map: ProgressMap; synced: boolean; status: ProgressSyncStatus }> {
  if (!supabaseConfigured) return { map: readLocalProgress(), synced: false, status: "device" };
  try {
    const { data: { user }, error: authError } = await supabase().auth.getUser();
    if (authError || !user) return { map: readLocalProgress(), synced: false, status: "device" };
    const client = progressClient();
    const { data, error } = await client
      .from("company_progress")
      .select("question_id,grade,updated_at")
      .eq("user_id", user.id);
    if (error) return { map: readLocalProgress(), synced: false, status: "failed" };

    // Re-read before write: local may have moved while we fetched.
    const local = readLocalProgress();
    const localTimes = readLocalProgressTimes();
    const merged: ProgressMap = { ...local };
    const mergedTimes: Record<string, number> = { ...localTimes };
    const remoteById = new Map<string, RemoteRow>();
    for (const row of data ?? []) {
      if (!isGrade(row.grade)) continue;
      remoteById.set(row.question_id, row);
      const localAt = localTimes[row.question_id] ?? 0;
      if (!(row.question_id in local) || remoteTime(row) > localAt) {
        merged[row.question_id] = row.grade;
        if (remoteTime(row) > 0) mergedTimes[row.question_id] = remoteTime(row);
        else delete mergedTimes[row.question_id];
      }
    }
    writeLocalProgress(merged, mergedTimes);

    // Push only what the server does not already have at least as new:
    // local-only grades and local grades newer than their remote row.
    const rows = Object.entries(local)
      .filter(([id, grade]) => {
        const remote = remoteById.get(id);
        return !remote || ((localTimes[id] ?? 0) > remoteTime(remote) && grade !== remote.grade);
      })
      .map(([question_id, grade]) => ({
        user_id: user.id,
        question_id,
        grade,
        updated_at: new Date(localTimes[question_id] || Date.now()).toISOString(),
      }));
    if (rows.length) {
      const { error: pushError } = await client
        .from("company_progress")
        .upsert(rows, { onConflict: "user_id,question_id" });
      if (pushError) return { map: merged, synced: false, status: "failed" };
    }
    return { map: merged, synced: true, status: "account" };
  } catch {
    return { map: readLocalProgress(), synced: false, status: "failed" };
  }
}

/**
 * Save a grade locally (stamped now), then push it. Returns "account" only
 * when the server confirmed the write — callers must not claim account
 * saving on "device"/"failed". If the server already holds a newer grade
 * (another device, clock skew), that grade wins locally instead of being
 * overwritten by this older write.
 */
export async function pushGrade(id: string, grade: Grade): Promise<ProgressSyncStatus> {
  const at = saveLocalGrade(id, grade);
  if (!supabaseConfigured) return "device";
  try {
    const { data: { user }, error: authError } = await supabase().auth.getUser();
    if (authError || !user) return "device";
    const client = progressClient();
    const { data, error } = await client
      .from("company_progress")
      .select("question_id,grade,updated_at")
      .eq("user_id", user.id);
    if (error) return "failed";
    const remote = (data ?? []).find((row) => row.question_id === id);
    if (remote && isGrade(remote.grade) && remoteTime(remote) > at) {
      // A newer grade already lives on the account; adopt it (unless the
      // user has since graded again locally, which is newer still).
      const map = readLocalProgress();
      const times = readLocalProgressTimes();
      if ((times[id] ?? 0) <= remoteTime(remote)) {
        map[id] = remote.grade;
        times[id] = remoteTime(remote);
        writeLocalProgress(map, times);
      }
      return "account";
    }
    // A newer local grade superseded this one while we fetched; its own
    // push carries the current value, so do not write the stale grade.
    if ((readLocalProgressTimes()[id] ?? 0) > at) return "failed";
    const { error: pushError } = await client.from("company_progress").upsert(
      { user_id: user.id, question_id: id, grade, updated_at: new Date(at).toISOString() },
      { onConflict: "user_id,question_id" },
    );
    return pushError ? "failed" : "account";
  } catch {
    return "failed";
  }
}
