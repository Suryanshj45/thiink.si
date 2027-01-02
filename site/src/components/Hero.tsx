"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { HeroObjectPhoto } from "./landing/HeroObjectPhoto";
import { AuthCta } from "./AuthCta";

const faculties = [
  ["Judgment", "Choosing what to build, what to measure and what to refuse."],
  ["Mathematics", "Probability, proof, real analysis, abstract algebra — learned by using it."],
  ["Verification", "Catching the plausible-but-wrong answer, and designing the test it cannot game."],
] as const;

/**
 * Hero v4 — a pinned scroll scene, not a banner.
 * ~320svh section, sticky viewport; smoothed scroll progress drives
 * three copy beats and the photoreal hero object (slow parallax
 * turn/scale drift). Beat 1 identity + CTA, beat 2
 * the second problem, beat 3 the faculty the Arena trains. Reference
 * scroll-film grammar in thiink's own identity; nothing copied.
 * Inactive beats are aria-hidden + inert ONLY while the scroll film
 * is actually running. Reduced motion / no-JS collapses to stacked
 * static sections via CSS + noscript, and every beat (including the
 * beat-3 link) stays reachable there — the old code left beats 2–3
 * inert + aria-hidden forever for reduced-motion and no-JS visitors
 * even though CSS showed them.
 */
