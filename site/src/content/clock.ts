export type Signal = {
  name: string;
  score: number;
  question: string;
};

// Editorial snapshot, not a live feed: bump `updated` whenever re-scored.
// This is the single source for the date — SIClock and Formats derive their
// displayed date from `clock.updated` via formatClockUpdated below.
export const clock: {
  minutesToMidnight: number;
  updated: string;
  signals: Signal[];
} = {
  minutesToMidnight: 8,
  updated: "2026-11-29",
  signals: [
    {
      name: "Reasoning",
      score: 78,
      question: "Can frontier models solve problems that stump expert humans?",
    },
    {
      name: "Autonomy",
      score: 61,
      question: "How long can AI agents work on real tasks without a human stepping in?",
    },
    {
      name: "Compute",
      score: 74,
      question: "How fast are the largest training runs and data centers scaling?",
    },
    {
      name: "Discovery",
      score: 43,
      question: "Is AI producing new science, not just summarizing old science?",
    },
    {
      name: "Alignment gap",
      score: 69,
      question: "How far does capability outpace our ability to verify what these systems do?",
    },
  ],
};

/** Long ("29 November …") or short ("29 Nov …") form of `clock.updated`. */
export function formatClockUpdated(style: "long" | "short" = "long"): string {
  return new Date(`${clock.updated}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: style,
    year: "numeric",
    timeZone: "UTC",
  });
}
