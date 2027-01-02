"use client";

import { useState, useSyncExternalStore, type CSSProperties } from "react";
import { Reveal } from "../Reveal";
import { SplitWords } from "./Motion";
import { useScrollScene } from "./useScrollScene";

type Row = readonly [string, string, string];
type Track = readonly [string, string];

/**
 * Curriculum ladder as a scroll drum (v6): the L0–L9 levels ride a
 * 3D cylinder that scroll rotates, one level facing you at a time,
 * detail panel beside it. Replaces ten dense rows with one idea per
 * screen. Reduced-motion / no-JS keeps the plain list; the drum is
 * aria-hidden decoration and the index buttons + detail panel carry
 * the content for keyboard and screen-reader users.
 */
export function Ladder({
  curriculum,
  companyTracks,
}: {
  curriculum: readonly Row[];
  companyTracks: readonly Track[];
}) {
  const { ref, active, jumpTo } = useScrollScene<HTMLDivElement>(curriculum.length);
  const [level, title, body] = curriculum[active];

  return (
    <section id="curriculum" className="paper paper-sheet scroll-mt-20">
      <div ref={ref} className="ladder-scene">
        <div className="ladder-sticky">
          <div className="landing-edge w-full">
            <p className="eyebrow !text-[#55584f]">ML + core maths curriculum</p>
            <h2 className="display-section mt-5 max-w-5xl">
              <SplitWords parts={[{ text: "All of ML. The maths under it." }]} />
            </h2>
            <p className="lead-lg paper-muted mt-5 max-w-2xl">
              One interesting problem at a time. Round 1 trains judgment first;
              from ML-1 we climb.
            </p>

            <div className="ladder-grid mt-6 grid items-center gap-5 sm:mt-10 sm:gap-8 lg:grid-cols-2 lg:gap-14">
              <div className="ladder-drum" aria-hidden="true">
                <div className="ladder-drum-inner">
                  {curriculum.map(([lvl, name], i) => (
                    <div
                      key={lvl}
                      className="ladder-face"
                      data-state={i === active ? "active" : Math.abs(i - active) === 1 ? "near" : "far"}
                      style={{ "--i": i } as CSSProperties}
                    >
                      <span className="font-mono text-sm font-semibold text-human">{lvl}</span>
                      <span className="font-serif text-2xl leading-tight text-snow sm:text-3xl">{name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="ladder-detail">
                {/* No aria-live: the level changes as you scroll, and a
                    live region would announce every level. The index
                    buttons carry state (aria-pressed + label). */}
                <div>
                  <p className="font-mono text-sm font-semibold text-[#8f430f]">
                    {level} <span className="paper-muted font-normal">/ L9</span>
                  </p>
                  <h3 key={level} className="mt-2 font-serif text-3xl leading-tight sm:mt-3 sm:text-5xl">
                    {title}
                  </h3>
                  <p key={`${level}-body`} className="lead-lg paper-muted mt-3 max-w-xl max-sm:text-base sm:mt-4">
                    {body}. Derive it, implement it, defend it — then the
                    editorial teaches it in detail.
                  </p>
                </div>
                <div className="ladder-index mt-5 flex flex-wrap items-center gap-2 sm:mt-8" role="group" aria-label="Curriculum levels">
                  {curriculum.map(([lvl], i) => (
                    <button
                      key={lvl}
                      type="button"
                      aria-pressed={i === active}
                      aria-label={`${lvl}: ${curriculum[i][1]}`}
                      onClick={() => jumpTo(i)}
                      className={`min-h-11 rounded-full border px-3.5 font-mono text-sm transition ${
                        i === active
                          ? "border-ink bg-ink text-snow"
                          : "border-black/25 text-[#4c4f57] hover:border-black/60 hover:text-ink"
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
                <div className="ladder-index mt-4 h-1 max-w-md overflow-hidden rounded-full bg-black/10 sm:mt-6" aria-hidden="true">
                  <div className="ladder-progress h-full rounded-full bg-duo" />
                </div>
              </div>
            </div>

            <ol className="ladder-fallback mt-12 border-t border-black/15">
              {curriculum.map(([lvl, name, text]) => (
                <li
                  key={lvl}
                  className="ladder-row grid items-baseline gap-1 border-b border-black/15 py-5 sm:grid-cols-[5rem_1fr_1.2fr] sm:gap-6 sm:px-3"
                >
                  <span className="font-mono text-sm font-semibold text-[#8f430f]">{lvl}</span>
                  <span className="font-serif text-3xl leading-tight">{name}</span>
                  <span className="paper-muted leading-relaxed">{text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <div className="landing-edge pb-20 pt-4 sm:pb-24">
        <Reveal>
          <div className="grid gap-8 border-t border-black/15 pt-10 md:grid-cols-3">
            {companyTracks.map(([trackTitle, trackBody]) => (
              <article key={trackTitle}>
                <h3 className="text-lg font-semibold">{trackTitle}</h3>
                <p className="paper-muted mt-1.5 leading-relaxed">{trackBody}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const faqs: [string, string][] = [
  [
    "Who is this for?",
    "College students who want ML and the maths beneath it — probability, proof, real analysis, abstract algebra — learned through problems, not lectures.",
  ],
  [
    "Is AI allowed?",
    "Yes, openly and declared. You are scored on tasks, decision log and live defence — judgment, not prompt secrecy.",
  ],
  [
    "When is Round 1?",
    "Registration opens 7 January 2027 (IST) — creating an account before then isn't registration, you register for the round separately once it opens. Solve 9 January 10:00 IST to 11 January 10:00 IST. Defence, standings and editorial by 15 January 2027 (IST). Free.",
  ],
  [
    "What happens after Round 1?",
    "ML-1, Probability & Bayes, opens the L0–L9 ladder. Every round ends with an editorial that teaches the concept in detail, plus upsolve.",
  ],
  [
    "Will this get me a job?",
    "We will not promise that. Problems imitate realistic company interview decisions and the defence is real practice, but no rating here is proven to predict job performance.",
  ],
  [
    "What is thiink.si, ultimately?",
    "A research company for the superintelligence era. The Arena is its community training ground — not the destination.",
  ],
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  // Before mount (and forever without JS) every answer is expanded
  // and reachable; collapsing to one-open happens only once JS can
  // actually operate the buttons. The old SSR state left answers
  // 2+ aria-hidden + height-0 with dead buttons for no-JS visitors.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  return (
    <section id="faq" className="paper paper-sheet scroll-mt-20 py-20 sm:py-28">
      <div className="landing-edge">
        <Reveal>
          <p className="eyebrow !text-[#55584f]">Good to know</p>
          <h2 className="display-section mt-6">
            <SplitWords parts={[{ text: "Questions, answered plainly." }]} />
          </h2>
        </Reveal>
        <Reveal>
          <div className="mt-12 border-t border-black/15">
            {faqs.map(([q, a], i) => {
              const expanded = !mounted || open === i;
              return (
              <div key={q} className="faq-item border-b border-black/15" data-open={expanded}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpen(open === i ? null : i)}
                    className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-6 py-5 text-left font-serif text-2xl leading-snug sm:text-3xl"
                  >
                    {q}
                    <span aria-hidden="true" className="faq-icon shrink-0 text-3xl font-light text-[#8f430f]">
                      +
                    </span>
                  </button>
                </h3>
                <div className="faq-body" aria-hidden={mounted && open !== i} inert={mounted && open !== i}>
                  <div>
                    <p className="paper-muted max-w-3xl pb-7 text-lg leading-relaxed">{a}</p>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
