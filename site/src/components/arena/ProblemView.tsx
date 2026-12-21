import type { ReactNode } from "react";
import { ProblemImage } from "./ProblemImage";
import { ProblemStatement } from "./ProblemStatement";
import { fieldLabel, plural, type SolveProblem } from "@/lib/rounds";

/**
 * One problem, contest-page style: centred letter + title, a quiet meta line
 * (points · field · solved), a rule, then the statement at reading width.
 * The submission panel is passed in as children so solve room and admin
 * preview render the identical page.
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
    <article id={`problem-${problem.letter}`} className="scroll-mt-28">
      <header className="text-center">
        <h3 className="font-serif text-3xl leading-tight text-snow sm:text-4xl">
          <span className="text-machine">{problem.letter}.</span> {problem.title}
        </h3>
        <p className="mt-3 font-mono text-xs text-fog">
          {problem.points !== null && <span className="text-human">{problem.points} points</span>}
          {problem.points !== null && "  ·  "}
          {fieldLabel(problem.field_tag)}
          {"  ·  "}
          {plural(problem.solved_count, "human")} solved
          {status === "accepted" && <span className="text-emerald-300">{"  ·  "}solved by you</span>}
          {status === "wrong" && <span className="text-rose-300">{"  ·  "}tried</span>}
        </p>
      </header>

      <div className="mx-auto mt-8 max-w-[74ch]">
        <ProblemStatement statement={problem.statement} title={problem.title} />
        <ProblemImage path={problem.image_path} alt={problem.image_alt} />
        {children}
      </div>
    </article>
  );
}

/** A–E problem switcher: letter tabs with points, like a contest problem set. */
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
    <nav aria-label="Problems" className="flex gap-1 overflow-x-auto border-b border-white/10">
      {problems.map((p) => {
        const active = p.letter === selected;
        const verdict = verdicts?.[p.problem_id];
        return (
          <button
            key={p.problem_id}
            type="button"
            onClick={() => onSelect(p.letter)}
            aria-current={active ? "true" : undefined}
            className={`-mb-px flex shrink-0 items-baseline gap-2 border-b-2 px-4 py-2.5 font-mono text-sm transition ${
              active
                ? "border-machine text-snow"
                : "border-transparent text-fog hover:border-white/25 hover:text-snow"
            }`}
          >
            <span className={active ? "text-machine" : undefined}>{p.letter}</span>
            {p.points !== null && <span className="text-[11px] text-fog">{p.points}</span>}
            {verdict === "accepted" && <span aria-label="solved" className="text-emerald-300">✓</span>}
            {verdict === "wrong" && <span aria-label="tried" className="text-rose-300">✗</span>}
          </button>
        );
      })}
    </nav>
  );
}
