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
              title: "1. The gauntlet",
              text: "We publish an AI-only baseline for every task, so your score measures human uplift over the machine.",
            },
            {
              title: "2. The solve round",
              text: "AI-allowed research rounds declare their tools and log decisions; classic rounds are no-AI. Each round states its rules.",
            },
            {
              title: "3. The board",
              text: "Per-task profiles and final standings land with an editorial showing exactly where the AI baseline fell short.",
            },
          ].map((step) => (
            <li key={step.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <p className="font-medium text-snow">{step.title}</p>
              <p className="mt-2 text-sm text-fog">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

function RoundSections({ rounds, now }: { rounds: RoundListItem[]; now: number }) {
  if (rounds.length === 0) {
    return (
      <section className="max-w-2xl space-y-3 rounded-3xl border border-white/10 bg-ink-2/80 p-6 sm:p-8">
        <h2 className="font-serif text-3xl text-snow">The first round is being prepared</h2>
        <p className="text-fog">
          Problems are facing the model gauntlet now. Create an account and you&apos;ll be ready the moment registration
          opens.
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
