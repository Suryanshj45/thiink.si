"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ANSWER_KINDS, ProblemForm } from "@/components/arena/ProblemForm";
import { ProblemStatement } from "@/components/arena/ProblemStatement";
import { ProblemImage } from "@/components/arena/ProblemImage";
import { AuthCard, Loading, Notice, Panel, SecondaryButton, primaryLinkClass } from "@/components/arena/form";
import { ARENA_HOME } from "@/lib/arena";
import type { Database } from "@/lib/db-types";
import {
  fetchRoundOverview,
  fieldLabel,
  formatRelative,
  formatWhen,
  errorMessage,
  parseRoundId,
  roundPath,
  serverTime,
  unwrap,
  useLoad,
  useNow,
  type RoundOverview,
} from "@/lib/rounds";
import { useRequireSession } from "@/lib/session";
import { supabase } from "@/lib/supabase";

type Tables = Database["public"]["Tables"];
type Secret = Pick<Tables["problem_secrets"]["Row"], "problem_id" | "answer" | "tolerance" | "reference_solution">;
type Attempt = Pick<
  Tables["gauntlet_attempts"]["Row"],
  "id" | "problem_id" | "model" | "mode" | "tools_on" | "try_number" | "model_answer" | "is_correct"
>;

async function loadDesk(roundId: number, userId: string) {
  const db = supabase();
  // Admins can read every problem, so filter to the signed-in setter explicitly.
  const [{ round, offsetMs }, problems] = await Promise.all([
    fetchRoundOverview(roundId),
    unwrap(
      db
        .from("problems")
        .select("id, title, field_tag, statement, image_path, image_alt, answer_format, answer_kind, status, gauntlet, validation, admin_note, created_at")
        .eq("round_id", roundId)
        .eq("setter_id", userId)
        .order("created_at"),
    ),
  ]);
  const ids = problems.map((p) => p.id);
  let secrets: Secret[] = [];
  let attempts: Attempt[] = [];
  if (ids.length > 0) {
    [secrets, attempts] = await Promise.all([
      unwrap(db.from("problem_secrets").select("problem_id, answer, tolerance, reference_solution").in("problem_id", ids)),
      unwrap(
        db
          .from("gauntlet_attempts")
          .select("id, problem_id, model, mode, tools_on, try_number, model_answer, is_correct")
          .in("problem_id", ids)
          .order("model")
          .order("try_number"),
      ),
    ]);
  }
  return {
    round,
    offsetMs,
    problems: problems.map((p) => ({
      ...p,
      secret: secrets.find((s) => s.problem_id === p.id) ?? null,
      attempts: attempts.filter((a) => a.problem_id === p.id),
    })),
  };
}

type DeskData = Awaited<ReturnType<typeof loadDesk>>;
type MyProblem = DeskData["problems"][number];

export function SetterDesk() {
  const id = parseRoundId(useSearchParams().get("id"));
  const session = useRequireSession();
  const userId = session.status === "signed_in" && session.profile ? session.user.id : null;
  const load = useCallback(() => loadDesk(id ?? 0, userId ?? ""), [id, userId]);
  const { state, reload } = useLoad(id !== null && userId ? `${id}:${userId}` : null, load);

  if (id === null) return <Missing />;
  if (session.status === "unconfigured") {
    return <Notice tone="info">Problem setting opens once the contest platform is connected.</Notice>;
  }
  if (session.status === "error") return <Notice tone="error">{session.message}</Notice>;
  if (state.status === "loading") return <Loading label="Loading your problems…" />;
  if (state.status === "error") {
    if (state.error.code === "round_not_found") return <Missing />;
    return (
      <div className="max-w-md space-y-4">
        <Notice tone="error">{state.error.message}</Notice>
        <SecondaryButton type="button" onClick={reload}>
          Try again
        </SecondaryButton>
      </div>
    );
  }
  return <Desk data={state.data} reload={reload} />;
}

function Missing() {
  return (
    <div className="mx-auto max-w-md">
      <AuthCard title="Round not found" lead="Open problem setting from the round's own page.">
        <Link href={ARENA_HOME} className={`${primaryLinkClass} w-full`}>
          See all rounds
        </Link>
      </AuthCard>
    </div>
  );
}

