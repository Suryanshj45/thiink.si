import type { DecisionIntake } from "./types";

export const TEMPLATES: { id: string; label: string; intake: Partial<DecisionIntake> }[] = [
  {
    id: "leave-job-build",
    label: "Leave my job to build full-time",
    intake: {
      question: "Should I leave my job to build [project] full-time?",
      options: ["Stay and build on the side", "Leave now and go full-time", "Negotiate part-time / sabbatical"],
      context: "[Role, runway in months, traction so far, dependents]",
      fear: "[Running out of money / missing the window / regret]",
      horizon: "1 year",
      reversibility: "costly_to_reverse",
      values: ["freedom", "impact", "security", "learning"],
    },
  },
  {
    id: "job-offer",
    label: "Take a new job offer",
    intake: {
      question: "Should I accept the offer from [company]?",
      options: ["Stay in current role", "Accept the new offer"],
      context: "[Comp comparison, team, growth, commute/remote, manager]",
      horizon: "3 years",
      reversibility: "costly_to_reverse",
      values: ["learning", "income", "freedom", "security"],
    },
  },
  {
    id: "build-or-kill",
    label: "Build this idea or kill it",
    intake: {
      question: "Should I build [idea], or kill it and explore something else?",
      options: ["Build a narrow MVP", "Kill it and explore", "Validate with 10 users first"],
      horizon: "1 year",
      reversibility: "easily_reversible",
      values: ["impact", "learning", "freedom"],
    },
  },
  {
    id: "relocate",
    label: "Relocate to a new city",
    intake: {
      question: "Should I move to [city]?",
      options: ["Stay where I am", "Move to [city]"],
      horizon: "3 years",
      reversibility: "costly_to_reverse",
      values: ["family", "freedom", "income", "learning"],
    },
  },
];
