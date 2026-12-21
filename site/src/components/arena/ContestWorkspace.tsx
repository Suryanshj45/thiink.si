"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import {
  adminRoundPath,
  formatClock,
  formatWhen,
  PHASE_LABELS,
  plural,
  roundPath,
  solvePath,
  standingsPath,
  type RoundOverview,
  type SolveProblem,
} from "@/lib/rounds";

/**
 * Contest workspace chrome: a wide, dense, three-column layout
 * (problem nav | statement | submit + facts rail) at up to 1600px.
 * The solve room and the organizer preview render through the same
 * components, so what the admin sees is exactly the solver workspace.
 */

export function ContestHeader({
  round,
  now,
  live,
  isAdmin,
  adminPreview,
  context,
}: {
  round: RoundOverview;
  now: number;
  live: boolean;
  isAdmin: boolean;
  adminPreview: boolean;
  context: "solve" | "overview";
}) {
  const starts = round.solve_starts_at ? Date.parse(round.solve_starts_at) : null;
  const ends = round.solve_ends_at ? Date.parse(round.solve_ends_at) : null;
  const clock =
    live && ends !== null
      ? { label: "Time left", value: formatClock(ends - now), tone: "text-machine" }
      : starts !== null && now < starts
        ? { label: "Starts in", value: formatClock(starts - now), tone: "text-human" }
        : ends !== null && now > ends
          ? { label: "Ended", value: formatWhen(round.solve_ends_at!), tone: "text-fog" }
          : null;

  const link = "px-2 py-1 text-[13px] text-fog transition hover:bg-white/[0.05] hover:text-snow";
  const active = "bg-white/[0.06] text-snow";

  return (
    <header className="sticky top-14 z-30 -mx-3 border-b border-white/10 bg-ink/92 px-3 backdrop-blur-md sm:-mx-5 sm:px-5 xl:-mx-6 xl:px-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 py-2.5">
        <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-3 gap-y-0.5">
          <h1 className="min-w-0 truncate text-lg font-semibold leading-tight text-snow sm:text-xl">
            {round.title}
          </h1>
          <span className="font-mono text-[11px] uppercase tracking-wider text-fog">
            {round.kind === "round_zero" ? "Round zero" : "Rated"} · #{round.id}
          </span>
          <span
            className={`rounded-sm border px-1.5 py-px font-mono text-[11px] uppercase tracking-wider ${
              live
                ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-200"
                : adminPreview
                  ? "border-human/40 bg-human/10 text-human"
                  : "border-white/15 text-fog"
            }`}
          >
            {live ? "Live" : adminPreview ? "Organizer preview" : PHASE_LABELS[round.phase]}
          </span>
          <span className="rounded-sm border border-white/15 px-1.5 py-px font-mono text-[11px] uppercase tracking-wider text-fog">
            {round.ai_allowed ? "AI tools allowed" : "No AI tools"}
          </span>
          <span className="hidden text-[13px] text-fog md:inline">
            {plural(round.solvers, "solver")} registered
          </span>
        </div>
        {clock && (
          <p className="flex items-baseline gap-2 text-right">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-fog">{clock.label}</span>
            <span className={`font-mono text-lg font-medium tabular-nums ${clock.tone}`}>{clock.value}</span>
          </p>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-x-1 gap-y-0.5 border-t border-white/[0.06] py-1">
        <nav aria-label="Round" className="flex flex-wrap items-center">
          <Link href={roundPath(round.id)} className={`${link} ${context === "overview" ? active : ""}`}>
            Overview
          </Link>
          {round.kind !== "round_zero" && (
            <Link href={solvePath(round.id)} className={`${link} ${context === "solve" ? active : ""}`}>
              Solve room
            </Link>
          )}
          {round.kind !== "round_zero" && (
            <Link href={standingsPath(round.id)} className={link}>
              Standings
            </Link>
          )}
          <Link href="/arena/" className={link}>
            All rounds
          </Link>
          <Link href="/rules/" className={link}>
            Rules
          </Link>
          {isAdmin && (
            <Link href={adminRoundPath(round.id)} className={`${link} text-human hover:text-human`}>
              Organizer console
            </Link>
          )}
        </nav>
        <p className="ml-auto hidden font-mono text-[11px] text-fog lg:block">
          {round.solve_starts_at && round.solve_ends_at
            ? `${formatWhen(round.solve_starts_at)} → ${formatWhen(round.solve_ends_at)}`
            : `Setting closes ${formatWhen(round.setting_closes_at)}`}
          <span className="ml-3 text-white/35">Keys A–E / ← → switch problem</span>
        </p>
      </div>
    </header>
  );
}

export function WorkspaceGrid({
  nav,
  main,
  rail,
}: {
  nav: ReactNode;
  main: ReactNode;
  rail: ReactNode;
}) {
  return (
    <div className="grid items-start gap-5 pt-5 xl:grid-cols-[248px_minmax(0,1fr)_332px] 2xl:grid-cols-[264px_minmax(0,1fr)_348px]">
      <div className="hidden xl:sticky xl:top-[9.5rem] xl:block xl:max-h-[calc(100dvh-10.5rem)] xl:overflow-y-auto">
        {nav}
      </div>
      <div className="min-w-0">{main}</div>
      <aside className="min-w-0 space-y-4 xl:sticky xl:top-[9.5rem] xl:max-h-[calc(100dvh-10.5rem)] xl:overflow-y-auto xl:pb-2">
        {rail}
      </aside>
    </div>
  );
}

export function RailPanel({
  title,
  action,
  children,
  className = "",
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-md border border-white/10 bg-white/[0.02] ${className}`}>
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] px-3.5 py-2">
        <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-fog">{title}</h2>
        {action}
      </div>
      <div className="px-3.5 py-3">{children}</div>
    </section>
  );
}

export function ProblemNav({
  problems,
  selected,
  verdicts,
  onSelect,
}: {
  problems: SolveProblem[];
  selected: string;
  verdicts?: Record<string, "accepted" | "wrong" | null>;
  onSelect: (letter: string) => void;
}) {
  const total = problems.reduce((sum, p) => sum + (p.points ?? 0), 0);
  return (
    <nav aria-label="Problems" className="overflow-hidden rounded-md border border-white/10 bg-white/[0.02]">
      <p className="flex items-baseline justify-between border-b border-white/[0.08] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-fog">
        Problems
        {total > 0 && <span className="normal-case tracking-normal">{total.toLocaleString()} pts</span>}
      </p>
      <ul>
        {problems.map((p) => {
          const active = p.letter === selected;
          const verdict = verdicts?.[p.problem_id];
          return (
            <li key={p.problem_id} className={active ? "" : "border-t border-white/[0.05] first:border-t-0"}>
              <button
                type="button"
                onClick={() => onSelect(p.letter)}
                aria-current={active ? "true" : undefined}
                className={`flex w-full items-start gap-2.5 border-l-2 px-3 py-2.5 text-left transition ${
                  active
                    ? "border-machine bg-machine/[0.08]"
                    : "border-transparent hover:bg-white/[0.03]"
                }`}
              >
                <span
                  className={`grid size-6 shrink-0 place-items-center rounded-sm font-mono text-[13px] font-semibold ${
                    active ? "bg-machine/15 text-machine" : "bg-white/[0.05] text-fog"
                  }`}
                >
                  {p.letter}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block text-[13px] leading-snug ${active ? "font-medium text-snow" : "text-snow/85"}`}>
                    {p.title}
                  </span>
                  <span className="mt-0.5 block font-mono text-[11px] text-fog">
                    {p.points !== null && <span className="text-human">{p.points} pts</span>}
                    {p.points !== null && " · "}
                    {p.solved_count} solved
                    {verdict === "accepted" && <span className="text-emerald-300"> · ✓ solved by you</span>}
                    {verdict === "wrong" && <span className="text-rose-300"> · ✗ tried</span>}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="border-t border-white/[0.08] px-3.5 py-2 font-mono text-[11px] text-white/35">
        Press A–E or ← → to switch
      </p>
    </nav>
  );
}

/** A–E / arrow-key problem switching, ignored while typing. */
export function useProblemKeys(
  problems: SolveProblem[],
  selected: string,
  onSelect: (letter: string) => void,
) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
      const index = problems.findIndex((p) => p.letter === selected);
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const next = problems[index + (e.key === "ArrowRight" ? 1 : -1)];
        if (next) {
          e.preventDefault();
          onSelect(next.letter);
        }
        return;
      }
      const letter = e.key.toUpperCase();
      if (/^[A-Z]$/.test(letter) && problems.some((p) => p.letter === letter)) onSelect(letter);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [problems, selected, onSelect]);
}

