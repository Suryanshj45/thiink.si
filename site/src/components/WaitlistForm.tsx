"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { newsletter, site } from "@/content/site";

type Status = "idle" | "loading" | "done" | "error";

export function WaitlistForm({ cta = "Get the brief" }: { cta?: string }) {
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
    return (
      <div className="rounded-[1.75rem] border border-white/15 bg-white/[0.04] px-6 py-4 text-center text-fog sm:rounded-full">
        Newsletter signups aren&apos;t open yet.{" "}
        <Link href="/signup/" className="font-medium text-snow underline underline-offset-4">
          Create an Arena account
        </Link>{" "}
        or follow {site.handle} for the launch.
      </div>
    );
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();

    if (form.get("company")) {
      setStatus("done");
      return;
    }

    setStatus("loading");
    setError("");
    try {
      // Providers' public form endpoints don't send CORS headers, so the response is opaque:
      // only a network failure is detectable here. The wording below must
      // therefore say the request was sent, not that signup is confirmed.
      await fetch(newsletter.action, {
        method: "POST",
        mode: "no-cors",
        body: new URLSearchParams({ [newsletter.emailField]: email }),
        signal: AbortSignal.timeout(10_000),
      });
      setStatus("done");
    } catch {
      setStatus("error");
      setError("Couldn't reach the signup service. Check your connection and try again.");
    }
  }

  if (status === "done") {
    return (
      <div
        ref={doneRef}
        tabIndex={-1}
        role="status"
        className="flex items-center justify-center gap-3 rounded-[1.75rem] border border-white/15 bg-white/[0.04] px-6 py-4 text-center text-snow outline-none sm:rounded-full"
      >
        <span className="size-2 shrink-0 rounded-full bg-duo" />
        Request sent. If it went through, a confirmation email is on its way — check your inbox (and spam) to
        confirm.
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="w-full">
      <div className="flex flex-col gap-2 rounded-[1.75rem] border border-white/12 bg-white/[0.04] p-2 backdrop-blur-md transition focus-within:border-machine/50 focus-within:shadow-[0_0_0_4px_rgb(103_207_227/0.12)] sm:flex-row sm:rounded-full">
        <label htmlFor={`${id}-email`} className="sr-only">
          Email address
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          inputMode="email"
          placeholder="you@domain.com"
          aria-invalid={status === "error" ? true : undefined}
          aria-describedby={status === "error" ? `${id}-error` : undefined}
          className="min-w-0 flex-1 bg-transparent px-4 py-3 text-base text-snow placeholder:text-mist focus:outline-none"
        />
        <input
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] size-px opacity-0"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="btn btn-primary btn-shine px-6 disabled:opacity-70"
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
