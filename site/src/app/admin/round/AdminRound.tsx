"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AdminGate } from "@/components/arena/admin/AdminGate";
import { CheckerAssign } from "@/components/arena/admin/CheckerAssign";
import { AddModelForm, setupLabel, TRIES_PER_MODEL } from "@/components/arena/admin/GauntletLogger";
import { PhaseControl } from "@/components/arena/admin/PhaseControl";
import { ProblemReview } from "@/components/arena/admin/ProblemReview";
import { RoundForm } from "@/components/arena/admin/RoundForm";
import { RoundZeroSummaryPanel } from "@/components/arena/admin/RoundZeroSummary";
import { SetterConsole } from "@/components/arena/admin/SetterConsole";
import type {
  AdminProblem,
  CheckerAssignment,
  GauntletAttempt,
  GauntletModel,
  ProblemSecret,
  RoundZeroSummary,
} from "@/components/arena/admin/types";
import { AuthCard, Loading, Notice, Panel, SecondaryButton, primaryLinkClass } from "@/components/arena/form";
import {
  fetchRoundOverview,
  formatWhen,
  parseRoundId,
  plural,
  PHASE_LABELS,
  roundPath,
  solvePath,
  standingsPath,
  unwrap,
  useLoad,
  type Phase,
} from "@/lib/rounds";
import { supabase } from "@/lib/supabase";

async function loadRound(roundId: number) {
  const db = supabase();
  const [{ round, offsetMs }, problems, registrations, summary] = await Promise.all([
    fetchRoundOverview(roundId),
    unwrap(
      db
        .from("problems")
        .select(
          "id, title, field_tag, statement, image_path, image_alt, answer_format, answer_kind, status, gauntlet, validation, admin_note, letter, points, created_at, setter_id, setter:profiles!problems_setter_id_fkey(handle)",
        )
        .eq("round_id", roundId)
        .order("letter", { nullsFirst: false })
        .order("created_at"),
    ),
    unwrap(
      db
        .from("registrations")
        .select("user_id, as_solver, as_setter, member:profiles(handle)")
        .eq("round_id", roundId)
        .order("registered_at"),
    ),
    unwrap(db.rpc("round_zero_summary", { p_round_id: roundId })),
  ]);
  const ids = problems.map((p) => p.id);
  let secrets: ProblemSecret[] = [];
  let attempts: GauntletAttempt[] = [];
  let checks: CheckerAssignment[] = [];
  if (ids.length > 0) {
    [secrets, attempts, checks] = await Promise.all([
      unwrap(db.from("problem_secrets").select("problem_id, answer, tolerance, reference_solution").in("problem_id", ids)),
      unwrap(
        db
          .from("gauntlet_attempts")
          .select("id, problem_id, model, mode, tools_on, try_number, model_answer, is_correct")
          .in("problem_id", ids)
          .order("model")
          .order("try_number"),
      ),
      unwrap(
        db
          .from("checker_assignments")
          .select("problem_id, checker_id, started_at, submitted_at, answer, is_correct, checker:profiles(handle)")
          .in("problem_id", ids)
          .order("assigned_at"),
      ),
    ]);
  }
  return {
    round,
    offsetMs,
    registrations,
    summary: summary as unknown as RoundZeroSummary,
    problems: problems.map(
      (p): AdminProblem => ({
        ...p,
        secret: secrets.find((s) => s.problem_id === p.id) ?? null,
        attempts: attempts.filter((a) => a.problem_id === p.id),
        checks: checks.filter((c) => c.problem_id === p.id),
      }),
    ),
  };
}

type RoundData = Awaited<ReturnType<typeof loadRound>>;

export function AdminRound() {
  return (
    <AdminGate>
      <RoundLoader />
    </AdminGate>
  );
}

