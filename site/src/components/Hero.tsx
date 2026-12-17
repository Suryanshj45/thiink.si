import Link from "next/link";
import { NeuralField } from "./NeuralField";

const proof = [
  { value: "83%", label: "AI-only baseline on Round 1 tasks (6,257 / 7,500)" },
  { value: "5 tasks", label: "Counterexamples, eval design, verifier gaming, spec audit, failure calls" },
  { value: "48 hours", label: "AI allowed. Decision log required. Top finishers defend live." },
];

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-svh items-center overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(55%_45%_at_28%_42%,rgb(255_181_71/0.13),transparent_70%),radial-gradient(55%_45%_at_72%_58%,rgb(94_231_255/0.11),transparent_70%)]" />
        <div className="grid-lines absolute inset-0 opacity-60" />
        <NeuralField className="absolute inset-0 size-full [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_78%)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent to-ink" />
      </div>

      <div className="mx-auto w-full max-w-5xl px-6 pb-24 pt-36 text-center sm:pt-40">
        <Link
          href="/arena/"
          className="group inline-flex min-h-11 items-center gap-2.5 rounded-full border border-white/15 bg-ink/60 py-2 pl-3 pr-4 font-mono text-xs text-fog backdrop-blur-md transition hover:border-white/30 hover:text-snow"
        >
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inset-0 animate-pulse-dot rounded-full bg-human-2" />
          </span>
          Round 1: Break the AI · 9–11 Jan 2027
          <span aria-hidden="true" className="transition group-hover:translate-x-0.5">
            →
          </span>
        </Link>

        <h1 className="mt-8 font-serif text-[clamp(3.2rem,10vw,8rem)] leading-[0.94] tracking-[-0.02em] text-balance">
          Train the intelligence
          <br />
          <em className="text-duo pr-[0.12em]">AI can’t fake.</em>
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-fog text-pretty sm:text-xl">
          Codeforces trained us for problems machines couldn’t solve. AI solves most of those now.
          thiink.si Arena trains what’s next: research-style judgment, measured honestly against a
          published AI baseline.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/signup/?next=%2Farena%2F"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-snow px-7 py-3 font-medium text-ink transition hover:bg-white sm:w-auto"
          >
            Create account for Round 1
          </Link>
          <Link
            href="/manifesto/"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/20 bg-ink/40 px-7 py-3 font-medium text-snow backdrop-blur transition hover:border-white/40 sm:w-auto"
          >
            Read the manifesto
          </Link>
        </div>
        <p className="mt-4 font-mono text-xs tracking-wide text-white/50">
          Registration opens 7 Jan · Solve 9 Jan 10:00 IST → 11 Jan 10:00 IST · Free
        </p>

        <dl className="mx-auto mt-14 grid max-w-4xl gap-3 text-left sm:grid-cols-3">
          {proof.map((item) => (
            <div key={item.value} className="rounded-2xl border border-white/10 bg-ink/55 p-5 backdrop-blur-md">
              <dt className="sr-only">{item.label}</dt>
              <dd className="font-serif text-4xl leading-none text-snow">{item.value}</dd>
              <dd className="mt-2 text-sm leading-relaxed text-fog">{item.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
