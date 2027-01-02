"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import type { EmailOtpType } from "@supabase/supabase-js";
import { AuthCard, Loading } from "@/components/arena/form";
import { safeNext, withNext } from "@/lib/arena";
import { authErrorMessage, supabase, supabaseConfigured } from "@/lib/supabase";

const OTP_TYPES: EmailOtpType[] = ["signup", "invite", "magiclink", "recovery", "email_change", "email"];

// A link's code works once, so each URL is exchanged at most once per page load
// (React runs effects twice in development).
const attempts = new Map<string, Promise<string | null>>();

/** Resolves to null on success, or a message explaining why the link didn't work. Never rejects. */
async function completeSignIn(params: URLSearchParams, hash: URLSearchParams): Promise<string | null> {
  try {
    return await exchange(params, hash);
  } catch {
    return "Couldn't reach the server. Check your connection and try this link again.";
  }
}

function exchange(params: URLSearchParams, hash: URLSearchParams): Promise<string | null> {
  const linkError = params.get("error_code") ?? hash.get("error_code") ?? params.get("error") ?? hash.get("error");
  if (linkError) return Promise.resolve(authErrorMessage({ code: linkError }));

  const code = params.get("code");
  if (code) {
    return supabase()
      .auth.exchangeCodeForSession(code)
      .then(({ error }) => (error ? authErrorMessage(error) : null));
  }

  const tokenHash = params.get("token_hash");
  const type = params.get("type") as EmailOtpType | null;
  if (tokenHash && type && OTP_TYPES.includes(type)) {
    return supabase()
      .auth.verifyOtp({ token_hash: tokenHash, type })
      .then(({ error }) => (error ? authErrorMessage(error) : null));
  }

  return Promise.resolve("This link is missing its sign-in code. Copy the whole link from the email.");
}

export function CallbackHandler() {
  const params = useSearchParams();
  const router = useRouter();
  const [failure, setFailure] = useState<string | null>(null);
  const [retry, setRetry] = useState(0);
  const next = safeNext(params.get("next")) ?? "/onboarding/";

  useEffect(() => {
    if (!supabaseConfigured) return;
    const key = `${params.toString()}${window.location.hash}`;
    let attempt = attempts.get(key);
    if (!attempt) {
      attempt = completeSignIn(new URLSearchParams(params.toString()), new URLSearchParams(window.location.hash.slice(1)));
      attempts.set(key, attempt);
    }
    let live = true;
    void attempt.then(
      (message) => {
        if (!live) return;
        if (message) {
          // Let "try again" re-exchange: a transient failure must not be cached forever.
          attempts.delete(key);
          setFailure(message);
        } else router.replace(next);
      },
      () => {
        if (!live) return;
        attempts.delete(key);
        setFailure("Couldn't reach the server. Check your connection and try this link again.");
      },
    );
    return () => {
      live = false;
    };
  }, [params, router, next, retry]);

  if (!supabaseConfigured) {
    return (
      <AuthCard
        title="Accounts are switched off"
        lead="This build isn't connected to the contest platform, so this link can't be checked here."
        footer={
          <>
            <Link href="/" className="text-snow underline underline-offset-4">
              Back to home
            </Link>
            {" · "}
            <Link href="/arena/" className="text-snow underline underline-offset-4">
              See the Arena
            </Link>
          </>
        }
      />
    );
  }

  if (!failure) {
    return (
      <AuthCard title="One moment">
        <Loading label="Checking your link…" />
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="That link didn't work"
      lead={failure}
      footer={
        <>
          Need a fresh link? Sign in and we&apos;ll offer to send another, or{" "}
          <Link href={withNext("/signup/", next === "/onboarding/" ? null : next)} className="text-snow underline underline-offset-4">
            sign up again
          </Link>
          .
        </>
      }
    >
      <div className="space-y-4">
        <p className="leading-relaxed text-fog">
          If you were confirming your email, it may already be confirmed. Signing in will tell you.
        </p>
        <Link
          href={withNext("/signin/", next)}
          className="block w-full rounded-full bg-snow px-6 py-3 text-center font-medium text-ink transition hover:bg-white"
        >
          Sign in
        </Link>
        <button
          type="button"
          onClick={() => {
            setFailure(null);
            setRetry((r) => r + 1);
          }}
          className="block w-full rounded-full border border-white/15 px-6 py-3 text-center font-medium text-snow transition hover:border-white/35 hover:bg-white/[0.05]"
        >
          Try this link again
        </button>
        <p className="text-center text-sm text-fog">
          <Link href="/" className="underline underline-offset-4 hover:text-snow">
            Back to home
          </Link>
        </p>
      </div>
    </AuthCard>
  );
}
