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

export type ProblemStatus = "accepted" | "wrong" | null | undefined;

/** One status language everywhere: colour + icon + words, never colour alone. */
export function statusMeta(status: ProblemStatus) {
  if (status === "accepted")
    return { icon: "✓", label: "Solved", chip: "bg-emerald-400/15 text-emerald-200 ring-emerald-400/30", text: "text-emerald-300", bar: "bg-emerald-400" };
  if (status === "wrong")
    return { icon: "!", label: "Tried", chip: "bg-amber-400/15 text-amber-200 ring-amber-400/30", text: "text-amber-300", bar: "bg-amber-400" };
  return { icon: "○", label: "Not tried", chip: "bg-white/[0.05] text-fog ring-white/10", text: "text-fog", bar: "bg-white/20" };
}

export function StatusBadge({ status, className = "" }: { status: ProblemStatus; className?: string }) {
  const meta = statusMeta(status);
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-sm px-1.5 py-px font-mono text-[10px] font-medium uppercase tracking-wider ring-1 ring-inset ${meta.chip} ${className}`}
    >
      <span aria-hidden>{meta.icon}</span>
      {meta.label}
    </span>
  );
}

/** Compact A–E progress strip: attempted/solved at a glance, click to jump. */
export function ProgressStrip({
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
  const solved = problems.filter((p) => verdicts?.[p.problem_id] === "accepted").length;
  const tried = problems.filter((p) => verdicts?.[p.problem_id] === "wrong").length;
  return (
    <div className="flex items-center gap-2" role="group" aria-label={`Progress: ${solved} solved, ${tried} tried, ${problems.length - solved - tried} not tried`}>
      <div className="flex flex-1 gap-1">
        {problems.map((p) => {
          const meta = statusMeta(verdicts?.[p.problem_id]);
          const active = p.letter === selected;
          return (
            <button
              key={p.problem_id}
              type="button"
              onClick={() => onSelect(p.letter)}
              aria-current={active ? "true" : undefined}
              aria-label={`Problem ${p.letter}, ${meta.label}${p.points !== null ? `, ${p.points} points` : ""}`}
              title={`${p.letter} · ${meta.label}`}
              className={`group flex-1 rounded-sm px-1 py-1 text-center transition hover:bg-white/[0.05] focus-visible:outline-2 focus-visible:outline-machine ${active ? "bg-white/[0.06] ring-1 ring-inset ring-white/20" : ""}`}
            >
              <span className={`block font-mono text-[11px] font-semibold ${active ? "text-snow" : "text-fog group-hover:text-snow"}`}>
                <span aria-hidden className={meta.text}>{meta.icon}</span> {p.letter}
              </span>
              <span aria-hidden className={`mt-1 block h-1 rounded-full ${meta.bar} ${active ? "" : "opacity-70"}`} />
            </button>
          );
        })}
      </div>
      <span className="shrink-0 font-mono text-[11px] tabular-nums text-fog">
        {solved}/{problems.length} solved
      </span>
    </div>
  );
}

function clockTone(remainingMs: number, live: boolean): string {
  if (!live) return "text-human";
  if (remainingMs <= 60 * 60_000) return "text-rose-300";
  if (remainingMs <= 6 * 60 * 60_000) return "text-amber-300";
  return "text-machine";
}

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
      ? { label: "Time left", value: formatClock(ends - now), tone: clockTone(ends - now, true), urgent: ends - now <= 60 * 60_000 }
      : starts !== null && now < starts
        ? { label: "Opens in", value: formatClock(starts - now), tone: clockTone(starts - now, false), urgent: false }
        : ends !== null && now > ends
          ? { label: "Ended", value: formatWhen(round.solve_ends_at!), tone: "text-fog", urgent: false }
          : null;

  const link =
    "rounded-sm px-2 py-1 text-[13px] text-fog transition hover:bg-white/[0.05] hover:text-snow focus-visible:outline-2 focus-visible:outline-machine";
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
            {live && <span aria-hidden className="mr-1 inline-block size-1.5 rounded-full bg-emerald-300 motion-safe:animate-pulse" />}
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
          <p role="timer" aria-label={`${clock.label} ${clock.value}`} className="flex items-baseline gap-2 text-right">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-fog">{clock.label}</span>
            <span className={`font-mono text-lg font-semibold tabular-nums ${clock.tone} ${clock.urgent ? "motion-safe:animate-pulse" : ""}`}>
              {clock.value}
            </span>
          </p>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-x-1 gap-y-0.5 border-t border-white/[0.06] py-1">
        <nav aria-label="Round" className="flex flex-wrap items-center">
          <Link href={roundPath(round.id)} aria-current={context === "overview" ? "page" : undefined} className={`${link} ${context === "overview" ? active : ""}`}>
            Overview
          </Link>
          {round.kind !== "round_zero" && (
            <Link href={solvePath(round.id)} aria-current={context === "solve" ? "page" : undefined} className={`${link} ${context === "solve" ? active : ""}`}>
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
      <div className="hidden xl:sticky xl:top-[9.5rem] xl:block xl:max-h-[calc(100dvh-10.5rem)] xl:overflow-y-auto contest-scroll pr-1">
        {nav}
      </div>
      <div className="min-w-0">{main}</div>
      <aside className="min-w-0 space-y-4 xl:sticky xl:top-[9.5rem] xl:max-h-[calc(100dvh-10.5rem)] xl:overflow-y-auto contest-scroll xl:pb-2 xl:pr-1">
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
    <section className={`rounded-md border border-white/10 bg-ink-2/70 shadow-[0_10px_30px_-18px_rgb(0_0_0/0.9)] ${className}`}>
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
    <nav aria-label="Problems" className="overflow-hidden rounded-md border border-white/10 bg-ink-2/70">
      <p className="flex items-baseline justify-between border-b border-white/[0.08] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-fog">
        Problems
        {total > 0 && <span className="normal-case tracking-normal tabular-nums">{total.toLocaleString()} pts</span>}
      </p>
      <div className="border-b border-white/[0.08] px-2.5 py-2">
        <ProgressStrip problems={problems} selected={selected} verdicts={verdicts} onSelect={onSelect} />
      </div>
      <ul>
        {problems.map((p) => {
          const active = p.letter === selected;
          const verdict = verdicts?.[p.problem_id];
          const meta = statusMeta(verdict);
          return (
            <li key={p.problem_id} className="border-t border-white/[0.05] first:border-t-0">
              <button
                type="button"
                onClick={() => onSelect(p.letter)}
                aria-current={active ? "true" : undefined}
                aria-label={`Problem ${p.letter}: ${p.title}, ${meta.label}`}
                className={`flex w-full items-start gap-2.5 border-l-2 px-3 py-2.5 text-left transition hover:bg-white/[0.04] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-machine ${
                  active ? "border-machine bg-machine/[0.08]" : "border-transparent"
                }`}
              >
                <span
                  aria-hidden
                  className={`grid size-6 shrink-0 place-items-center rounded-sm font-mono text-[13px] font-semibold ring-1 ring-inset ${meta.chip} ${active ? "ring-machine/50" : ""}`}
                >
                  {p.letter}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block text-[13px] leading-snug ${active ? "font-medium text-snow" : "text-snow/85"}`}>
                    {p.title}
                  </span>
                  <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] tabular-nums text-fog">
                    {p.points !== null && <span className="text-human">{p.points.toLocaleString()} pts</span>}
                    <span>{p.solved_count} solved</span>
                    <StatusBadge status={verdict} />
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="border-t border-white/[0.08] px-3.5 py-2 font-mono text-[11px] text-fog/80">
        Press <kbd className="rounded-sm bg-white/[0.06] px-1">A</kbd>–<kbd className="rounded-sm bg-white/[0.06] px-1">E</kbd> or ← → to switch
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
          {round.id === 2 ? (
            <div>
              <p className="flex items-baseline justify-between gap-2">
                <span className="font-medium text-snow">AI baseline</span>
                <span className="font-mono text-[12px] tabular-nums text-machine">6,257 / 7,500 · 83%</span>
              </p>
              <div
                role="img"
                aria-label="AI-only baseline scored 6,257 of 7,500 task points, 83 percent. Published honestly; not AI-proof."
                className="relative mt-2 h-2 overflow-hidden rounded-full bg-white/[0.07]"
              >
                <div className="h-full rounded-full bg-gradient-to-r from-human via-bloom to-machine" style={{ width: "83.4%" }} />
              </div>
              <p className="mt-1.5 flex justify-between font-mono text-[10px] tabular-nums text-fog/80">
                <span>0</span>
                <span>AI alone ↑</span>
                <span>7,500 tasks</span>
              </p>
              <p className="mt-1.5">Published honestly — not AI-proof. Plus decision log 1,000 and live defence 1,000.</p>
            </div>
          ) : (
            <p>
              <span className="font-medium text-snow">AI baseline:</span> published before solving — not AI-proof.
            </p>
          )}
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
