import Link from "next/link";
import { Reveal } from "./Reveal";
import { WaitlistForm } from "./WaitlistForm";

export function FinalCta() {
  return (
    <section id="join" className="scroll-mt-20 py-20 sm:py-24">
      <Reveal className="shell">
        <div className="card relative isolate overflow-hidden px-6 py-16 text-center sm:px-16 sm:py-20">
          

          <h2 className="display-1 mx-auto max-w-3xl">
            Be ready before <em className="text-duo">Round 1</em> opens.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-fog text-pretty">
            Create your Arena account now for the Round 1 calibration opener, then climb the ML ladder from ML-1. Registration opens 7 January 2027.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/signup/?next=%2Farena%2F"
              className="btn btn-primary min-h-12 px-7"
            >
              Create Arena account
            </Link>
            <Link
              href="/manifesto/"
              className="btn btn-secondary min-h-12 px-7"
            >
              Why thiink.si exists
            </Link>
          </div>
          <div className="mx-auto mt-10 max-w-xl border-t border-white/10 pt-8">
            <p className="mb-4 text-sm text-fog">Prefer email first? Get round announcements.</p>
            <WaitlistForm cta="Join free" />
          </div>
          <p className="font-mono text-xs tracking-wide text-white/55">
            No spam · Unsubscribe anytime ·{" "}
            <Link href="/privacy/" className="underline underline-offset-2 transition hover:text-fog">
              Privacy
            </Link>
          </p>
        </div>
      </Reveal>
    </section>
  );
}
