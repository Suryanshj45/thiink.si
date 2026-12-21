"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { ProblemTabs, ProblemView } from "@/components/arena/ProblemView";
import { StandingsTable } from "@/components/arena/StandingsTable";
import {
  AuthCard,
  Loading,
  Notice,
  PrimaryButton,
  SecondaryButton,
  inputClass,
  primaryLinkClass,
  secondaryLinkClass,
} from "@/components/arena/form";
import { withNext } from "@/lib/arena";
import {
  adminRoundPath,
  errorMessage,
  fetchRoundOverview,
  formatClock,
  formatWhen,
  parseRoundId,
  plural,
  roundPath,
  serverTime,
  solvePath,
  standingsPath,
  unwrap,
  useLoad,
  useNow,
  type ProblemStat,
  type RoundOverview,
  type SolveProblem,
} from "@/lib/rounds";
import { useSession, type Session } from "@/lib/session";
import { supabase } from "@/lib/supabase";

export function SolveRoom() {
  const id = parseRoundId(useSearchParams().get("id"));
  const session = useSession();
  const viewer = session.status === "signed_in" || session.status === "error" ? session.user.id : session.status;
  const ready = id !== null && session.status !== "loading" && session.status !== "unconfigured";
  const load = useCallback(() => fetchRoundOverview(id ?? 0), [id]);
  const { state, reload } = useLoad(ready ? `solve:${id}:${viewer}` : null, load);

  if (id === null) return <SolveMissing />;
  if (session.status === "unconfigured") {
    return <Notice tone="info">The solve room opens once the contest platform is connected.</Notice>;
  }
  if (state.status === "loading") return <Loading label="Loading the solve room…" />;
  if (state.status === "error") {
    if (state.error.code === "round_not_found") return <SolveMissing />;
    return (
      <div className="max-w-md space-y-4">
        <Notice tone="error">{state.error.message}</Notice>
        <SecondaryButton type="button" onClick={reload}>
          Try again
        </SecondaryButton>
      </div>
    );
  }
  return <Room round={state.data.round} offsetMs={state.data.offsetMs} session={session} reload={reload} />;
}

function SolveMissing() {
  return (
    <div className="mx-auto max-w-md">
      <AuthCard
        title="Round not found"
        lead="Check the link: solve rooms look like thiink.si/round/solve/?id=12. Rounds stay hidden until the organizer opens them."
      >
        <Link href="/arena/" className={`${primaryLinkClass} w-full`}>
          See all rounds
        </Link>
      </AuthCard>
    </div>
  );
}

function Room({
  round,
  offsetMs,
  session,
  reload,
}: {
  round: RoundOverview;
  offsetMs: number;
  session: Session;
  reload: () => void;
}) {
  const now = serverTime(useNow(), offsetMs, round.server_now);
  const starts = round.solve_starts_at ? Date.parse(round.solve_starts_at) : null;
  const ends = round.solve_ends_at ? Date.parse(round.solve_ends_at) : null;
  const started = starts !== null && now >= starts;
  const live = round.phase === "solving" && started && ends !== null && now <= ends;
  const myUserId = session.status === "signed_in" || session.status === "error" ? session.user.id : null;
  const isAdmin = session.status === "signed_in" && !!session.profile?.is_admin;
  // Draft / not-yet-started rounds are sealed in the database for everyone
  // except organizers, so a preview here can only ever be an admin's.
  const adminPreview = isAdmin && !live;

  return (
    <div className="space-y-8">
      <header className="border-b border-white/10 pb-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-fog">
          {round.kind === "round_zero" ? "Round zero" : "Rated round"} · #{round.id} · Solve room
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <h1 className="min-w-0 break-words font-serif text-3xl leading-tight text-snow sm:text-4xl">
            {round.title}
          </h1>
          {live && ends !== null && (
            <p className="text-right">
              <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-machine">Time left</span>
              <span className="font-mono text-2xl text-snow">{formatClock(ends - now)}</span>
            </p>
          )}
        </div>
        <p className="mt-2 max-w-3xl text-sm text-fog">
          {adminPreview
            ? `Organizer preview — ${round.phase} phase, hidden from contestants and the public. Statements below are exactly what solvers will see; answers are not accepted until the round is live.`
            : "Humans against the machine: every problem here survived the model gauntlet."}{" "}
          {plural(round.solvers, "solver")} registered.
        </p>
        <nav aria-label="Round" className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
          {isAdmin && (
            <Link href={adminRoundPath(round.id)} className="text-machine underline-offset-4 hover:underline">
              Organizer console
            </Link>
          )}
          <Link href={roundPath(round.id)} className="text-machine underline-offset-4 hover:underline">
            Round overview
          </Link>
          <Link href={standingsPath(round.id)} className="text-machine underline-offset-4 hover:underline">
            Standings
          </Link>
          <Link href="/rules/" className="text-machine underline-offset-4 hover:underline">
            Arena rules
          </Link>
        </nav>
      </header>

      {!started && !adminPreview ? (
        <NotStarted round={round} now={now} starts={starts} session={session} />
      ) : (
        <>
          {adminPreview && !started ? (
            <Notice tone="info">
              Preview only: solving opens{" "}
              {round.solve_starts_at ? formatWhen(round.solve_starts_at) : "once a solve window is set"}
              {round.solve_ends_at ? ` and closes ${formatWhen(round.solve_ends_at)}` : ""}. Move the phase in
              the organizer console when you are ready to open registration and solving.
            </Notice>
          ) : round.phase === "finished" ? (
            <Notice tone="info">
              This round is finished. Problems stay readable below, with setter credit and how many humans solved
              each one.
            </Notice>
          ) : !live ? (
            <Notice tone="info">
              The solve window {ends !== null && now > ends ? "has closed" : "isn't running right now"}. Problems are
              readable; answers open only while the round is live.
            </Notice>
          ) : (
            <FairPlayNotice aiAllowed={round.ai_allowed} />
          )}
          <Problems round={round} live={live} session={session} />
          <section aria-labelledby="standings-heading" className="space-y-4">
            <h2 id="standings-heading" className="font-serif text-3xl text-snow">
              Standings
            </h2>
            <StandingsTable roundId={round.id} myUserId={myUserId} />
          </section>
          {round.phase === "finished" && <FinishedStats roundId={round.id} />}
        </>
      )}

      {started && round.phase !== "finished" && (
        <p className="text-sm text-fog">
          Something look wrong? <button type="button" onClick={reload} className="underline-offset-4 hover:text-snow hover:underline">Reload the round</button>{" "}
          — the server clock decides every deadline.
        </p>
      )}
    </div>
  );
}

