import type { Metadata } from "next";
import { Suspense } from "react";
import { ArenaShell } from "@/components/arena/ArenaShell";
import { AuthCard, Loading } from "@/components/arena/form";
import { CallbackHandler } from "./CallbackHandler";

export const metadata: Metadata = {
  title: "Signing you in",
  robots: { index: false },
};

export default function AuthCallbackPage() {
  return (
    <ArenaShell>
      <Suspense
        fallback={
          <AuthCard title="One moment">
            <Loading label="Checking your link…" />
          </AuthCard>
        }
      >
        <CallbackHandler />
      </Suspense>
    </ArenaShell>
  );
}
