import { puzzles } from "@/content/puzzles";

const DAY_MS = 86_400_000;
const EPOCH_UTC = Date.UTC(2026, 10, 29);

export type DayResult = { choice: number; correct: boolean; ms: number };
export type DailyHistory = Record<string, DayResult>;

/** Days since puzzle #1, using the visitor's local calendar day. */
export function localDayNumber(ts: number) {
  const d = new Date(ts);
  return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - EPOCH_UTC) / DAY_MS);
}

/** Size of the rotating puzzle pool; UI copy must not claim a fresh puzzle daily beyond this. */
export const PUZZLE_COUNT = puzzles.length;

export function puzzleForDay(day: number) {
  const n = puzzles.length;
  return puzzles[((day % n) + n) % n];
}

export function secondsUntilLocalMidnight(ts: number) {
  const d = new Date(ts);
  const next = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getTime();
  return Math.max(0, Math.ceil((next - ts) / 1000));
}

export function formatCountdown(totalSeconds: number) {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
}

export function parseHistory(raw: string | null): DailyHistory {
  if (!raw) return {};
  try {
    const value = JSON.parse(raw);
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
}

export function summarize(history: DailyHistory, today: number) {
  const days = Object.keys(history)
    .map(Number)
    .filter(Number.isFinite)
    .sort((a, b) => a - b);
  const wins = days.filter((d) => history[d]?.correct).length;

  let best = 0;
  let run = 0;
  let prev: number | undefined;
  for (const d of days) {
    if (!history[d].correct) run = 0;
    else run = run > 0 && d === prev! + 1 ? run + 1 : 1;
    best = Math.max(best, run);
    prev = d;
  }

  let streak = 0;
  if (!(history[today] && !history[today].correct)) {
    let d = history[today]?.correct ? today : today - 1;
    while (history[d]?.correct) {
      streak++;
      d--;
    }
  }

  return {
    played: days.length,
    winRate: days.length ? Math.round((wins / days.length) * 100) : 0,
    streak,
    best,
  };
}
