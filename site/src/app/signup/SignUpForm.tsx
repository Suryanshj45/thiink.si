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
  describedBy,
  inputClass,
} from "@/components/arena/form";
import { Turnstile, turnstileConfigured, type TurnstileHandle } from "@/components/arena/Turnstile";
import { safeNext, withNext } from "@/lib/arena";
import { useLeaveWhenSignedIn } from "@/lib/session";
import { authErrorMessage, authRedirectUrl, supabase, supabaseConfigured } from "@/lib/supabase";

const PASSWORD_HINT = "At least 8 characters.";

export function SignUpForm() {
  const id = useId();
  const next = safeNext(useSearchParams().get("next"));
  const session = useLeaveWhenSignedIn(next);
  const [busyRaw, setBusy] = useState(false);
  const busy = busyRaw && session.status !== "error";
  const [error, setError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const turnstileRef = useRef<TurnstileHandle>(null);
  const handleCaptchaToken = (token: string | null) => {
    setCaptchaToken(token);
    if (token) setError(null);
  };
  const afterConfirm = withNext("/onboarding/", next);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    if (password.length < 8) {
      setPasswordError("Use at least 8 characters.");
      return;
    }
    setPasswordError(null);
    setError(null);
    setBusy(true);
    try {
      const { data, error } = await supabase().auth.signUp({
        email,
        password,
        options: { emailRedirectTo: authRedirectUrl(afterConfirm), captchaToken: captchaToken ?? undefined },
      });
      turnstileRef.current?.reset();
      if (error) {
        setBusy(false);
        if (error.code === "weak_password") setPasswordError(authErrorMessage(error));
        else setError(authErrorMessage(error));
        return;
      }
      // With email confirmation off, Supabase signs the user in straight away and the session hook redirects.
      if (!data.session) {
        setBusy(false);
        setSentTo(email);
      }
    } catch {
      turnstileRef.current?.reset();
      setBusy(false);
      setError("Couldn't reach the server. Check your connection and try again.");
    }
  }

  if (sentTo && session.status !== "signed_in") {
    return <CheckInbox email={sentTo} afterConfirm={afterConfirm} onRestart={() => setSentTo(null)} />;
  }

  if (session.status === "signed_in") {
    return (
      <AuthCard title="Join the ML Arena">
        <Loading label="You're signed in. Taking you on…" />
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Join the ML Arena"
      lead="Your account is for Arena rounds: register for rated ML rounds, solve, log decisions and build your rating and topic-mastery profile."
      footer={
        <>
          Already have an account?{" "}
          <Link href={withNext("/signin/", next)} className="text-snow underline underline-offset-4">
            Sign in
          </Link>
        </>
      }
    >
      <ol className="mb-6 grid gap-2 text-sm text-fog sm:grid-cols-3">
        {["1. Confirm email", "2. Pick a handle", "3. Register for a round"].map((step) => (
          <li key={step} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">{step}</li>
        ))}
      </ol>
      <form onSubmit={onSubmit} className="space-y-5" aria-describedby={error ? `${id}-form-error` : undefined}>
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
            className={inputClass}
          />
        </Field>
        <Field id={`${id}-password`} label="Password" hint={PASSWORD_HINT} error={passwordError}>
          <PasswordInput
            id={`${id}-password`}
            name="password"
            required
            minLength={8}
            maxLength={72}
            autoComplete="new-password"
            aria-invalid={passwordError ? true : undefined}
            aria-describedby={describedBy(`${id}-password`, passwordError, PASSWORD_HINT)}
          />
        </Field>
        <label className="flex items-start gap-3 text-sm leading-relaxed text-fog">
          <input name="adult" type="checkbox" required className="mt-0.5 size-5 shrink-0 accent-[var(--color-machine)]" />
          <span>I&apos;m 18 or over, as the arena rules require to register for a round.</span>
        </label>
        <label className="flex items-start gap-3 text-sm leading-relaxed text-fog">
          <input name="fair" type="checkbox" required className="mt-0.5 size-5 shrink-0 accent-[var(--color-machine)]" />
          <span>
            I&apos;ll play fair: follow each round&apos;s rules — no AI tools or outside help in classic rounds,
            declared tools and a decision log in AI-allowed rounds — and only original problems when setting.
          </span>
        </label>
        <p className="text-sm leading-relaxed text-fog">
          By creating an account you agree to the{" "}
          <Link href="/rules/" className="text-snow underline underline-offset-4">
            arena rules
          </Link>{" "}
          and our{" "}
          <Link href="/privacy/" className="text-snow underline underline-offset-4">
            privacy policy
          </Link>
          .
        </p>
        {!supabaseConfigured && (
          <Notice tone="info">
            Accounts are switched off in this build, so sign-up isn&apos;t available here.{" "}
            <Link href="/" className="text-snow underline underline-offset-4">
              Back to home
            </Link>
          </Notice>
        )}
        {session.status === "error" && <Notice tone="error">{session.message}</Notice>}
        {error && <div id={`${id}-form-error`}><Notice tone="error">{error}</Notice></div>}
        <Turnstile ref={turnstileRef} onToken={handleCaptchaToken} />
        <PrimaryButton type="submit" busy={busy} disabled={!supabaseConfigured || (turnstileConfigured && !captchaToken)}>
          {busy ? "Creating account…" : "Create account"}
        </PrimaryButton>
      </form>
    </AuthCard>
  );
}

function CheckInbox({
  email,
  afterConfirm,
  onRestart,
}: {
  email: string;
  afterConfirm: string;
  onRestart: () => void;
}) {
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const turnstileRef = useRef<TurnstileHandle>(null);
  const [resend, setResend] = useState<{ state: "idle" | "busy" | "sent" } | { state: "error"; message: string }>({
    state: "idle",
  });
  const handleCaptchaToken = (token: string | null) => {
    setCaptchaToken(token);
    if (token) setResend((r) => (r.state === "error" ? { state: "idle" } : r));
  };

  async function onResend() {
    setResend({ state: "busy" });
    try {
      const { error } = await supabase().auth.resend({
        type: "signup",
        email,
        options: { emailRedirectTo: authRedirectUrl(afterConfirm), captchaToken: captchaToken ?? undefined },
      });
      turnstileRef.current?.reset();
      setResend(error ? { state: "error", message: authErrorMessage(error) } : { state: "sent" });
    } catch {
      turnstileRef.current?.reset();
      setResend({ state: "error", message: "Couldn't reach the server. Check your connection and try again." });
    }
  }

  return (
    <AuthCard
      title="Check your inbox"
      lead={
        <>
          We sent a confirmation link to <span className="break-all text-snow">{email}</span>.
        </>
      }
      footer={
        <>
          Wrong address?{" "}
          <button type="button" onClick={onRestart} className="text-snow underline underline-offset-4">
            Start over
          </button>
        </>
      }
    >
      <div className="space-y-5">
        <p className="leading-relaxed text-fog">
          Open the link in this browser, then pick your handle. It expires in an hour. Not there? Check spam.
        </p>
        {resend.state === "sent" && (
          <Notice tone="success">Sent again. Use the newest email: links in older ones stop working.</Notice>
        )}
        {resend.state === "error" && <Notice tone="error">{resend.message}</Notice>}
        <Turnstile ref={turnstileRef} onToken={handleCaptchaToken} />
        <SecondaryButton type="button" onClick={onResend} disabled={resend.state === "busy" || (turnstileConfigured && !captchaToken)}>
          {resend.state === "busy" ? "Sending…" : resend.state === "error" ? "Try resending again" : "Resend the email"}
        </SecondaryButton>
      </div>
    </AuthCard>
  );
}
