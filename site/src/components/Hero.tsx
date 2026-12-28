import Link from "next/link";
import { HeroObject } from "./landing/HeroObject";

const proof = [
  { value: "83%", label: "AI-only baseline on Round 1, published before you start (6,257 / 7,500)" },
  { value: "48 hours", label: "Solve window, AI allowed and declared, decision log scored" },
  { value: "L0–L9", label: "ML + core maths ladder, probability and proof to transformers and evals" },
];

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      {/* The Euler aperture: a huge mathematical object bleeding off
          the right edge, like a lens the copy is spoken in front of.
          Canvas depth, pointer parallax, scroll turn — see HeroObject. */}
      <div className="pointer-events-none absolute -right-[62%] top-[0%] aspect-square w-[min(105svh,150vw)] opacity-50 sm:-right-[34%] sm:opacity-65 lg:-right-[13%] lg:top-1/2 lg:w-[min(122svh,72vw)] lg:-translate-y-1/2 lg:opacity-100" aria-hidden="true">
        <HeroObject className="h-full w-full will-change-transform" />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,var(--color-ink)_18%,rgb(10_11_14/0.72)_46%,transparent_78%)] lg:bg-[linear-gradient(90deg,var(--color-ink)_26%,rgb(10_11_14/0.55)_52%,transparent_80%)]"
        aria-hidden="true"
      />
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />

      <div className="landing-edge relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-center pb-12 pt-10 sm:pt-14">
        <div className="max-w-3xl">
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

            <h1 className="display-hero mt-7">
              Critical thinking
              <br />
              <em className="text-duo pr-[0.12em]">for the superintelligence era.</em>
            </h1>

            <p className="lead-lg mt-6 max-w-2xl text-fog">
              thiink.si is a research company working on the problems of the superintelligence
              era. The Arena is how we build the community for that work — college students
              mastering machine learning and the core mathematics beneath it through
              realistic company interview decisions, each taught in detail by its editorial.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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

        </div>

        <p className="pointer-events-none absolute bottom-[20rem] right-[5%] hidden text-right lg:block" aria-hidden="true">
          <span className="block font-serif text-3xl text-snow/90">
            P(human <span className="text-faint">|</span> machine) = ?
          </span>
          <span className="mt-2 block text-sm text-faint">
            One i is you. One i is the machine. Move — it turns.
          </span>
        </p>

        <dl className="relative mt-12 grid max-w-5xl border-t border-white/10 sm:grid-cols-3">
          {proof.map((item) => (
            <div key={item.value} className="border-b border-white/10 py-5 pr-8 sm:border-b-0">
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