function NotStarted({
  round,
  now,
  starts,
  session,
}: {
  round: RoundOverview;
  now: number;
  starts: number | null;
  session: Session;
}) {
  const reg = round.my_registration;
  return (
    <section className="max-w-2xl space-y-5 rounded-3xl border border-white/10 bg-ink-2/80 p-6 sm:p-8">
      <h2 className="font-serif text-3xl text-snow">
        {round.phase === "draft" ? "Still being prepared" : "The solve round hasn't started"}
      </h2>
      {starts !== null && round.solve_starts_at ? (
        <p className="text-fog">
          Solving opens <span className="text-snow">{formatWhen(round.solve_starts_at)}</span>
          {starts > now && (
            <>
              {" "}
              — in <span className="font-mono text-machine">{formatClock(starts - now)}</span>
            </>
          )}
          . Problems stay sealed until then, so nobody gets a head start.
        </p>
      ) : (
        <p className="text-fog">
          The solve date is announced once the problems survive the model gauntlet. Problems stay sealed until the
          round starts.
        </p>
      )}
      {session.status === "signed_out" ? (
        <div className="flex flex-wrap gap-3">
          <Link href={withNext("/signin/", solvePath(round.id))} className={primaryLinkClass}>
            Sign in to register
          </Link>
          <Link href={withNext("/signup/", roundPath(round.id))} className={secondaryLinkClass}>
            Create an account
          </Link>
        </div>
      ) : reg?.as_solver ? (
        <Notice tone="success">You&apos;re registered as a solver. Come back when the clock starts.</Notice>
      ) : (
        <div className="flex flex-wrap gap-3">
          <Link href={roundPath(round.id)} className={primaryLinkClass}>
            Register as a solver
          </Link>
        </div>
      )}
    </section>
  );
}

function FairPlayNotice({ aiAllowed }: { aiAllowed: boolean }) {
  if (aiAllowed) {
    return (
      <Notice tone="info">
        AI-allowed research round: AI tools are allowed — declare the models and tools you used in your decision log
        (required for top-10 eligibility). You are scored against a published AI-only baseline. The in-platform
        verdict and standings are provisional: almost every submission shows &ldquo;wrong&rdquo; here, and final
        scoring is by the published checker after the window closes. Your last submission per problem counts.
        Paste, copy and tab-switch events are recorded as process evidence.
      </Notice>
    );
  }
  return (
    <Notice tone="info">
      Fair play: solve with your own mind — no AI tools, no searching for answers. Paste, copy and tab-switch events in
      this room are recorded for the organizer. Wrong tries cost 10 penalty minutes, so think before you send.
    </Notice>
  );
}

