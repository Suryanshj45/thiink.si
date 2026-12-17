"use client";

import Link from "next/link";
import { Loading, Notice, SecondaryButton, primaryLinkClass, secondaryLinkClass } from "@/components/arena/form";
import {
  PHASE_LABELS,
  formatRelative,
  formatWhen,
  plural,
  roundPath,
  solvePath,
  standingsPath,
  unwrap,
  useLoad,
  useNow,
  type RoundListItem,
} from "@/lib/rounds";
import { useSession } from "@/lib/session";
import { supabase } from "@/lib/supabase";

const loadRounds = () => unwrap(supabase().rpc("list_rounds")) as Promise<RoundListItem[]>;

export function ArenaHome() {
  const session = useSession();
  const { state, reload } = useLoad(session.status === "unconfigured" ? null : "arena-rounds", loadRounds);
  const now = useNow();

  return (
    <div className="space-y-12">
      <header className="max-w-3xl space-y-4">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-fog">thiink.si Arena</p>
        <h1 className="font-serif text-5xl leading-tight text-snow sm:text-6xl">
          Can you out-thiink <span className="bg-duo bg-clip-text text-transparent">the machine?</span>
        </h1>
        <p className="text-lg text-fog">
          Weekly rounds training the human intelligence AI can&apos;t fake: research-style problems where human + AI
          is measured against a published AI-only baseline, alongside classic no-AI rounds. A board that means more
          as the machines get smarter.
        </p>
        <FeaturedRound signedOut={session.status === "signed_out"} />
        <div className="flex flex-wrap gap-3 pt-1">
          {session.status === "signed_out" && (
            <>
              <Link href="/signup/?next=%2Farena%2F" className={primaryLinkClass}>
                Create an account
              </Link>
              <Link href="/signin/?next=%2Farena%2F" className={secondaryLinkClass}>
                Sign in
              </Link>
            </>
          )}
          <Link href="/rules/" className={secondaryLinkClass}>
            Arena rules
          </Link>
        </div>
      </header>

      {session.status === "unconfigured" ? (
        <Notice tone="info">Rounds show up here once the contest platform is connected.</Notice>
      ) : state.status === "loading" ? (
        <Loading label="Loading rounds…" />
      ) : state.status === "error" ? (
        <div className="max-w-md space-y-4">
          <Notice tone="error">{state.error.message}</Notice>
          <SecondaryButton type="button" onClick={reload}>
            Try again
          </SecondaryButton>
        </div>
      ) : (
        <RoundSections rounds={state.data} now={now} />
      )}

      <section aria-labelledby="how-heading" className="space-y-4">
        <h2 id="how-heading" className="font-serif text-3xl text-snow">
          How a round works
        </h2>
        <ol className="grid gap-3 sm:grid-cols-3">
          {[
            {
              title: "1. Register and see the baseline",
              text: "We publish the AI-only score before solving opens, so you know exactly what the machine achieved alone.",
            },
            {
              title: "2. Solve and log decisions",
              text: "AI-allowed rounds declare tools and require a decision log; classic rounds are no-AI. Each round states its rules up front.",
            },
            {
              title: "3. Defend, then read the editorial",
              text: "Top finishers defend live. Final standings and an editorial show where humans matched, beat or fell short of the baseline.",
            },
          ].map((step) => (
            <li key={step.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <p className="font-medium text-snow">{step.title}</p>
              <p className="mt-2 text-sm text-fog">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="scoring-heading" className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <h2 id="scoring-heading" className="font-serif text-3xl text-snow">How scoring stays honest</h2>
        <div className="mt-4 grid gap-4 text-sm leading-relaxed text-fog sm:grid-cols-3">
          <p><strong className="text-snow">Tasks — 7,500.</strong> Five Round 1 tasks, checked offline against sealed criteria. In-platform verdicts are provisional.</p>
          <p><strong className="text-snow">Decision log — 1,000.</strong> Required for top-10 eligibility. We score judgment and verification, not just the final artefact.</p>
          <p><strong className="text-snow">Live defence — 1,000.</strong> Top finishers explain and adapt. Speed-to-baseline is a badge and tiebreak, not the whole game.</p>
        </div>
      </section>
    </div>
  );
}

function FeaturedRound({ signedOut }: { signedOut: boolean }) {
  return (
    <section aria-labelledby="round1-heading" className="overflow-hidden rounded-3xl border border-machine/30 bg-machine/[0.05] p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-machine">Round 1 · Calibration round</p>
          <h2 id="round1-heading" className="mt-2 font-serif text-4xl leading-tight text-snow">Break the AI</h2>
        </div>
        <span className="rounded-full border border-machine/50 px-3 py-1 text-xs text-machine">AI allowed</span>
      </div>
      <p className="mt-3 max-w-2xl leading-relaxed text-fog">
        Registration opens <strong className="text-snow">7 January 2027</strong>. Solving runs{" "}
        <strong className="text-snow">9 January 10:00 IST → 11 January 10:00 IST</strong>. The AI-only
        baseline is <strong className="text-snow">6,257 / 7,500 (83%)</strong> — published before you start,
        not hidden until after.
      </p>
      <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
        {[
          ["5 tasks", "Counterexample to failure classification"],
          ["~4 hours", "Of focused work inside a 48-hour window"],
          ["9,500 total", "Tasks + decision log + live defence"],
        ].map(([value, label]) => (
          <div key={value} className="rounded-2xl border border-white/10 bg-ink/50 p-4">
            <dt className="sr-only">{label}</dt>
            <dd className="font-serif text-3xl text-snow">{value}</dd>
            <dd className="mt-1 text-fog">{label}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 flex flex-wrap gap-3">
        {signedOut ? (
          <Link href="/signup/?next=%2Farena%2F" className={primaryLinkClass}>Create account for Round 1</Link>
        ) : (
          <Link href="/manifesto/" className={primaryLinkClass}>Why Round 1 is calibrated this way</Link>
        )}
        <Link href="/rules/" className={secondaryLinkClass}>Read the rules</Link>
      </div>
    </section>
  );
}

function RoundSections({ rounds, now }: { rounds: RoundListItem[]; now: number }) {
  if (rounds.length === 0) {
    return (
      <section className="max-w-2xl space-y-3 rounded-3xl border border-white/10 bg-ink-2/80 p-6 sm:p-8">
        <h2 className="font-serif text-3xl text-snow">Registration opens 7 January</h2>
        <p className="text-fog">
          Round 1 tasks and the AI baseline are ready. Create an account now so registration is one tap
          when it opens; solving starts 9 January at 10:00 IST.
        </p>
      </section>
    );
  }

  const current = rounds.filter((r) => r.phase === "solving");
  const upcoming = rounds
    .filter((r) => r.phase !== "solving" && r.phase !== "finished")
    .sort((a, b) => Date.parse(a.solve_starts_at ?? a.setting_closes_at) - Date.parse(b.solve_starts_at ?? b.setting_closes_at));
  const past = rounds.filter((r) => r.phase === "finished");

  return (
    <div className="space-y-10">
      {current.length > 0 && <Section title="Live now" rounds={current} now={now} live />}
      {upcoming.length > 0 && <Section title="Coming up" rounds={upcoming} now={now} />}
      {past.length > 0 && <Section title="Past rounds" rounds={past} now={now} />}
    </div>
  );
}

function Section({
  title,
  rounds,
  now,
  live = false,
}: {
  title: string;
  rounds: RoundListItem[];
  now: number;
  live?: boolean;
}) {
  return (
    <section aria-label={title} className="space-y-4">
      <h2 className="font-serif text-3xl text-snow">{title}</h2>
      <ul className="space-y-3">
        {rounds.map((round) => (
          <RoundCard key={round.id} round={round} now={now} live={live} />
        ))}
      </ul>
    </section>
  );
}

function RoundCard({ round, now, live }: { round: RoundListItem; now: number; live: boolean }) {
  const starts = round.solve_starts_at ? Date.parse(round.solve_starts_at) : null;
  const ends = round.solve_ends_at ? Date.parse(round.solve_ends_at) : null;
  const isZero = round.kind === "round_zero";

  return (
    <li
      className={`rounded-3xl border p-5 sm:p-6 ${
        live ? "border-machine/40 bg-machine/[0.05]" : "border-white/10 bg-white/[0.03]"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div className="min-w-0">
          <p className="font-mono text-xs uppercase tracking-wider text-fog">
            {isZero ? "Round zero" : "Rated round"} · #{round.id}
          </p>
          <h3 className="mt-1 break-words font-serif text-2xl text-snow">{round.title}</h3>
        </div>
        <span
          className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs ${
            live ? "border-machine/60 text-machine" : "border-white/15 text-fog"
          }`}
        >
          {live ? "Live" : PHASE_LABELS[round.phase]}
        </span>
      </div>

      <p className="mt-3 text-sm text-fog">
        {round.solve_starts_at
          ? `Solve round ${formatWhen(round.solve_starts_at)}${starts !== null && now > 0 && starts > now ? ` (${formatRelative(starts - now)})` : ""}${ends !== null && live && now > 0 ? ` · ends ${formatRelative(ends - now)}` : ""}`
          : isZero
            ? `Problem setting closes ${formatWhen(round.setting_closes_at)}`
            : "Solve date announced after the gauntlet"}
        {" · "}
        {plural(round.solvers, isZero ? "checker" : "solver")} · {plural(round.survivors, "gauntlet survivor")}
      </p>

      <div className="mt-4 flex flex-wrap gap-3">
        {live ? (
          <Link href={solvePath(round.id)} className={primaryLinkClass}>
            Enter the solve room
          </Link>
        ) : round.phase === "finished" ? (
          <Link href={standingsPath(round.id)} className={primaryLinkClass}>
            Final standings
          </Link>
        ) : (
          <Link href={roundPath(round.id)} className={primaryLinkClass}>
            {isZero ? "Round details" : "Register"}
          </Link>
        )}
        <Link href={roundPath(round.id)} className={secondaryLinkClass}>
          Overview
        </Link>
        {!isZero && round.phase !== "draft" && (
          <Link href={standingsPath(round.id)} className={secondaryLinkClass}>
            Standings
          </Link>
        )}
      </div>
    </li>
  );
}
