"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import {
  ContestHeader,
  ProblemNav,
  RailPanel,
  RoundFacts,
  useProblemKeys,
  WorkspaceGrid,
} from "@/components/arena/ContestWorkspace";
import { DecisionLogForm } from "@/components/arena/DecisionLogForm";
import { ProblemTabs, ProblemView } from "@/components/arena/ProblemView";
import { StandingsTable } from "@/components/arena/StandingsTable";
import {
  AuthCard,
  Loading,
  Notice,
  PrimaryButton,
  Skeleton,
  SecondaryButton,
  inputClass,
  primaryLinkClass,
  secondaryLinkClass,
} from "@/components/arena/form";
import { withNext } from "@/lib/arena";
import {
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
    <div>
      <ContestHeader
        round={round}
        now={now}
        live={live}
        isAdmin={isAdmin}
        adminPreview={adminPreview}
        context="solve"
      />
      {adminPreview && (
        <p className="mt-4 border-l border-white/20 pl-4 text-sm leading-6 text-fog">
          <span className="font-medium text-snow">Organizer preview.</span> {round.phase} phase, hidden from
          contestants and the public — this is exactly the solver workspace. Answers are not accepted until the
          round is live; move the phase in the organizer console when ready.
        </p>
      )}

      {!started && !adminPreview ? (
        <div className="grid items-start gap-10 pt-8 xl:grid-cols-[minmax(0,880px)_288px] xl:justify-center">
          <NotStarted round={round} now={now} starts={starts} session={session} />
          <RoundFacts round={round} />
        </div>
      ) : (
        <>
          {round.phase === "finished" ? (
            <p className="mt-4 border-l border-white/20 pl-4 text-sm leading-6 text-fog">
              This round is finished. Problems stay readable, with setter credit and how many humans solved each one.
            </p>
          ) : !live && !adminPreview ? (
            <p className="mt-4 border-l border-white/20 pl-4 text-sm leading-6 text-fog">
              The solve window {ends !== null && now > ends ? "has closed" : "isn't running right now"}. Problems
              are readable; answers open only while the round is live.
            </p>
          ) : live ? (
            <div className="mt-4 text-sm leading-6 [&>div]:border-0 [&>div]:bg-transparent [&>div]:p-0">
              <FairPlayNotice aiAllowed={round.ai_allowed} />
            </div>
          ) : null}
          <Problems round={round} live={live} session={session} myUserId={myUserId} />
          {round.ai_allowed && session.status === "signed_in" && (
            <div className="pt-12">
              <DecisionLogForm
                roundId={round.id}
                editable={live || (ends !== null && now <= ends + 24 * 60 * 60 * 1000 && round.phase !== "draft")}
              />
            </div>
          )}
          {round.phase === "finished" && <FinishedStats roundId={round.id} />}
        </>
      )}

      {started && round.phase !== "finished" && (
        <p className="pt-6 text-[13px] text-fog">
          Something look wrong?{" "}
          <button type="button" onClick={reload} className="underline-offset-4 hover:text-snow hover:underline">
            Reload the round
          </button>{" "}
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
    <section className="space-y-5 rounded-md border border-white/10 bg-white/[0.02] p-6">
      <h2 className="text-2xl font-semibold text-snow">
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

function Problems({
  round,
  live,
  session,
  myUserId,
}: {
  round: RoundOverview;
  live: boolean;
  session: Session;
  myUserId: string | null;
}) {
  const load = useCallback(
    () => unwrap(supabase().rpc("get_round_problems", { p_round_id: round.id })) as Promise<SolveProblem[]>,
    [round.id],
  );
  const { state, reload } = useLoad(`problems:${round.id}`, load);
  const [verdicts, setVerdicts] = useState<Record<string, "accepted" | "wrong">>({});
  const [selected, setSelected] = useState<string | null>(() =>
    typeof window === "undefined" ? null : (location.hash.match(/^#problem-([A-Z])$/)?.[1] ?? null),
  );
  const select = useCallback((letter: string) => {
    setSelected(letter);
    history.replaceState(null, "", `#problem-${letter}`);
  }, []);
  useFairPlayLogging(round.id, live, session.status === "signed_in");

  useEffect(() => {
    const onHash = () => {
      const letter = location.hash.match(/^#problem-([A-Z])$/)?.[1];
      if (letter) setSelected(letter);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const problems = state.status === "ready" ? state.data : [];
  const current = problems.find((p) => p.letter === selected) ?? problems[0];
  useProblemKeys(problems, current?.letter ?? "", select);

  if (state.status === "loading")
    return (
      <div className="grid items-start gap-10 pt-8 xl:grid-cols-[216px_minmax(0,880px)_288px] xl:justify-center" aria-busy="true">
        <div className="hidden xl:block"><Skeleton rows={6} label="Unsealing problems…" /></div>
        <Skeleton rows={8} label="Unsealing problems…" />
        <Skeleton rows={5} label="Loading submit panel…" />
      </div>
    );
  if (state.status === "error") {
    return (
      <div className="max-w-md space-y-4 pt-6">
        <Notice tone="error">{state.error.message}</Notice>
        <SecondaryButton type="button" onClick={reload}>
          Try again
        </SecondaryButton>
      </div>
    );
  }
  if (state.data.length === 0) {
    return (
      <div className="pt-5">
        <Notice tone="info">
          No problems are in this round yet. The organizer adds the gauntlet survivors before solving opens.
        </Notice>
      </div>
    );
  }

  const verdictOf = (p: SolveProblem) => verdicts[p.problem_id] ?? p.my_verdict;
  const verdictMap = Object.fromEntries(state.data.map((p) => [p.problem_id, verdictOf(p)]));

  return (
    <section aria-label="Problems">
      <WorkspaceGrid
        nav={
          <ProblemNav problems={state.data} selected={current.letter} verdicts={verdictMap} onSelect={select} />
        }
        main={
          <>
            <ProblemTabs problems={state.data} selected={current.letter} verdicts={verdictMap} onSelect={select} />
            <div className="pt-5 xl:pt-0">
              <ProblemView key={current.problem_id} problem={current} status={verdictOf(current)} />
            </div>
          </>
        }
        rail={
          <>
            <SubmitPanel
              key={current.problem_id}
              problem={current}
              verdict={verdictOf(current)}
              live={live}
              session={session}
              round={round}
              onVerdict={(v) => setVerdicts((prev) => ({ ...prev, [current.problem_id]: v }))}
            />
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium text-snow/85 marker:hidden hover:text-snow focus-visible:outline-2 focus-visible:outline-machine">
                Standings
                <span aria-hidden className="text-fog group-open:hidden">+</span>
                <span aria-hidden className="hidden text-fog group-open:inline">−</span>
              </summary>
              <div className="pt-3">
                <StandingsTable roundId={round.id} myUserId={myUserId} compact />
                <Link href={standingsPath(round.id)} className="mt-3 inline-block text-sm text-fog underline-offset-4 hover:text-snow hover:underline">
                  Full standings
                </Link>
              </div>
            </details>
            <RoundFacts round={round} />
          </>
        }
      />
    </section>
  );
}

function SubmitPanel({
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
  const [lastSent, setLastSent] = useState<{ answer: string; at: Date; verdict: "accepted" | "wrong" } | null>(null);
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
      setLastSent({ answer: answer.trim(), at: new Date(), verdict: v });
      if (v === "accepted") setAnswer("");
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <RailPanel
      title={`Submit · ${problem.letter}`}
      className="sticky bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-20 max-h-[70dvh] overflow-y-auto rounded-lg bg-ink-2 p-4 shadow-[0_16px_40px_-20px_rgb(0_0_0/0.85)] contest-scroll xl:static xl:max-h-none xl:overflow-visible xl:bg-transparent xl:p-0 xl:shadow-none"
    >
      <p className="text-sm leading-6 text-fog">
        Format: <span className="text-snow">{problem.answer_format}</span>
      </p>
      {round.ai_allowed && <p className="mt-1 text-[13px] text-fog">Provisional verdict — final scoring offline.</p>}
      <div className="mt-4">
        {accepted ? (
          <div className="space-y-3">
            <Notice tone="success">✓ Accepted. You out-thought the machine on this one.</Notice>
            {lastSent && (
              <p className="text-[12px] text-fog">
                Submitted {lastSent.at.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}.
              </p>
            )}
          </div>
        ) : !live ? (
          <p className="text-[13px] leading-relaxed text-fog">
            {round.phase === "finished"
              ? "Answers are closed for this round."
              : round.phase === "draft"
                ? "Organizer preview — answers are not accepted while the round is in draft."
                : "Answers open while the round is live."}
          </p>
        ) : session.status === "signed_out" ? (
          <div className="space-y-3">
            <p className="text-[13px] text-fog">Sign in and register as a solver to answer.</p>
            <Link href={withNext("/signin/", solvePath(round.id))} className={`${primaryLinkClass} w-full`}>
              Sign in
            </Link>
          </div>
        ) : session.status === "signed_in" && !session.profile ? (
          <Link href={withNext("/onboarding/", solvePath(round.id))} className={`${primaryLinkClass} w-full`}>
            Choose your handle first
          </Link>
        ) : !registered ? (
          <div className="space-y-3">
            <p className="text-[13px] text-fog">You&apos;re not registered as a solver in this round.</p>
            <Link href={roundPath(round.id)} className={`${primaryLinkClass} w-full`}>
              Register
            </Link>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4" aria-busy={busy || undefined}>
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor={`answer-${problem.problem_id}`} className="block text-[13px] font-medium text-snow">
                Your answer
              </label>
              <span
                aria-live="polite"
                className={`font-mono text-[11px] tabular-nums ${answer.length >= 190 ? "font-semibold text-amber-300" : "text-fog"}`}
              >
                {answer.length}/200
              </span>
            </div>
            <input
              id={`answer-${problem.problem_id}`}
              value={answer}
              onChange={(e) => {
                setAnswer(e.target.value);
                setError(null);
              }}
              maxLength={200}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              aria-describedby={`answer-hint-${problem.problem_id}${error ? ` answer-error-${problem.problem_id}` : ""}`}
              aria-invalid={error ? true : undefined}
              placeholder={problem.answer_format}
              className={`${inputClass} rounded-md px-3 py-2.5 font-mono text-sm`}
            />
            <p id={`answer-hint-${problem.problem_id}`} className="text-[12px] leading-relaxed text-fog">
              Exactly in the format above, at most 200 characters. Your last submission per problem counts.
            </p>
            <PrimaryButton type="submit" busy={busy} disabled={!answer.trim()} className="rounded-md py-2.5">
              {busy ? "Checking…" : verdict === "wrong" ? "Resubmit answer" : "Submit answer"}
            </PrimaryButton>
            {lastSent && (
              <p className="border-t border-white/[0.07] pt-3 text-[13px] leading-6 text-fog">
                <span className="font-medium text-snow">Last submission</span>{" "}
                {lastSent.at.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })} ·{" "}
                {lastSent.verdict === "accepted" ? "✓ accepted" : round.ai_allowed ? "! recorded, provisional" : "✗ wrong"}
                <span className="mt-1 block truncate font-mono text-snow/80" title={lastSent.answer}>
                  {lastSent.answer}
                </span>
              </p>
            )}
            {justSent === "wrong" &&
              (round.ai_allowed ? (
                <Notice tone="info">
                  Submission recorded. That verdict is provisional — final scoring is offline by the published
                  checker, and your last submission counts. You can revise and resubmit.
                </Notice>
              ) : (
                <Notice tone="error">Wrong answer — that try costs 10 penalty minutes. Think again; you can retry.</Notice>
              ))}
            {error && (
              <div id={`answer-error-${problem.problem_id}`}>
                <Notice tone="error">{error}</Notice>
              </div>
            )}
          </form>
        )}
      </div>
    </RailPanel>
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
    <section aria-labelledby="credit-heading" className="space-y-3 pt-8">
      <h2 id="credit-heading" className="text-xl font-semibold text-snow">
        Setter credit
      </h2>
      <ul className="divide-y divide-white/8 rounded-md border border-white/10">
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
