import Link from "next/link";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const steps = [
  {
    title: "See the machine’s score",
    body: "We publish the AI-only baseline first: 6,257 of 7,500. No pretending the problems are AI-proof.",
  },
  {
    title: "Solve with AI, log decisions",
    body: "Five research-style tasks over 48 hours. Use AI openly, show your judgment in a decision log.",
  },
  {
    title: "Defend it live",
    body: "Top finishers explain and adapt their approach live. That defence is part of the score — and the skill.",
  },
];

export function ArenaPromo() {
  return (
    <Section
      id="arena"
      index="01"
      label="The Arena"
      title={
        <>
          Round 1: <em className="text-duo pr-[0.1em]">Break the AI.</em>
        </>
      }
      intro="A calibration round for human intelligence: counterexamples, eval design, verifier gaming, spec audit and failure classification. Registration opens 7 January 2027; solving runs 9–11 January."
    >
      <Reveal>
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-ink-2/80">
          <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="p-7 sm:p-10">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-fog">
                Calibration round · AI allowed · Free
              </p>
              <h3 className="mt-4 font-serif text-4xl leading-tight text-balance sm:text-5xl">
                Can you match the machine — and explain what it missed?
              </h3>
              <p className="mt-4 max-w-xl leading-relaxed text-fog">
                Scoring is tasks (7,500) + decision log (1,000) + live defence (1,000). Provisional
                standings in-platform; final standings published with an editorial after checking.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/signup/?next=%2Farena%2F"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-snow px-6 py-3 font-medium text-ink transition hover:bg-white"
                >
                  Create account
                </Link>
                <Link
                  href="/arena/"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/20 px-6 py-3 font-medium text-snow transition hover:border-white/40"
                >
                  See how rounds work
                </Link>
              </div>
            </div>
            <ol className="divide-y divide-white/8 border-t border-white/8 lg:border-l lg:border-t-0">
              {steps.map((step, i) => (
                <li key={step.title} className="flex gap-4 p-6 sm:p-7">
                  <span className="font-mono text-sm text-machine" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <div>
                    <h4 className="font-medium text-snow">{step.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-fog">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
