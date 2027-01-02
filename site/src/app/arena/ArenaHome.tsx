"use client";

import Link from "next/link";
import { Loading, Notice, SecondaryButton, primaryLinkClass, secondaryLinkClass } from "@/components/arena/form";
import {
  asArray,
  PHASE_LABELS,
  displayRoundTitle,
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
import { Chip } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { supabase } from "@/lib/supabase";

const loadRounds = async () =>
  asArray<RoundListItem>(await unwrap(supabase().rpc("list_rounds"))).map((r) => ({
    ...r,
    title: displayRoundTitle(r.id, r.title),
  }));

export function ArenaHome() {
  const session = useSession();
  // list_rounds visibility depends on who is asking (drafts for admins), so the
  // load key carries the session identity: signing in/out reloads instead of
  // keeping the anonymous (or previous account's) list. While the session is
  // still resolving, wait rather than flashing the anonymous list first.
  const roundsKey =
    session.status === "unconfigured" || session.status === "loading"
      ? null
      : session.status === "signed_out"
        ? "arena-rounds:anon"
        : `arena-rounds:${session.user.id}`;
  const { state, reload } = useLoad(roundsKey, loadRounds);
  const now = useNow();

  return (
    <div className="space-y-16">

      {session.status === "unconfigured" ? (
        <Notice tone="info">Rounds show up here once the contest platform is connected.</Notice>
      ) : state.status === "loading" ? (
        <Loading label="Loading live round status…" />
      ) : state.status === "error" ? (
        <div className="max-w-md space-y-4">
          <Notice tone="error">{state.error.message}</Notice>
          <SecondaryButton type="button" onClick={reload}>
            Try again
          </SecondaryButton>
        </div>
      ) : (
        <RoundSections rounds={state.data.filter((r) => r.kind !== "round_zero")} now={now} signedIn={session.status === "signed_in"} />
      )}

      <Reveal><section aria-labelledby="how-heading" className="space-y-4">
        <h2 id="how-heading" className="text-2xl font-semibold tracking-tight text-snow">
          How a round works
        </h2>
        <ol className="grid gap-3 sm:grid-cols-3">
          {[
            {
              title: "1. Register and read the round",
              text: "Each round states its theme, rules, scoring and schedule up front, so you know exactly what you are training.",
            },
            {
              title: "2. Solve and log decisions",
              text: "AI-allowed rounds declare tools and require a decision log; classic rounds are no-AI. Each round states its rules up front.",
            },
            {
              title: "3. Defend, then read the editorial",
              text: "Top finishers defend live. Final standings and a teaching editorial show what each problem was training and how to upsolve it.",
            },
          ].map((step) => (
            <li key={step.title} className="card card-hover p-5">
              <p className="font-medium text-snow">{step.title}</p>
              <p className="mt-2 text-sm text-fog">{step.text}</p>
            </li>
          ))}
        </ol>
      </section></Reveal>
      <Reveal><section aria-labelledby="scoring-heading" className="border-t border-white/10 pt-8">
        <h2 id="scoring-heading" className="text-2xl font-semibold tracking-tight text-snow">How scoring stays honest</h2>
        <div className="mt-4 grid gap-4 text-sm leading-relaxed text-fog sm:grid-cols-3">
          <p><strong className="text-snow">Tasks — 7,500.</strong> Five Round 1 tasks, checked offline against sealed criteria. In-platform verdicts are provisional.</p>
          <p><strong className="text-snow">Decision log — 1,000.</strong> Required for top-10 eligibility. We score judgment and verification, not just the final artefact.</p>
          <p><strong className="text-snow">Live defence — 1,000.</strong> Top finishers explain and adapt their solutions live, under follow-up questions.</p>
        </div>
      </section></Reveal>
    </div>
  );
}

function RoundSections({ rounds, now, signedIn }: { rounds: RoundListItem[]; now: number; signedIn: boolean }) {
  if (rounds.length === 0) {
    return (
      <section className="card card-hover mount-fade max-w-2xl space-y-3 p-6 sm:p-8">
        <h2 className="text-2xl font-semibold tracking-tight text-snow">No rounds are open right now</h2>
        <p className="text-fog">Check back for the next round, or train in Companies meanwhile.</p>
        <div className="flex flex-wrap gap-3"><Link href="/companies/" className={primaryLinkClass}>Train in Companies</Link>{!signedIn && <Link href="/signup/?next=%2Farena%2F" className={secondaryLinkClass}>Create an account</Link>}</div>
      </section>
    );
  }

  const current = rounds.filter((r) => r.phase === "solving" && r.solve_starts_at && r.solve_ends_at && now >= Date.parse(r.solve_starts_at) && now <= Date.parse(r.solve_ends_at));
  const upcoming = rounds
    .filter((r) => !current.includes(r) && r.phase !== "finished")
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
      <h2 className="text-2xl font-semibold tracking-tight text-snow">{title}</h2>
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
      className={`card card-hover p-5 sm:p-6 ${live ? "border-machine/40" : ""}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-fog">
            {isZero ? "Round zero" : "Rated round"} · #{round.id}
          </p>
          <h3 className="mt-1 break-words text-xl font-semibold tracking-tight text-snow">{round.title}</h3>
        </div>
        <Chip tone={live ? "live" : round.phase === "draft" ? "human" : "neutral"}>
          {live && <span aria-hidden="true" className="chip-dot animate-pulse-dot" />}
          {live ? "Live" : round.kind === "rated" && round.phase === "setting" ? "Registration" : PHASE_LABELS[round.phase]}
        </Chip>
      </div>

      <p className="mt-3 text-sm text-fog">
        {round.solve_starts_at
          ? `Solve round ${formatWhen(round.solve_starts_at)}${starts !== null && now > 0 && starts > now ? ` (${formatRelative(starts - now)})` : ""}${ends !== null && live && now > 0 ? ` · ends ${formatRelative(ends - now)}` : ""}`
          : isZero
            ? `Problem setting closes ${formatWhen(round.setting_closes_at)}`
            : "Solve date announced after problem review"}
        {" · "}
        {plural(round.solvers, isZero ? "checker" : "solver")} · {round.kind === "rated" ? plural(round.survivors, "task") : plural(round.survivors, "reviewed problem")}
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
            {isZero ? "Round details" : round.phase === "draft" ? "Organizer preview" : "Round details & registration"}
          </Link>
        )}
        {live && <Link href={roundPath(round.id)} className={secondaryLinkClass}>Overview</Link>}
        {!isZero && round.phase === "finished" && <Link href={`/round/editorial/?id=${round.id}`} className={secondaryLinkClass}>Editorial & upsolve</Link>}
        {!isZero && round.phase !== "draft" && round.phase !== "finished" && (
          <Link href={standingsPath(round.id)} className={secondaryLinkClass}>Standings</Link>
        )}
      </div>
    </li>
  );
}
