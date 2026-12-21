"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useState, type FormEvent } from "react";
import { ProblemImage } from "@/components/arena/ProblemImage";
import { RoundTimeline } from "@/components/arena/RoundTimeline";
import {
  AuthCard,
  Loading,
  Notice,
  PrimaryButton,
  SecondaryButton,
  primaryLinkClass,
  secondaryLinkClass,
} from "@/components/arena/form";
import { ARENA_HOME, withNext } from "@/lib/arena";
import {
  adminRoundPath,
  errorMessage,
  fieldLabel,
  fetchRoundOverview,
  formatMinutes,
  formatRelative,
  formatWhen,
  parseRoundId,
  PHASE_LABELS,
  plural,
  roundPath,
  serverTime,
  setterPath,
  solvePath,
  standingsPath,
  unwrap,
  useLoad,
  useNow,
  type Registration,
  type RoundOverview,
  type SolveProblem,
} from "@/lib/rounds";
import { useSession, type Session } from "@/lib/session";
import { supabase } from "@/lib/supabase";

export function RoundView() {
  const id = parseRoundId(useSearchParams().get("id"));
  const session = useSession();
  const viewer = session.status === "signed_in" || session.status === "error" ? session.user.id : session.status;
  const ready = id !== null && session.status !== "loading" && session.status !== "unconfigured";
  const load = useCallback(() => fetchRoundOverview(id ?? 0), [id]);
  const { state, reload } = useLoad(ready ? `${id}:${viewer}` : null, load);

  if (id === null) return <RoundMissing />;
  if (session.status === "unconfigured") {
    return <Notice tone="info">Rounds show up here once the contest platform is connected.</Notice>;
  }
  if (state.status === "loading") return <Loading label="Loading the round…" />;
  if (state.status === "error") {
    if (state.error.code === "round_not_found") return <RoundMissing />;
    return (
      <div className="max-w-md space-y-4">
        <Notice tone="error">{state.error.message}</Notice>
        <SecondaryButton type="button" onClick={reload}>
          Try again
        </SecondaryButton>
      </div>
    );
  }
  return <RoundDetails round={state.data.round} offsetMs={state.data.offsetMs} session={session} reload={reload} />;
}

function RoundMissing() {
  return (
    <div className="mx-auto max-w-md">
      <AuthCard
        title="Round not found"
        lead="Check the link: round links look like thiink.si/round/?id=12. Rounds stay hidden until the organizer opens them."
      >
        <Link href={ARENA_HOME} className={`${primaryLinkClass} w-full`}>
          Back to thiink.si
        </Link>
      </AuthCard>
    </div>
  );
}

function roleNames(reg: Registration, kind: RoundOverview["kind"]): string {
  const roles = [reg.as_setter && "setter", reg.as_solver && (kind === "round_zero" ? "checker" : "solver")];
  return roles.filter(Boolean).join(" and ");
}

