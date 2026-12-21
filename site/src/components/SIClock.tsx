import { clock } from "@/content/clock";
import { ClockFace, clockTime } from "./ClockFace";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function SIClock() {
  const updated = new Date(`${clock.updated}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <Section
      id="clock"
      index="04"
      label="From the notebook · The SI Clock"
      title={
        <>
          How close is <em className="text-duo pr-[0.1em]">superintelligence?</em>
        </>
      }
      intro="Five signals of AI progress, scored editorially. Midnight is the moment machines out-think us at everything that matters. Last scored 29 November 2026 — treat it as a dated snapshot, not a live feed."
    >
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <Reveal>
          <div className="relative mx-auto max-w-sm">
            <div className="absolute inset-6 -z-10 rounded-full bg-[radial-gradient(circle,rgb(255_122_69/0.25),transparent_65%)] blur-2xl" />
            <ClockFace minutesToMidnight={clock.minutesToMidnight} />
          </div>
          <div className="mt-8 text-center">
            <p className="font-serif text-7xl leading-none">
              {clockTime(clock.minutesToMidnight)}
              <span className="ml-2 font-mono text-2xl text-fog">PM</span>
            </p>
            <p className="mt-3 text-lg text-snow">{clock.minutesToMidnight} minutes to midnight</p>
            <p className="mt-1 font-mono text-xs text-white/55">Editorial estimate · Updated {updated}</p>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <ul className="space-y-7">
            {clock.signals.map((s) => (
              <li key={s.name}>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-medium">{s.name}</h3>
                  <span className="font-mono text-sm text-fog">{s.score}/100</span>
                </div>
                <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/8">
                  <div className="bar-fill h-full rounded-full bg-white/70" style={{ width: `${s.score}%` }} />
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-fog">{s.question}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 rounded-2xl border border-white/8 bg-white/[0.02] p-6 text-sm leading-relaxed text-fog">
            <strong className="font-medium text-snow">How the hands move.</strong> Capability jumps push them
            forward. Safety breakthroughs and real-world setbacks push them back. Not a scientific forecast:
            an honest dated read you can argue with.
            <a href="#join" className="mt-4 block font-medium text-snow underline-offset-4 hover:underline">
              Get the next clock update →
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
