import Link from "next/link";
import { Reveal } from "./Reveal";
import { WaitlistForm } from "./WaitlistForm";
import { SplitWords } from "./landing/Motion";

export function FinalCta() {
  return (
    <section id="join" className="scroll-mt-20 py-20 sm:py-28">
      <div className="landing-edge">
        <Reveal>
          <p className="eyebrow">Round 1 · Break the AI</p>
          <h2 className="display-hero mt-7 max-w-5xl">
            <SplitWords parts={[{ text: "Be there when" }, { text: "Round 1", className: "text-duo italic pr-[0.12em]" }, { text: "opens." }]} />
          </h2>
          <p className="lead-lg mt-8 max-w-2xl text-fog">
            Registration opens 7 January 2027. Solve 9–11 January, against a published
            AI baseline of 6,257 / 7,500. Then climb the ML ladder from ML-1.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/signup/?next=%2Farena%2F" className="btn btn-primary btn-shine min-h-13 px-8 text-base">
              Create Arena account
            </Link>
            <Link href="/manifesto/" className="btn btn-secondary min-h-13 px-8 text-base">
              Why thiink.si exists
            </Link>
          </div>
          <div className="mt-14 max-w-xl border-t border-white/10 pt-9">
            <p className="mb-4 text-fog">Prefer email first? Get round announcements.</p>
            <WaitlistForm cta="Join free" />
            <p className="mt-4 font-mono text-xs tracking-wide text-fog">
              No spam · Unsubscribe anytime ·{" "}
              <Link href="/privacy/" className="underline underline-offset-2 transition hover:text-snow">
                Privacy
              </Link>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
