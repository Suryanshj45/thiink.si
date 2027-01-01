"use client";

/** Published announcements/clarifications for a round. Renders nothing when
 * there are none — including before migration 0006 is applied. */

import { useEffect, useState } from "react";
import { formatWhen, unwrap } from "@/lib/rounds";
import { supabase } from "@/lib/supabase";
import { ProblemStatement } from "./ProblemStatement";

type Announcement = {
  id: string; letter: string | null; kind: string; title: string;
  body: string; pinned: boolean; published_at: string | null; created_at: string;
};

export function Announcements({ roundId }: { roundId: number }) {
  const [items, setItems] = useState<Announcement[]>([]);

  useEffect(() => {
    let live = true;
    const db = supabase() as unknown as {
      rpc: (n: string, a: Record<string, unknown>) => PromiseLike<{
        data: Announcement[] | null; error: { code?: string; message?: string } | null;
      }>;
    };
    unwrap(db.rpc("get_announcements", { p_round_id: roundId }))
      .then((rows) => { if (live) setItems(rows ?? []); })
      .catch(() => { if (live) setItems([]); });
    return () => { live = false; };
  }, [roundId]);

  if (items.length === 0) return null;
  return (
    <section aria-labelledby="announcements-heading" className="space-y-4">
      <h2 id="announcements-heading" className="text-2xl font-semibold tracking-tight text-snow">
        Announcements
      </h2>
      {items.map((a) => (
        <article key={a.id} className="card p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-fog">
            {a.pinned ? "Pinned · " : ""}{a.kind === "clarification" ? "Clarification" : "Announcement"}
            {a.letter ? ` · Problem ${a.letter}` : ""}
            {a.published_at ? ` · ${formatWhen(a.published_at)}` : ""}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-snow">{a.title}</h3>
          {a.body && (
            <div className="mt-2">
              <ProblemStatement statement={a.body} />
            </div>
          )}
        </article>
      ))}
    </section>
  );
}