function RoundDetails({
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
  const closes = Date.parse(round.setting_closes_at);
  const isZero = round.kind === "round_zero";
  const isAdmin = session.status === "signed_in" && !!session.profile?.is_admin;
  const adminPreview = isAdmin && round.phase === "draft";

  return (
    <div className="space-y-12">
      <header className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-wider text-fog">
          {isZero ? "Round zero" : "Rated round"} · #{round.id}
        </p>
        <h1 className="break-words font-serif text-4xl leading-tight text-snow sm:text-5xl">{round.title}</h1>
        <p className="text-fog">
          {plural(round.setters, "setter")} · {plural(round.solvers, isZero ? "checker" : "solver")} ·{" "}
          {plural(round.problems_submitted, "problem")} submitted
        </p>
        {round.phase === "setting" && now <= closes && (
          <p className="text-sm text-machine">Problem setting closes {formatRelative(closes - now)}.</p>
        )}
        {(!isZero || isAdmin) && (round.phase !== "draft" || isAdmin) && (
          <div className="flex flex-wrap gap-3 pt-2">
            {isAdmin && (
              <Link href={adminRoundPath(round.id)} className={primaryLinkClass}>
                Organizer console
              </Link>
            )}
            {!isZero && (
              <Link
                href={solvePath(round.id)}
                className={round.phase === "solving" ? primaryLinkClass : secondaryLinkClass}
              >
                {round.phase === "solving"
                  ? "Enter the solve room"
                  : adminPreview
                    ? "Solve room preview"
                    : "Solve room"}
              </Link>
            )}
            {!isZero && (
              <Link href={standingsPath(round.id)} className={secondaryLinkClass}>
                Standings{adminPreview ? " preview" : ""}
              </Link>
            )}
            <Link href="/arena/" className={secondaryLinkClass}>
              All rounds
            </Link>
          </div>
        )}
      </header>

      {round.phase === "draft" && (
        <Notice tone="info">
          {adminPreview
            ? `Organizer preview — ${PHASE_LABELS[round.phase]} phase. Only organizers can see this round, its problems and its standings; contestants and the public get “round not found”. ${
                round.ai_allowed ? "AI tools are allowed." : "Classic round: no AI tools."
              } Setting closes ${formatWhen(round.setting_closes_at)}${
                round.solve_starts_at && round.solve_ends_at
                  ? ` · Solve window ${formatWhen(round.solve_starts_at)} → ${formatWhen(round.solve_ends_at)}.`
                  : " · No solve window set."
              }`
            : round.ai_allowed
              ? "Draft: only organizers can see this round. Registration opens 7 January 2027."
              : "Draft: only organizers can see this round. Registration opens when it moves to problem setting."}
        </Notice>
      )}

      <section aria-labelledby="timeline-heading" className="space-y-4">
        <h2 id="timeline-heading" className="text-sm font-medium text-snow">
          How this round runs
        </h2>
        <RoundTimeline round={round} />
      </section>

      {adminPreview ? (
        <AdminPreview round={round} />
      ) : (
        <section aria-labelledby="registration-heading" className="max-w-2xl space-y-5">
          <h2 id="registration-heading" className="font-serif text-3xl text-snow">
            Your place in this round
          </h2>
          <RegistrationArea round={round} now={now} session={session} reload={reload} />
        </section>
      )}
    </div>
  );
}

/**
 * Draft rounds are sealed for everyone except organizers (enforced in the
 * database: get_round_overview / get_round_problems / get_standings all check
 * is_admin). This preview therefore only ever renders for a signed-in admin,
 * and replaces the registration dead end with the actual problem statements.
 */
function AdminPreview({ round }: { round: RoundOverview }) {
  const load = useCallback(
    () => unwrap(supabase().rpc("get_round_problems", { p_round_id: round.id })) as Promise<SolveProblem[]>,
    [round.id],
  );
  const { state, reload } = useLoad(`admin-preview-problems:${round.id}`, load);

  return (
    <section aria-labelledby="admin-preview-heading" className="space-y-5">
      <div className="space-y-2">
        <h2 id="admin-preview-heading" className="font-serif text-3xl text-snow">
          Problem statements
        </h2>
        <p className="max-w-2xl text-sm text-fog">
          Lettered problems exactly as solvers will see them. Answers and reference solutions stay in the{" "}
          <Link href={adminRoundPath(round.id)} className="text-snow underline-offset-4 hover:underline">
            organizer console
          </Link>
          , where you can also change the phase and round details. No registration is needed — or possible —
          while the round is in draft.
        </p>
      </div>
      {state.status === "loading" ? (
        <Loading label="Loading problem statements…" />
      ) : state.status === "error" ? (
        <div className="max-w-md space-y-4">
          <Notice tone="error">{state.error.message}</Notice>
          <SecondaryButton type="button" onClick={reload}>
            Try again
          </SecondaryButton>
        </div>
      ) : state.data.length === 0 ? (
        <Notice tone="info">
          No lettered problems yet ({plural(round.problems_submitted, "problem")} submitted).{" "}
          {round.problems_submitted === 0
            ? "Nothing has been submitted to this round, so there is no statement to preview."
            : "Submitted problems appear here once they are lettered in the organizer console."}
        </Notice>
      ) : (
        state.data.map((problem) => (
          <article
            key={problem.problem_id}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-7"
          >
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
              <h3 className="min-w-0 break-words font-serif text-2xl text-snow">
                <span className="mr-2 font-mono text-lg text-machine">{problem.letter}</span>
                {problem.title}
              </h3>
              <p className="flex shrink-0 flex-wrap gap-2 font-mono text-[11px] uppercase tracking-wider">
                <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-fog">
                  {fieldLabel(problem.field_tag)}
                </span>
                {problem.points !== null && (
                  <span className="rounded-full border border-human/40 px-2.5 py-0.5 text-human">
                    {problem.points} pts
                  </span>
                )}
              </p>
            </div>
            <p className="mt-4 whitespace-pre-wrap break-words leading-relaxed text-snow/95">{problem.statement}</p>
            <ProblemImage path={problem.image_path} alt={problem.image_alt} />
            <p className="mt-3 text-sm text-fog">
              Answer format: <span className="text-snow">{problem.answer_format}</span>
            </p>
          </article>
        ))
      )}
    </section>
  );
}

function RegistrationArea({
  round,
  now,
  session,
  reload,
}: {
  round: RoundOverview;
  now: number;
  session: Session;
  reload: () => void;
}) {
  const [editing, setEditing] = useState(false);
  // What the last save returned, shown until the reloaded round arrives.
  const [saved, setSaved] = useState<{ for: RoundOverview; reg: Registration | null } | null>(null);
  const reg = saved && saved.for === round ? saved.reg : round.my_registration;
  const here = roundPath(round.id);

  if (session.status === "signed_out") {
    return (
      <div className="space-y-4">
        <p className="text-fog">
          Sign in to register as a setter, a {round.kind === "round_zero" ? "checker" : "solver"}, or both.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href={withNext("/signin/", here)} className={primaryLinkClass}>
            Sign in
          </Link>
          <Link href={withNext("/signup/", here)} className={secondaryLinkClass}>
            Create an account
          </Link>
        </div>
      </div>
    );
  }
  if (session.status === "error") return <Notice tone="error">{session.message}</Notice>;
  if (session.status !== "signed_in") return <Loading />;
  if (!session.profile) {
    return (
      <div className="space-y-4">
        <p className="text-fog">Choose your handle before you register.</p>
        <Link href={withNext("/onboarding/", here)} className={primaryLinkClass}>
          Choose your handle
        </Link>
      </div>
    );
  }
  if (round.phase === "draft") {
    // Admins get the preview above instead; this is only a safety net.
    return session.profile.is_admin ? (
      <p className="text-fog">
        Organizer preview: use the{" "}
        <Link href={adminRoundPath(round.id)} className="text-snow underline-offset-4 hover:underline">
          organizer console
        </Link>{" "}
        to run this draft round.
      </p>
    ) : (
      <p className="text-fog">Registration isn&apos;t open yet.</p>
    );
  }
  if (round.phase === "finished") {
    return <p className="text-fog">{reg ? `You took part as ${roleNames(reg, round.kind)}.` : "This round is over."}</p>;
  }
  if (reg && !editing) {
    return (
      <Registered
        round={round}
        reg={reg}
        now={now}
        onEdit={() => setEditing(true)}
        onLeft={() => {
          setSaved({ for: round, reg: null });
          reload();
        }}
      />
    );
  }
  return (
    <RoleForm
      key={reg ? "edit" : "new"}
      round={round}
      now={now}
      current={reg}
      rating={session.profile.solver_rating}
      onSaved={(next) => {
        setSaved({ for: round, reg: next });
        setEditing(false);
        reload();
      }}
      onCancel={reg ? () => setEditing(false) : undefined}
    />
  );
}

function Registered({
  round,
  reg,
  now,
  onEdit,
  onLeft,
}: {
  round: RoundOverview;
  reg: Registration;
  now: number;
  onEdit: () => void;
  onLeft: () => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isZero = round.kind === "round_zero";
  const settingOpen = round.phase === "setting" && now <= Date.parse(round.setting_closes_at);

  async function leave() {
    setBusy(true);
    setError(null);
    try {
      await unwrap(supabase().rpc("unregister_from_round", { p_round_id: round.id }));
      onLeft();
    } catch (e) {
      setError(errorMessage(e));
      setConfirming(false);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-5">
      <Notice tone="success">
        Registered as {roleNames(reg, round.kind)}
        {!isZero && reg.as_solver ? `, Div. ${reg.division}` : ""}.
      </Notice>
      <ul className="list-disc space-y-2 pl-5 text-sm text-fog">
        {reg.as_setter && (
          <li>
            {settingOpen
              ? `Submit up to ${round.max_problems_per_setter} problems before ${formatWhen(round.setting_closes_at)}. You've submitted ${round.my_problem_count}.`
              : `Problem setting is closed. You submitted ${plural(round.my_problem_count, "problem")}.`}
          </li>
        )}
        {reg.as_solver &&
          (isZero ? (
            <li>
              When the human check opens, the organizer assigns you up to 3 problems by other setters,{" "}
              {formatMinutes(round.check_minutes)} each, with no AI tools.
            </li>
          ) : (
            <li>
              {round.solve_starts_at
                ? `The solve round starts ${formatWhen(round.solve_starts_at)}.`
                : "The solve round date is announced later."}{" "}
              {round.ai_allowed
                ? "AI tools are allowed in this round; declare them in your decision log. Final scoring is offline against a published AI-only baseline."
                : "You never see your own problems in it."}
            </li>
          ))}
      </ul>
      <div className="flex flex-wrap gap-3">
        {reg.as_setter && (
          <Link href={setterPath(round.id)} className={primaryLinkClass}>
            {settingOpen ? "Write a problem" : "Your problems"}
          </Link>
        )}
        {isZero && round.phase === "checking" && (
          <Link href="/check/" className={reg.as_setter ? secondaryLinkClass : primaryLinkClass}>
            Your checks
          </Link>
        )}
        <SecondaryButton type="button" onClick={onEdit}>
          Change roles
        </SecondaryButton>
        {!confirming && (
          <SecondaryButton type="button" onClick={() => setConfirming(true)}>
            Leave round
          </SecondaryButton>
        )}
      </div>
      {confirming && (
        <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <p className="text-sm text-snow">Leave this round? You can register again while registration is open.</p>
          <div className="flex flex-wrap gap-3">
            <SecondaryButton type="button" onClick={leave} disabled={busy}>
              {busy ? "Leaving…" : "Yes, leave"}
            </SecondaryButton>
            <SecondaryButton type="button" onClick={() => setConfirming(false)} disabled={busy}>
              Cancel
            </SecondaryButton>
          </div>
        </div>
      )}
      {error && <Notice tone="error">{error}</Notice>}
    </div>
  );
}

function RoleForm({
  round,
  now,
  current,
  rating,
  onSaved,
  onCancel,
}: {
  round: RoundOverview;
  now: number;
  current: Registration | null;
  rating: number | null;
  onSaved: (reg: Registration) => void;
  onCancel?: () => void;
}) {
  const isZero = round.kind === "round_zero";
  const settingOpen = round.phase === "setting" && now <= Date.parse(round.setting_closes_at);
  const solverOpen = round.solve_starts_at === null || now < Date.parse(round.solve_starts_at);
  const setterLocked = !!current?.as_setter && round.my_problem_count > 0;
  const [solver, setSolver] = useState(current ? current.as_solver : solverOpen);
  const [setter, setSetter] = useState(current ? current.as_setter : settingOpen);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const setterNote = setterLocked
    ? "You have problems in this round, so you stay a setter."
    : !settingOpen
      ? current?.as_setter
        ? "Setting is closed: you can drop this role but not add it back."
        : "Problem setting is closed."
      : null;
  const solverNote = solverOpen ? null : "The solve round has started.";
  const solveMinutes =
    round.solve_starts_at && round.solve_ends_at
      ? Math.round((Date.parse(round.solve_ends_at) - Date.parse(round.solve_starts_at)) / 60_000)
      : null;

  const roles = [
    {
      key: "setter",
      checked: setter,
      set: setSetter,
      disabled: setterLocked || (!settingOpen && !current?.as_setter),
      name: "Setter",
      text: `Submit up to ${round.max_problems_per_setter} original problems before ${formatWhen(round.setting_closes_at)}.`,
      note: setterNote,
    },
    {
      key: "solver",
      checked: solver,
      set: setSolver,
      disabled: !solverOpen,
      name: isZero ? "Checker" : "Solver",
      text: isZero
        ? `Try up to 3 problems by other setters in the human check, ${formatMinutes(round.check_minutes)} each, with no AI tools.`
        : [
            "Compete in the",
            solveMinutes && formatMinutes(solveMinutes),
            "solve round",
            round.solve_starts_at && `on ${formatWhen(round.solve_starts_at)}`,
          ]
            .filter(Boolean)
            .join(" ") + ".",
      note: solverNote,
    },
  ];

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!solver && !setter) {
      setError("Pick at least one role.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const reg = await unwrap(
        supabase().rpc("register_for_round", { p_round_id: round.id, p_as_solver: solver, p_as_setter: setter }),
      );
      onSaved(reg);
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <fieldset className="space-y-3">
        <legend className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fog">Register as</legend>
        {roles.map((r) => (
          <label
            key={r.key}
            className="flex cursor-pointer gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition has-checked:border-machine/50 has-checked:bg-machine/[0.07] has-disabled:cursor-not-allowed has-disabled:opacity-70"
          >
            <input
              type="checkbox"
              checked={r.checked}
              disabled={r.disabled || busy}
              onChange={(e) => {
                r.set(e.target.checked);
                setError(null);
              }}
              className="mt-1 size-4 shrink-0 accent-[var(--color-machine)]"
            />
            <span className="min-w-0">
              <span className="block font-medium text-snow">{r.name}</span>
              <span className="block text-sm text-fog">{r.text}</span>
              {r.note && <span className="mt-1 block text-sm text-human">{r.note}</span>}
            </span>
          </label>
        ))}
      </fieldset>
      <p className="text-sm text-white/55">
        {isZero
          ? "Setters may also be asked to check problems by others, never their own."
          : `You'll be in Div. ${rating !== null && rating >= 1900 ? 1 : 2} (${rating === null ? "unrated" : `rating ${rating}`}). Setters can't see or solve their own problems in the round.`}
      </p>
      {error && <Notice tone="error">{error}</Notice>}
      <div className="flex flex-wrap items-center gap-3">
        <PrimaryButton type="submit" busy={busy} className="sm:w-auto">
          {busy ? "Saving…" : current ? "Save roles" : "Register"}
        </PrimaryButton>
        {onCancel && (
          <SecondaryButton type="button" onClick={onCancel} disabled={busy}>
            Cancel
          </SecondaryButton>
        )}
      </div>
    </form>
  );
}
