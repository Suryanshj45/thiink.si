"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { rpcErrorCode, supabase } from "./supabase";

export type Phase = "draft" | "setting" | "gauntlet" | "checking" | "solving" | "finished";
export type RoundKind = "round_zero" | "rated";

export type Registration = { as_solver: boolean; as_setter: boolean; division: number };

/** Shape of `get_round_overview`. */
export type RoundOverview = {
  id: number;
  title: string;
  kind: RoundKind;
  phase: Phase;
  /** AI tools allowed in this round; declared in the decision log. */
  ai_allowed: boolean;
  setting_closes_at: string;
  solve_starts_at: string | null;
  solve_ends_at: string | null;
  /** Setter-console schedule (migration 0006); absent until it is applied. */
  announce_at?: string | null;
  registration_opens_at?: string | null;
  registration_closes_at?: string | null;
  defence_starts_at?: string | null;
  defence_ends_at?: string | null;
  editorial_publishes_at?: string | null;
  results_publishes_at?: string | null;
  auto_phase?: boolean;
  max_problems_per_setter: number;
  check_minutes: number;
  solvers: number;
  setters: number;
  problems_submitted: number;
  my_registration: Registration | null;
  my_problem_count: number;
  server_now: string;
};

/**
 * Public display title. Round 1 was renamed when AI benchmarking was
 * removed from the product framing (2027-01-02); the database title is
 * unchanged until an organizer edits it in the admin console, so the
 * site overrides it everywhere a round title is shown.
 */
export function displayRoundTitle(id: number, title: string): string {
  return id === 2 && title === "Break the AI" ? "Foundations of Judgment" : title;
}

/** Round id from a `?id=` param, or null. */
export function parseRoundId(raw: string | null): number | null {
  if (!raw || !/^\d{1,15}$/.test(raw)) return null;
  const id = Number(raw);
  return id > 0 ? id : null;
}

export const roundPath = (id: number) => `/round/?id=${id}`;
export const setterPath = (id: number) => `/round/set/?id=${id}`;
export const solvePath = (id: number) => `/round/solve/?id=${id}`;
export const standingsPath = (id: number) => `/round/standings/?id=${id}`;
export const editorialPath = (id: number) => `/round/editorial/?id=${id}`;
export const adminRoundPath = (id: number) => `/admin/round/?id=${id}`;

/** Shape of one `list_rounds` row. */
export type RoundListItem = {
  id: number;
  title: string;
  kind: RoundKind;
  phase: Phase;
  ai_allowed: boolean;
  setting_closes_at: string;
  solve_starts_at: string | null;
  solve_ends_at: string | null;
  solvers: number;
  setters: number;
  problems_submitted: number;
  survivors: number;
};

/** Shape of one `get_round_problems` row. Never carries the answer. */
export type SolveProblem = {
  problem_id: string;
  letter: string;
  title: string;
  field_tag: string;
  points: number | null;
  statement: string;
  answer_format: string;
  image_path: string | null;
  image_alt: string | null;
  solved_count: number;
  my_verdict: "accepted" | "wrong" | null;
};

/** Shape of one `get_standings` row. */
export type Standing = {
  rank: number;
  user_id: string;
  handle: string;
  solver_rating: number | null;
  division: number | null;
  solved: number;
  penalty_minutes: number;
  last_accept_at: string | null;
};

/** Shape of one `get_problem_stats` row, available once a round is finished. */
export type ProblemStat = {
  problem_id: string;
  letter: string;
  title: string;
  field_tag: string;
  points: number | null;
  setter_handle: string;
  humans_solved: number;
};

export const PHASE_LABELS: Record<Phase, string> = {
  draft: "Draft",
  setting: "Problem setting",
  gauntlet: "Problem review",
  checking: "Human check",
  solving: "Solve round",
  finished: "Finished",
};

