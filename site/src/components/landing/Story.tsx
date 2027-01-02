"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { useScrollScene } from "./useScrollScene";
import { Reveal } from "../Reveal";
import { CountUp, SplitWords } from "./Motion";
import { AuthCta } from "../AuthCta";

const scoring = [
  ["Tasks A–E", "7,500", "Counterexamples, evals, verifier gaming, spec audits."],
  ["Decision log", "1,000", "What you tried, what the AI got wrong, why you chose it."],
  ["Live defence", "1,000", "Top finishers explain and adapt live."],
] as const;

export function RoundBeat() {
  return (
    <section id="round-1" className="scroll-mt-20 py-20 sm:py-28">
      <div className="landing-edge">
        <Reveal>
          <p className="eyebrow">Round 1 · Foundations of Judgment · Training opener</p>
          <div className="mt-8 flex flex-wrap items-baseline gap-x-6">
            <CountUp to={9500} className="display-loud depth-number inline-block text-snow" />
            <span className="font-serif text-4xl text-faint sm:text-6xl">points</span>
          </div>
          <h2 className="display-section mt-6 max-w-4xl">
            <SplitWords parts={[{ text: "Five tasks." }, { text: "One training ground.", className: "text-fog" }]} />
          </h2>
          <div className="mt-10 h-1.5 max-w-3xl overflow-hidden rounded-full bg-white/10" aria-hidden="true">
            <div className="baseline-bar h-full w-full rounded-full bg-duo" />
          </div>
          <p className="mt-3 font-mono text-xs tracking-wide text-faint">TASKS 7,500 · DECISION LOG 1,000 · LIVE DEFENCE 1,000</p>
          <p className="lead-lg mt-8 max-w-3xl text-fog">
            Counterexamples, eval design, verifier gaming, spec audit and
            failure classification — the judgment foundations every later
            ML round builds on. Solve, log your decisions, defend them live.
          </p>
        </Reveal>

        <Reveal>
          <ol className="mt-16 border-t border-white/10">
            {scoring.map(([title, points, body], i) => (
              <li
                key={title}
                className="grid gap-2 border-b border-white/10 py-7 transition hover:bg-white/[0.02] sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                <div>
                  <h3 className="text-xl font-medium text-snow">{title}</h3>
                  <p className="mt-1 max-w-2xl leading-relaxed text-fog">{body}</p>
                </div>
                <span className="font-serif text-4xl text-human">{points}</span>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <AuthCta signedOutLabel="Create account" className="btn btn-primary min-h-13 px-8 text-base" />
            <Link href="/arena/" className="btn btn-secondary min-h-13 px-8 text-base">
              See how rounds work
            </Link>
            <p className="text-sm text-mist sm:ml-4">
              Registration opens 7 January 2027 (IST) · Solve 9 January 10:00 IST – 11 January 10:00 IST · Free.
              An account isn&apos;t registration — register for the round once it opens.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const honesty: [string, string][] = [
  ["We publish", "Rules, rubric and editorial — before and after every round."],
  ["AI is allowed", "Openly, and declared. Pretending otherwise trains the wrong skill."],
  ["We never claim", "Job guarantees or proven hiring signal. Not proven, not said."],
  ["You keep", "Decision log, upsolve queue, topic mastery that compounds."],
];

/**
 * Honesty as a scrubbed horizontal scene (v6): the section pins and
 * vertical scroll drives the four commitments sideways, one card
 * centred at a time, counter + progress rail tracking. Reduced-
 * motion / no-JS keeps the plain snap rail.
 */
export function Honesty() {
  const { ref, active } = useScrollScene<HTMLDivElement>(honesty.length);
  const trackRef = useRef<HTMLDListElement>(null);

  useEffect(() => {
    const scene = ref.current;
    const track = trackRef.current;
    if (!scene || !track) return;
    const measure = () => {
      const shift = Math.max(0, track.scrollWidth - track.clientWidth);
      scene.style.setProperty("--honesty-shift", `${-shift}px`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    return () => ro.disconnect();
  }, [ref]);

  return (
    <section id="honesty" className="scroll-mt-20">
      <div ref={ref} className="honesty-scene">
        <div className="honesty-sticky">
          <div className="landing-edge w-full">
            <p className="eyebrow">Why trust the score</p>
            <h2 className="display-section mt-5 max-w-4xl">
              <SplitWords parts={[{ text: "Honest scoring." }, { text: "No job guarantees.", className: "text-fog" }]} />
            </h2>
            <dl
              ref={trackRef}
              className="honesty-rail mt-12"
              aria-label="Honesty commitments"
            >
              {honesty.map(([term, body], i) => (
                <div
                  key={term}
                  className="honesty-card card"
                  data-state={i === active ? "active" : "idle"}
                  style={{ "--i": i } as CSSProperties}
                >
                  <p className="font-mono text-xs text-faint">0{i + 1} / 04</p>
                  <dt className="mt-6 font-serif text-4xl leading-tight text-snow">{term}</dt>
                  <dd className="lead-lg mt-5 text-fog">{body}</dd>
                </div>
              ))}
            </dl>
            <div className="honesty-meter mt-8 flex items-center gap-5" aria-hidden="true">
              <span className="whitespace-nowrap font-mono text-xs text-faint">0{active + 1} / 04</span>
              <span className="block h-px w-40 overflow-hidden bg-white/15">
                <span className="honesty-progress block h-full bg-duo" />
              </span>
              <span className="whitespace-nowrap font-mono text-xs tracking-wide text-faint">KEEP SCROLLING →</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
