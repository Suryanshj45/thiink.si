import Link from "next/link";
import { clock } from "@/content/clock";
import { clockTime } from "./ClockFace";
import { NeuralField } from "./NeuralField";
import { WaitlistForm } from "./WaitlistForm";

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-svh items-center overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(55%_45%_at_28%_42%,rgb(255_181_71/0.13),transparent_70%),radial-gradient(55%_45%_at_72%_58%,rgb(94_231_255/0.11),transparent_70%)]" />
        <div className="grid-lines absolute inset-0 opacity-60" />
        <NeuralField className="absolute inset-0 size-full [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_78%)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent to-ink" />
      </div>

      <div className="mx-auto w-full max-w-5xl px-6 pb-28 pt-40 text-center">
        <a
          href="#clock"
          className="group inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-ink/50 py-1.5 pl-3 pr-4 font-mono text-xs text-fog backdrop-blur-md transition hover:border-white/25 hover:text-snow"
        >
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-pulse-dot rounded-full bg-human-2" />
          </span>
          SI Clock · {clockTime(clock.minutesToMidnight)} PM
          <span className="hidden sm:inline">· {clock.minutesToMidnight} minutes to midnight</span>
          <span aria-hidden="true" className="transition group-hover:translate-x-0.5">
            →
          </span>
        </a>

        <h1 className="mt-8 font-serif text-[clamp(3.4rem,10vw,8.5rem)] leading-[0.92] tracking-[-0.02em]">
          Two minds.
          <br />
          <em className="text-duo pr-[0.12em]">One future.</em>
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-fog text-pretty sm:text-xl">
          Superintelligence is arriving faster than most people think. thiink.si is your weekly field
          guide: what&apos;s real, what&apos;s hype, and how to stay sharp next to the smartest machines
          ever built.
        </p>

        <div className="mx-auto mt-10 max-w-xl">
          <WaitlistForm />
        </div>
        <p className="font-mono text-xs tracking-wide text-white/40">
          Free · Every Sunday · Zero hype ·{" "}
          <Link href="/privacy/" className="underline underline-offset-2 transition hover:text-fog">
            Privacy
          </Link>
        </p>
      </div>
    </section>
  );
}