const messages: Record<string, string> = {
  not_authenticated: "Your session expired. Sign in again.",
  profile_required: "Choose your handle first.",
  round_not_found: "This round doesn't exist, or it isn't public yet.",
  round_finished: "This round is over.",
  role_required: "Pick at least one role.",
  setting_closed: "Problem setting is closed for this round.",
  registration_closed: "The solve round has started, so solver registration can't change.",
  has_problems: "You have problems in this round. Withdraw them first.",
  has_checks: "You're checking problems in this round, so you can't leave it.",
  not_registered_as_setter: "Register as a setter for this round first.",
  problem_limit_reached: "You've submitted the most problems allowed in this round.",
  problem_not_found: "That problem doesn't exist or isn't yours.",
  originality_required: "Confirm the problem is your own, unpublished work.",
  title_invalid: "Use 3–120 characters for the title.",
  field_invalid: "Pick a field from the list.",
  statement_invalid: "Write the full statement: 20 to 20,000 characters.",
  answer_format_invalid: "Describe the answer format in 3–200 characters.",
  answer_kind_invalid: "Pick an answer type from the list.",
  answer_invalid: "That answer doesn't fit the answer type.",
  solution_required: "Explain how to reach the answer: at least 10 characters.",
  image_invalid: "The image needs alt text (3–500 characters) and must be a PNG, JPEG, WebP or GIF you uploaded.",
  not_assigned: "This problem isn't assigned to you.",
  not_started: "Start the clock first.",
  already_submitted: "You've already sent an answer for this problem.",
  checking_closed: "The human check for this round isn't open.",
  time_up: "Time's up. Answers after the deadline aren't accepted.",
  not_authorised: "Only organizers can do that.",
  kind_invalid: "Pick round zero or rated.",
  phase_invalid: "That phase doesn't exist.",
  solve_window_invalid: "The solve window must end after it starts, and needs both times or neither.",
  solve_window_required: "A round in the solve phase needs both solve window times set.",
  model_invalid: "Name the model in 1–120 characters.",
  try_number_invalid: "Tries go from 1 to 10.",
  result_required: "Mark the try correct or wrong.",
  attempt_not_found: "That try was already removed.",
  assignment_not_removable: "That checker already answered, so they can't be removed.",
  round_not_running: "The solve round isn't running right now.",
  round_not_started: "The solve round hasn't started yet.",
  round_over: "The solve round is over, so answers aren't accepted any more.",
  not_registered_as_solver: "Register as a solver for this round first.",
  own_problem: "You set this problem, so you can't solve it in the round.",
  answer_required: "Write an answer first (up to 200 characters).",
  already_accepted: "You've already solved this problem.",
  too_many_submissions: "One answer every few seconds. Breathe, then try again.",
  not_available_yet: "That isn't available until the round finishes.",
  letter_invalid: "Use a single capital letter, A to Z.",
  letter_taken: "Another problem already has that letter in this round.",
  not_a_survivor: "Only active problems that passed review can join the solve round.",
  points_invalid: "Give the problem a positive number of points.",
  registration_not_open: "Registration hasn't opened yet for this round.",
  schedule_order_invalid: "Schedule times must run in order: announce, registration, solve, defence, editorial/results.",
  status_invalid: "Pick draft or published.",
  editorial_body_required: "Write the editorial (at least 20 characters) before publishing.",
  editorial_not_found: "That editorial was already removed.",
  announcement_not_found: "That announcement was already removed.",
  audience_invalid: "Pick who can see it: everyone or registered participants.",
  component_invalid: "Pick a grading component.",
  score_invalid: "Score must be between 0 and the maximum.",
  participant_not_found: "That person isn't registered for this round.",
  decision_log_incomplete: "Tools, approach and verification are required (approach and verification at least 40 characters each).",
  decision_log_closed: "The decision log closed 24 hours after the solve window.",
  not_registered: "Register as a solver in this round before saving a decision log.",
  problems_not_ready: "Solving can't open yet: letter at least one active problem and seal an answer for every lettered problem first.",
};

/** A failed database call: `code` is the function's error code (see supabase/README.md), when there is one. */
export class RpcError extends Error {
  code: string | null;
  constructor(code: string | null, message: string) {
    super(message);
    this.code = code;
  }
}

export function toRpcError(error: { code?: string; message?: string }): RpcError {
  const code = rpcErrorCode(error);
  if (code) return new RpcError(code, messages[code] ?? "Something went wrong. Try again in a moment.");
  if (/fetch|network/i.test(error.message ?? "")) {
    return new RpcError(null, "Couldn't reach the server. Check your connection and try again.");
  }
  return new RpcError(null, "Something went wrong. Try again in a moment.");
}

export function errorMessage(e: unknown): string {
  return e instanceof RpcError ? e.message : "Something went wrong. Try again in a moment.";
}

/** RPC list results are arrays; anything else (null, object) is empty, never a crash. */
export function asArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

/** Unwraps a Supabase `{ data, error }` result, throwing an RpcError on failure. */
export async function unwrap<T>(
  query: PromiseLike<{ data: T | null; error: { code?: string; message?: string } | null }>,
): Promise<T> {
  const { data, error } = await query;
  if (error) throw toRpcError(error);
  return data as T;
}