export function Hero() {
  const sceneRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const [beat, setBeat] = useState(0);
  const [motion, setMotion] = useState(false);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let current = 0;
    let lastBeat = 0;
    const tick = () => {
      const rect = scene.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const target = Math.min(1, Math.max(0, -rect.top / travel));
      current += (target - current) * 0.085;
      if (Math.abs(target - current) < 0.0004) current = target;
      progressRef.current = current;
      scene.style.setProperty("--p", current.toFixed(4));
      const nextBeat = current < 0.3 ? 0 : current < 0.66 ? 1 : 2;
      if (nextBeat !== lastBeat) {
        lastBeat = nextBeat;
        setBeat(nextBeat);
      }
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      scene.dataset.motion = "true";
      setMotion(true);
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      delete scene.dataset.motion;
      scene.style.removeProperty("--p");
      progressRef.current = 0;
      setMotion(false);
    };
    const onChange = () => (query.matches ? stop() : start());
    if (!query.matches) start();
    query.addEventListener("change", onChange);
    return () => {
      query.removeEventListener("change", onChange);
      cancelAnimationFrame(raf);
      delete scene.dataset.motion;
    };
  }, []);

  const beatProps = (index: number) =>
    motion
      ? { "aria-hidden": beat !== index, inert: beat !== index }
      : { "aria-hidden": undefined, inert: undefined };

  return (
    <section id="top" ref={sceneRef} className="hero-scene relative isolate">
      <noscript>
        <style>{`.hero-scene{height:auto!important}.hero-sticky{position:relative!important;height:auto!important}.hero-beat{position:relative!important;opacity:1!important;transform:none!important;filter:none!important;padding-block:4rem}`}</style>
      </noscript>
      <div className="hero-sticky sticky top-0 h-[100svh] overflow-hidden">
        <div className="hero-object-wrap pointer-events-none absolute inset-0 mix-blend-screen" aria-hidden="true">
          <HeroObjectPhoto progressRef={progressRef} className="h-full w-full will-change-transform" />
        </div>
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_22%,rgb(10_11_14/0.82)_52%,var(--color-ink)_70%)] lg:bg-[linear-gradient(90deg,var(--color-ink)_20%,rgb(10_11_14/0.5)_50%,transparent_80%)]"
          aria-hidden="true"
        />
        <div className="hero-grain pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="hero-beat beat-1 landing-edge absolute inset-0 flex flex-col justify-end pb-14 pt-[32svh] lg:justify-center lg:pb-24 lg:pt-16" {...beatProps(0)}>
          <div className="max-w-4xl">
            <h1 className="hero-rise">
              <span className="display-hero block max-lg:text-[clamp(2.55rem,11vw,4.2rem)]">Critical thinking.</span>
              <span className="mt-4 block font-serif text-[clamp(1.7rem,3.4vw,3rem)] italic leading-tight text-fog">
                For the <span className="text-duo pr-[0.08em]">superintelligence</span> era.
              </span>
            </h1>
            <p className="hero-rise mt-7 max-w-[34rem] text-base leading-relaxed text-fog [animation-delay:120ms] sm:text-lg">
              thiink.si is a research company working on the problems of the superintelligence era. The Arena is how we build the community for that work.
            </p>
            <div className="hero-rise mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 [animation-delay:240ms] sm:mt-9">
              <AuthCta signedOutLabel="Create account" signedInLabel="Open Round 1" signedInHref="/round/?id=2" />
            </div>
            <p className="hero-rise mt-4 max-w-[34rem] text-sm leading-relaxed text-fog [animation-delay:320ms]">
              Round 1 registration opens 7 January 2027 (IST); solve 9 January 10:00 IST – 11 January 10:00 IST.
              Creating an account now isn&apos;t registration — you register for the round separately once it opens.
            </p>
          </div>
        </div>

        <div className="hero-beat beat-2 landing-edge absolute inset-0 flex flex-col justify-end pb-16 pt-[30svh] lg:justify-center lg:pb-24" {...beatProps(1)}>
          <div className="max-w-4xl">
            <p className="eyebrow">The second problem</p>
            <h2 className="display-hero mt-6" style={{ fontSize: "clamp(2.7rem, 6.2vw, 6.2rem)" }}>
              Machines reason.
              <br />
              <span className="text-fog">What happens to us?</span>
            </h2>
            <p className="lead-lg mt-8 max-w-2xl text-fog">
              Building superintelligence is one problem. Growing the human faculty to judge it is another.
            </p>
          </div>
        </div>

        <div className="hero-beat beat-3 landing-edge absolute inset-0 flex flex-col justify-end pb-16 pt-[28svh] lg:justify-center lg:pb-24" {...beatProps(2)}>
          <div className="max-w-4xl">
            <p className="font-mono text-sm tracking-wide text-mist">
              P(human | machine) = <span className="text-human">?</span>
            </p>
            <h2 className="display-section mt-5">
              That faculty is trainable. <span className="text-fog">The Arena trains it.</span>
            </h2>
            <ul className="mt-10 max-w-2xl">
              {faculties.map(([title, body], i) => (
                <li key={title} className="faculty-row grid gap-1 border-t border-white/12 py-4 sm:grid-cols-[13rem_1fr] sm:gap-8" style={{ "--row": i } as CSSProperties}>
                  <span className="font-serif text-3xl text-snow">{title}</span>
                  <span className="leading-relaxed text-fog">{body}</span>
                </li>
              ))}
            </ul>
            <Link href="/#demo" className="group mt-8 inline-flex min-h-11 items-center gap-2 font-medium text-snow underline decoration-white/30 underline-offset-8 transition hover:decoration-white/70">
              Check the machine&rsquo;s work
              <span aria-hidden="true" className="transition group-hover:translate-y-0.5">↓</span>
            </Link>
          </div>
        </div>

        <div className={`absolute bottom-8 right-[clamp(1.25rem,4vw,4.5rem)] hidden items-center gap-4 ${motion ? "sm:flex" : ""}`} aria-hidden="true">
          <span className="font-mono text-xs text-faint">0{beat + 1} / 03</span>
          <span className="scene-rail block h-px w-24 overflow-hidden bg-white/15">
            <span className="scene-rail-fill block h-full bg-duo" />
          </span>
        </div>
        <div className={`absolute bottom-8 left-[clamp(1.25rem,4vw,4.5rem)] hidden items-center gap-3 text-sm text-faint transition-opacity duration-500 ${motion ? "sm:flex" : ""} ${beat === 0 ? "opacity-100" : "opacity-0"}`} aria-hidden="true">
          <span className="sr-only">Scroll</span><span className="scroll-cue-arrow text-lg">⌄</span>
        </div>
      </div>
    </section>
  );
}
