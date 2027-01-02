import Link from "next/link";
import { Reveal } from "./Reveal";
import { WaitlistForm } from "./WaitlistForm";
import { SplitWords } from "./landing/Motion";
import { AuthCta } from "./AuthCta";

export function FinalCta() {
  return (
    <section id="join" className="scroll-mt-20 py-20 sm:py-28">
      <div className="landing-edge">
        <Reveal>
          <p className="eyebrow">Round 1 · Foundations of Judgment</p>
          <h2 className="display-hero mt-7 max-w-5xl">
            <SplitWords parts={[{ text: "Be there when" }, { text: "Round 1", className: "text-duo italic pr-[0.12em]" }, { text: "opens." }]} />
          </h2>
          <p className="lead-lg mt-8 max-w-2xl text-fog">
            Registration opens 7 January 2027 (IST). Solve 9 January
            10:00 IST – 11 January 10:00 IST. Then climb from ML-1.
            Creating an account now isn&apos;t registration — you register
            for the round separately once registration opens.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <AuthCta signedOutLabel="Create Arena account" />
            <Link href="/manifesto/" className="btn btn-secondary min-h-13 px-8 text-base">
              Why thiink.si exists
            </Link>
          </div>
          <div className="mt-14 max-w-xl border-t border-white/10 pt-9">
            <p className="mb-4 text-fog">Prefer email first? Get round announcements by email. This is a mailing list, not an Arena account or round registration.</p>
            <WaitlistForm cta="Email me announcements" />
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
