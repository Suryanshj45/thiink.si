"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useId, useRef, useState, type FormEvent } from "react";
import {
  AuthCard,
  Field,
  Loading,
  Notice,
  PasswordInput,
  PrimaryButton,
  SecondaryButton,
  inputClass,
} from "@/components/arena/form";
import { Turnstile, turnstileConfigured, type TurnstileHandle } from "@/components/arena/Turnstile";
import { safeNext, withNext } from "@/lib/arena";
import { useLeaveWhenSignedIn } from "@/lib/session";
import { authErrorMessage, authRedirectUrl, supabase, supabaseConfigured } from "@/lib/supabase";

type Mode = "signin" | "reset";

export function SignInForm() {
  const id = useId();
  const next = safeNext(useSearchParams().get("next"));
  const session = useLeaveWhenSignedIn(next);
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [busyRaw, setBusy] = useState(false);
  const busy = busyRaw && session.status !== "error";
  const [error, setError] = useState<string | null>(null);
  const [unconfirmed, setUnconfirmed] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [confirmationSent, setConfirmationSent] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const turnstileRef = useRef<TurnstileHandle>(null);
  // A fresh bot-check token means the user fixed the thing the banner
  // complained about (e.g. captcha_failed); don't keep showing it.
  const handleCaptchaToken = (token: string | null) => {
    setCaptchaToken(token);
    if (token) setError(null);
  };

  function switchMode(to: Mode) {
    setMode(to);
    setError(null);
    setUnconfirmed(false);
    setResetSent(false);
    setConfirmationSent(false);
    turnstileRef.current?.reset();
  }

  async function onSignIn(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = String(new FormData(e.currentTarget).get("password") ?? "");
    setError(null);
    setUnconfirmed(false);
    setConfirmationSent(false);
    setBusy(true);
    try {
      const { error } = await supabase().auth.signInWithPassword({ email: email.trim(), password, options: { captchaToken: captchaToken ?? undefined } });
      turnstileRef.current?.reset();
      if (!error) return;
      setBusy(false);
      setUnconfirmed(error.code === "email_not_confirmed");
      setError(authErrorMessage(error));
    } catch {
      turnstileRef.current?.reset();
      setBusy(false);
      setError("Couldn't reach the server. Check your connection and try again.");
    }
  }

  async function onResendConfirmation() {
    setBusy(true);
    setConfirmationSent(false);
    try {
      const { error } = await supabase().auth.resend({
        type: "signup",
        email: email.trim(),
        options: { emailRedirectTo: authRedirectUrl(withNext("/onboarding/", next)), captchaToken: captchaToken ?? undefined },
      });
      turnstileRef.current?.reset();
      setBusy(false);
      // On failure keep the resend button so the user can retry; only a
      // successful send clears the unconfirmed state.
      if (error) {
        setError(authErrorMessage(error));
      } else {
        setUnconfirmed(false);
        setError(null);
        setConfirmationSent(true);
      }
    } catch {
      turnstileRef.current?.reset();
      setBusy(false);
      setError("Couldn't reach the server. Check your connection and try resending again.");
    }
  }

  async function onReset(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const { error } = await supabase().auth.resetPasswordForEmail(email.trim(), {
        redirectTo: authRedirectUrl("/auth/reset/"),
        captchaToken: captchaToken ?? undefined,
      });
      turnstileRef.current?.reset();
      setBusy(false);
      if (error) setError(authErrorMessage(error));
      else setResetSent(true);
    } catch {
      turnstileRef.current?.reset();
      setBusy(false);
      setError("Couldn't reach the server. Check your connection and try again.");
    }
  }

  if (session.status === "signed_in") {
    return (
      <AuthCard title="Welcome back">
        <Loading label="Signed in. Taking you on…" />
      </AuthCard>
    );
  }

  const emailField = (
    <Field id={`${id}-email`} label="Email">
      <input
        id={`${id}-email`}
        name="email"
        type="email"
        required
        maxLength={254}
        autoComplete="email"
        inputMode="email"
        placeholder="you@domain.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={inputClass}
      />
    </Field>
  );

  if (mode === "reset") {
    return (
      <AuthCard
        title="Reset your password"
        lead="We'll email you a link to choose a new one."
        footer={
          <button type="button" onClick={() => switchMode("signin")} className="text-snow underline underline-offset-4">
            Back to sign in
          </button>
        }
      >
        {resetSent ? (
          <Notice tone="success">
            If an account exists for <span className="break-all">{email.trim()}</span>, a reset link is on its way. Open
            it in this browser.
          </Notice>
        ) : (
          <form onSubmit={onReset} className="space-y-5">
            {emailField}
            {error && <Notice tone="error">{error}</Notice>}
            <Turnstile ref={turnstileRef} onToken={handleCaptchaToken} />
            <PrimaryButton type="submit" busy={busy} disabled={!supabaseConfigured || (turnstileConfigured && !captchaToken)}>
              {busy ? "Sending…" : "Send reset link"}
            </PrimaryButton>
          </form>
        )}
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Welcome back"
      footer={
        <>
          New here?{" "}
          <Link href={withNext("/signup/", next)} className="text-snow underline underline-offset-4">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={onSignIn} className="space-y-5">
        {emailField}
        <div className="space-y-2">
          <Field id={`${id}-password`} label="Password">
            <PasswordInput
              id={`${id}-password`}
              name="password"
              required
              maxLength={72}
              autoComplete="current-password"
            />
          </Field>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => switchMode("reset")}
              className="text-sm text-fog underline-offset-4 hover:text-snow hover:underline"
            >
              Forgot your password?
            </button>
          </div>
        </div>
        {!supabaseConfigured && <Notice tone="info">Accounts are switched off in this build, so sign-in isn&apos;t available here.</Notice>}
        {session.status === "error" && <Notice tone="error">{session.message}</Notice>}
        {error && <Notice tone="error">{error}</Notice>}
        {unconfirmed && (
          <SecondaryButton type="button" onClick={onResendConfirmation} disabled={busy || (turnstileConfigured && !captchaToken)}>
            {busy ? "Sending…" : "Resend the confirmation email"}
          </SecondaryButton>
        )}
        {confirmationSent && <Notice tone="success">Confirmation email sent. Open the link in this browser.</Notice>}
        <Turnstile ref={turnstileRef} onToken={handleCaptchaToken} />
        <PrimaryButton type="submit" busy={busy} disabled={!supabaseConfigured || (turnstileConfigured && !captchaToken)}>
          {busy ? "Signing in…" : "Sign in"}
        </PrimaryButton>
      </form>
    </AuthCard>
  );
}