function Desk({ data, reload }: { data: DeskData; reload: () => void }) {
  const { round, offsetMs, problems } = data;
  const now = serverTime(useNow(), offsetMs, round.server_now);
  const [flash, setFlash] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const closes = Date.parse(round.setting_closes_at);
  const settingOpen = round.phase === "setting" && now <= closes;
  const isSetter = !!round.my_registration?.as_setter;
  const max = round.max_problems_per_setter;
  const used = problems.length;

  // Re-runs when the reload lands, since swapping the form for a notice moves the layout.
  useEffect(() => {
    if (flash) flashRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [flash, data]);

  let formArea;
  if (!isSetter) {
    formArea = (
      <div className="space-y-4">
        <Notice tone="info">
          {round.kind === "rated"
            ? "Problems in rated rounds are set by the organizers. There is no setter registration for this round."
            : settingOpen
              ? "Register as a setter on the round page to submit problems."
              : "Problem setting is closed for this round."}
        </Notice>
        <Link href={roundPath(round.id)} className={primaryLinkClass}>
          Go to the round page
        </Link>
      </div>
    );
  } else if (!settingOpen) {
    formArea = (
      <Notice tone="info">
        Problem setting is closed. Organizers review each problem before the round is finalised.
      </Notice>
    );
  } else if (used >= max) {
    formArea = (
      <Notice tone="info">
        You&apos;ve submitted {used} of {max}, the most allowed. Withdraw one to submit another.
      </Notice>
    );
  } else {
    formArea = (
      <ProblemForm
        roundId={round.id}
        used={used}
        max={max}
        onSubmitted={(title) => {
          setFlash({ tone: "success", text: `\u201c${title}\u201d is in. Organizers review it after setting closes.` });
          reload();
        }}
        onRejected={(err) => {
          // Keep the form (and the draft in it) mounted; reloading here
          // used to destroy the statement the setter just wrote.
          setFlash({ tone: "error", text: err.message });
        }}
      />
    );
  }

  return (
    <div className="space-y-10">
      <header className="work-hero mount-fade space-y-3">
        <Link href={roundPath(round.id)} className="text-sm text-fog transition hover:text-snow">
          ← {round.title}
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight text-snow sm:text-4xl">Your problems</h1>
        <p className="text-fog">
          {settingOpen
            ? `Setting closes ${formatWhen(round.setting_closes_at)} (${formatRelative(closes - now)}).`
            : now > closes
              ? `Problem setting closed ${formatWhen(round.setting_closes_at)}.`
              : "Problem setting is closed."}{" "}
          {used} of {max} used.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start">
        <Panel
          title="New problem"
          lead="Write a problem that teaches a real concept through one exact answer. Keep it self-contained; organizers review submissions and letter the selected problems into the round."
        >
          <div ref={flashRef} className={flash ? "mb-6 scroll-mt-24" : ""}>
            {flash && <Notice tone={flash.tone}>{flash.text}</Notice>}
          </div>
          {formArea}
        </Panel>

        <section aria-labelledby="submitted-heading" className="space-y-4">
          <h2 id="submitted-heading" className="text-2xl font-semibold tracking-tight text-snow">
            Submitted
          </h2>
          {problems.length === 0 ? (
            <p className="text-fog">Nothing yet. Only you and the organizers ever see what you submit here.</p>
          ) : (
            problems.map((p) => (
              <ProblemCard
                key={p.id}
                problem={p}
                round={round}
                settingOpen={settingOpen}
                onWithdrawn={() => {
                  setFlash({ tone: "success", text: `Withdrew \u201c${p.title}\u201d.` });
                  reload();
                }}
              />
            ))
          )}
        </section>
      </div>
    </div>
  );
}

const TONES = {
  good: "border-machine/50 text-machine",
  warn: "border-human/50 text-human",
  bad: "border-danger/40 text-danger",
  neutral: "border-white/15 text-fog",
};

function tries(n: number) {
  return `${n} ${n === 1 ? "try" : "tries"}`;
}

function problemStatus(p: MyProblem, round: RoundOverview, settingOpen: boolean) {
  if (p.status === "invalid") {
    return {
      label: "Invalid",
      tone: TONES.bad,
      detail: `The organizer marked this problem invalid${p.admin_note ? `: ${p.admin_note}` : "."}`,
    };
  }
  if (round.kind !== "round_zero") {
    return {
      label: "Submitted",
      tone: TONES.good,
      detail: settingOpen
        ? "Organizers review problems after setting closes. Until results are out, only you and the organizers can see it."
        : "With the organizers for review and round assembly.",
    };
  }
  // Retired Round Zero historical states.
  const total = p.attempts.length;
  const correct = p.attempts.filter((a) => a.is_correct).length;
  if (p.gauntlet === "survivor") {
    const validated = p.validation === "validated";
    return {
      label: validated ? "Validated" : "Passed review",
      tone: TONES.good,
      detail: validated ? "A human checker solved it in time, so it counts." : "Passed organizer review.",
    };
  }
  if (p.gauntlet === "near_miss") {
    return { label: "Near miss", tone: TONES.warn, detail: `1 of ${tries(total)} got it right, so it doesn't enter the round.` };
  }
  if (p.gauntlet === "dropped") {
    return { label: "Dropped", tone: TONES.bad, detail: `${correct} of ${tries(total)} got it right, so it doesn't enter the round.` };
  }
  return {
    label: "Waiting",
    tone: TONES.neutral,
    detail: settingOpen
      ? "Review runs after setting closes. Until results are out, only you and the organizers can see it."
      : "Waiting for organizer review.",
  };
}

function ProblemCard({
  problem,
  round,
  settingOpen,
  onWithdrawn,
}: {
  problem: MyProblem;
  round: RoundOverview;
  settingOpen: boolean;
  onWithdrawn: () => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const status = problemStatus(problem, round, settingOpen);
  const kind = ANSWER_KINDS.find((k) => k.id === problem.answer_kind);
  const secret = problem.secret;

  async function withdraw() {
    setBusy(true);
    setError(null);
    try {
      await unwrap(supabase().rpc("withdraw_problem", { p_problem_id: problem.id }));
      onWithdrawn();
    } catch (e) {
      setError(errorMessage(e));
      setBusy(false);
      setConfirming(false);
    }
  }

  return (
    <article className="card p-5">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div className="min-w-0">
          <h3 className="break-words font-medium text-snow">{problem.title}</h3>
          <p className="text-sm text-fog">
            {fieldLabel(problem.field_tag)} · {formatWhen(problem.created_at)}
          </p>
        </div>
        <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs ${status.tone}`}>{status.label}</span>
      </div>
      <p className="mt-3 break-words text-sm text-fog">{status.detail}</p>

      {round.kind === "round_zero" && problem.attempts.length > 0 && <GauntletReport attempts={problem.attempts} />}

      <details className="disclosure mt-4">
        <summary className="cursor-pointer text-sm text-snow">Show the full problem</summary>
        <dl className="mt-4 space-y-4 text-sm">
          <div>
            <dt className="text-fog">Statement</dt>
            <dd className="mt-1"><ProblemStatement statement={problem.statement} title={problem.title} /></dd>
            <ProblemImage path={problem.image_path} alt={problem.image_alt} />
          </div>
          <div>
            <dt className="text-fog">Answer format</dt>
            <dd className="mt-1 break-words text-snow">{problem.answer_format}</dd>
          </div>
          <div>
            <dt className="text-fog">Answer ({kind?.label ?? problem.answer_kind})</dt>
            <dd className="mt-1 break-words font-mono text-snow">
              {secret?.answer ?? "—"}
              {secret?.tolerance !== null && secret?.tolerance !== undefined && ` ± ${secret.tolerance}`}
            </dd>
          </div>
          <div>
            <dt className="text-fog">Reference solution</dt>
            <dd className="mt-1 whitespace-pre-wrap break-words text-snow">{secret?.reference_solution ?? "—"}</dd>
          </div>
        </dl>
      </details>

      {settingOpen &&
        (confirming ? (
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <p className="text-sm text-snow">Withdraw it? It&apos;s deleted for good.</p>
            <SecondaryButton type="button" onClick={withdraw} disabled={busy}>
              {busy ? "Withdrawing…" : "Yes, withdraw"}
            </SecondaryButton>
            <SecondaryButton type="button" onClick={() => setConfirming(false)} disabled={busy}>
              Cancel
            </SecondaryButton>
          </div>
        ) : (
          <SecondaryButton type="button" onClick={() => setConfirming(true)} className="mt-4">
            Withdraw
          </SecondaryButton>
        ))}
      {error && (
        <div className="mt-4">
          <Notice tone="error">{error}</Notice>
        </div>
      )}
    </article>
  );
}

function GauntletReport({ attempts }: { attempts: Attempt[] }) {
  const models = [...new Set(attempts.map((a) => a.model))];
  const tryNumbers = [...new Set(attempts.map((a) => a.try_number))].sort((a, b) => a - b);
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-max text-left text-sm">
        <caption className="sr-only">Historical Round Zero review report: each model&apos;s result on each try</caption>
        <thead>
          <tr className="text-fog">
            <th scope="col" className="py-2 pr-4 font-normal">
              Model
            </th>
            {tryNumbers.map((t) => (
              <th key={t} scope="col" className="px-2 py-2 font-normal">
                Try {t}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {models.map((model) => {
            const rows = attempts.filter((a) => a.model === model);
            const first = rows[0];
            const setup = [first.mode, first.tools_on ? "tools on" : "tools off"].filter(Boolean).join(" · ");
            return (
              <tr key={model} className="border-t border-white/8">
                <th scope="row" className="py-2 pr-4 font-normal text-snow">
                  {model}
                  <span className="block text-xs text-fog">{setup}</span>
                </th>
                {tryNumbers.map((t) => {
                  const a = rows.find((r) => r.try_number === t);
                  return (
                    <td key={t} className="px-2 py-2 align-top">
                      {a ? (
                        <>
                          <span className={a.is_correct ? "text-danger" : "text-snow"}>
                            {a.is_correct ? "Correct" : "Wrong"}
                          </span>
                          {a.model_answer && (
                            <span className="block max-w-48 whitespace-normal break-words font-mono text-xs text-fog">
                              {a.model_answer}
                            </span>
                          )}
                        </>
                      ) : (
                        <span className="text-mist">—</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
