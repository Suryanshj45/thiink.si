"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { StandingsTable } from "@/components/arena/StandingsTable";
import { Chip, PageHero } from "@/components/PageHero";
import { AuthCard, Loading, Notice, SecondaryButton, primaryLinkClass, secondaryLinkClass } from "@/components/arena/form";
import {
  adminRoundPath,
  PHASE_LABELS,
  fetchRoundOverview,
  formatWhen,
  parseRoundId,
  roundPath,
  solvePath,
  useLoad,
} from "@/lib/rounds";
import { useSession } from "@/lib/session";

export function StandingsView() {
  const id = parseRoundId(useSearchParams().get("id"));
  const session = useSession();
  const viewer = session.status === "signed_in" || session.status === "error" ? session.user.id : session.status;
  const ready = id !== null && session.status !== "loading" && session.status !== "unconfigured";
  const load = useCallback(() => fetchRoundOverview(id ?? 0), [id]);
  const { state, reload } = useLoad(ready ? `standings-round:${id}:${viewer}` : null, load);

  if (id === null) return <StandingsMissing />;
  if (session.status === "unconfigured") {
    return <Notice tone="info">Standings open once the contest platform is connected.</Notice>;
  }
  if (state.status === "loading") return <Loading label="Loading standings…" />;
  if (state.status === "error") {
    if (state.error.code === "round_not_found") return <StandingsMissing />;
    return (
      <div className="max-w-md space-y-4">
        <Notice tone="error">{state.error.message}</Notice>
        <SecondaryButton type="button" onClick={reload}>
          Try again
        </SecondaryButton>
      </div>
    );
  }

  const round = state.data.round;
  const myUserId = session.status === "signed_in" || session.status === "error" ? session.user.id : null;
  const isAdmin = session.status === "signed_in" && !!session.profile?.is_admin;
  const adminPreview = isAdmin && round.phase === "draft";

  return (
    <div className="space-y-8">
      <PageHero
        tone="medium"
        eyebrow={<>{round.kind === "round_zero" ? "Round zero" : "Rated round"} · #{round.id} · <Chip tone={round.phase === "solving" ? "live" : round.phase === "draft" ? "human" : "neutral"}>{PHASE_LABELS[round.phase]}</Chip></>}
        title={`${round.title} — standings`}
        lead={<>
          {round.solve_starts_at
            ? `Solve round ${formatWhen(round.solve_starts_at)}${round.solve_ends_at ? ` to ${formatWhen(round.solve_ends_at)}` : ""}.`
            : "The solve date is announced by the organizers."}{" "}
          {round.ai_allowed
            ? "AI tools are allowed. This board is provisional — in-platform verdicts are not final scores. Final scoring is offline: tasks plus decision log and live defence, published after defences."
            : "Classic round: no AI tools, instant verdicts. Penalty is minutes to each first accept, plus 10 per wrong try."}
        </>}
      >
        {adminPreview && (
          <Notice tone="info">
            Organizer preview — draft round, hidden from contestants and the public. The board fills once solvers
            submit during the solve window.
          </Notice>
        )}
        <div className="flex flex-wrap gap-3 pt-6">
          {isAdmin && (
            <Link href={adminRoundPath(round.id)} className={primaryLinkClass}>
              Organizer console
            </Link>
          )}
          <Link href={solvePath(round.id)} className={isAdmin ? secondaryLinkClass : primaryLinkClass}>
            Solve room{adminPreview ? " preview" : ""}
          </Link>
          <Link href={roundPath(round.id)} className={secondaryLinkClass}>
            Round overview
          </Link>
          <Link href="/arena/" className={secondaryLinkClass}>
            All rounds
          </Link>
        </div>
      </PageHero>
      <StandingsTable roundId={round.id} myUserId={myUserId} />
    </div>
  );
}

function StandingsMissing() {
  return (
    <div className="mx-auto max-w-md">
      <AuthCard
        title="Round not found"
        lead="Check the link: standings look like thiink.si/round/standings/?id=12. Rounds stay hidden until the organizer opens them."
      >
        <Link href="/arena/" className={`${primaryLinkClass} w-full`}>
          See all rounds
        </Link>
      </AuthCard>
    </div>
  );
}
