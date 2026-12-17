import Link from "next/link";
import { Reveal } from "./Reveal";
import { WaitlistForm } from "./WaitlistForm";

export function FinalCta() {
  return (
    <section id="join" className="scroll-mt-20 px-6 py-24 sm:py-32">
      <Reveal className="mx-auto max-w-5xl">
        <div className="relative isolate overflow-hidden rounded-[2.5rem] border border-white/10 bg-ink-2 px-6 py-20 text-center sm:px-16 sm:py-28">
          <div className="absolute -left-32 -top-32 -z-10 size-96 rounded-full bg-human/20 blur-[120px]" />
          <div className="absolute -bottom-32 -right-32 -z-10 size-96 rounded-full bg-machine/20 blur-[120px]" />
          <div className="grid-lines absolute inset-0 -z-10 opacity-50" />

          <h2 className="mx-auto max-w-3xl font-serif text-5xl leading-[1.02] tracking-tight text-balance sm:text-7xl">
            Be ready before <em className="text-duo">Round 1</em> opens.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-fog text-pretty">
            Create your Arena account now, or get the Sunday brief and hear when registration opens
            on 7 January 2027.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/signup/?next=%2Farena%2F"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-snow px-7 py-3 font-medium text-ink transition hover:bg-white sm:w-auto"
            >
              Create Arena account
            </Link>
            <Link
              href="/manifesto/"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/20 px-7 py-3 font-medium text-snow transition hover:border-white/40 sm:w-auto"
            >
              Why thiink.si exists
            </Link>
          </div>
          <div className="mx-auto mt-10 max-w-xl border-t border-white/10 pt-8">
            <p className="mb-4 text-sm text-fog">Prefer email first? Get the Sunday brief.</p>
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
