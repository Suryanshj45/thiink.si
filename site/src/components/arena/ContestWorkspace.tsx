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
    return { icon: "✓", label: "Solved", chip: "text-success", text: "text-success", bar: "bg-success" };
  if (status === "wrong")
    return { icon: "!", label: "Tried", chip: "text-human", text: "text-human", bar: "bg-human" };
  return { icon: "○", label: "Not tried", chip: "text-mist", text: "text-mist", bar: "bg-white/20" };
}

export function StatusBadge({ status, className = "" }: { status: ProblemStatus; className?: string }) {
  const meta = statusMeta(status);
  return (
    <span className={`inline-flex items-center gap-1 text-xs ${meta.text} ${className}`}>
      <span aria-hidden>{meta.icon}</span>
      {meta.label}
    </span>
  );
}

function clockTone(remainingMs: number, live: boolean): string {
  if (!live) return "text-snow/85";
  if (remainingMs <= 60 * 60_000) return "text-danger";
  if (remainingMs <= 6 * 60 * 60_000) return "text-human";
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
    <header className="contest-header sticky top-14 z-30 -mx-3 border-b border-white/[0.07] px-3 sm:-mx-5 sm:px-5 xl:-mx-6 xl:px-6">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 py-3.5">
        <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-3 gap-y-0.5">
          <h1 className="min-w-0 truncate text-lg font-semibold leading-tight text-snow sm:text-xl">
            {round.title}
          </h1>
          <span className={`chip ${live ? "chip-live" : adminPreview ? "chip-human" : ""}`}>
            {live && <span aria-hidden="true" className="chip-dot animate-pulse-dot" />}
            {live ? "Live" : adminPreview ? "Organizer preview" : PHASE_LABELS[round.phase]}
          </span>
          <span className="text-[13px] text-fog">{round.ai_allowed ? "AI tools allowed" : "No AI tools"}</span>
        </div>
        {clock && (
          <p role="timer" aria-label={`${clock.label} ${clock.value}`} className="flex items-baseline gap-2 text-right">
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-fog">{clock.label}</span>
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
      {/* Flex column (not space-y) so a rail child that becomes a fixed
          mobile dock leaves no stray top margin on the next panel. */}
      <aside className="flex min-w-0 flex-col gap-8 xl:sticky xl:top-40 xl:max-h-[calc(100dvh-11rem)] xl:overflow-y-auto contest-scroll xl:pb-4 xl:pr-1">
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
                aria-keyshortcuts={p.letter}
                aria-label={`Problem ${p.letter}: ${p.title}, ${meta.label}`}
                className={`problem-nav-item flex w-full items-start gap-3 rounded-md px-2.5 py-2.5 text-left transition hover:bg-white/[0.03] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-machine ${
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
                  <span className="mt-1 block text-xs tabular-nums text-fog">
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

/**
 * True when the keystroke belongs to the focused control or region, not to
 * problem switching: form fields, editable text, buttons/links/summaries
 * (arrows and letters have native meanings there), open dialogs, and
 * statement regions the reader may be scrolling or selecting in
 * (tables, code, maths, any actually-scrollable ancestor).
 */
function keyBelongsToFocus(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (
    target.closest(
      [
        "input",
        "textarea",
        "select",
        "button",
        "a[href]",
        "summary",
        "details",
        "dialog",
        '[role="dialog"]',
        '[aria-modal="true"]',
        '[contenteditable]:not([contenteditable="false"])',
        '[role="textbox"]',
        '[role="combobox"]',
        '[role="listbox"]',
        '[role="menu"]',
        '[role="slider"]',
        '[role="spinbutton"]',
        "pre",
        "code",
        "table",
        ".statement-math",
        ".statement-math-display",
        ".katex",
      ].join(","),
    )
  ) {
    return true;
  }
  // Any scrollable ancestor (statement table/row wrappers, rails, tab
  // strips…) keeps its arrow keys. The page scroller itself does not count.
  for (let el: HTMLElement | null = target; el && el !== document.body; el = el.parentElement) {
    const style = getComputedStyle(el);
    const scrollsX =
      (style.overflowX === "auto" || style.overflowX === "scroll") && el.scrollWidth > el.clientWidth + 1;
    const scrollsY =
      (style.overflowY === "auto" || style.overflowY === "scroll") && el.scrollHeight > el.clientHeight + 1;
    if (scrollsX || scrollsY) return true;
  }
  return false;
}

/** Move keyboard focus (and the viewport) to the newly selected problem. */
function focusProblemHeading(letter: string, attempt = 0) {
  const heading = document.getElementById(`problem-${letter}-heading`);
  if (heading) {
    // Focusing the heading announces "Problem B: <title>, <status>" and
    // scrolls the new statement to its start (article has scroll-mt).
    heading.focus();
    return;
  }
  // React may not have committed the switch yet; retry briefly.
  if (attempt < 5) window.setTimeout(() => focusProblemHeading(letter, attempt + 1), 30);
}

/**
 * A–E / arrow-key problem switching. Never hijacks keys from controls,
 * dialogs or scrollable statement regions (see keyBelongsToFocus), never
 * fires with modifiers or key repeat, and moves focus to the new problem
 * heading so keyboard and screen-reader users land on the new statement.
 * Pointer selection (nav/tabs) does not use this hook, so click focus
 * stays on the control that was clicked.
 */
export function useProblemKeys(
  problems: SolveProblem[],
  selected: string,
  onSelect: (letter: string) => void,
) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.isComposing || e.repeat) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (keyBelongsToFocus(e.target)) return;
      const index = problems.findIndex((p) => p.letter === selected);
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        // Shift+arrow is selection/scroll, not switching; a live text
        // selection collapses natively instead of jumping problems.
        if (e.shiftKey) return;
        const selection = window.getSelection();
        if (selection && !selection.isCollapsed) return;
        const next = problems[index + (e.key === "ArrowRight" ? 1 : -1)];
        if (next) {
          e.preventDefault();
          onSelect(next.letter);
          focusProblemHeading(next.letter);
        }
        return;
      }
      const letter = e.key.toUpperCase();
      if (/^[A-Z]$/.test(letter) && letter !== selected && problems.some((p) => p.letter === letter)) {
        onSelect(letter);
        focusProblemHeading(letter);
      }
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
                <span className="font-mono text-xs tabular-nums text-fog">6,257 / 7,500 · 83%</span>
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
