import Link from "next/link";

const proof = [
  { value: "83%", label: "AI-only baseline on Round 1, published before you start (6,257 / 7,500)" },
  { value: "48 hours", label: "Solve window, AI allowed and declared, decision log scored" },
  { value: "L0–L9", label: "ML + core maths ladder, probability and proof to transformers and evals" },
];

/** Twin-iota mark: one i is you, one i is the machine. */
function TwinIota() {
  return (
    <div className="flex items-end gap-5" aria-hidden="true">
      <span className="flex flex-col items-center gap-3">
        <span className="size-3.5 rounded-full bg-human" />
        <span className="h-36 w-3.5 rounded-full bg-human sm:h-44" />
      </span>
      <span className="flex flex-col items-center gap-3">
        <span className="size-3.5 rounded-full bg-machine" />
        <span className="h-36 w-3.5 rounded-full bg-machine sm:h-44" />
      </span>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(45%_40%_at_18%_32%,rgb(240_163_94/0.09),transparent_70%),radial-gradient(45%_40%_at_84%_58%,rgb(103_207_227/0.08),transparent_70%)]" />
        <div className="grid-lines absolute inset-0 opacity-30" />
      </div>

      <div className="landing-edge flex min-h-[calc(100svh-4.5rem)] flex-col justify-center pb-16 pt-14 sm:pt-20">
        <div className="grid items-center gap-14 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <Link
              href="/arena/"
              className="group inline-flex min-h-11 items-center gap-2.5 rounded-full border border-white/15 bg-ink/70 px-4 py-2 text-sm font-medium text-fog transition hover:border-white/30 hover:text-snow"
            >
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inset-0 animate-pulse-dot rounded-full bg-human-2" />
              </span>
              Round 1: Break the AI · 9–11 Jan 2027
              <span aria-hidden="true" className="transition group-hover:translate-x-0.5">
                →
              </span>
            </Link>

            <h1 className="display-hero mt-9">
              Critical thinking
              <br />
              <em className="text-duo pr-[0.12em]">for the superintelligence era.</em>
            </h1>

            <p className="lead-lg mt-8 max-w-2xl text-fog">
              thiink.si is a research company working on the problems of the superintelligence
              era. The Arena is how we build the community for that work — college students
              mastering machine learning and the core mathematics beneath it through
              realistic company interview decisions, each taught in detail by its editorial.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/signup/?next=%2Farena%2F" className="btn btn-primary min-h-13 px-8 text-base">
                Create account for Round 1
              </Link>
              <Link href="/#demo" className="btn btn-secondary min-h-13 px-8 text-base">
                See a round in action
              </Link>
            </div>
            <p className="mt-5 text-sm text-mist">
              Registration opens 7 Jan · Solve 9 Jan 10:00 IST → 11 Jan 10:00 IST · Free
            </p>
          </div>

          <div className="relative mx-auto hidden w-full max-w-md lg:block" aria-hidden="true">
            <div className="flex flex-col items-center gap-10 rounded-[2rem] border border-white/10 bg-ink-2/80 px-10 py-14">
              <TwinIota />
              <p className="font-serif text-4xl text-snow">
                P(human <span className="text-faint">|</span> machine) = ?
              </p>
              <p className="font-mono text-sm tracking-wide text-faint">
                e<sup className="text-human">iπ</sup> + 1 = 0
              </p>
            </div>
            <p className="mt-5 text-center text-sm text-faint">
              One i is you. One i is the machine.
            </p>
          </div>
        </div>

        <dl className="mt-20 grid border-t border-white/10 sm:grid-cols-3">
          {proof.map((item) => (
            <div key={item.value} className="border-b border-white/10 py-7 pr-8 sm:border-b-0">
              <dt className="sr-only">{item.label}</dt>
              <dd className="font-serif text-5xl leading-none text-snow">{item.value}</dd>
              <dd className="mt-3 max-w-xs text-sm leading-relaxed text-fog">{item.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
