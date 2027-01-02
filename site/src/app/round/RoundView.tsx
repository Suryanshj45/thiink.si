"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useState, type FormEvent } from "react";
import {
  ContestHeader,
  ProblemNav,
  RailPanel,
  RoundFacts,
  useProblemKeys,
  WorkspaceGrid,
} from "@/components/arena/ContestWorkspace";
import { ProblemTabs, ProblemView } from "@/components/arena/ProblemView";
import { StandingsTable } from "@/components/arena/StandingsTable";
import { RoundTimeline } from "@/components/arena/RoundTimeline";
import { Announcements } from "@/components/arena/Announcements";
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
  asArray,
  errorMessage,
  fetchRoundOverview,
  formatMinutes,
  formatRelative,
  formatWhen,
  parseRoundId,
  plural,
  roundPath,
  serverTime,
  setterPath,
  solvePath,
  standingsPath,
  editorialPath,
  unwrap,
  useLoad,
  useNow,
  type Registration,
  type RoundOverview,
  type SolveProblem,
} from "@/lib/rounds";
import { useSession, type Session } from "@/lib/session";
import { storedSource } from "@/lib/source";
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

  const starts = round.solve_starts_at ? Date.parse(round.solve_starts_at) : null;
  const ends = round.solve_ends_at ? Date.parse(round.solve_ends_at) : null;
  const live = round.phase === "solving" && starts !== null && ends !== null && now >= starts && now <= ends;
  const myUserId = session.status === "signed_in" || session.status === "error" ? session.user.id : null;

  return (
    <div>
      <ContestHeader
        round={round}
        now={now}
        live={live}
        isAdmin={isAdmin}
        adminPreview={adminPreview}
        context="overview"
      />
      <p className="pt-3 text-[13px] text-fog">
        {!isZero ? <>{plural(round.solvers, "solver")} · {plural(round.problems_submitted, "task")}</> : <>{plural(round.setters, "setter")} · {plural(round.solvers, "checker")} · {plural(round.problems_submitted, "problem")} submitted</>}
        {isZero && round.phase === "setting" && now <= closes && (
          <span className="text-machine"> · Problem setting closes {formatRelative(closes - now)}</span>
        )}
      </p>

      {adminPreview ? (
        <AdminPreview round={round} myUserId={myUserId} />
      ) : (
        <>
          <section aria-labelledby="timeline-heading" className="space-y-2.5 pt-5">
            <h2 id="timeline-heading" className="text-xs font-semibold uppercase tracking-[0.08em] text-fog">
              How this round runs
            </h2>
            <RoundTimeline round={round} now={now} />
          </section>
          <div className="pt-8">
            <Announcements key={myUserId ?? session.status} roundId={round.id} />
          </div>
          {ends !== null && now > ends && (
            <p className="pt-6 text-sm">
              <Link href={editorialPath(round.id)} className="text-snow underline-offset-4 hover:underline">
                Editorial & upsolve status →
              </Link>
            </p>
          )}
          {round.phase === "draft" && (
            <p className="mt-5 border-l border-white/20 pl-4 text-sm leading-6 text-fog">
              Draft: only organizers can see this round.{" "}
              {round.registration_opens_at
                ? `Registration opens ${formatWhen(round.registration_opens_at)}.`
                : "Registration opens when this round is announced."}
            </p>
          )}
          <div className="grid items-start gap-10 pt-8 xl:grid-cols-[minmax(0,880px)_288px] xl:justify-center">
            <section aria-labelledby="registration-heading" className="min-w-0">
              <h2 id="registration-heading" className="text-xl font-semibold text-snow">
                Your place in this round
              </h2>
              <div className="pt-3">
                <RegistrationArea round={round} now={now} session={session} reload={reload} />
              </div>
            </section>
            <RoundFacts round={round} />
          </div>
        </>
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
function AdminPreview({ round, myUserId }: { round: RoundOverview; myUserId: string | null }) {
  const load = useCallback(
    async () => asArray<SolveProblem>(await unwrap(supabase().rpc("get_round_problems", { p_round_id: round.id }))),
    [round.id],
  );
  const { state, reload } = useLoad(`admin-preview-problems:${round.id}`, load);
  const [selected, setSelected] = useState<string | null>(() =>
    typeof window === "undefined" ? null : (location.hash.match(/^#problem-([A-Z])$/)?.[1] ?? null),
  );
  const select = useCallback((letter: string) => {
    setSelected(letter);
    history.replaceState(null, "", `#problem-${letter}`);
  }, []);
  const problems = state.status === "ready" ? state.data : [];
  const current = problems.find((p) => p.letter === selected) ?? problems[0];
  useProblemKeys(problems, current?.letter ?? "", select);

  return (
    <section aria-labelledby="admin-preview-heading">
      <h2 id="admin-preview-heading" className="sr-only">
        Problem statements — organizer preview
      </h2>
      <p className="mt-4 border-l border-white/20 pl-4 text-sm leading-6 text-fog">
        <span className="font-medium text-snow">Organizer preview.</span> Only organizers can see this draft
        round; contestants and the public get “round not found”. This is exactly the solver workspace — answers
        and reference solutions stay in the{" "}
        <Link href={adminRoundPath(round.id)} className="text-snow underline-offset-4 hover:underline">
          organizer console
        </Link>
        . No registration is needed, or possible, while the round is in draft.
      </p>
      {state.status === "loading" ? (
        <div className="pt-6">
          <Loading label="Loading problem statements…" />
        </div>
      ) : state.status === "error" ? (
        <div className="max-w-md space-y-4 pt-6">
          <Notice tone="error">{state.error.message}</Notice>
          <SecondaryButton type="button" onClick={reload}>
            Try again
          </SecondaryButton>
        </div>
      ) : state.data.length === 0 ? (
        <div className="grid items-start gap-10 pt-8 xl:grid-cols-[minmax(0,880px)_288px] xl:justify-center">
          <Notice tone="info">
            No lettered problems yet ({plural(round.problems_submitted, "problem")} submitted).{" "}
            {round.problems_submitted === 0
              ? "Nothing has been submitted to this round, so there is no statement to preview."
              : "Submitted problems appear here once they are lettered in the organizer console."}
          </Notice>
          <RoundFacts round={round} />
        </div>
      ) : (
        <WorkspaceGrid
          nav={<ProblemNav problems={state.data} selected={current.letter} onSelect={select} />}
          main={
            <>
              <ProblemTabs problems={state.data} selected={current.letter} onSelect={select} />
              <div className="pt-5 xl:pt-0">
                <ProblemView key={current.problem_id} problem={current} />
              </div>
            </>
          }
          rail={
            <>
              <RailPanel title={`Submit · ${current.letter}`}>
                <p className="text-sm leading-6 text-fog">
                  Format: <span className="text-snow">{current.answer_format}</span>
                </p>
                <p className="mt-3 text-sm leading-6 text-fog">
                  Organizer preview — the submission box appears here for solvers while the round is live.
                </p>
                <Link href={solvePath(round.id)} className={`${secondaryLinkClass} mt-3 w-full rounded-md`}>
                  Open solve room preview
                </Link>
              </RailPanel>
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
      )}
    </section>
  );
}

/**
 * Registration window from the setter-console schedule. Mirrors the
 * database (migration 0006): new registrations are refused before
 * registration_opens_at, and adding the solver role is refused after
 * registration_closes_at or once solving starts. Existing registrants
 * may still edit roles. Legacy rounds carry neither timestamp.
 */
function registrationWindow(round: RoundOverview, now: number) {
  const opensAt = round.registration_opens_at ? Date.parse(round.registration_opens_at) : null;
  const closesAt = round.registration_closes_at ? Date.parse(round.registration_closes_at) : null;
  const solveStarts = round.solve_starts_at ? Date.parse(round.solve_starts_at) : null;
  return {
    opensAt,
    closesAt,
    notYetOpen: opensAt !== null && now < opensAt,
    closed: (closesAt !== null && now > closesAt) || (solveStarts !== null && now >= solveStarts),
  };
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
  const win = registrationWindow(round, now);
  const rated = round.kind === "rated";

  if (round.phase === "finished") {
    return <div className="space-y-3"><p className="text-fog">{reg ? `You took part as ${roleNames(reg, round.kind)}.` : "This round is over."}</p><div className="flex flex-wrap gap-3"><Link href={standingsPath(round.id)} className={primaryLinkClass}>Final standings</Link><Link href={editorialPath(round.id)} className={secondaryLinkClass}>Editorial & upsolve</Link></div></div>;
  }
  if (session.status === "signed_out") {
    return (
      <div className="space-y-4">
        <p className="text-fog">
          {rated
            ? "Sign in to register as a solver. Problems in this round are set by the organizers."
            : `Sign in to register as a setter, a ${round.kind === "round_zero" ? "checker" : "solver"}, or both.`}
          {win.notYetOpen && round.registration_opens_at
            ? ` Registration opens ${formatWhen(round.registration_opens_at)}.`
            : win.closed
              ? " Registration for this round has closed."
              : round.registration_closes_at
                ? ` Registration closes ${formatWhen(round.registration_closes_at)}.`
                : ""}
        </p>
        {win.closed ? <Link href={standingsPath(round.id)} className={primaryLinkClass}>See standings</Link> : <div className="flex flex-wrap gap-3">
          <Link href={withNext("/signin/", here)} className={primaryLinkClass}>Sign in</Link>
          <Link href={withNext("/signup/", here)} className={secondaryLinkClass}>Create an account</Link>
        </div>}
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
  if (!reg && win.notYetOpen && round.registration_opens_at) {
    return (
      <Notice tone="info">
        Registration hasn&apos;t opened yet — it opens {formatWhen(round.registration_opens_at)} (
        {formatRelative(win.opensAt! - now)}). Your handle is ready; come back then to register.
      </Notice>
    );
  }
  if (!reg && win.closed) {
    return (
      <p className="text-fog">
        Registration for this round has closed
        {round.registration_closes_at ? ` (${formatWhen(round.registration_closes_at)})` : ""}.{" "}
        <Link href="/arena/" className="text-snow underline-offset-4 hover:underline">
          See upcoming rounds
        </Link>
        .
      </p>
    );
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
  const locked = round.solve_starts_at !== null && now >= Date.parse(round.solve_starts_at);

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
                ? "AI tools are allowed in this round; declare them in your decision log. Final scoring is offline: tasks, decision log and live defence."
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
        {!locked && <SecondaryButton type="button" onClick={onEdit}>Change roles</SecondaryButton>}
        {locked && <p className="text-sm text-fog">Registration is locked now that solving has started.</p>}
        {!locked && !confirming && (
          <SecondaryButton type="button" onClick={() => setConfirming(true)}>
            Leave round
          </SecondaryButton>
        )}
      </div>
      {confirming && (
        <div className="space-y-3 card p-4">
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
  const win = registrationWindow(round, now);
  const solverOpen = !win.closed;
  const setterLocked = !!current?.as_setter && round.my_problem_count > 0;
  // Rated rounds are set by the organizers (first 10 rounds): no setter
  // role to pick. Existing setters still see it so they can drop it.
  const showSetter = isZero || !!current?.as_setter;
  const [solver, setSolver] = useState(current ? current.as_solver : solverOpen);
  // Never pre-tick setter: setting is a commitment, opt in explicitly.
  const [setter, setSetter] = useState(current ? current.as_setter : false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const setterNote = setterLocked
    ? "You have problems in this round, so you stay a setter."
    : !settingOpen
      ? current?.as_setter
        ? "Setting is closed: you can drop this role but not add it back."
        : "Problem setting is closed."
      : null;
  const solverNote = solverOpen
    ? round.registration_closes_at
      ? `Registration closes ${formatWhen(round.registration_closes_at)}.`
      : null
    : current?.as_solver
      ? "Registration has closed; you can drop this role but not add it back."
      : "Registration has closed.";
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
      disabled: !solverOpen && !current?.as_solver,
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
  ].filter((r) => r.key !== "setter" || showSetter);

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
        supabase().rpc("register_for_round", { p_round_id: round.id, p_as_solver: solver, p_as_setter: setter, p_source: storedSource() }),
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
        <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-fog">Register as</legend>
        {roles.map((r) => (
          <label
            key={r.key}
            className="flex cursor-pointer gap-3 card p-4 transition has-checked:border-machine/50 has-checked:bg-machine/[0.07] has-disabled:cursor-not-allowed has-disabled:opacity-70"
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
      <p className="text-sm text-fog">
        {isZero
          ? "Setters may also be asked to check problems by others, never their own."
          : `You'll be in Div. ${rating !== null && rating >= 1900 ? 1 : 2} (${rating === null ? "unrated" : `rating ${rating}`}).${showSetter ? " Setters can't see or solve their own problems in the round." : " Problems are set by the organizers."}`}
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