function RoundLoader() {
  const id = parseRoundId(useSearchParams().get("id"));
  const load = useCallback(() => loadRound(id ?? 0), [id]);
  const { state, reload } = useLoad(id === null ? null : String(id), load);

  // Checkers and other organizers change things meanwhile, so refresh on coming back to the tab.
  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === "visible") reload();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [reload]);

  if (id === null) return <Missing />;
  if (state.status === "loading") return <Loading label="Loading the round…" />;
  if (state.status === "error") {
    if (state.error.code === "round_not_found") return <Missing />;
    return (
      <div className="max-w-md space-y-4">
        <Notice tone="error">{state.error.message}</Notice>
        <SecondaryButton type="button" onClick={reload}>
          Try again
        </SecondaryButton>
      </div>
    );
  }
  return <Console data={state.data} reload={reload} />;
}

function Missing() {
  return (
    <div className="mx-auto max-w-md">
      <AuthCard title="Round not found" lead="Pick a round from the organizer console.">
        <Link href="/admin/" className={`${primaryLinkClass} w-full`}>
          Go to the console
        </Link>
      </AuthCard>
    </div>
  );
}

type FilterId = "all" | "lettered" | "unlettered" | "needs_tries" | "survivor" | "near_miss" | "dropped" | "invalid";

