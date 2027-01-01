"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AdminGate } from "@/components/arena/admin/AdminGate";
import { RoundForm } from "@/components/arena/admin/RoundForm";
import { Loading, Notice, Panel, SecondaryButton } from "@/components/arena/form";
import { adminRoundPath, displayRoundTitle, formatWhen, PHASE_LABELS, plural, unwrap, useLoad, type Phase, type RoundListItem } from "@/lib/rounds";
import { supabase } from "@/lib/supabase";

const loadRounds = async () =>
  ((await unwrap(supabase().rpc("list_rounds"))) as RoundListItem[]).map((r) => ({
    ...r,
    title: displayRoundTitle(r.id, r.title),
  }));

export function AdminHome() {
  return (
    <AdminGate>
      <Console />
    </AdminGate>
  );
}

function Console() {
  const router = useRouter();
  const { state, reload } = useLoad("rounds", loadRounds);

  let list;
  if (state.status === "loading") {
    list = <Loading label="Loading rounds…" />;
  } else if (state.status === "error") {
    list = (
      <div className="max-w-md space-y-4">
        <Notice tone="error">{state.error.message}</Notice>
        <SecondaryButton type="button" onClick={reload}>
          Try again
        </SecondaryButton>
      </div>
    );
  } else if (state.data.length === 0) {
    list = <p className="text-fog">No rounds yet. Create the first one.</p>;
  } else {
    list = (
      <ul className="space-y-3">
        {state.data.map((r) => (
          <li key={r.id}>
            <Link
              href={adminRoundPath(r.id)}
              className="card card-hover block p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                <div className="min-w-0">
                  <p className="font-mono text-xs text-fog">
                    #{r.id} · {r.kind === "round_zero" ? "Round zero" : "Rated"}
                    {r.ai_allowed ? " · AI allowed" : ""}
                    {r.phase === "draft" ? " · hidden from everyone but organizers" : ""}
                  </p>
                  <h3 className="mt-1 break-words font-medium text-snow">{r.title}</h3>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs ${
                    r.phase === "draft" ? "border-white/15 text-fog" : "border-snow/40 text-snow"
                  }`}
                >
                  {PHASE_LABELS[r.phase as Phase] ?? r.phase}
                </span>
              </div>
              <p className="mt-3 text-sm text-fog">
                Setting closes {formatWhen(r.setting_closes_at)}
                {r.solve_starts_at && r.solve_ends_at
                  ? ` · Solve ${formatWhen(r.solve_starts_at)} → ${formatWhen(r.solve_ends_at)}`
                  : " · No solve window set"}{" "}
                · {plural(r.setters, "setter")} · {plural(r.solvers, "solver")} ·{" "}
                {plural(r.problems_submitted, "problem")} · {plural(r.survivors, "reviewed problem")}
              </p>
              {r.problems_submitted === 0 && (
                <p className="mt-2 text-sm text-human">
                  No problem statements yet — open the round to see why and what happens next.
                </p>
              )}
            </Link>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="space-y-10">
      <header className="work-hero mount-fade space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-fog">Organizer console</p>
        <h1 className="text-3xl font-semibold tracking-tight text-snow sm:text-4xl">Rounds</h1>
        <p className="max-w-2xl text-fog">
          Create a round, move it through its phases, review problems and assign human checkers.
          Draft rounds are listed here for organizers only — contestants cannot see them until you move
          them out of draft.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:items-start">
        <section aria-labelledby="rounds-heading" className="space-y-4">
          <h2 id="rounds-heading" className="text-2xl font-semibold tracking-tight text-snow">
            All rounds
          </h2>
          {list}
        </section>
        <Panel title="New round">
          <RoundForm onSaved={(id) => router.push(adminRoundPath(id))} />
        </Panel>
      </div>
    </div>
  );
}
