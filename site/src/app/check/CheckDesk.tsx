"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from "react";
import { CheckerTimer } from "@/components/arena/CheckerTimer";
import { ProblemStatement } from "@/components/arena/ProblemStatement";
import { ProblemImage } from "@/components/arena/ProblemImage";
import {
  AuthCard,
  Field,
  Loading,
  Notice,
  Panel,
  PrimaryButton,
  SecondaryButton,
  describedBy,
  inputClass,
  primaryLinkClass,
} from "@/components/arena/form";
import {
  errorMessage,
  fieldLabel,
  formatClock,
  formatMinutes,
  formatWhen,
  measureServerOffset,
  serverTime,
  unwrap,
  useLoad,
  useNow,
  type Phase,
} from "@/lib/rounds";
import { useRequireSession } from "@/lib/session";
import { supabase } from "@/lib/supabase";

/** One row of get_my_checks. The timestamps are null until the checker starts or submits. */
type Check = {
  problem_id: string;
  round_id: number;
  round_title: string;
  phase: Phase;
  title: string;
  field_tag: string;
  answer_format: string;
  check_minutes: number;
  started_at: string | null;
  deadline: string | null;
  submitted_at: string | null;
};

type CheckState = "waiting" | "ready" | "running" | "expired" | "submitted" | "closed";

async function loadChecks() {
  const [rows, offsetMs] = await Promise.all([unwrap(supabase().rpc("get_my_checks")), measureServerOffset()]);
  return { checks: rows as unknown as Check[], offsetMs, fetchedAt: new Date(Date.now() + offsetMs).toISOString() };
}

type Checks = Awaited<ReturnType<typeof loadChecks>>;

function checkState(c: Check, now: number): CheckState {
  if (c.submitted_at) return "submitted";
  if (c.started_at && c.deadline) {
    if (now >= Date.parse(c.deadline)) return "expired";
    return c.phase === "checking" ? "running" : "closed";
  }
  if (c.phase === "checking") return "ready";
  return c.phase === "draft" || c.phase === "setting" || c.phase === "gauntlet" ? "waiting" : "closed";
}

const checkPath = (problemId: string) => `/check/?p=${encodeURIComponent(problemId)}`;

export function CheckDesk() {
  const problemId = useSearchParams().get("p");
  const session = useRequireSession();
  const userId = session.status === "signed_in" && session.profile ? session.user.id : null;
  const { state, reload } = useLoad(userId ? `checks:${userId}` : null, loadChecks);

  // The clock offset is measured per load, so re-measure after sleep or a clock change.
  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === "visible") reload();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [reload]);

  if (session.status === "unconfigured") {
    return <Notice tone="info">Checks show up here once the contest platform is connected.</Notice>;
  }
  if (session.status === "error") return <Notice tone="error">{session.message}</Notice>;
  if (state.status === "loading") return <Loading label="Loading your checks…" />;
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
  return problemId ? (
    <Attempt key={problemId} problemId={problemId} data={state.data} reload={reload} />
  ) : (
    <CheckList data={state.data} />
  );
}

function Rules() {
  return (
    <div className="grid gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm sm:grid-cols-2">
      <div>
        <p className="font-medium text-snow">Allowed</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-fog">
          <li>Pen and paper</li>
          <li>A calculator</li>
          <li>Code you write yourself</li>
        </ul>
      </div>
      <div>
        <p className="font-medium text-snow">Not allowed</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-fog">
          <li>Any AI assistant, including AI code completion</li>
          <li>Asking anyone else</li>
          <li>Searching for the problem online</li>
        </ul>
      </div>
      <p className="text-fog sm:col-span-2">Keep every problem secret until results are published.</p>
    </div>
  );
}

const STATE_LABEL: Record<CheckState, { text: (c: Check, now: number) => string; tone: string }> = {
  waiting: { text: () => "Opens with the human check", tone: "text-fog" },
  ready: { text: (c) => `Not started · ${formatMinutes(c.check_minutes)} once you start`, tone: "text-machine" },
  running: { text: (c, now) => `In progress · ${formatClock(Date.parse(c.deadline ?? "") - now)} left`, tone: "text-human" },
  expired: { text: () => "Time's up", tone: "text-fog" },
  submitted: { text: () => "Answer sent", tone: "text-emerald-300" },
  closed: { text: () => "Check closed", tone: "text-fog" },
};