/** The round plus `offsetMs`: add it to `Date.now()` to get the database clock. */
export async function fetchRoundOverview(id: number): Promise<{ round: RoundOverview; offsetMs: number }> {
  const sent = Date.now();
  const raw = (await unwrap(supabase().rpc("get_round_overview", { p_round_id: id }))) as unknown as RoundOverview;
  const round = { ...raw, title: displayRoundTitle(raw.id, raw.title) };
  const received = Date.now();
  return { round, offsetMs: Date.parse(round.server_now) - (sent + received) / 2 };
}

/** Milliseconds to add to `Date.now()` to get the database clock, measured around one round trip. */
export async function measureServerOffset(): Promise<number> {
  const sent = Date.now();
  const serverNow = await unwrap(supabase().rpc("server_now"));
  const received = Date.now();
  return Date.parse(serverNow) - (sent + received) / 2;
}

// One shared one-second ticker, so every countdown on a page moves together.
let tick = 0;
const tickListeners = new Set<() => void>();
let ticker: ReturnType<typeof setInterval> | undefined;

function subscribeTick(listener: () => void) {
  tickListeners.add(listener);
  if (!ticker) {
    tick = Date.now();
    ticker = setInterval(() => {
      tick = Date.now();
      tickListeners.forEach((l) => l());
    }, 1000);
  }
  return () => {
    tickListeners.delete(listener);
    if (tickListeners.size === 0) {
      clearInterval(ticker);
      ticker = undefined;
    }
  };
}

/** The browser clock, updated every second. 0 until mounted. */
export function useNow(): number {
  return useSyncExternalStore(
    subscribeTick,
    () => tick,
    () => 0,
  );
}

/** Database time for a `useNow()` reading; before the first tick, the database time the data came with. */
export function serverTime(now: number, offsetMs: number, fetchedAt: string): number {
  return now === 0 ? Date.parse(fetchedAt) : now + offsetMs;
}

export type Loadable<T> =
  | { status: "loading" }
  | { status: "error"; error: RpcError }
  | { status: "ready"; data: T };

/**
 * Runs `load` whenever `key` changes (skipped while `key` is null) and on `reload()`.
 * `load` must be stable (useCallback). While reloading, the previous result stays visible.
 */
export function useLoad<T>(key: string | null, load: () => Promise<T>) {
  const [version, setVersion] = useState(0);
  const [result, setResult] = useState<{ key: string; version: number; value: Loadable<T> } | null>(null);

  useEffect(() => {
    if (key === null) return;
    let live = true;
    load().then(
      (data) => live && setResult({ key, version, value: { status: "ready", data } }),
      (e: unknown) =>
        live &&
        setResult({
          key,
          version,
          value: { status: "error", error: e instanceof RpcError ? e : new RpcError(null, errorMessage(e)) },
        }),
    );
    return () => {
      live = false;
    };
  }, [key, version, load]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);
  const state: Loadable<T> = result && result.key === key ? result.value : { status: "loading" };
  const reloading = result !== null && result.key === key && result.version !== version;
  return { state, reload, reloading };
}

const whenFormat = new Intl.DateTimeFormat(undefined, {
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  timeZoneName: "short",
});

/** "Thu 3 Dec, 23:59 GMT+5:30" in the reader's time zone. */
export function formatWhen(iso: string): string {
  const d = new Date(iso);
  const base = whenFormat.format(d);
  return d.getFullYear() === new Date().getFullYear() ? base : `${base} ${d.getFullYear()}`;
}

const relativeFormat = new Intl.RelativeTimeFormat(undefined, { numeric: "auto" });

/** "in 3 days", "in 5 hours", "2 minutes ago". */
export function formatRelative(ms: number): string {
  const abs = Math.abs(ms);
  if (abs >= 2 * 86_400_000) return relativeFormat.format(Math.round(ms / 86_400_000), "day");
  if (abs >= 2 * 3_600_000) return relativeFormat.format(Math.round(ms / 3_600_000), "hour");
  return relativeFormat.format(Math.round(ms / 60_000), "minute");
}

/** "1:59:03" for a countdown; never negative. */
export function formatClock(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const days = Math.floor(total / 86400);
  if (days > 0) return `${days}d ${Math.floor((total % 86400) / 3600)}h ${Math.floor((total % 3600) / 60)}m`;
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

/** "2 hours", "90 minutes". */
export function formatMinutes(minutes: number): string {
  if (minutes % 60 !== 0) return `${minutes} minutes`;
  return minutes === 60 ? "1 hour" : `${minutes / 60} hours`;
}

export function plural(n: number, word: string): string {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

export function fieldLabel(tag: string): string {
  return (
    {
      math: "Math",
      code: "Code",
      physics: "Physics",
      puzzle: "Puzzle",
      engineering: "Engineering",
      finance: "Finance",
      other: "Other",
    }[tag] ?? tag
  );
}
