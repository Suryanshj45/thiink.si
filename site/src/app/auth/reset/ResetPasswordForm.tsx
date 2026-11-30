"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { AuthCard, Field, Loading, Notice, PasswordInput, PrimaryButton, describedBy } from "@/components/arena/form";
import { ARENA_HOME } from "@/lib/arena";
import { useRequireSession } from "@/lib/session";
import { authErrorMessage, supabase } from "@/lib/supabase";

const HINT = "At least 8 characters.";

export function ResetPasswordForm() {
  const id = useId();
  const session = useRequireSession({ needsProfile: false });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = String(new FormData(e.currentTarget).get("password") ?? "");
    if (password.length < 8) {
      setError("Use at least 8 characters.");
      return;
    }
    setError(null);
    setBusy(true);
    const { error } = await supabase().auth.updateUser({ password });
    setBusy(false);
    if (error) setError(authErrorMessage(error));
    else setDone(true);
  }

  if (session.status !== "signed_in" && session.status !== "error") {
    return (
      <AuthCard title="Choose a new password">
        <Loading />
      </AuthCard>
    );
  }

  if (done) {
    const onward = session.status === "signed_in" && !session.profile ? "/onboarding/" : ARENA_HOME;
    return (
      <AuthCard title="Password updated">
        <div className="space-y-5">
          <Notice tone="success">Your new password works from now on.</Notice>
          <Link
            href={onward}
            className="block w-full rounded-full bg-snow px-6 py-3 text-center font-medium text-ink transition hover:bg-white"
          >
            Continue
          </Link>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Choose a new password"
      lead={
        <>
          For <span className="break-all text-snow">{session.user.email}</span>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-5">
        <Field id={`${id}-password`} label="New password" hint={HINT} error={error}>
          <PasswordInput
            id={`${id}-password`}
            name="password"
            required
            minLength={8}
            maxLength={72}
            autoComplete="new-password"
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy(`${id}-password`, error, HINT)}
          />
        </Field>
        <PrimaryButton type="submit" busy={busy}>
          {busy ? "Saving…" : "Save password"}
        </PrimaryButton>
      </form>
    </AuthCard>
  );
}
