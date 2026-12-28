import Link from "next/link";
import { HeroObject } from "./landing/HeroObject";

/**
 * Hero v3 — radical subtraction. One statement, one object, one action.
 * Proof numbers live lower (baseline / demo / ladder); the hero keeps
 * only identity, the Round 1 date line and a scroll cue. On mobile the
 * object owns the top of the screen and the copy sits below it in a
 * clear zone — no text over the pillars.
 */
export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      {/* The Euler aperture: a huge mathematical instrument bleeding off
          the right edge. Canvas depth, pointer parallax, scroll turn —
          see HeroObject. */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <HeroObject className="h-full w-full will-change-transform" />
      </div>
      {/* Copy-zone fades: left-to-right on desktop, top object fading
          into ink above the copy on mobile. */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_26%,rgb(10_11_14/0.82)_52%,var(--color-ink)_68%)] lg:bg-[linear-gradient(90deg,var(--color-ink)_22%,rgb(10_11_14/0.5)_50%,transparent_78%)]"
        aria-hidden="true"
      />
      <div className="hero-grain pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="landing-edge relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-end pb-12 pt-[34svh] lg:justify-center lg:pb-24 lg:pt-16">
        <div className="max-w-4xl">
          <h1 className="display-hero hero-rise">
            Critical thinking
            <br />
            for the
            <br />
            <em className="pr-[0.1em]">
              <span className="text-duo">superintelligence</span> era.
            </em>
          </h1>

          <p className="hero-rise mt-6 max-w-[42rem] sm:mt-7 text-lg leading-relaxed text-fog [animation-delay:120ms] sm:text-[1.1875rem]">
            thiink.si is a research company working on the problems of the superintelligence era. The Arena is how we build the community for that work.
          </p>

          <div className="hero-rise mt-7 flex flex-wrap sm:mt-9 items-center gap-x-7 gap-y-4 [animation-delay:240ms]">
            <Link href="/signup/?next=%2Farena%2F" className="btn btn-primary min-h-13 px-8 text-base">
              Create account for Round 1
            </Link>
            <Link
              href="/#demo"
              className="group inline-flex min-h-11 items-center gap-2 font-medium text-fog underline decoration-white/25 underline-offset-8 transition hover:text-snow hover:decoration-white/60"
            >
              See a round in action
              <span aria-hidden="true" className="transition group-hover:translate-x-0.5">
                →
              </span>
            </Link>
          </div>
          <p className="hero-rise mt-6 text-sm text-mist [animation-delay:340ms]">
            Round 1: Break the AI · Registration opens 7 Jan · Solve 9–11 Jan 2027 · Free
          </p>
        </div>

        <a
          href="#question"
          aria-label="Scroll to the story"
          className="group absolute bottom-7 left-[clamp(1.25rem,4vw,4.5rem)] hidden items-center gap-3 text-sm text-faint transition hover:text-snow sm:flex"
        >
          <span>Scroll</span>
          <span
            aria-hidden="true"
            className="block h-px w-10 bg-white/25 transition group-hover:w-14 group-hover:bg-white/60"
          />
          <span aria-hidden="true" className="scroll-cue-arrow">
            ↓
          </span>
        </a>
      </div>
    </section>
  );
}
