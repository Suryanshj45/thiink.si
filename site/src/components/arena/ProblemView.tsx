import type { ReactNode } from "react";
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
  return (
    <article id={`problem-${problem.letter}`} className="scroll-mt-36">
      <header>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span aria-hidden className="font-mono text-lg font-semibold text-machine">{problem.letter}.</span>
          <h2 className="min-w-0 flex-1 text-2xl font-semibold leading-tight text-snow sm:text-[28px]">
            {problem.title}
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
  return (
    <nav aria-label="Problems" className="flex gap-1 overflow-x-auto xl:hidden">
      {problems.map((p) => {
        const active = p.letter === selected;
        const verdict = verdicts?.[p.problem_id];
        return (
          <button
            key={p.problem_id}
            type="button"
            onClick={() => onSelect(p.letter)}
            aria-current={active ? "true" : undefined}
            className={`flex min-h-12 shrink-0 items-center gap-2 border-b-2 px-4 font-mono text-sm transition ${
              active
                ? "border-machine text-snow"
                : "border-transparent text-fog hover:border-white/25 hover:text-snow"
            }`}
          >
            <span className={active ? "font-semibold text-machine" : undefined}>{p.letter}</span>
            {p.points !== null && <span className="text-[11px] text-fog">{p.points}</span>}
            {verdict && <span aria-hidden className={statusMeta(verdict).text}>{statusMeta(verdict).icon}</span>}
          </button>
        );
      })}
    </nav>
  );
}
