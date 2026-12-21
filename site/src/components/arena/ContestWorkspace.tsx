"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import {
  adminRoundPath,
  formatClock,
  formatWhen,
  PHASE_LABELS,
  roundPath,
  solvePath,
  standingsPath,
  type RoundOverview,
  type SolveProblem,
} from "@/lib/rounds";

/**
 * Contest workspace chrome: a wide, calm three-column layout
 * (problem nav | statement | submit + facts rail) at up to 1600px.
 * Readability first: quiet rails, few borders, accent only for state.
 * The solve room and the organizer preview render through the same
 * components, so what the admin sees is exactly the solver workspace.
 */

export type ProblemStatus = "accepted" | "wrong" | null | undefined;

/** One quiet status language: a small icon and a word, colour only as a hint. */
export function statusMeta(status: ProblemStatus) {
  if (status === "accepted")
    return { icon: "✓", label: "Solved", chip: "text-emerald-300/90", text: "text-emerald-300/90", bar: "bg-emerald-400/70" };
  if (status === "wrong")
    return { icon: "!", label: "Tried", chip: "text-amber-200/90", text: "text-amber-200/90", bar: "bg-amber-400/70" };
  return { icon: "○", label: "Not tried", chip: "text-fog/70", text: "text-fog/70", bar: "bg-white/20" };
}

export function StatusBadge({ status, className = "" }: { status: ProblemStatus; className?: string }) {
  const meta = statusMeta(status);
  return (
    <span className={`inline-flex items-center gap-1 text-[12px] ${meta.text} ${className}`}>
      <span aria-hidden>{meta.icon}</span>
      {meta.label}
    </span>
  );
}

function clockTone(remainingMs: number, live: boolean): string {
  if (!live) return "text-snow/85";
  if (remainingMs <= 60 * 60_000) return "text-rose-300";
  if (remainingMs <= 6 * 60 * 60_000) return "text-amber-300";
  return "text-snow/85";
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
    "rounded-sm px-2.5 py-1.5 text-sm text-fog transition hover:text-snow focus-visible:outline-2 focus-visible:outline-machine";
  const active = "text-snow underline decoration-machine/60 underline-offset-8";

  return (
    <header className="sticky top-14 z-30 -mx-3 border-b border-white/[0.07] bg-ink/95 px-3 backdrop-blur-md sm:-mx-5 sm:px-5 xl:-mx-6 xl:px-6">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 py-3.5">
        <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-3 gap-y-0.5">
          <h1 className="min-w-0 truncate text-lg font-semibold leading-tight text-snow sm:text-xl">
            {round.title}
          </h1>
          <span className="text-[13px] text-fog">
            {live ? "Live" : adminPreview ? "Organizer preview" : PHASE_LABELS[round.phase]}
            {" · "}
            {round.ai_allowed ? "AI tools allowed" : "No AI tools"}
          </span>
        </div>
        {clock && (
          <p role="timer" aria-label={`${clock.label} ${clock.value}`} className="flex items-baseline gap-2 text-right">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-fog">{clock.label}</span>
            <span className={`font-mono text-base font-medium tabular-nums ${clock.tone} ${clock.urgent ? "motion-safe:animate-pulse" : ""}`}>
              {clock.value}
            </span>
          </p>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-x-1 gap-y-0.5 pb-2">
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
            <Link href={adminRoundPath(round.id)} className={link}>
              Organizer console
            </Link>
          )}
        </nav>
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
    <div className="grid items-start gap-8 pt-8 xl:grid-cols-[216px_minmax(0,880px)_288px] xl:justify-center xl:gap-10">
      <div className="hidden xl:sticky xl:top-40 xl:block xl:max-h-[calc(100dvh-11rem)] xl:overflow-y-auto contest-scroll pr-1">
        {nav}
      </div>
      <div className="min-w-0">{main}</div>
      <aside className="min-w-0 space-y-8 xl:sticky xl:top-40 xl:max-h-[calc(100dvh-11rem)] xl:overflow-y-auto contest-scroll xl:pb-4 xl:pr-1">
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
    <section className={className}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-medium text-snow/85">{title}</h2>
        {action}
      </div>
      <div className="pt-3">{children}</div>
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
  return (
    <nav aria-label="Problems">
      <p className="px-2 text-sm font-medium text-snow/85">Problems</p>
      <ul className="mt-3 space-y-1">
        {problems.map((p) => {
          const active = p.letter === selected;
          const verdict = verdicts?.[p.problem_id];
          const meta = statusMeta(verdict);
          return (
            <li key={p.problem_id}>
              <button
                type="button"
                onClick={() => onSelect(p.letter)}
                aria-current={active ? "true" : undefined}
                aria-label={`Problem ${p.letter}: ${p.title}, ${meta.label}`}
                className={`flex w-full items-start gap-3 rounded-md px-2.5 py-2.5 text-left transition hover:bg-white/[0.03] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-machine ${
                  active ? "bg-white/[0.045]" : ""
                }`}
              >
                <span aria-hidden className={`w-5 shrink-0 pt-px font-mono text-sm font-semibold ${active ? "text-machine" : "text-fog"}`}>
                  {p.letter}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block text-sm leading-snug ${active ? "font-medium text-snow" : "text-snow/80"}`}>
                    {p.title}
                  </span>
                  <span className="mt-1 block text-[12px] tabular-nums text-fog">
                    {p.points !== null ? `${p.points.toLocaleString()} pts` : ""}
                    {verdict ? ` · ${meta.icon} ${meta.label}` : ""}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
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
      <dl className="space-y-2.5 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-3">
            <dt className="shrink-0 text-fog">{k}</dt>
            <dd className="text-right text-snow">{v}</dd>
          </div>
        ))}
      </dl>
      {round.ai_allowed && (
        <details className="group mt-5 text-sm leading-6 text-fog"><summary className="cursor-pointer list-none text-snow/85 marker:hidden hover:text-snow focus-visible:outline-2 focus-visible:outline-machine">Scoring &amp; AI baseline <span aria-hidden className="text-fog group-open:hidden">+</span><span aria-hidden className="hidden text-fog group-open:inline">−</span></summary><div className="mt-3 space-y-3">
          {round.id === 2 ? (
            <div>
              <p className="flex items-baseline justify-between gap-2">
                <span className="font-medium text-snow">AI baseline</span>
                <span className="font-mono text-[12px] tabular-nums text-fog">6,257 / 7,500 · 83%</span>
              </p>
              <div
                role="img"
                aria-label="AI-only baseline scored 6,257 of 7,500 task points, 83 percent. Published honestly; not AI-proof."
                className="relative mt-2 h-1 overflow-hidden rounded-full bg-white/[0.08]"
              >
                <div className="h-full rounded-full bg-snow/55" style={{ width: "83.4%" }} />
              </div>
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
            <span className="font-medium text-snow">Decision log</span> required for top-10 eligibility —
            declare the models and tools you used.
          </p>
          </div>
        </details>
      )}
      <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <Link href={standingsPath(round.id)} className="text-fog underline-offset-4 hover:text-snow hover:underline">
          Full standings
        </Link>
        <Link href="/rules/" className="text-fog underline-offset-4 hover:text-snow hover:underline">
          Arena rules
        </Link>
        <Link href="/manifesto/" className="text-fog underline-offset-4 hover:text-snow hover:underline">
          Manifesto
        </Link>
      </p>
    </RailPanel>
  );
}
