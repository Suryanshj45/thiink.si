"use client";

/**
 * Published announcements/clarifications for a round. Renders nothing when
 * there are none — including before migration 0006 is applied (the RPC is
 * missing then, which is not an error worth showing). Real failures show
 * an error with retry instead of silently hiding a clarification.
 * Refetches on tab focus/visibility and every 30s, so a clarification
 * published mid-round appears without a manual reload.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { formatWhen } from "@/lib/rounds";
import { supabase } from "@/lib/supabase";
import { Notice, SecondaryButton } from "./form";
import { ProblemStatement } from "./ProblemStatement";

type Announcement = {
  id: string; letter: string | null; kind: string; title: string;
  body: string; pinned: boolean; status?: string; publish_at?: string | null;
  published_at: string | null; created_at: string;
};

const REFETCH_MS = 30_000;

export function Announcements({ roundId, compact = false }: { roundId: number; compact?: boolean }) {
  const [items, setItems] = useState<Announcement[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [retrying, setRetrying] = useState(false);
  const inFlight = useRef(false);

  const load = useCallback(() => {
    if (inFlight.current) return;
    inFlight.current = true;
    const db = supabase() as unknown as {
      rpc: (n: string, a: Record<string, unknown>) => PromiseLike<{
        data: Announcement[] | null; error: { code?: string; message?: string } | null;
      }>;
    };
    Promise.resolve(db.rpc("get_announcements", { p_round_id: roundId })).then(
      ({ data, error: rpcError }) => {
        if (rpcError) {
          // PGRST202 / 42883: function does not exist yet (pre-0006). Stay silent.
          if (rpcError.code === "PGRST202" || rpcError.code === "42883") {
            setItems([]);
            setError(null);
          } else {
            setError("Couldn't load announcements. A clarification may be missing — try again.");
          }
          return;
        }
        // Admins receive drafts/scheduled rows too; this is the participant
        // view, so only published, due items ever render here.
        setItems((Array.isArray(data) ? data : []).filter(
          (a) => (a.status === undefined || a.status === "published") &&
            (!a.publish_at || Date.parse(a.publish_at) <= Date.now()),
        ));
        setError(null);
      },
      () => setError("Couldn't load announcements. A clarification may be missing — check your connection and try again."),
    ).finally(() => {
      inFlight.current = false;
      setRetrying(false);
    });
  }, [roundId]);

  useEffect(() => {
    load();
    const interval = setInterval(load, REFETCH_MS);
    const onFocus = () => load();
    const onVisible = () => {
      if (document.visibilityState === "visible") load();
    };
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearInterval(interval);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [load]);

  if (items.length === 0 && !error) return null;
  return (
    <section aria-labelledby="announcements-heading" className={compact ? "space-y-3" : "space-y-4"}>
      <h2
        id="announcements-heading"
        className={compact ? "text-lg font-semibold tracking-tight text-snow" : "text-2xl font-semibold tracking-tight text-snow"}
      >
        Announcements
      </h2>
      {error && (
        <div className="space-y-3">
          <Notice tone="error">{error}</Notice>
          <SecondaryButton
            type="button"
            disabled={retrying}
            onClick={() => {
              setRetrying(true);
              load();
            }}
          >
            {retrying ? "Retrying…" : "Try again"}
          </SecondaryButton>
        </div>
      )}
      {items.map((a) => (
        <article key={a.id} className={compact ? "card p-4" : "card p-5"}>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-fog">
            {a.pinned ? "Pinned · " : ""}{a.kind === "clarification" ? "Clarification" : "Announcement"}
            {a.letter ? ` · Problem ${a.letter}` : ""}
            {a.published_at ? ` · ${formatWhen(a.published_at)}` : ""}
          </p>
          <h3 className={compact ? "mt-1 font-semibold text-snow" : "mt-1 text-lg font-semibold text-snow"}>{a.title}</h3>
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