function Console({ data, reload }: { data: RoundData; reload: () => void }) {
  const { round, offsetMs, problems, registrations, summary } = data;
  const [flash, setFlash] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const [addedModels, setAddedModels] = useState<GauntletModel[]>([]);
  const [filter, setFilter] = useState<FilterId>("all");

  useEffect(() => {
    if (flash) flashRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [flash, data]);

  const logged: GauntletModel[] = [];
  for (const p of problems) {
    for (const a of p.attempts) {
      if (!logged.some((m) => m.model === a.model)) logged.push({ model: a.model, mode: a.mode, tools_on: a.tools_on });
    }
  }
  logged.sort((a, b) => a.model.localeCompare(b.model));
  const unsaved = addedModels.filter((m) => !logged.some((l) => l.model === m.model));
  const models = [...logged, ...unsaved];

  const active = problems.filter((p) => p.status === "active");
  const expectedTries = active.length * models.length * TRIES_PER_MODEL;
  const loggedTries = active.reduce((n, p) => n + p.attempts.length, 0);
  const needsTries = (p: AdminProblem) => p.status === "active" && p.attempts.length < models.length * TRIES_PER_MODEL;
  // Rated rounds are assembled by organizer review: filter by lettering.
  // The gauntlet-state filters are retired Round Zero history only and
  // must not present AI-benchmarking states as the rated-round workflow.
  const filters: { id: FilterId; label: string; test: (p: AdminProblem) => boolean }[] =
    round.kind === "round_zero"
      ? [
          { id: "all", label: "All", test: () => true },
          { id: "needs_tries", label: "Needs review", test: needsTries },
          { id: "survivor", label: "Passed review", test: (p) => p.status === "active" && p.gauntlet === "survivor" },
          { id: "near_miss", label: "Near miss", test: (p) => p.status === "active" && p.gauntlet === "near_miss" },
          { id: "dropped", label: "Dropped", test: (p) => p.status === "active" && p.gauntlet === "dropped" },
          { id: "invalid", label: "Invalid", test: (p) => p.status === "invalid" },
        ]
      : [
          { id: "all", label: "All", test: () => true },
          { id: "lettered", label: "Lettered", test: (p) => p.status === "active" && p.letter !== null },
          { id: "unlettered", label: "Unlettered", test: (p) => p.status === "active" && p.letter === null },
          { id: "invalid", label: "Invalid", test: (p) => p.status === "invalid" },
        ];
  const visible = problems.filter(filters.find((f) => f.id === filter)?.test ?? (() => true));

  const fetchedAt = Date.parse(round.server_now);
  const assignedChecks = problems.reduce((n, p) => n + p.checks.length, 0);
  const warnings: Partial<Record<Phase, string>> = {};
  if (round.phase !== "draft") warnings.draft = "The round drops out of public lists, and contestants can't open it.";
  if (round.phase === "setting" && fetchedAt < Date.parse(round.setting_closes_at)) {
    warnings.gauntlet = `Setting was meant to close ${formatWhen(round.setting_closes_at)}. Moving now closes it early.`;
  }
  if (round.kind === "round_zero") {
    const notes = [
      assignedChecks === 0 && "No checkers are assigned yet, so nobody has anything to check.",
      summary.untested > 0 && `${plural(summary.untested, "problem")} haven't been through review.`,
    ].filter(Boolean);
    if (notes.length > 0) warnings.checking = notes.join(" ");
    if (summary.open_checks > 0) {
      warnings.finished = `${plural(summary.open_checks, "check")} still open can't be submitted after this.`;
    }
  }

  const showFlash = (text: string, tone: "success" | "error" = "success") => setFlash({ tone, text });

  return (
    <div className="space-y-10">
      <header className="work-hero mount-fade space-y-3">
        <Link href="/admin/" className="text-sm text-fog transition hover:text-snow">
          ← Organizer console
        </Link>
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-fog">
          #{round.id} · {round.kind === "round_zero" ? "Round zero" : "Rated"}
        </p>
        <h1 className="break-words text-3xl font-semibold tracking-tight text-snow sm:text-4xl">{round.title}</h1>
        <p className="text-fog">
          {plural(round.setters, "setter")} · {plural(round.solvers, "solver")} ·{" "}
          {plural(round.problems_submitted, "problem")} submitted
          {problems.length > 0 &&
            ` (${problems.filter((p) => p.letter).length} lettered for the solve round)`}
        </p>
        <div className="card p-4 text-sm text-fog">
          <p>
            <span className={`chip ${round.phase === "draft" ? "chip-human" : round.phase === "solving" ? "chip-live" : ""}`}>{PHASE_LABELS[round.phase]}</span>
            {round.phase === "draft"
              ? " — hidden from contestants and the public; only organizers can see this round and its problems."
              : " — visible to contestants."}{" "}
            {round.ai_allowed ? "AI tools are allowed in this round." : "Classic round: no AI tools."}
          </p>
          <p className="mt-2">
            Setting closes {formatWhen(round.setting_closes_at)}
            {round.solve_starts_at && round.solve_ends_at
              ? ` · Solve window ${formatWhen(round.solve_starts_at)} → ${formatWhen(round.solve_ends_at)}`
              : " · No solve window set"}
          </p>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
            <Link href={roundPath(round.id)} className="text-snow underline-offset-4 hover:underline">
              Round page{round.phase === "draft" ? " (organizer preview)" : ""}
            </Link>
            <Link href={solvePath(round.id)} className="text-snow underline-offset-4 hover:underline">
              Solve room{round.phase === "draft" ? " (organizer preview)" : ""}
            </Link>
            <Link href={standingsPath(round.id)} className="text-snow underline-offset-4 hover:underline">
              Standings
            </Link>
          </p>
        </div>
      </header>

      {flash && (
        <div ref={flashRef} className="scroll-mt-24">
          <Notice tone={flash.tone}>{flash.text}</Notice>
        </div>
      )}

      <Panel title="Phase">
        <PhaseControl
          roundId={round.id}
          kind={round.kind}
          phase={round.phase}
          warnings={warnings}
          onMoved={(step) => {
            showFlash(`Moved the round to ${step.label}.`);
            reload();
          }}
        />
      </Panel>

      {round.kind === "round_zero" && (
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <Panel title="Round-zero call" lead="The go, rerun and kill thresholds were fixed before the round. Don't move them now.">
            <RoundZeroSummaryPanel summary={summary} />
          </Panel>
          <Panel title="Human checkers">
            <CheckerAssign
              roundId={round.id}
              checking={round.phase === "checking"}
              survivors={summary.survivors}
              unfinished={active.filter((p) => p.gauntlet === "survivor" && needsTries(p)).length}
              registrants={registrations.length}
              onAssigned={reload}
            />
            {registrations.length > 0 && (
              <details className="disclosure mt-6">
                <summary className="cursor-pointer text-sm text-snow">Registrants ({registrations.length})</summary>
                <ul className="mt-3 divide-y divide-white/8 text-sm">
                  {registrations.map((g) => (
                    <li key={g.user_id} className="flex justify-between gap-4 py-2">
                      <span className="text-snow">@{g.member?.handle ?? "unknown"}</span>
                      <span className="text-fog">
                        {[g.as_setter && "setter", g.as_solver && "solver"].filter(Boolean).join(" · ")}
                      </span>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </Panel>
        </div>
      )}

      <section aria-labelledby="problems-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <h2 id="problems-heading" className="text-2xl font-semibold tracking-tight text-snow">
            Problems
          </h2>
          {round.kind === "round_zero" && models.length > 0 && active.length > 0 && (
            <p className="text-sm text-fog">
              {loggedTries} of {expectedTries} review tries logged
            </p>
          )}
        </div>

        {round.kind === "round_zero" && problems.length > 0 && (
        <div className="space-y-4 card p-5">
          <div>
            <h3 className="text-sm text-snow">Problem review (retired Round Zero)</h3>
            <p className="mt-1 text-sm text-fog">
              Historical Round Zero review records. Rated rounds do not benchmark problems against models.
            </p>
          </div>
          {models.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {models.map((m) => {
                const pending = unsaved.includes(m);
                return (
                  <li
                    key={m.model}
                    className="flex items-center gap-2 rounded-full border border-white/12 px-3 py-1 text-sm text-snow"
                  >
                    {m.model}
                    <span className="text-xs text-fog">{setupLabel(m)}</span>
                    {pending && (
                      <button
                        type="button"
                        onClick={() => setAddedModels((xs) => xs.filter((x) => x.model !== m.model))}
                        aria-label={`Remove ${m.model}`}
                        className="text-fog hover:text-snow"
                      >
                        ×
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
          {unsaved.length > 0 && (
            <p className="text-xs text-fog">A new entry is saved with its first logged try.</p>
          )}
          <AddModelForm existing={models.map((m) => m.model)} onAdd={(m) => setAddedModels((xs) => [...xs, m])} />
        </div>
        )}

        {problems.length === 0 ? (
          <div className="space-y-3 rounded-2xl border border-human/30 bg-human/[0.06] p-5 text-sm text-fog">
            <p className="text-snow">No problem statements in this round yet.</p>
            <p>
              That is the actual state of the database, not a permissions issue: as an organizer you can
              see every draft round and every submitted statement. Statements appear here as soon as a
              setter submits one during the problem-setting phase.
            </p>
            {round.kind === "round_zero" && (
              <p>
                Round Zero was planned around community setters submitting problems. If no setters were
                invited, it stays empty — the set problems for the next round live in that round instead.
              </p>
            )}
            <p>
              <Link href="/admin/" className="text-snow underline-offset-4 hover:underline">
                ← Back to all rounds
              </Link>
            </p>
          </div>
        ) : (
          <>
            <div role="group" aria-label="Show problems" className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={`rounded-full border px-3 py-1 text-sm transition ${
                    filter === f.id ? "border-snow/60 bg-white/[0.07] text-snow" : "border-white/12 text-fog hover:text-snow"
                  }`}
                >
                  {f.label} <span className="font-mono text-xs">{problems.filter(f.test).length}</span>
                </button>
              ))}
            </div>
            {visible.length === 0 ? (
              <p className="text-fog">No problems match.</p>
            ) : (
              <div className="space-y-4">
                {visible.map((p) => (
                  <ProblemReview
                    key={p.id}
                    problem={p}
                    kind={round.kind}
                    checkMinutes={round.check_minutes}
                    models={models}
                    offsetMs={offsetMs}
                    fetchedAt={round.server_now}
                    onChanged={reload}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </section>

      <SetterConsole
        round={round}
        problems={problems.map((p) => ({ id: p.id, letter: p.letter, title: p.title }))}
        onChanged={reload}
        showFlash={showFlash}
      />

      <Panel title="Round details">
        <RoundForm
          key={round.id}
          round={round}
          onSaved={() => {
            showFlash("Saved the round details.");
            reload();
          }}
        />
      </Panel>
    </div>
  );
}
