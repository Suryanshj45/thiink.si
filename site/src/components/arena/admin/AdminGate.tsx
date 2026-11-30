"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ARENA_HOME } from "@/lib/arena";
import { useRequireSession } from "@/lib/session";
import { AuthCard, Loading, Notice, primaryLinkClass } from "../form";

/**
 * Renders `children` only for signed-in organizers, so nothing is loaded for anyone else.
 * The database refuses admin reads and writes regardless; this keeps the page from trying.
 * Must render inside <Suspense> (reads search params).
 */
export function AdminGate({ children }: { children: ReactNode }) {
  const session = useRequireSession();

  if (session.status === "unconfigured") {
    return <Notice tone="info">The organizer console works once the contest platform is connected.</Notice>;
  }
  if (session.status === "error") return <Notice tone="error">{session.message}</Notice>;
  if (session.status !== "signed_in" || !session.profile) return <Loading />;
  if (!session.profile.is_admin) {
    return (
      <div className="mx-auto max-w-md">
        <AuthCard
          title="Organizers only"
          lead="This console is for the people running rounds, and your account doesn't have access."
        >
          <Link href={ARENA_HOME} className={`${primaryLinkClass} w-full`}>
            Back to thiink.si
          </Link>
        </AuthCard>
      </div>
    );
  }
  return children;
}
