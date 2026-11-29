export type Signal = {
  name: string;
  score: number;
  question: string;
};

// Editorial values: re-score every Sunday and bump `updated`.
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
