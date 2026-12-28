import Link from "next/link";
import { Reveal } from "../Reveal";

const faculties = [
  {
    title: "Judgment",
    body: "Choosing what to build, what to measure and what to refuse — when the model will happily do any of it.",
  },
  {
    title: "Mathematics",
    body: "Probability, statistics, proof, real analysis, abstract algebra. The structure under ML, learned by using it.",
  },
  {
    title: "Verification",
    body: "Catching the plausible-but-wrong answer. Designing the test the machine cannot talk its way past.",
  },
];

export function QuestionBeat() {
  return (
    <section id="question" className="scroll-mt-20 py-24 sm:py-36">
      <div className="landing-edge">
        <Reveal>
          <p className="eyebrow">The second problem</p>
          <h2 className="display-section mt-6 max-w-5xl">
            Machines are learning to reason.{" "}
            <span className="text-fog">What happens to human intelligence?</span>
          </h2>
          <p className="lead-lg mt-8 max-w-3xl text-fog">
            Building superintelligence is one problem. Growing the human faculty to judge,
            verify and direct it is another — and nobody owns it. That is the research
            thiink.si exists to do. The Arena is where the community for that work forms,
            one hard, interesting problem at a time.
          </p>
        </Reveal>
        <div className="mt-16 grid gap-0 border-t border-white/10 md:grid-cols-3">
          {faculties.map((f, i) => (
            <Reveal key={f.title} delay={i * 120} className="border-b border-white/10 md:border-b-0">
              <article className="py-8 pr-8 md:border-l md:border-white/10 md:pl-8 md:first:border-l-0 md:first:pl-0">
                <h3 className="font-serif text-4xl text-snow">{f.title}</h3>
                <p className="mt-3 max-w-sm leading-relaxed text-fog">{f.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const scoring = [
  ["Tasks A–E", "7,500", "Counterexamples, eval design, verifier gaming, spec audit, failure classification."],
  ["Decision log", "1,000", "What you tried, what the AI got wrong, why you chose what you chose."],
  ["Live defence", "1,000", "Top finishers explain and adapt live. Interview practice, and part of the score."],
] as const;

export function BaselineBeat() {
  return (
    <section id="baseline" className="scroll-mt-20 py-24 sm:py-36">
      <div className="landing-edge">
        <Reveal>
          <p className="eyebrow">Round 1 · Break the AI · Calibration opener</p>
          <div className="mt-8 flex flex-wrap items-baseline gap-x-6">
            <span className="display-loud depth-number parallax-rise inline-block text-snow">6,257</span>
            <span className="font-serif text-4xl text-faint sm:text-6xl">/ 7,500</span>
          </div>
          <h2 className="display-section mt-6 max-w-4xl">
            The machine&rsquo;s score. <span className="text-fog">Published before you start.</span>
          </h2>
          <p className="lead-lg mt-8 max-w-3xl text-fog">
            We ran a hardened AI-only baseline against Round 1 and it scored 83%. We publish
            that number instead of pretending the problems are AI-proof. Your job is to match
            the machine — then explain what it missed.
          </p>
        </Reveal>

        <Reveal>
          <ol className="mt-16 border-t border-white/10">
            {scoring.map(([title, points, body]) => (
              <li
                key={title}
                className="grid gap-2 border-b border-white/10 py-7 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8"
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
    <section id="honesty" className="scroll-mt-20 py-24 sm:py-36">
      <div className="landing-edge">
        <Reveal>
          <p className="eyebrow">Why trust the score</p>
          <h2 className="display-section mt-6 max-w-4xl">
            No AI-proof claims. <span className="text-fog">No job guarantees.</span>
          </h2>
        </Reveal>
        <Reveal>
          <dl className="mt-14 border-t border-white/10">
            {honesty.map(([term, body]) => (
              <div key={term} className="grid gap-2 border-b border-white/10 py-7 md:grid-cols-[16rem_1fr] md:gap-10">
                <dt className="font-serif text-3xl text-snow">{term}</dt>
                <dd className="lead-lg max-w-3xl text-fog">{body}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
