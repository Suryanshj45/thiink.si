import type { ReactNode } from "react";
import { formatClockUpdated } from "@/content/clock";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const icon = "size-6 stroke-current fill-none [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]";

const formats: { title: string; cadence: string; status: string; body: string; icon: ReactNode; accent: string }[] = [
  {
    title: "The Sunday Brief",
    cadence: "Weekly",
    status: "Launching",
    body: "The week in superintelligence in five minutes. What happened, why it matters, what to do about it.",
    accent: "text-human",
    icon: (
      <svg viewBox="0 0 24 24" className={icon}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
  },
  {
    title: "Out-thiink the AI",
    cadence: "Daily",
    status: "Live",
    body: "One puzzle a day from a rotating set that trips up people and machines. Keep your streak, share your score.",
    accent: "text-machine",
    icon: (
      <svg viewBox="0 0 24 24" className={icon}>
        <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.6.6 1 1.4 1 2.5h6c0-1.1.4-1.9 1-2.5A6 6 0 0 0 12 3Z" />
      </svg>
    ),
  },
  {
    title: "The SI Clock",
    cadence: "Editorial snapshot",
    status: formatClockUpdated("short"),
    body: "Five signals, one honest number. A dated editorial snapshot — the fastest way to see where the signals stood when last scored.",
    accent: "text-human-2",
    icon: (
      <svg viewBox="0 0 24 24" className={icon}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l-3 2" />
      </svg>
    ),
  },
  {
    title: "Two I's",
    cadence: "Podcast + video",
    status: "Coming 2027",
    body: "A human host and an AI co-host argue one big question per episode. Short clips, long thoughts.",
    accent: "text-machine-2",
    icon: (
      <svg viewBox="0 0 24 24" className={icon}>
        <rect x="9" y="3" width="6" height="11" rx="3" />
        <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
      </svg>
    ),
  },
];

export function Formats() {
  return (
    <Section
      id="brief"
      index="07"
      label="The Brief"
      title="Everything you need to stay ahead of the curve."
      intro="No doom, no hype. Clear thinking about the biggest shift in human history, in formats that fit a busy life."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {formats.map((f, i) => (
          <Reveal key={f.title} delay={(i % 2) * 120}>
            <article className="group flex h-full flex-col card p-8 transition hover:border-white/15 hover:bg-white/[0.035]">
              <div className="flex items-center justify-between">
                <span className={`grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.03] ${f.accent}`}>
                  {f.icon}
                </span>
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] ${
                    f.status === "Live" ? "border-success/40 text-success" : "border-white/12 text-fog"
                  }`}
                >
                  {f.status}
                </span>
              </div>
              <h3 className="mt-8 text-2xl font-medium">{f.title}</h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-mist">{f.cadence}</p>
              <p className="mt-4 leading-relaxed text-fog">{f.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
