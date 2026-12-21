import type { ReactNode } from "react";
import { StatusBadge, statusMeta } from "./ContestWorkspace";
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
  return (
    <article id={`problem-${problem.letter}`} className="scroll-mt-36">
      <header className="border-b border-white/10 pb-3">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span aria-hidden className={`grid size-8 shrink-0 translate-y-1 place-items-center rounded-sm font-mono text-base font-semibold ring-1 ring-inset ${statusMeta(status).chip}`}>
            {problem.letter}
          </span>
          <h2 className="min-w-0 flex-1 text-xl font-semibold leading-tight text-snow sm:text-2xl">
            {problem.title}
          </h2>
          {problem.points !== null && (
            <span className="font-mono text-sm text-human">{problem.points.toLocaleString()} pts</span>
          )}
        </div>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-0.5 pl-11 font-mono text-[11px] uppercase tracking-wider text-fog">
          <span>{fieldLabel(problem.field_tag)}</span>
          <span>{plural(problem.solved_count, "human")} solved</span>
          <span>
            Answer: <span className="normal-case tracking-normal text-snow/80">{problem.answer_format}</span>
          </span>
          <StatusBadge status={status} />
          {status === "wrong" && <span className="normal-case tracking-normal">last submission counts</span>}
        </p>
      </header>

      <div className="pt-4">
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
  return (
    <nav aria-label="Problems" className="flex gap-1 overflow-x-auto border-b border-white/10 xl:hidden">
      {problems.map((p) => {
        const active = p.letter === selected;
        const verdict = verdicts?.[p.problem_id];
        return (
          <button
            key={p.problem_id}
            type="button"
            onClick={() => onSelect(p.letter)}
            aria-current={active ? "true" : undefined}
            className={`-mb-px flex min-h-11 shrink-0 items-center gap-2 border-b-2 px-3.5 font-mono text-sm transition ${
              active
                ? "border-machine bg-machine/[0.06] text-snow"
                : "border-transparent text-fog hover:border-white/25 hover:text-snow"
            }`}
          >
            <span className={active ? "font-semibold text-machine" : undefined}>{p.letter}</span>
            {p.points !== null && <span className="text-[11px] text-fog">{p.points}</span>}
            <span aria-hidden className={`grid size-5 place-items-center rounded-sm text-[11px] ring-1 ring-inset ${statusMeta(verdict).chip}`}>
              {statusMeta(verdict).icon}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
