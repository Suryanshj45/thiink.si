"use client";

import { useId, useState } from "react";
import { errorMessage, fieldLabel, formatClock, formatWhen, serverTime, unwrap, useNow, type RoundKind } from "@/lib/rounds";
import { supabase } from "@/lib/supabase";
import { ANSWER_KINDS } from "../ProblemForm";
import { ProblemImage } from "../ProblemImage";
import { ProblemStatement } from "../ProblemStatement";
import { inputClass, Notice, SecondaryButton } from "../form";
import { GauntletLogger, OUTCOME_LABELS, TRIES_PER_MODEL } from "./GauntletLogger";
import type { AdminProblem, CheckerAssignment, GauntletModel } from "./types";

const TONES = {
  good: "border-machine/50 text-machine",
  warn: "border-human/50 text-human",
  bad: "border-danger/40 text-danger",
  neutral: "border-white/15 text-fog",
};

function Pill({ tone, children }: { tone: keyof typeof TONES; children: string }) {
  return <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs ${TONES[tone]}`}>{children}</span>;
}

function outcomePill(p: AdminProblem, kind: RoundKind, complete: boolean) {
  if (p.status === "invalid") return <Pill tone="bad">Invalid</Pill>;
  if (kind !== "round_zero") {
    return p.letter ? <Pill tone="good">{`In round · ${p.letter}`}</Pill> : <Pill tone="neutral">Active</Pill>;
  }
  const label = OUTCOME_LABELS[p.gauntlet] ?? p.gauntlet;
  // More tries can still turn a survivor into a near miss, or a near miss into a drop.
  const soFar = complete ? "" : " so far";
  if (p.gauntlet === "survivor") {
    return (
      <Pill tone="good">{kind === "round_zero" && p.validation === "validated" ? "Validated survivor" : `${label}${soFar}`}</Pill>
    );
  }
  if (p.gauntlet === "near_miss") return <Pill tone="warn">{`${label}${soFar}`}</Pill>;
  if (p.gauntlet === "dropped") return <Pill tone="bad">{label}</Pill>;
  return <Pill tone="neutral">{label}</Pill>;
}

/** One submitted problem as the organizer sees it: answer, validity and checkers. */
export function ProblemReview({
  problem,
  kind,
  checkMinutes,
  models,
  offsetMs,
  fetchedAt,
  onChanged,
}: {
  problem: AdminProblem;
  kind: RoundKind;
  checkMinutes: number;
  models: GauntletModel[];
  offsetMs: number;
  fetchedAt: string;
  onChanged: () => void;
}) {
  const answerKind = ANSWER_KINDS.find((k) => k.id === problem.answer_kind);
  const secret = problem.secret;
  const invalid = problem.status === "invalid";
  const correct = problem.attempts.filter((a) => a.is_correct).length;
  const showChecks =
    kind === "round_zero" && ((!invalid && problem.gauntlet === "survivor") || problem.checks.length > 0);

  return (
    <article id={`problem-${problem.id}`} className="scroll-mt-24 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div className="min-w-0">
          <h3 className="break-words font-medium text-snow">
            {problem.letter ? `${problem.letter}. ` : ""}
            {problem.title}
            {problem.points !== null && <span className="text-fog"> · {problem.points} pts</span>}
          </h3>
          <p className="text-sm text-fog">
            @{problem.setter?.handle ?? "unknown"} · {fieldLabel(problem.field_tag)} · {formatWhen(problem.created_at)}
            {problem.letter ? "" : " · not lettered for the solve round yet"}
          </p>
        </div>
        {outcomePill(problem, kind, problem.attempts.length >= models.length * TRIES_PER_MODEL)}
      </div>

      <details open className="disclosure mt-4">
        <summary className="cursor-pointer text-sm text-snow">Problem statement</summary>
        <div className="mt-3 text-sm">
          <ProblemStatement statement={problem.statement} title={problem.title} />
          <ProblemImage path={problem.image_path} alt={problem.image_alt} />
          <p className="mt-3 text-fog">
            Answer format: <span className="text-snow">{problem.answer_format}</span>
          </p>
        </div>
      </details>

      <details className="disclosure mt-3">
        <summary className="cursor-pointer text-sm text-snow">Answer and reference solution (organizers only)</summary>
        <dl className="mt-4 space-y-4 text-sm">
          <div>
            <dt className="text-fog">Answer ({answerKind?.label ?? problem.answer_kind})</dt>
            <dd className="mt-1 break-words font-mono text-snow">
              {secret?.answer ?? "—"}
              {secret?.tolerance !== null && secret?.tolerance !== undefined && ` ± ${secret.tolerance}`}
            </dd>
          </div>
          <div>
            <dt className="text-fog">Reference solution</dt>
            <dd className="mt-1 whitespace-pre-wrap break-words text-snow">{secret?.reference_solution ?? "—"}</dd>
          </div>
        </dl>
      </details>

      {kind === "round_zero" && (
      <section className="mt-5">
        <h4 className="text-sm text-snow">
          Problem review (retired Round Zero)
          <span className="text-fog">
            {" "}
            · {problem.attempts.length} {problem.attempts.length === 1 ? "try" : "tries"} logged, {correct} correct
          </span>
        </h4>
        <div className="mt-3">
          {invalid ? (
            <p className="text-sm text-fog">Invalid problems are left out of review and the round.</p>
          ) : (
            <GauntletLogger problemId={problem.id} attempts={problem.attempts} models={models} onChanged={onChanged} />
          )}
        </div>
      </section>
      )}

      {showChecks && (
        <section className="mt-5">
          <h4 className="text-sm text-snow">Human checkers</h4>
          <div className="mt-2">
            <CheckerList
              problemId={problem.id}
              checks={problem.checks}
              checkMinutes={checkMinutes}
              offsetMs={offsetMs}
              fetchedAt={fetchedAt}
              onChanged={onChanged}
            />
          </div>
        </section>
      )}

      {kind === "rated" && !invalid && (
        <div className="mt-5 border-t border-white/8 pt-4">
          <RoundSlotControl problem={problem} onChanged={onChanged} />
        </div>
      )}

      <div className="mt-5 border-t border-white/8 pt-4">
        <InvalidControl problem={problem} onChanged={onChanged} />
      </div>
    </article>
  );
}

const pillClass = "max-w-64 truncate rounded-full border px-2.5 py-0.5 text-xs";

function CheckStatus({
  check,
  minutes,
  offsetMs,
  fetchedAt,
}: {
  check: CheckerAssignment;
  minutes: number;
  offsetMs: number;
  fetchedAt: string;
}) {
  if (check.submitted_at) {
    const answer = check.answer ? `: ${check.answer}` : "";
    return check.is_correct ? (
      <span className={`${pillClass} ${TONES.good}`}>Solved{answer}</span>
    ) : (
      <span className={`${pillClass} ${TONES.bad}`}>Wrong{answer}</span>
    );
  }
  if (!check.started_at) return <span className={`${pillClass} ${TONES.neutral}`}>Not started</span>;
  return <RunningCheck deadline={Date.parse(check.started_at) + minutes * 60_000} offsetMs={offsetMs} fetchedAt={fetchedAt} />;
}

/** Only started checks tick, so a page of idle checkers doesn't re-render every second. */
function RunningCheck({ deadline, offsetMs, fetchedAt }: { deadline: number; offsetMs: number; fetchedAt: string }) {
  const left = deadline - serverTime(useNow(), offsetMs, fetchedAt);
  return left > 0 ? (
    <span className={`${pillClass} ${TONES.warn}`}>Working, {formatClock(left)} left</span>
  ) : (
    <span className={`${pillClass} ${TONES.bad}`}>Ran out of time</span>
  );
}

function CheckerList({
  problemId,
  checks,
  checkMinutes,
  offsetMs,
  fetchedAt,
  onChanged,
}: {
  problemId: string;
  checks: CheckerAssignment[];
  checkMinutes: number;
  offsetMs: number;
  fetchedAt: string;
  onChanged: () => void;
}) {
  const [removing, setRemoving] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function remove(checkerId: string) {
    setBusy(true);
    setError(null);
    try {
      await unwrap(supabase().rpc("admin_remove_checker", { p_problem_id: problemId, p_checker_id: checkerId }));
      setRemoving(null);
      onChanged();
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  if (checks.length === 0) {
    return <p className="text-sm text-fog">No checkers yet. Use Assign checkers to give this problem its checkers.</p>;
  }

  return (
    <div>
      <ul className="divide-y divide-white/8 text-sm">
        {checks.map((c) => {
          const handle = `@${c.checker?.handle ?? "unknown"}`;
          return (
            <li key={c.checker_id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-2">
              <span className="text-snow">{handle}</span>
              <span className="flex min-w-0 flex-wrap items-center gap-3">
                <CheckStatus check={c} minutes={checkMinutes} offsetMs={offsetMs} fetchedAt={fetchedAt} />
                {!c.submitted_at &&
                  (removing === c.checker_id ? (
                    <>
                      <span className="text-fog">{c.started_at ? "Cancel their attempt?" : "Remove them?"}</span>
                      <SecondaryButton type="button" onClick={() => remove(c.checker_id)} disabled={busy}>
                        {busy ? "Removing…" : `Remove ${handle}`}
                      </SecondaryButton>
                      <SecondaryButton type="button" onClick={() => setRemoving(null)} disabled={busy}>
                        Keep
                      </SecondaryButton>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setRemoving(c.checker_id);
                        setError(null);
                      }}
                      aria-label={`Remove ${handle}`}
                      className="text-fog underline-offset-4 hover:text-snow hover:underline"
                    >
                      Remove
                    </button>
                  ))}
              </span>
            </li>
          );
        })}
      </ul>
      {error && (
        <div className="mt-3">
          <Notice tone="error">{error}</Notice>
        </div>
      )}
    </div>
  );
}

function InvalidControl({ problem, onChanged }: { problem: AdminProblem; onChanged: () => void }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const invalid = problem.status === "invalid";

  async function save(markInvalid: boolean) {
    setBusy(true);
    setError(null);
    try {
      const trimmed = note.trim();
      await unwrap(
        supabase().rpc("admin_set_problem_invalid", {
          p_problem_id: problem.id,
          p_invalid: markInvalid,
          ...(markInvalid && trimmed ? { p_note: trimmed } : {}),
        }),
      );
      setOpen(false);
      setNote("");
      onChanged();
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-3">
      {invalid ? (
        <div className="flex flex-wrap items-center gap-3">
          <p className="min-w-0 break-words text-sm text-fog">
            Marked invalid{problem.admin_note ? `: ${problem.admin_note}` : "."}
          </p>
          <SecondaryButton type="button" onClick={() => save(false)} disabled={busy}>
            {busy ? "Restoring…" : "Restore it"}
          </SecondaryButton>
        </div>
      ) : open ? (
        <div className="space-y-3">
          <label htmlFor={`${id}-note`} className="block text-sm text-fog">
            Why it&apos;s invalid (the setter sees this)
          </label>
          <textarea
            id={`${id}-note`}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={1000}
            rows={2}
            autoFocus
            placeholder="e.g. Two readings of the statement give different answers."
            className={`${inputClass} resize-y`}
          />
          <div className="flex flex-wrap gap-3">
            <SecondaryButton type="button" onClick={() => save(true)} disabled={busy}>
              {busy ? "Saving…" : "Mark invalid"}
            </SecondaryButton>
            <SecondaryButton type="button" onClick={() => setOpen(false)} disabled={busy}>
              Cancel
            </SecondaryButton>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="text-sm text-fog underline-offset-4 hover:text-snow hover:underline"
        >
          Mark invalid (ambiguous, or the reference answer is wrong)
        </button>
      )}
      {error && <Notice tone="error">{error}</Notice>}
    </div>
  );
}

/**
 * Puts an active problem into the solve round (letter + points), or takes it
 * out. Only lettered problems appear in the solve room, so a rated round needs
 * this done for every problem before the solve phase opens. (Migration 0007
 * removes the old gauntlet-survivor gate from the RPC.)
 */
function RoundSlotControl({ problem, onChanged }: { problem: AdminProblem; onChanged: () => void }) {
  const id = useId();
  const [letter, setLetter] = useState(problem.letter ?? "");
  const [points, setPoints] = useState(problem.points !== null ? String(problem.points) : "500");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const survivor = problem.status === "active";

  async function save(nextLetter: string | null) {
    setBusy(true);
    setError(null);
    try {
      await unwrap(
        supabase().rpc("admin_set_round_problem", {
          p_problem_id: problem.id,
          p_letter: nextLetter as string, // null removes the slot; generated types miss the null case
          ...(nextLetter ? { p_points: Number(points) } : {}),
        }),
      );
      onChanged();
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  if (!survivor && !problem.letter) {
    return (
      <p className="text-sm text-fog">
        Solve-round slot: only active problems can be lettered into the round.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-snow">
        Solve-round slot{" "}
        <span className="text-fog">
          {problem.letter ? `— currently ${problem.letter} · ${problem.points} pts` : "— not in the round yet"}
        </span>
      </p>
      <div className="flex flex-wrap items-end gap-3">
        <div className="space-y-1">
          <label htmlFor={`${id}-letter`} className="block text-xs text-fog">
            Letter
          </label>
          <input
            id={`${id}-letter`}
            value={letter}
            onChange={(e) => setLetter(e.target.value.toUpperCase().slice(0, 1))}
            maxLength={1}
            placeholder="A"
            className={`${inputClass} w-20 text-center font-mono uppercase`}
          />
        </div>
        <div className="space-y-1">
          <label htmlFor={`${id}-points`} className="block text-xs text-fog">
            Points
          </label>
          <input
            id={`${id}-points`}
            value={points}
            onChange={(e) => setPoints(e.target.value.replace(/[^\d]/g, "").slice(0, 6))}
            inputMode="numeric"
            className={`${inputClass} w-28`}
          />
        </div>
        <SecondaryButton
          type="button"
          onClick={() => save(letter || null)}
          disabled={busy || !letter || !points || Number(points) <= 0}
        >
          {busy ? "Saving…" : problem.letter ? "Update slot" : "Add to round"}
        </SecondaryButton>
        {problem.letter && (
          <SecondaryButton type="button" onClick={() => save(null)} disabled={busy}>
            Remove from round
          </SecondaryButton>
        )}
      </div>
      {error && <Notice tone="error">{error}</Notice>}
    </div>
  );
}
