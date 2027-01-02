"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { newsletter, site } from "@/content/site";
import { AuthCtaText } from "./AuthCta";

type Status = "idle" | "loading" | "done" | "error";

// Deliberately loose: catch obvious typos the browser's type=email
// lets through ("a@b") without rejecting real addresses. The provider
// + confirmation email are the real validation.
const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function WaitlistForm({ cta = "Email me announcements" }: { cta?: string }) {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const doneRef = useRef<HTMLDivElement>(null);

  // The form unmounts on success; move focus to the confirmation so
  // keyboard users are not dropped back to the top of the page.
  useEffect(() => {
    if (status === "done") doneRef.current?.focus();
  }, [status]);

  // No provider configured: never render a form whose submit cannot work.
  // Say so up front and point at signups that do work.
  if (!newsletter.action) {
    const instagram = site.socials.find((s) => s.label === "Instagram");
    return (
      <div className="rounded-[1.75rem] border border-white/15 bg-white/[0.04] px-6 py-4 text-center text-fog sm:rounded-full">
        Email announcements aren&apos;t open yet.{" "}
        <AuthCtaText />{" "}
        {instagram ? (
          <>
            or follow{" "}
            <a href={instagram.href} target="_blank" rel="noopener noreferrer" className="font-medium text-snow underline underline-offset-4">
              {site.handle} on Instagram
              <span className="sr-only"> (opens in a new tab)</span>
            </a>{" "}
            for the launch.
          </>
        ) : (
          <>or follow {site.handle} for the launch.</>
        )}
      </div>
    );
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;
    const form = new FormData(e.currentTarget);
    const email = String(form.get(newsletter.emailField) ?? "").trim();

    // Honeypot: a field humans never see or fill. Named to avoid
    // browser autofill (the old name="company" invited organisation
    // autofill, silently discarding real signups). Fake success so
    // bots learn nothing.
    if (form.get("thiink_hp")) {
      setStatus("done");
      return;
    }
    if (!EMAIL_SHAPE.test(email)) {
      setStatus("error");
      setError("That email address doesn't look complete — check it and try again.");
      return;
    }

    setStatus("loading");
    setError("");
    // AbortSignal.timeout is missing on older Safari; an unguarded
    // call there threw before the fetch and every signup "failed".
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 10_000);
    try {
      // Providers' public form endpoints don't send CORS headers, so
      // the response is opaque: a rejected address, a provider error
      // and a success all look identical here. Only a network/CSP
      // failure is detectable. The wording below must therefore say
      // the request was sent, not that signup is confirmed. (CSP:
      // public/_headers allowlists the documented provider origins
      // in connect-src/form-action; a new provider needs adding.)
      await fetch(newsletter.action, {
        method: "POST",
        mode: "no-cors",
        body: new URLSearchParams({ [newsletter.emailField]: email }),
        signal: controller.signal,
      });
      setStatus("done");
    } catch {
      setStatus("error");
      setError("Couldn't reach the signup service. Check your connection and try again.");
    } finally {
      window.clearTimeout(timer);
    }
  }

  if (status === "done") {
    return (
      <div
        ref={doneRef}
        tabIndex={-1}
        role="status"
        className="flex items-center justify-center gap-3 rounded-[1.75rem] border border-white/15 bg-white/[0.04] px-6 py-4 text-center text-snow sm:rounded-full"
      >
        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-duo" />
        Request sent — that isn&apos;t a confirmed signup yet. If it went through, a confirmation email is on
        its way; check your inbox (and spam) and confirm from there. No email within a few minutes means it
        didn&apos;t go through.
      </div>
    );
  }

  return (
    // action/method make the no-JS path a real native POST to the
    // provider (which shows its own confirmation page) instead of a
    // GET reload that leaked the address into the URL and did nothing.
    // With JS, onSubmit intercepts and keeps the visitor on-page.
    <form onSubmit={onSubmit} action={newsletter.action} method="post" className="relative w-full">
      <div className="flex flex-col gap-2 rounded-[1.75rem] border border-white/12 bg-white/[0.04] p-2 backdrop-blur-md transition focus-within:border-machine/50 focus-within:shadow-[0_0_0_4px_rgb(103_207_227/0.12)] sm:flex-row sm:rounded-full">
        <label htmlFor={`${id}-email`} className="sr-only">
          Email address for round announcements
        </label>
        <input
          id={`${id}-email`}
          name={newsletter.emailField}
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          inputMode="email"
          placeholder="you@domain.com"
          aria-invalid={status === "error" ? true : undefined}
          aria-describedby={status === "error" ? `${id}-error` : undefined}
          className="min-h-11 min-w-0 flex-1 bg-transparent px-4 py-3 text-base text-snow placeholder:text-mist focus:outline-none"
        />
        <div aria-hidden="true" className="absolute -left-[9999px] top-auto size-px overflow-hidden opacity-0">
          <label>
            Leave this field empty
            <input name="thiink_hp" type="text" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="btn btn-primary btn-shine min-h-11 px-6 disabled:opacity-70"
        >
          {status === "loading" ? "Sending…" : cta}
        </button>
      </div>
      <p id={`${id}-error`} aria-live="polite" className="mt-3 min-h-5 text-sm text-danger">
        {status === "error" ? error : ""}
      </p>
    </form>
  );
}
