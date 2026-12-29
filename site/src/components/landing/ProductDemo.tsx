"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { SplitWords } from "./Motion";
import { Reveal } from "../Reveal";

const tasks = [
  {
    letter: "A",
    title: "Counterexample hunt",
    machine: "A proof that reads beautifully",
    human: "Find the one case that breaks it",
    detail:
      "The machine produces a confident argument. Somewhere inside it, an assumption is false. You hunt the counterexample it cannot see.",
    teaches: "Proof discipline, edge cases, reading arguments adversarially.",
  },
  {
    letter: "B",
    title: "Eval design",
    machine: "A benchmark that scores 98%",
    human: "Design the test it cannot game",
    detail:
      "Anyone can build an eval the model passes. You build the one that separates real capability from memorised pattern.",
    teaches: "Measurement, leakage, distribution shift, honest evaluation.",
  },
  {
    letter: "C",
    title: "Verifier gaming",
    machine: "A perfect score, solving nothing",
    human: "Spot how the checker was fooled",
    detail:
      "The submission passes every check and does none of the work. You find the loophole — then close it.",
    teaches: "Specification thinking, reward hacking, verifier design.",
  },
  {
    letter: "D",
    title: "Spec audit",
    machine: "Plausible code, hidden assumption",
    human: "Name what it silently assumed",
    detail:
      "The code runs. The answer is wrong for exactly the inputs that matter. You audit the gap between spec and implementation.",
    teaches: "Debugging plausible-but-wrong output, invariants, testing.",
  },
  {
    letter: "E",
    title: "Failure classification",
    machine: "Confident, fluent, wrong",
    human: "Classify where the reasoning broke",
    detail:
      "A pile of machine failures, each wrong in a different way. You build the taxonomy that makes them fixable.",
    teaches: "Error analysis, calibration, judgment under uncertainty.",
  },
] as const;

