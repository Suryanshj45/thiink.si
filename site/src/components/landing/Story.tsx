import Link from "next/link";
import { Reveal } from "../Reveal";
import { CountUp, SplitWords } from "./Motion";

const scoring = [
  ["Tasks A–E", "7,500", "Counterexamples, eval design, verifier gaming, spec audit, failure classification."],
  ["Decision log", "1,000", "What you tried, what the AI got wrong, why you chose what you chose."],
  ["Live defence", "1,000", "Top finishers explain and adapt live. Interview practice, and part of the score."],
] as const;

export function BaselineBeat() {
  return (
    <section id="baseline" className="scroll-mt-20 py-20 sm:py-28">
      <div className="landing-edge">
        <Reveal>
          <p className="eyebrow">Round 1 · Break the AI · Calibration opener</p>
          <div className="mt-8 flex flex-wrap items-baseline gap-x-6">
            <CountUp to={6257} className="display-loud depth-number inline-block text-snow" />
            <span className="font-serif text-4xl text-faint sm:text-6xl">/ 7,500</span>
          </div>
          <h2 className="display-section mt-6 max-w-4xl">
            <SplitWords parts={[{ text: "The machine’s score." }, { text: "Published before you start.", className: "text-fog" }]} />
          </h2>
          <div className="mt-10 h-1.5 max-w-3xl overflow-hidden rounded-full bg-white/10" aria-hidden="true">
            <div className="baseline-bar h-full w-[83%] rounded-full bg-duo" />
          </div>
          <p className="mt-3 font-mono text-xs tracking-wide text-faint">AI-ONLY BASELINE · 83% OF TASK POINTS</p>
          <p className="lead-lg mt-8 max-w-3xl text-fog">
            We ran a hardened AI-only baseline against Round 1 and it scored 83%. We publish
            that number instead of pretending the problems are AI-proof. Your job is to match
            the machine — then explain what it missed.
          </p>
        </Reveal>

        <Reveal>
          <ol className="mt-16 border-t border-white/10">
            {scoring.map(([title, points, body], i) => (
              <li
                key={title}
                className="grid gap-2 border-b border-white/10 py-7 transition hover:bg-white/[0.02] sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                <div>
                  <h3 className="text-xl font-medium text-snow">{title}</h3>
                  <p className="mt-1 max-w-2xl leading-relaxed text-fog">{body}</p>
                </div>
                <span className="font-serif text-4xl text-human">{points}</span>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href="/signup/?next=%2Farena%2F" className="btn btn-primary min-h-13 px-8 text-base">
              Create account
            </Link>
            <Link href="/arena/" className="btn btn-secondary min-h-13 px-8 text-base">
              See how rounds work
            </Link>
            <p className="text-sm text-mist sm:ml-4">
              Registration opens 7 January 2027 · Solve 9–11 January · Free
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const honesty: [string, string][] = [
  ["We publish", "The AI-only baseline, the scoring rubric and the editorial — before and after every round."],
  ["AI is allowed", "Openly, and declared. Companies expect it; pretending otherwise trains the wrong skill."],
  ["We never claim", "“AI-proof” problems, job guarantees, or that a rating predicts job performance. Not proven, not said."],
  ["You keep", "Your decision log, your upsolve queue and topic mastery that compounds round to round."],
];

export function Honesty() {
  return (
    <section id="honesty" className="scroll-mt-20 py-20 sm:py-28">
      <div className="landing-edge">
        <Reveal>
          <p className="eyebrow">Why trust the score</p>
          <h2 className="display-section mt-6 max-w-4xl">
            <SplitWords parts={[{ text: "No AI-proof claims." }, { text: "No job guarantees.", className: "text-fog" }]} />
          </h2>
        </Reveal>
        <dl className="honesty-rail mt-14" aria-label="Honesty commitments, scroll horizontally">
          {honesty.map(([term, body], i) => (
            <div key={term} className="honesty-card card">
              <p className="font-mono text-xs text-faint">0{i + 1} / 04</p>
              <dt className="mt-6 font-serif text-4xl leading-tight text-snow">{term}</dt>
              <dd className="lead-lg mt-5 text-fog">{body}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 font-mono text-xs tracking-wide text-faint" aria-hidden="true">SCROLL →</p>
      </div>
    </section>
  );
}
