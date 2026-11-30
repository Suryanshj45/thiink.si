"use client";

import { useState } from "react";
import { errorMessage, plural, unwrap } from "@/lib/rounds";
import { supabase } from "@/lib/supabase";
import { Notice, SecondaryButton } from "../form";

const PER_PROBLEM = 3;
const MAX_PER_CHECKER = 3;

type AssignRow = { problem_id: string; title: string; assigned: number; missing: number };

/** Fills every survivor up to 3 checkers from the round's registrants. Re-running only fills gaps. */
export function CheckerAssign({
  roundId,
  checking,
  survivors,
  unfinished,
  registrants,
  onAssigned,
}: {
  roundId: number;
  /** The round is in its human-check phase, so new checkers can start at once. */
  checking: boolean;
  survivors: number;
  /** Survivors that still have model tries to log. */
  unfinished: number;
  registrants: number;
  onAssigned: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AssignRow[] | null>(null);

  async function assign() {
    setBusy(true);
    setError(null);
    try {
      const rows = await unwrap(
        supabase().rpc("admin_assign_checkers", {
          p_round_id: roundId,
          p_per_problem: PER_PROBLEM,
          p_max_per_checker: MAX_PER_CHECKER,
        }),
      );
      setResult(rows ?? []);
      onAssigned();
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  const short = result?.filter((r) => r.missing > 0) ?? [];

  return (
    <div className="space-y-4">
      <p className="text-sm text-fog">
        Each survivor gets {PER_PROBLEM} checkers from this round&apos;s registrants, never its own setter, and nobody
        checks more than {MAX_PER_CHECKER} problems. Running it again only fills gaps.
      </p>
      <p className="text-sm text-snow">
        {plural(survivors, "survivor")} · {plural(registrants, "registrant")}
      </p>
      {unfinished > 0 && (
        <p className="text-sm text-human">
          {unfinished === 1
            ? "1 survivor still has model tries to log. Assigning now gives it checkers too."
            : `${unfinished} survivors still have model tries to log. Assigning now gives them checkers too.`}
        </p>
      )}
      <SecondaryButton type="button" onClick={assign} disabled={busy || survivors === 0}>
        {busy ? "Assigning…" : "Assign checkers"}
      </SecondaryButton>
      {survivors === 0 && !result && (
        <p className="text-sm text-fog">Nothing to assign until a problem survives the gauntlet.</p>
      )}

      {result && (
        <div className="space-y-3">
          {result.length === 0 ? (
            <Notice tone="info">There are no survivors to assign.</Notice>
          ) : short.length === 0 ? (
            <Notice tone="success">
              Every survivor has {PER_PROBLEM} checkers.{" "}
              {checking ? "They can start right away." : "Move the round to Human check when you're ready."}
            </Notice>
          ) : (
            <Notice tone="error">
              {plural(short.length, "survivor")} {short.length === 1 ? "is" : "are"} short of checkers. Get more people to
              register for the round, then assign again.
            </Notice>
          )}
          {result.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Checkers per survivor after assigning</caption>
                <thead>
                  <tr className="text-fog">
                    <th scope="col" className="py-2 pr-4 font-normal">
                      Survivor
                    </th>
                    <th scope="col" className="px-2 py-2 font-normal">
                      Checkers
                    </th>
                    <th scope="col" className="px-2 py-2 font-normal">
                      Short by
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {result.map((r) => (
                    <tr key={r.problem_id} className="border-t border-white/8">
                      <th scope="row" className="max-w-56 break-words py-2 pr-4 font-normal text-snow">
                        <a href={`#problem-${r.problem_id}`} className="underline-offset-4 hover:underline">
                          {r.title}
                        </a>
                      </th>
                      <td className="px-2 py-2 font-mono text-snow">{r.assigned}</td>
                      <td className={`px-2 py-2 font-mono ${r.missing > 0 ? "text-human" : "text-fog"}`}>{r.missing}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
      {error && <Notice tone="error">{error}</Notice>}
    </div>
  );
}
