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
            Superintelligence is a <em className="text-duo">when</em>, not an if.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-fog text-pretty">
            Get the Sunday brief. Be the person in the room who actually understands what&apos;s coming.
          </p>
          <div className="mx-auto mt-10 max-w-xl">
            <WaitlistForm cta="Join free" />
          </div>
          <p className="font-mono text-xs tracking-wide text-white/40">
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
