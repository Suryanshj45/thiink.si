import Link from "next/link";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const steps = [
  {
    title: "Train judgment first",
    body: "Round 1 trains judgment first: counterexamples, evals, verifier gaming, spec audits — scored on tasks, decision log and live defence.",
  },
  {
    title: "Solve with AI, log decisions",
    body: "Five tasks over 48 hours. Use AI openly — companies expect it — and show your judgment in a decision log.",
  },
  {
    title: "Defend it live",
    body: "Top finishers explain and adapt live: interview practice, and part of the score. Then the editorial teaches every concept.",
  },
];

export function ArenaPromo() {
  return (
    <Section
      id="arena"
      index="01"
      label="The Arena · Community training ground"
      title={
        <>
          Round 1: <em className="text-human">Foundations of Judgment.</em>
        </>
      }
      intro="Our research needs a community that can think in ML and core mathematics — the Arena builds it. Round 1 is the training opener before the ML ladder: counterexamples, eval design, verifier gaming, spec audit and failure classification. Registration opens 7 January 2027; solving runs 9–11 January. From ML-1 we climb probability to transformers."
    >
      <Reveal>
        <div className="card overflow-hidden">
          <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="p-7 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-fog">
                Training opener · AI allowed · Free
              </p>
              <h3 className="display-2 mt-4">
                Can you check the machine — and explain what it missed?
              </h3>
              <p className="mt-4 max-w-xl leading-relaxed text-fog">
                Scoring is tasks (7,500) + decision log (1,000) + live defence (1,000). Provisional
                standings in-platform; final standings published with an editorial after checking.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/signup/?next=%2Farena%2F"
                  className="btn btn-primary min-h-12 px-6"
                >
                  Create account
                </Link>
                <Link
                  href="/arena/"
                  className="btn btn-secondary min-h-12 px-6"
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
