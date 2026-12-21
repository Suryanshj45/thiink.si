import type { Metadata } from "next";
import Link from "next/link";
import { ArenaShell } from "@/components/arena/ArenaShell";
import { primaryLinkClass, secondaryLinkClass } from "@/components/arena/form";
import { ArenaHome } from "./ArenaHome";

export const metadata: Metadata = {
  title: "Arena",
  description:
    "thiink.si Arena: research-style rounds training human judgment, scored against a published AI-only baseline. Round 1: Break the AI, registration 7 January 2027, solving 9–11 January 2027.",
};

const TASKS = [
  ["A. Counterexample", "500", "Break a refund agent's invariants with a token sequence."],
  ["B. Eval case design", "1,000", "Pick the cases that expose real AI failures."],
  ["C. Verifier gaming", "1,500", "Pass the published verifier, break its intent."],
  ["D. Spec audit", "2,000", "Find the lying clauses in a 32-clause spec."],
  ["E. Failure classification", "2,500", "Label AI failure transcripts, controls included."],
] as const;

const FAQ = [
  ["Is AI allowed?", "Yes — Round 1 is AI-allowed. Declare the models and tools you used in your decision log. The skill being trained is human judgment with AI."],
  ["What is the AI baseline?", "6,257 / 7,500 (83%): median of 3 blind tries per task, statements only, tools and code allowed, one model family. Published before solving opens. We do not claim the problems are AI-proof."],
  ["How much time does it take?", "About four hours of focused work inside the 48-hour window, plus a decision log."],
  ["How is it scored?", "Tasks 7,500 offline + decision log 1,000 (required for top-10 eligibility) + live defence 1,000 for the top 10. In-platform verdicts are provisional."],
  ["Is there a prize or a job at the end?", "No cash prize and no job promise. Recognition, a per-task profile and editorial credit — and an honest measure of where you stand against the machine."],
] as const;

/**
 * Static Round 1 block: server-rendered so the key facts, tasks and FAQ are
 * visible and indexable before any client data loads. ArenaHome below adds
 * live round state.
 */
function StaticRoundOne() {
  return (
    <section aria-labelledby="static-round1-heading" className="space-y-10 pb-16">
      <header className="max-w-3xl space-y-4">
        <p className="eyebrow">thiink.si Arena · Round 1 · Calibration round</p>
        <h1 id="static-round1-heading" className="display-1 text-snow">
          Break the AI
        </h1>
        <p className="lead max-w-2xl">
          Registration opens <strong className="text-snow">Thursday 7 January 2027</strong>. Solving runs{" "}
          <strong className="text-snow">Saturday 9 January 10:00 IST → Monday 11 January 10:00 IST</strong>.
          AI tools allowed. Published AI-only baseline: <strong className="text-snow">6,257 / 7,500 (83%)</strong>.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link href="/signup/?next=%2Farena%2F" className={primaryLinkClass}>
            Create account for Round 1
          </Link>
          <Link href="/manifesto/" className={secondaryLinkClass}>
            Why this round exists
          </Link>
          <Link href="/rules/" className={secondaryLinkClass}>
            Arena rules
          </Link>
        </div>
      </header>

      <div className="grid gap-10 lg:grid-cols-2">
        <section aria-labelledby="tasks-heading">
          <h2 id="tasks-heading" className="text-2xl font-semibold tracking-tight text-snow">Five tasks</h2>
          <ul className="mt-4 divide-y divide-white/8 border-t border-white/10">
            {TASKS.map(([title, points, text]) => (
              <li key={title} className="flex items-baseline justify-between gap-4 py-3">
                <div>
                  <p className="font-medium text-snow">{title}</p>
                  <p className="mt-0.5 text-sm text-fog">{text}</p>
                </div>
                <span className="shrink-0 font-mono text-sm text-fog">{points}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-fog">Plus decision log 1,000 and live defence 1,000 — 9,500 total.</p>
        </section>

        <section aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-2xl font-semibold tracking-tight text-snow">Questions</h2>
          <dl className="mt-4 space-y-5">
            {FAQ.map(([q, a]) => (
              <div key={q}>
                <dt className="font-medium text-snow">{q}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-fog">{a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </section>
  );
}

export default function ArenaPage() {
  return (
    <ArenaShell width="wide">
      <StaticRoundOne />
      <ArenaHome />
    </ArenaShell>
  );
}
