import { formatMinutes, formatWhen, type Phase, type RoundOverview } from "@/lib/rounds";

type Step = { phase: Phase; name: string; when: string; detail: string };

const ORDER: Phase[] = ["draft", "setting", "gauntlet", "checking", "solving", "finished"];

function steps(round: TimelineRound): Step[] {
  const setting: Step = {
    phase: "setting",
    name: "Problem setting",
    when: `Until ${formatWhen(round.setting_closes_at)}`,
    detail: `Setters submit up to ${round.max_problems_per_setter} problems each`,
  };
  const gauntlet: Step = {
    phase: "gauntlet",
    name: "Model gauntlet",
    when: "After setting closes",
    detail: "Every problem against 3+ models, 3 tries each",
  };
  if (round.kind === "round_zero") {
    return [
      setting,
      gauntlet,
      {
        phase: "checking",
        name: "Human check",
        when: `${formatMinutes(round.check_minutes)} per problem`,
        detail: "3 checkers try each problem that beat every model",
      },
      { phase: "finished", name: "Results", when: "After the check", detail: "Go, rerun or stop: did enough problems beat SI?" },
    ];
  }
  const start = round.solve_starts_at;
  if (round.ai_allowed) {
    const mins = start && round.solve_ends_at ? Math.round((Date.parse(round.solve_ends_at) - Date.parse(start)) / 60_000) : null;
    return [
      { phase: "setting", name: "Registration", when: "Opens 7 January 2027", detail: "Problems are set by the organizers; register as a solver" },
      { phase: "gauntlet", name: "AI baseline", when: "Published before solving", detail: "Honest AI-only score to calibrate against \u2014 not AI-proof" },
      { phase: "solving", name: "Solve round", when: start ? formatWhen(start) : "Date to be announced", detail: mins ? `${formatMinutes(mins)}, AI tools allowed` : "AI tools allowed" },
      { phase: "finished", name: "Results", when: "After scoring and defence", detail: "Offline scoring, decision log and live defence" },
    ];
  }
  const minutes =
    start && round.solve_ends_at ? Math.round((Date.parse(round.solve_ends_at) - Date.parse(start)) / 60_000) : null;
  return [
    setting,
    gauntlet,
    {
      phase: "solving",
      name: "Solve round",
      when: start ? formatWhen(start) : "Date to be announced",
      detail: minutes ? `${formatMinutes(minutes)}, humans only` : "Humans only",
    },
    { phase: "finished", name: "Results", when: "When the round ends", detail: "Ratings, setter credit and the model report" },
  ];
}

type TimelineRound = Pick<
  RoundOverview,
  "kind" | "phase" | "ai_allowed" | "setting_closes_at" | "solve_starts_at" | "solve_ends_at" | "check_minutes" | "max_problems_per_setter"
>;

export function RoundTimeline({ round }: { round: TimelineRound }) {
  const at = ORDER.indexOf(round.phase);
  return (
    <ol className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
      {steps(round).map((step, i) => {
        const position = ORDER.indexOf(step.phase);
        const state = position === at ? "now" : position < at ? "done" : "later";
        return (
          <li
            key={step.phase}
            aria-current={state === "now" ? "step" : undefined}
            className={`rounded-md border p-3.5 ${
              state === "now" ? "border-machine/50 bg-machine/[0.07]" : "border-white/10 bg-white/[0.03]"
            }`}
          >
            <p
              className={`font-mono text-[11px] uppercase tracking-wider ${
                state === "now" ? "text-machine" : "text-fog"
              }`}
            >
              {state === "now" ? "Now" : state === "done" ? "Done" : `Phase ${i + 1}`}
            </p>
            <p className={`mt-1 font-medium ${state === "done" ? "text-fog" : "text-snow"}`}>{step.name}</p>
            <p className="text-sm text-fog">{step.when}</p>
            <p className="mt-2 text-sm text-white/55">{step.detail}</p>
          </li>
        );
      })}
    </ol>
  );
}