/** Schedule, scoring honesty and decision-log facts for the right rail. */
export function RoundFacts({ round }: { round: RoundOverview }) {
  const rows: [string, string][] = [
    ["Phase", PHASE_LABELS[round.phase]],
    ["Solvers", String(round.solvers)],
    ["AI tools", round.ai_allowed ? "Allowed — declare them" : "Not allowed"],
    ...(round.solve_starts_at
      ? ([["Solve window", `${formatWhen(round.solve_starts_at)} → ${round.solve_ends_at ? formatWhen(round.solve_ends_at) : "…"}`]] as [string, string][])
      : ([["Setting closes", formatWhen(round.setting_closes_at)]] as [string, string][])),
  ];
  return (
    <RailPanel title="Round">
      <dl className="space-y-1.5 text-[13px]">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-3">
            <dt className="shrink-0 text-fog">{k}</dt>
            <dd className="text-right text-snow">{v}</dd>
          </div>
        ))}
      </dl>
      {round.ai_allowed && (
        <div className="mt-3 space-y-2 border-t border-white/[0.08] pt-3 text-[13px] leading-relaxed text-fog">
          <p>
            <span className="font-medium text-snow">AI baseline:</span>{" "}
            {round.id === 2 ? "6,257 / 7,500 (83%), published honestly — not AI-proof." : "published before solving — not AI-proof."}
          </p>
          <p>
            <span className="font-medium text-snow">Scoring:</span> offline by the published checker.
            In-platform verdicts are provisional; your last submission per problem counts.
          </p>
          <p>
            <span className="font-medium text-human">Decision log</span> required for top-10 eligibility —
            declare the models and tools you used.
          </p>
        </div>
      )}
      <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t border-white/[0.08] pt-3 text-[13px]">
        <Link href={standingsPath(round.id)} className="text-machine underline-offset-4 hover:underline">
          Full standings
        </Link>
        <Link href="/rules/" className="text-machine underline-offset-4 hover:underline">
          Arena rules
        </Link>
        <Link href="/manifesto/" className="text-machine underline-offset-4 hover:underline">
          Manifesto
        </Link>
      </p>
    </RailPanel>
  );
}
