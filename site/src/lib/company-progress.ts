"use client";
import { supabase, supabaseConfigured } from "./supabase";

export type Grade = "Nailed it" | "Partial" | "Missed";
export type ProgressMap = Record<string, Grade>;
const KEY = "thiink-companies-progress-v1";
const LEGACY = "thiink-companies-";

export function readLocalProgress(): ProgressMap {
  try {
    const out: ProgressMap = JSON.parse(localStorage.getItem(KEY) || "{}");
    // Migrate legacy per-question keys written by earlier Practice versions.
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k?.startsWith(LEGACY) && k !== KEY) {
        const id = k.slice(LEGACY.length);
        const v = localStorage.getItem(k);
        if (v && !out[id]) out[id] = v as Grade;
      }
    }
    return out;
  } catch { return {}; }
}
export function writeLocalProgress(map: ProgressMap) {
  try { localStorage.setItem(KEY, JSON.stringify(map)); } catch {}
  window.dispatchEvent(new Event("thiink-progress"));
}
export function saveLocalGrade(id: string, grade: Grade) {
  const map = readLocalProgress(); map[id] = grade; writeLocalProgress(map);
}

/** Account sync (migration 0008). Graceful: if table/auth absent, local-only. */
export async function syncProgress(): Promise<{ map: ProgressMap; synced: boolean }> {
  const local = readLocalProgress();
  if (!supabaseConfigured) return { map: local, synced: false };
  try {
    const { data: { user } } = await supabase().auth.getUser();
    if (!user) return { map: local, synced: false };
    const client = supabase() as unknown as { from: (t: string) => any }; // eslint-disable-line @typescript-eslint/no-explicit-any
    const { data, error } = await client.from("company_progress").select("question_id,grade").eq("user_id", user.id);
    if (error) return { map: local, synced: false }; // migration not applied yet
    const merged: ProgressMap = { ...local };
    for (const row of data ?? []) merged[row.question_id] = row.grade;
    writeLocalProgress(merged);
    // Push local-only grades up.
    const rows = Object.entries(merged).map(([question_id, grade]) => ({ user_id: user.id, question_id, grade }));
    if (rows.length) await client.from("company_progress").upsert(rows, { onConflict: "user_id,question_id" });
    return { map: merged, synced: true };
  } catch { return { map: local, synced: false }; }
}
export async function pushGrade(id: string, grade: Grade) {
  saveLocalGrade(id, grade);
  if (!supabaseConfigured) return;
  try {
    const { data: { user } } = await supabase().auth.getUser();
    if (!user) return;
    const client = supabase() as unknown as { from: (t: string) => any }; // eslint-disable-line @typescript-eslint/no-explicit-any
    await client.from("company_progress").upsert(
      { user_id: user.id, question_id: id, grade }, { onConflict: "user_id,question_id" });
  } catch {}
}
