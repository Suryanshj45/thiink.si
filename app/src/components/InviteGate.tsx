"use client";

import { useState } from "react";
import { useLocalStorage } from "@/lib/use-local-storage";

const KEY = "thiink:invite-code";

export function getInviteCode(): string | null {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export default function InviteGate({ children }: { children: React.ReactNode }) {
  const stored = useLocalStorage(KEY);
  const [entered, setEntered] = useState<string | null>(null);
  const code = entered ?? stored;
  const [draft, setDraft] = useState("");
  // Scaffold behaviour: gate is advisory in the UI; API routes enforce it
  // when INVITE_CODES is configured server-side.
  if (!code) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-white/10 bg-ink-2 p-6">
        <h2 className="font-serif text-2xl">Invite-only beta</h2>
        <p className="mt-2 text-sm text-fog">
          Thiink is in private beta. Enter your invite code to continue.
        </p>
        <div className="mt-4 flex gap-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Invite code"
            className="w-full rounded-lg border border-white/15 bg-ink px-3 py-2 text-sm"
          />
          <button
            className="rounded-lg bg-duo px-4 py-2 text-sm font-medium text-ink"
            onClick={() => {
              window.localStorage.setItem(KEY, draft.trim());
              setEntered(draft.trim());
            }}
          >
            Enter
          </button>
        </div>
      </div>
    );
  }
  return <>{children}</>;
}