export function ProductDemo() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [mode, setMode] = useState<"machine" | "human">("human");
  const [inView, setInView] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // The demo plays itself like the reference product table: tasks
  // cycle while in view, pause on hover/focus/touch, and never
  // auto-play under reduced motion.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!inView || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % tasks.length), 4600);
    return () => window.clearInterval(id);
  }, [inView, paused, active]);
  // Pointer tilt: the demo is a physical object on the paper, not a
  // flat table. Fine pointers only; touch and reduced-motion stay flat.
  const onTilt = (e: PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${nx * 5}deg`);
    el.style.setProperty("--rx", `${-ny * 4}deg`);
  };
  const resetTilt = () => {
    cardRef.current?.style.setProperty("--rx", "0deg");
    cardRef.current?.style.setProperty("--ry", "0deg");
  };
  const task = tasks[active];

  return (
    <section id="demo" ref={sectionRef} className="paper paper-sheet scroll-mt-20 py-20 sm:py-28">
      <div className="landing-edge">
        <Reveal>
          <p className="eyebrow !text-[#6b6e66]">The Arena · Community training ground</p>
          <h2 className="display-section mt-6 max-w-4xl">
            <SplitWords parts={[{ text: "Check the machine’s work." }]} />
          </h2>
          <p className="lead-lg paper-muted mt-7 max-w-3xl">
            Five tasks, 48 hours, AI allowed. Each one is built around a place where machines
            are fluent and wrong — and where human judgment is the difference. Task archetypes
            below; the sealed problems stay sealed.
          </p>
        </Reveal>

        <Reveal>
          <div className="mt-10 flex flex-wrap items-center gap-4" role="group" aria-label="Compare machine only with human plus machine">
            <div className="demo-toggle inline-flex rounded-full border border-black/20 bg-black/[0.04] p-1">
              {(["machine", "human"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={mode === m}
                  onClick={() => setMode(m)}
                  className={`min-h-11 rounded-full px-5 text-sm font-medium transition ${mode === m ? "bg-ink text-snow shadow" : "text-[#4c4f57] hover:text-ink"}`}
                >
                  {m === "machine" ? "Machine only" : "Human + machine"}
                </button>
              ))}
            </div>
            <p className="paper-muted text-sm" aria-live="polite">
              {mode === "machine"
                ? "Fluent, confident — and scored 6,257 / 7,500 with nobody checking."
                : "Same machine. A human who can check it is the whole point."}
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="depth-stage relative mt-8">
            <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-5 rotate-[0.6deg] rounded-[1.75rem] border border-ink/15 bg-[#ddd6c6]" />
            <div aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2.5 rotate-[0.3deg] rounded-[1.75rem] border border-ink/10 bg-[#e4ddcd]" />
            <div
              ref={cardRef}
              onPointerMove={onTilt}
              onPointerLeave={() => { resetTilt(); setPaused(false); }}
              onPointerEnter={() => setPaused(true)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
              className="depth-card relative overflow-hidden rounded-[1.75rem] bg-ink text-snow"
            >
            <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
              <div className="p-6 sm:p-10">
                <p className="text-sm text-faint">
                  Round 1 task archetypes · AI baseline 6,257 / 7,500
                </p>
                <div className="mt-6 hidden grid-cols-[3rem_1fr_1fr] gap-4 border-b border-white/10 pb-3 text-xs font-semibold uppercase tracking-[0.08em] text-faint md:grid">
                  <span aria-hidden="true" />
                  <span>Task archetype</span>
                  <span>The machine → you</span>
                </div>
                <ul>
                  {tasks.map((t, i) => (
                    <li key={t.letter}>
                      <button
                        type="button"
                        aria-pressed={i === active}
                        onClick={() => setActive(i)}
                        className={`demo-row relative grid w-full grid-cols-[3rem_1fr] items-baseline gap-4 border-b border-white/8 px-3 py-5 text-left md:grid-cols-[3rem_1fr_1fr] ${
                          i === active ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"
                        }`}
                      >
                        <span aria-hidden="true" className={`absolute left-0 top-1/2 h-8 w-0.5 -translate-y-1/2 rounded bg-duo transition-all duration-500 ${i === active ? "opacity-100 scale-y-100" : "opacity-0 scale-y-50"}`} />
                        <span
                          className={`font-serif text-3xl transition-colors duration-300 ${i === active ? "text-human" : "text-faint"}`}
                        >
                          {t.letter}
                        </span>
                        <span>
                          <span className="block font-medium text-snow">{t.title}</span>
                          <span className="mt-0.5 block text-sm text-fog md:hidden">{t.human}</span>
                        </span>
                        <span className={`hidden text-sm leading-relaxed transition-opacity duration-500 md:block ${mode === "machine" ? "opacity-100" : "opacity-55"}`}>
                          {t.machine}
                          <span className="mt-1 block text-snow">{t.human}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <aside className="depth-lift relative border-t border-white/10 bg-ink-2 p-6 sm:p-10 lg:border-l lg:border-t-0" aria-live="polite">
                {!paused && inView && (
                  <span key={`progress-${active}`} aria-hidden="true" className="demo-progress absolute inset-x-0 top-0 h-0.5 bg-duo" />
                )}
                <div key={task.letter} className="demo-detail-enter">
                <p className="demo-letter-enter font-serif text-6xl text-human">{task.letter}</p>
                <h3 className="mt-4 text-2xl font-medium text-snow">{task.title}</h3>
                <p className="mt-4 leading-relaxed text-fog">{task.detail}</p>
                <p key={mode} className="demo-detail-enter mt-5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm leading-relaxed">
                  <span className={mode === "machine" ? "text-machine" : "text-human"}>
                    {mode === "machine" ? "Machine only: " : "Human + machine: "}
                  </span>
                  <span className="text-snow">{mode === "machine" ? task.machine + "." : task.human + "."}</span>
                </p>
                <p className="mt-8 text-xs font-semibold uppercase tracking-[0.08em] text-faint">
                  The editorial teaches
                </p>
                <p className="mt-2 leading-relaxed text-snow">{task.teaches}</p>
                <p className="mt-8 border-t border-white/10 pt-5 text-sm leading-relaxed text-faint">
                  Solve with AI, log your decisions, defend it live. Then upsolve with the
                  editorial until the concept is yours.
                </p>
                </div>
              </aside>
            </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
