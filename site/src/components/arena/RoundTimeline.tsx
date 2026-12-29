import { formatMinutes, formatWhen, type Phase, type RoundOverview } from "@/lib/rounds";

/**
 * One timeline step. `phases` lists the round phases during which this step
 * is the current one, so every phase (including "checking") maps to a "Now"
 * step instead of falling between steps.
 */
type Step = { key: string; phases: Phase[]; name: string; when: string; detail: string };

type TimelineRound = Pick<
  RoundOverview,
  "kind" | "phase" | "ai_allowed" | "setting_closes_at" | "solve_starts_at" | "solve_ends_at" | "check_minutes" | "max_problems_per_setter"
>;

function solveMinutes(round: TimelineRound): number | null {
  if (!round.solve_starts_at || !round.solve_ends_at) return null;
  return Math.round((Date.parse(round.solve_ends_at) - Date.parse(round.solve_starts_at)) / 60_000);
}

/**
 * Registration has no opens-at timestamp in the round data, so never invent
 * one (the old timeline hardcoded Round 1's opening date for every
 * AI-allowed round). Registration is open from when a round leaves draft
 * until solving starts; say exactly that, using the solve start we do have.
 * Callers that know an announced opening date may pass `registrationOpensAt`.
 */
function registrationWhen(round: TimelineRound, registrationOpensAt?: string | null): string {
  if (round.phase === "solving" || round.phase === "finished") return "Closed when solving started";
  if (registrationOpensAt && round.phase === "draft") return `Opens ${formatWhen(registrationOpensAt)}`;
  if (round.phase === "draft") return "Opens when this round is announced";
  return round.solve_starts_at ? `Open until solving starts, ${formatWhen(round.solve_starts_at)}` : "Open now";
}

function steps(round: TimelineRound, registrationOpensAt?: string | null): Step[] {
  if (round.kind === "round_zero") {
    // Round Zero is retired; this branch only describes a historical
    // round_zero record accurately if one is ever surfaced again.
    return [
      {
        key: "setting",
        phases: ["setting"],
        name: "Problem setting",
        when: `Until ${formatWhen(round.setting_closes_at)}`,
        detail: `Setters submit up to ${round.max_problems_per_setter} problems each`,
      },
      {
        key: "gauntlet",
        phases: ["gauntlet"],
        name: "Model gauntlet",
        when: "After setting closes",
        detail: "Every problem against 3+ models, 3 tries each",
      },
      {
        key: "checking",
        phases: ["checking", "solving"],
        name: "Human check",
        when: `${formatMinutes(round.check_minutes)} per problem`,
        detail: "3 checkers try each problem that beat every model",
      },
      {
        key: "finished",
        phases: ["finished"],
        name: "Results",
        when: "After the check",
        detail: "Go, rerun or stop: did enough problems beat SI?",
      },
    ];
  }

  const minutes = solveMinutes(round);
  const solveWhen = round.solve_starts_at ? formatWhen(round.solve_starts_at) : "Date to be announced";
  return [
    {
      key: "registration",
      phases: ["setting"],
      name: "Registration",
      when: registrationWhen(round, registrationOpensAt),
      detail: "Problems are set by the organizers; register as a solver",
    },
    round.ai_allowed
      ? {
          key: "baseline",
          phases: ["gauntlet", "checking"],
          name: "AI baseline and checks",
          when: "Published before solving",
          detail: "Honest AI-only score to calibrate against — not AI-proof",
        }
      : {
          key: "checks",
          phases: ["gauntlet", "checking"],
          name: "Problems and checks",
          when: "Before solving",
          detail: "Organizers finalise the problems and checks",
        },
    {
      key: "solving",
      phases: ["solving"],
      name: "Solve round",
      when: solveWhen,
      detail: round.ai_allowed
        ? minutes
          ? `${formatMinutes(minutes)}, AI tools allowed`
          : "AI tools allowed"
        : minutes
          ? `${formatMinutes(minutes)}, humans only`
          : "Humans only",
    },
    {
      key: "finished",
      phases: ["finished"],
      name: "Results",
      when: round.ai_allowed ? "After scoring and defence" : "After scoring",
      detail: round.ai_allowed ? "Offline scoring, decision log and live defence" : "Ratings and published results",
    },
  ];
}

export function RoundTimeline({
  round,
  registrationOpensAt,
}: {
  round: TimelineRound;
  /** Optional announced registration opening time, if the caller knows one. */
  registrationOpensAt?: string | null;
}) {
  const list = steps(round, registrationOpensAt);
  // Draft: nothing has started yet. Finished: everything is done — Results
  // must not stay "Now" forever. Otherwise the step covering the current
  // phase is "Now", earlier steps are done and later steps are upcoming.
  const active =
    round.phase === "finished" ? list.length : list.findIndex((step) => step.phases.includes(round.phase));
  return (
    <ol className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
      {list.map((step, i) => {
        const state = i === active ? "now" : i < active ? "done" : "later";
        return (
          <li
            key={step.key}
            aria-current={state === "now" ? "step" : undefined}
            data-state={state}
            className={`timeline-step border p-4 pt-5 ${
              state === "now" ? "border-machine/50 bg-machine/[0.07]" : "border-white/10 bg-white/[0.03]"
            }`}
          >
            <p
              className={`text-xs font-semibold uppercase tracking-[0.08em] ${
                state === "now" ? "text-machine" : "text-fog"
              }`}
            >
              {state === "now" ? "Now" : state === "done" ? "Done" : `Phase ${i + 1}`}
            </p>
            <p className={`mt-1 font-medium ${state === "done" ? "text-fog" : "text-snow"}`}>{step.name}</p>
            <p className="text-sm text-fog">{step.when}</p>
            <p className="mt-2 text-sm text-fog">{step.detail}</p>
          </li>
        );
      })}
    </ol>
  );
}