/** Records paste/copy/tab-hidden events while the round is live, throttled per kind. */
function useFairPlayLogging(roundId: number, live: boolean, signedIn: boolean) {
  const last = useRef<Record<string, number>>({});
  useEffect(() => {
    if (!live || !signedIn) return;
    const log = (kind: string) => {
      const t = Date.now();
      if (t - (last.current[kind] ?? 0) < 10_000) return;
      last.current[kind] = t;
      void supabase()
        .rpc("log_fairplay_event", { p_round_id: roundId, p_kind: kind })
        .then(() => undefined, () => undefined);
    };
    const onPaste = () => log("paste");
    const onCopy = () => log("copy");
    const onVisibility = () => log(document.hidden ? "hidden" : "visible");
    document.addEventListener("paste", onPaste);
    document.addEventListener("copy", onCopy);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("paste", onPaste);
      document.removeEventListener("copy", onCopy);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [roundId, live, signedIn]);
}

function Problems({ round, live, session }: { round: RoundOverview; live: boolean; session: Session }) {
  const load = useCallback(
    () => unwrap(supabase().rpc("get_round_problems", { p_round_id: round.id })) as Promise<SolveProblem[]>,
    [round.id],
  );
  const { state, reload } = useLoad(`problems:${round.id}`, load);
  const [verdicts, setVerdicts] = useState<Record<string, "accepted" | "wrong">>({});
  const [selected, setSelected] = useState<string | null>(() =>
    typeof window === "undefined" ? null : (location.hash.match(/^#problem-([A-Z])$/)?.[1] ?? null),
  );
  const select = (letter: string) => {
    setSelected(letter);
    history.replaceState(null, "", `#problem-${letter}`);
  };
  useFairPlayLogging(round.id, live, session.status === "signed_in");

  if (state.status === "loading") return <Loading label="Unsealing problems…" />;
  if (state.status === "error") {
    return (
      <div className="max-w-md space-y-4">
        <Notice tone="error">{state.error.message}</Notice>
        <SecondaryButton type="button" onClick={reload}>
          Try again
        </SecondaryButton>
      </div>
    );
  }
  if (state.data.length === 0) {
    return (
      <Notice tone="info">
        No problems are in this round yet. The organizer adds the gauntlet survivors before solving opens.
      </Notice>
    );
  }

  const verdictOf = (p: SolveProblem) => verdicts[p.problem_id] ?? p.my_verdict;
  const solved = state.data.filter((p) => verdictOf(p) === "accepted").length;
  const current = state.data.find((p) => p.letter === selected) ?? state.data[0];

  return (
    <section aria-labelledby="problems-heading">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="problems-heading" className="sr-only">
          Problems
        </h2>
        <p className="font-mono text-xs text-fog">
          {round.ai_allowed
            ? `${state.data.length} tasks · offline scoring`
            : `Solved ${solved} of ${state.data.length}`}
        </p>
      </div>
      <ProblemTabs
        problems={state.data}
        selected={current.letter}
        verdicts={Object.fromEntries(state.data.map((p) => [p.problem_id, verdictOf(p)]))}
        onSelect={select}
      />
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
        <ProblemCard
          key={current.problem_id}
          problem={current}
          verdict={verdictOf(current)}
          live={live}
          session={session}
          round={round}
          onVerdict={(v) => setVerdicts((prev) => ({ ...prev, [current.problem_id]: v }))}
        />
        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="overflow-hidden rounded-lg border border-white/10">
            <p className="border-b border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-fog">
              Problems
            </p>
            {state.data.map((p) => {
              const v = verdictOf(p);
              return (
                <button
                  key={p.problem_id}
                  type="button"
                  onClick={() => select(p.letter)}
                  aria-current={p.letter === current.letter ? "true" : undefined}
                  className={`flex w-full items-baseline gap-3 px-4 py-2.5 text-left text-sm transition ${
                    p.letter === current.letter ? "bg-machine/[0.08] text-snow" : "text-fog hover:bg-white/[0.03] hover:text-snow"
                  }`}
                >
                  <span className="font-mono text-machine">{p.letter}</span>
                  <span className="min-w-0 flex-1 truncate">{p.title}</span>
                  {v === "accepted" && <span aria-label="solved" className="text-emerald-300">✓</span>}
                  {v === "wrong" && <span aria-label="tried" className="text-rose-300">✗</span>}
                  {p.points !== null && <span className="font-mono text-xs">{p.points}</span>}
                </button>
              );
            })}
          </div>
          <div className="rounded-lg border border-white/10 px-4 py-3 text-sm text-fog">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em]">Round</p>
            <dl className="mt-2 space-y-1.5">
              <div className="flex justify-between gap-3">
                <dt>Phase</dt>
                <dd className="text-snow">{round.phase}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt>Solvers</dt>
                <dd className="text-snow">{round.solvers}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt>AI tools</dt>
                <dd className="text-snow">{round.ai_allowed ? "allowed" : "not allowed"}</dd>
              </div>
            </dl>
            <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
              <Link href={standingsPath(round.id)} className="text-machine underline-offset-4 hover:underline">
                Standings
              </Link>
              <Link href="/rules/" className="text-machine underline-offset-4 hover:underline">
                Rules
              </Link>
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

function ProblemCard({
  problem,
  verdict,
  live,
  session,
  round,
  onVerdict,
}: {
  problem: SolveProblem;
  verdict: "accepted" | "wrong" | null;
  live: boolean;
  session: Session;
  round: RoundOverview;
  onVerdict: (v: "accepted" | "wrong") => void;
}) {
  const [answer, setAnswer] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [justSent, setJustSent] = useState<"accepted" | "wrong" | null>(null);
  const accepted = verdict === "accepted";
  const registered = round.my_registration?.as_solver ?? false;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!answer.trim()) {
      setError("Write an answer first.");
      return;
    }
    setBusy(true);
    setError(null);
    setJustSent(null);
    try {
      const result = await unwrap(
        supabase().rpc("submit_answer", { p_problem_id: problem.problem_id, p_answer: answer.trim() }),
      );
      const v = result === "accepted" ? "accepted" : "wrong";
      onVerdict(v);
      setJustSent(v);
      if (v === "accepted") setAnswer("");
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <ProblemView problem={problem} status={verdict}>
      <div className="mt-10 rounded-lg border border-white/12 bg-white/[0.02] p-5">
        <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-fog">Submit</h4>
        <p className="mt-2 font-mono text-[13px] text-fog">
          Format: <span className="text-snow">{problem.answer_format}</span>
        </p>
        <div className="mt-4">

        {accepted ? (
          <Notice tone="success">Accepted. You out-thought the machine on this one.</Notice>
        ) : !live ? (
          <p className="text-sm text-fog">
            {round.phase === "finished"
              ? "Answers are closed for this round."
              : round.phase === "draft"
                ? "Organizer preview — answers are not accepted while the round is in draft."
                : "Answers open while the round is live."}
          </p>
        ) : session.status === "signed_out" ? (
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm text-fog">Sign in and register as a solver to answer.</p>
            <Link href={withNext("/signin/", solvePath(round.id))} className={primaryLinkClass}>
              Sign in
            </Link>
          </div>
        ) : session.status === "signed_in" && !session.profile ? (
          <Link href={withNext("/onboarding/", solvePath(round.id))} className={primaryLinkClass}>
            Choose your handle first
          </Link>
        ) : !registered ? (
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm text-fog">You&apos;re not registered as a solver in this round.</p>
            <Link href={roundPath(round.id)} className={primaryLinkClass}>
              Register
            </Link>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-3">
            <label htmlFor={`answer-${problem.problem_id}`} className="block text-sm font-medium text-snow">
              Your answer
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id={`answer-${problem.problem_id}`}
                value={answer}
                onChange={(e) => {
                  setAnswer(e.target.value);
                  setError(null);
                }}
                maxLength={200}
                autoComplete="off"
                placeholder={problem.answer_format}
                className={`${inputClass} sm:flex-1`}
              />
              <PrimaryButton type="submit" busy={busy} className="sm:w-auto">
                {busy ? "Checking…" : "Submit answer"}
              </PrimaryButton>
            </div>
            {justSent === "wrong" &&
              (round.ai_allowed ? (
                <Notice tone="info">
                  Submission recorded. That verdict is provisional — final scoring is offline by the published checker,
                  and your last submission counts. You can revise and resubmit.
                </Notice>
              ) : (
                <Notice tone="error">Wrong answer — that try costs 10 penalty minutes. Think again; you can retry.</Notice>
              ))}
            {error && <Notice tone="error">{error}</Notice>}
          </form>
        )}
        </div>
      </div>
    </ProblemView>
  );
}

function FinishedStats({ roundId }: { roundId: number }) {
  const load = useCallback(
    () => unwrap(supabase().rpc("get_problem_stats", { p_round_id: roundId })) as Promise<ProblemStat[]>,
    [roundId],
  );
  const { state } = useLoad(`stats:${roundId}`, load);

  if (state.status !== "ready" || state.data.length === 0) return null;
  return (
    <section aria-labelledby="credit-heading" className="space-y-4">
      <h2 id="credit-heading" className="font-serif text-3xl text-snow">
        Setter credit
      </h2>
      <ul className="divide-y divide-white/8 rounded-2xl border border-white/10">
        {state.data.map((s) => (
          <li key={s.problem_id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3 text-sm">
            <span className="min-w-0 break-words text-snow">
              <span className="mr-2 font-mono text-machine">{s.letter}</span>
              {s.title}
            </span>
            <span className="text-fog">
              set by <span className="text-snow">@{s.setter_handle}</span> · {plural(s.humans_solved, "human")} solved
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
