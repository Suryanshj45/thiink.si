"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { statusMeta } from "./ContestWorkspace";
import { ProblemImage } from "./ProblemImage";
import { ProblemStatement } from "./ProblemStatement";
import { fieldLabel, plural, type SolveProblem } from "@/lib/rounds";

/**
 * One problem in the contest workspace: dense left-aligned header
 * (letter, title, points/field/solved meta), then the statement using the
 * full centre-column width. Submission UI lives in the right rail, passed
 * by the caller — solve room and organizer preview render identically.
 */
export function ProblemView({
  problem,
  status,
  children,
}: {
  problem: SolveProblem;
  status?: "accepted" | "wrong" | null;
  children?: ReactNode;
}) {
  const articleRef = useRef<HTMLElement>(null);

  // Statement tables, code blocks, row lists and display equations scroll
  // horizontally on narrow screens. Make each actually-scrollable region
  // keyboard-focusable and labelled so it can be scrolled without a
  // pointer and announced as a region. Regions that already carry a
  // tabindex (e.g. if ProblemStatement adds one) are left untouched.
  useEffect(() => {
    const article = articleRef.current;
    if (!article) return;
    let frame = 0;
    const enhance = () => {
      const regions = article.querySelectorAll<HTMLElement>(
        ".statement-math-display, pre, div.overflow-x-auto",
      );
      regions.forEach((el) => {
        if (el.dataset.statementScrollEnhanced !== "true" && el.hasAttribute("tabindex")) return;
        if (el.scrollWidth > el.clientWidth + 1) {
          el.dataset.statementScrollEnhanced = "true";
          el.tabIndex = 0;
          el.setAttribute("role", "region");
          el.setAttribute(
            "aria-label",
            el.classList.contains("statement-math-display")
              ? "Equation, scroll horizontally"
              : el.tagName === "PRE"
                ? "Code block, scroll horizontally"
                : el.querySelector("table")
                  ? "Table, scroll horizontally"
                  : "Data rows, scroll horizontally",
          );
          el.classList.add("contest-scroll");
        } else if (el.dataset.statementScrollEnhanced === "true") {
          // No longer scrollable (e.g. rotated/widened): drop the tab stop.
          delete el.dataset.statementScrollEnhanced;
          el.removeAttribute("tabindex");
          el.removeAttribute("role");
          el.removeAttribute("aria-label");
        }
      });
    };
    enhance();
    const onResize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(enhance);
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
    };
  }, [problem.problem_id, problem.statement]);

  return (
    <article ref={articleRef} id={`problem-${problem.letter}`} className="scroll-mt-36">
      <header>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span aria-hidden className="font-mono text-lg font-semibold text-machine">{problem.letter}.</span>
          {/* tabIndex -1: keyboard problem switching moves focus here, so
              the new problem is announced and scrolled to its start. */}
          <h2
            id={`problem-${problem.letter}-heading`}
            tabIndex={-1}
            className="min-w-0 flex-1 text-2xl font-semibold leading-tight text-snow sm:text-[28px]"
          >
            <span className="sr-only">Problem {problem.letter}: </span>
            {problem.title}
            {status !== undefined && <span className="sr-only">, {statusMeta(status).label}</span>}
          </h2>
          {problem.points !== null && (
            <span className="text-sm tabular-nums text-fog">{problem.points.toLocaleString()} pts</span>
          )}
        </div>
        <p className="mt-2.5 text-sm leading-6 text-fog">
          {fieldLabel(problem.field_tag)} · {plural(problem.solved_count, "human")} solved
          {status ? ` · ${statusMeta(status).icon} ${statusMeta(status).label}` : ""}
          {status === "wrong" ? " · last submission counts" : ""}
        </p>
      </header>

      <div className="pt-7">
        <ProblemStatement statement={problem.statement} title={problem.title} />
        <ProblemImage path={problem.image_path} alt={problem.image_alt} />
        {children}
      </div>
    </article>
  );
}

/** Mobile / tablet problem switcher (desktop uses the left problem nav). */
export function ProblemTabs({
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
  const navRef = useRef<HTMLElement>(null);

  // Keep the selected tab visible in the strip when selection changes by
  // keyboard, hash or nav — without scrolling the page itself.
  useEffect(() => {
    // Scroll only the strip itself; scrollIntoView could move the page.
    const nav = navRef.current;
    const active = nav?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!nav || !active) return;
    const left = active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
    nav.scrollTo({ left: Math.max(0, left) });
  }, [selected]);

  return (
    <nav
      ref={navRef}
      aria-label="Problems"
      className="flex gap-1 overflow-x-auto contest-scroll xl:hidden"
    >
      {problems.map((p) => {
        const active = p.letter === selected;
        const verdict = verdicts?.[p.problem_id];
        const meta = statusMeta(verdict);
        return (
          <button
            key={p.problem_id}
            type="button"
            onClick={() => onSelect(p.letter)}
            aria-current={active ? "true" : undefined}
            aria-keyshortcuts={p.letter}
            aria-label={`Problem ${p.letter}: ${p.title}${p.points !== null ? `, ${p.points.toLocaleString()} points` : ""}, ${meta.label}`}
            className={`problem-tab flex min-h-12 shrink-0 items-center gap-2 border-b-2 px-4 font-mono text-sm transition focus-visible:-outline-offset-2 ${
              active
                ? "border-machine text-snow"
                : "border-transparent text-fog hover:border-white/25 hover:text-snow"
            }`}
          >
            <span aria-hidden className={active ? "font-semibold text-machine" : undefined}>{p.letter}</span>
            {p.points !== null && <span aria-hidden className="text-xs text-fog">{p.points}</span>}
            {verdict && <span aria-hidden className={meta.text}>{meta.icon}</span>}
          </button>
        );
      })}
    </nav>
  );
}
