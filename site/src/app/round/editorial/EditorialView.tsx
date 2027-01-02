"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { ProblemStatement } from "@/components/arena/ProblemStatement";
import { AuthCard, Loading, Notice, SecondaryButton, primaryLinkClass } from "@/components/arena/form";
import {
  errorMessage, fetchRoundOverview, formatWhen, parseRoundId, roundPath, serverTime, solvePath, unwrap, useLoad, useNow,
} from "@/lib/rounds";
import { supabase } from "@/lib/supabase";
import { useSession } from "@/lib/session";

type Editorial = {
  id: string; problem_id: string | null; letter: string | null;
  title: string; body: string; status: string; publish_at?: string | null;
};

async function loadEditorial(roundId: number) {
  const { round, offsetMs } = await fetchRoundOverview(roundId);
  const db = supabase() as unknown as {
    rpc: (n: string, a: Record<string, unknown>) => PromiseLike<{
      data: Editorial[] | null; error: { code?: string; message?: string } | null;
    }>;
  };
  // Surface a failed editorial fetch as an error, not as "not published
  // yet": silently swallowing it told solvers the editorial didn't exist
  // when the request had actually failed.
  let editorials: Editorial[] = [];
  let editorialError: string | null = null;
  try {
    editorials = (await unwrap(db.rpc("get_editorials", { p_round_id: roundId }))) ?? [];
    if (!Array.isArray(editorials)) editorials = [];
  } catch (e) {
    editorialError = errorMessage(e);
  }
  return { round, editorials, editorialError, offsetMs };
}

export function EditorialView() {
  const id = parseRoundId(useSearchParams().get("id"));
  const session = useSession();
  const viewer = session.status === "signed_in" || session.status === "error" ? session.user.id : session.status;
  const load = useCallback(() => loadEditorial(id ?? 0), [id]);
  const { state, reload } = useLoad(id === null || session.status === "loading" ? null : `${id}:${viewer}`, load);
  const tick = useNow();

  if (id === null) return <Missing />;
  if (state.status === "loading") return <Loading label="Loading the editorial…" />;
  if (state.status === "error") {
    if (state.error.code === "round_not_found") return <Missing />;
    return (
      <div className="max-w-md space-y-4">
        <Notice tone="error">{state.error.message}</Notice>
        <SecondaryButton type="button" onClick={reload}>Try again</SecondaryButton>
      </div>
    );
  }

  const { round, editorials, editorialError, offsetMs } = state.data;
  const now0 = serverTime(tick, offsetMs, round.server_now);
  const isAdmin = session.status === "signed_in" && !!session.profile?.is_admin;
  const published = editorials.filter((e) => e.status === "published" && (!e.publish_at || now0 >= Date.parse(e.publish_at)));
  const preview = isAdmin ? editorials.filter((e) => !published.includes(e)) : [];
  const now = now0;
  const solveEnded = round.solve_ends_at !== null && now > Date.parse(round.solve_ends_at);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <Link href={roundPath(round.id)} className="text-sm text-fog transition hover:text-snow">
          ← {round.title}
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight text-snow sm:text-4xl">Editorial</h1>
        <p className="text-fog">
          How each problem was meant to be solved — the concept, the trap, and the judgement call.
        </p>
      </header>

      {editorialError ? (
        <div className="max-w-md space-y-4">
          <Notice tone="error">Couldn&apos;t load the editorial: {editorialError}</Notice>
          <SecondaryButton type="button" onClick={reload}>Try again</SecondaryButton>
        </div>
      ) : published.length === 0 && preview.length === 0 ? (
        <Notice tone="info">
          {solveEnded
            ? round.editorial_publishes_at && now < Date.parse(round.editorial_publishes_at)
              ? `The editorial is scheduled for ${formatWhen(round.editorial_publishes_at)} — upsolve opens with it.`
              : "The editorial hasn't been published yet. It appears here once the organizers release it — upsolve opens with it."
            : "Spoiler gate: the editorial unlocks after the solve window ends, so nobody gets the answers early."}
        </Notice>
      ) : (
        <>
          {preview.length > 0 && <Notice tone="info">Organizer preview — {preview.length} draft/scheduled editorial{preview.length===1?"":"s"} below are not public yet.</Notice>}
          {[...preview, ...published].map((e) => (
            <article key={e.id} className="card p-5 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-fog">
                {e.letter ? `Problem ${e.letter}` : "Round intro"}
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-snow">{e.title}</h2>
              <div className="mt-4">
                <ProblemStatement statement={e.body} title={e.title} />
              </div>
            </article>
          ))}
          {published.length > 0 && <p className="text-sm text-fog">
            Didn&apos;t crack one during the round?{" "}
            <Link href={solvePath(round.id)} className="text-snow underline-offset-4 hover:underline">
              Upsolve it now
            </Link>{" "}
            — upsolve verdicts never change contest standings.
          </p>}
        </>
      )}
    </div>
  );
}

function Missing() {
  return (
    <div className="mx-auto max-w-md">
      <AuthCard title="Round not found" lead="Pick a round from the Arena.">
        <Link href="/arena/" className={`${primaryLinkClass} w-full`}>Go to the Arena</Link>
      </AuthCard>
    </div>
  );
}
