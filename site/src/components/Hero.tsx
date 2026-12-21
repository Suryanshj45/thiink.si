import Link from "next/link";
import { NeuralField } from "./NeuralField";

const proof = [
  { value: "L0–L9", label: "ML curriculum: probability and linear algebra to transformers, evals and research" },
  { value: "Rated rounds", label: "A–E creative problems, teaching editorial, upsolve queue and topic mastery" },
  { value: "83%", label: "Published AI baseline on the Round 1 calibration opener (6,257 / 7,500)" },
];

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(55%_45%_at_28%_42%,rgb(255_181_71/0.13),transparent_70%),radial-gradient(55%_45%_at_72%_58%,rgb(94_231_255/0.11),transparent_70%)]" />
        <div className="grid-lines absolute inset-0 opacity-60" />
        <NeuralField className="absolute inset-0 size-full [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_78%)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent to-ink" />
      </div>

      <div className="shell pb-20 pt-16 sm:pb-24 sm:pt-24">
        <Link
          href="/arena/"
          className="group inline-flex min-h-11 items-center gap-2.5 rounded-lg border border-white/15 bg-ink/60 px-3 py-2 font-mono text-xs text-fog transition hover:border-white/30 hover:text-snow"
        >
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inset-0 animate-pulse-dot rounded-full bg-human-2" />
          </span>
          Round 1: Break the AI · 9–11 Jan 2027
          <span aria-hidden="true" className="transition group-hover:translate-x-0.5">
            →
          </span>
        </Link>

        <h1 className="display-1 mt-8 max-w-4xl">
          Codeforces
          <br />
          <em className="text-duo pr-[0.12em]">for ML.</em>
        </h1>

        <p className="lead mt-7 max-w-2xl">
          Learn machine learning the contest way — basics to advanced through rated, creative
          problems that teach concepts, built to crack ML roles at product companies, AI labs and
          startups. Editorial after every round. Rating and topic mastery that show exactly where
          you stand, including against a published AI baseline.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/signup/?next=%2Farena%2F"
            className="btn btn-primary min-h-12 px-7"
          >
            Create account for Round 1
          </Link>
          <Link
            href="/#curriculum"
            className="btn btn-secondary min-h-12 px-7"
          >
            See the curriculum
          </Link>
        </div>
        <p className="mt-4 font-mono text-xs tracking-wide text-white/50">
          Registration opens 7 Jan · Solve 9 Jan 10:00 IST → 11 Jan 10:00 IST · Free
        </p>

        <dl className="mt-16 grid border-t border-white/10 sm:grid-cols-3">
          {proof.map((item) => (
            <div key={item.value} className="border-b border-white/10 py-6 pr-6 sm:border-b-0">
              <dt className="sr-only">{item.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight text-snow">{item.value}</dd>
              <dd className="mt-2 text-sm leading-relaxed text-fog">{item.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