function CheckList({ data }: { data: Checks }) {
  const now = serverTime(useNow(), data.offsetMs, data.fetchedAt);
  const rounds = new Map<number, { title: string; checks: Check[] }>();
  for (const c of data.checks) {
    const group = rounds.get(c.round_id) ?? { title: c.round_title, checks: [] };
    group.checks.push(c);
    rounds.set(c.round_id, group);
  }

  return (
    <div className="space-y-10">
      <header className="max-w-2xl space-y-3">
        <h1 className="font-serif text-4xl leading-tight text-snow sm:text-5xl">Your checks</h1>
        <p className="text-fog">
          Problems that beat every model, sent to you to confirm a human can solve them in time. You see the statement
          and answer format, never the answer, and you won&apos;t learn whether you were right until results are out.
        </p>
      </header>

      {data.checks.length === 0 ? (
        <div className="max-w-2xl">
          <Notice tone="info">
            Nothing is assigned to you yet. When a round&apos;s human check opens, the organizer gives each surviving
            problem to 3 checkers who didn&apos;t write it.
          </Notice>
        </div>
      ) : (
        [...rounds.entries()].map(([roundId, group]) => (
          <section key={roundId} aria-labelledby={`round-${roundId}`} className="max-w-3xl space-y-4">
            <h2 id={`round-${roundId}`} className="font-serif text-3xl text-snow">
              {group.title}
            </h2>
            <ul className="space-y-3">
              {group.checks.map((c) => {
                const label = STATE_LABEL[checkState(c, now)];
                return (
                  <li key={c.problem_id}>
                    <Link
                      href={checkPath(c.problem_id)}
                      className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-white/30"
                    >
                      <span className="min-w-0">
                        <span className="block break-words font-medium text-snow">{c.title}</span>
                        <span className="block text-sm text-fog">
                          {fieldLabel(c.field_tag)} · {c.answer_format}
                        </span>
                      </span>
                      <span className={`text-sm ${label.tone}`}>{label.text(c, now)}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))
      )}

      <section aria-labelledby="rules-heading" className="max-w-3xl space-y-4">
        <h2 id="rules-heading" className="text-sm font-medium text-snow">
          Rules for every check
        </h2>
        <Rules />
      </section>
    </div>
  );
}

function Attempt({ problemId, data, reload }: { problemId: string; data: Checks; reload: () => void }) {
  const now = serverTime(useNow(), data.offsetMs, data.fetchedAt);
  const [flash, setFlash] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const check = data.checks.find((c) => c.problem_id === problemId);

  useEffect(() => {
    if (flash) flashRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [flash, data]);

  if (!check) {
    return (
      <div className="mx-auto max-w-md">
        <AuthCard title="Not one of your checks" lead="This problem isn't assigned to you, or the link is incomplete.">
          <Link href="/check/" className={`${primaryLinkClass} w-full`}>
            See your checks
          </Link>
        </AuthCard>
      </div>
    );
  }

  const state = checkState(check, now);
  let body;
  if (check.started_at) {
    body = (
      <Worksheet
        check={check}
        state={state}
        offsetMs={data.offsetMs}
        onSubmitted={() => {
          setFlash(null);
          reload();
        }}
        onRejected={(message) => {
          setFlash({ tone: "error", text: message });
          reload();
        }}
      />
    );
  } else if (state === "ready") {
    body = <StartPanel check={check} onStarted={reload} />;
  } else {
    body = (
      <div className="max-w-2xl">
        <Notice tone="info">
          {state === "waiting"
            ? "This check opens when the round's human check starts."
            : "The human check for this round is closed."}
        </Notice>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link href="/check/" className="text-sm text-fog transition hover:text-snow">
        ← Your checks
      </Link>
      <div ref={flashRef} className="scroll-mt-24">
        {flash && <Notice tone={flash.tone}>{flash.text}</Notice>}
      </div>
      {body}
    </div>
  );
}

function StartPanel({ check, onStarted }: { check: Check; onStarted: () => void }) {
  const id = useId();
  const [agreed, setAgreed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const minutes = formatMinutes(check.check_minutes);

  async function start(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!agreed) {
      setError("Confirm you'll follow the rules first.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await unwrap(supabase().rpc("checker_start", { p_problem_id: check.problem_id }));
      onStarted();
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  }

  return (
    <div className="max-w-2xl">
      <Panel title={check.title} lead={`${fieldLabel(check.field_tag)} · ${check.round_title}`}>
        <div className="space-y-6">
          <dl className="grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-fog">Answer format</dt>
              <dd className="mt-1 break-words text-snow">{check.answer_format}</dd>
            </div>
            <div>
              <dt className="text-fog">Time</dt>
              <dd className="mt-1 text-snow">{minutes}, in one sitting</dd>
            </div>
          </dl>
          <Rules />
          <form onSubmit={start} noValidate className="space-y-5">
            <label className="flex cursor-pointer gap-3 text-sm text-fog">
              <input
                id={`${id}-agree`}
                type="checkbox"
                checked={agreed}
                onChange={(e) => {
                  setAgreed(e.target.checked);
                  setError(null);
                }}
                aria-invalid={error && !agreed ? true : undefined}
                aria-describedby={error ? `${id}-error` : undefined}
                className="mt-0.5 size-4 shrink-0 accent-[var(--color-machine)]"
              />
              <span>I&apos;ll work alone with only the allowed tools, and keep this problem secret until results are out.</span>
            </label>
            <p className="text-sm text-white/55">
              The statement appears when you start. The clock runs on the server, so closing this page doesn&apos;t
              pause it.
            </p>
            {error && (
              <p id={`${id}-error`} role="alert" className="text-sm text-rose-300">
                {error}
              </p>
            )}
            <PrimaryButton type="submit" busy={busy}>
              {busy ? "Starting…" : "Start the clock"}
            </PrimaryButton>
          </form>
        </div>
      </Panel>
    </div>
  );
}

function Worksheet({
  check,
  state,
  offsetMs,
  onSubmitted,
  onRejected,
}: {
  check: Check;
  state: CheckState;
  offsetMs: number;
  onSubmitted: () => void;
  onRejected: (message: string) => void;
}) {
  const load = useCallback(async () => {
    const rows = await unwrap(supabase().rpc("get_checker_problem", { p_problem_id: check.problem_id }));
    return rows[0] ?? null;
  }, [check.problem_id]);
  const { state: problem, reload } = useLoad(`${check.problem_id}:${check.started_at}`, load);

  let side;
  if (state === "running" && check.deadline) {
    side = (
      <>
        <div className="order-first">
          <CheckerTimer deadline={check.deadline} offsetMs={offsetMs} totalMinutes={check.check_minutes} />
        </div>
        <AnswerForm check={check} onSubmitted={onSubmitted} onRejected={onRejected} />
      </>
    );
  } else if (state === "submitted") {
    side = (
      <Notice tone="success">
        Answer sent {check.submitted_at ? formatWhen(check.submitted_at) : ""}. You&apos;ll find out whether it was right
        when results are published.
      </Notice>
    );
  } else if (state === "expired") {
    side = <Notice tone="info">Time&apos;s up. No answer was recorded for this problem.</Notice>;
  } else {
    side = <Notice tone="info">The human check for this round is closed.</Notice>;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
      <article className="min-w-0 rounded-3xl border border-white/10 bg-ink-2/80 p-6 sm:p-8">
        <p className="font-mono text-xs uppercase tracking-wider text-fog">
          {fieldLabel(check.field_tag)} · {check.round_title}
        </p>
        <h1 className="mt-2 break-words font-serif text-4xl leading-tight text-snow">{check.title}</h1>
        <div className="mt-6">
          {problem.status === "loading" ? (
            <Loading label="Loading the statement…" />
          ) : problem.status === "error" ? (
            <div className="space-y-4">
              <Notice tone="error">{problem.error.message}</Notice>
              <SecondaryButton type="button" onClick={reload}>
                Try again
              </SecondaryButton>
            </div>
          ) : (
            <>
              {problem.data?.statement ? (
                <ProblemStatement statement={problem.data.statement} />
              ) : (
                <p className="text-fog">This statement isn&apos;t available.</p>
              )}
              <ProblemImage path={problem.data?.image_path ?? null} alt={problem.data?.image_alt ?? null} />
            </>
          )}
        </div>
        <p className="mt-8 border-t border-white/8 pt-5 text-sm text-fog">
          Answer format: <span className="break-words text-snow">{check.answer_format}</span>
        </p>
      </article>
      <div className="contents lg:sticky lg:top-28 lg:block lg:space-y-4">{side}</div>
    </div>
  );
}

function AnswerForm({
  check,
  onSubmitted,
  onRejected,
}: {
  check: Check;
  onSubmitted: () => void;
  onRejected: (message: string) => void;
}) {
  const id = useId();
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const hint = `Format: ${check.answer_format}`;

  async function send(value: string) {
    setBusy(true);
    try {
      await unwrap(supabase().rpc("checker_submit", { p_problem_id: check.problem_id, p_answer: value }));
      onSubmitted();
    } catch (err) {
      setBusy(false);
      setPending(null);
      onRejected(errorMessage(err));
    }
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = answer.trim();
    if (!value) {
      setError("Enter an answer, or choose \u201cI have no answer\u201d.");
      return;
    }
    if (value.length > 200) {
      setError("Keep the answer to 200 characters.");
      return;
    }
    setPending(value);
  }

  if (pending !== null) {
    return (
      <div className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <p className="text-snow">
          {pending ? (
            <>
              Send <span className="break-all font-mono">{pending}</span> as your final answer?
            </>
          ) : (
            "Send \u201cno answer\u201d for this problem?"
          )}
        </p>
        <p className="text-sm text-fog">You can send only one answer, and you won&apos;t see whether it was right until results are out.</p>
        <div className="flex flex-wrap gap-3">
          <PrimaryButton type="button" onClick={() => void send(pending)} busy={busy} className="sm:w-auto">
            {busy ? "Sending…" : "Send it"}
          </PrimaryButton>
          <SecondaryButton type="button" onClick={() => setPending(null)} disabled={busy}>
            Go back
          </SecondaryButton>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <Field id={`${id}-answer`} label="Your answer" hint={hint} error={error}>
        <input
          id={`${id}-answer`}
          value={answer}
          onChange={(e) => {
            setAnswer(e.target.value);
            setError(null);
          }}
          maxLength={200}
          autoComplete="off"
          spellCheck={false}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(`${id}-answer`, error, hint)}
          className={`${inputClass} font-mono`}
        />
      </Field>
      <PrimaryButton type="submit">Submit answer</PrimaryButton>
      <button
        type="button"
        onClick={() => setPending("")}
        className="w-full text-center text-sm text-fog underline-offset-4 transition hover:text-snow hover:underline"
      >
        I have no answer
      </button>
    </form>
  );
}
