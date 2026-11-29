"use client";

import { useId, useState, type FormEvent } from "react";
import { newsletter, site } from "@/content/site";

type Status = "idle" | "loading" | "done" | "error";

export function WaitlistForm({ cta = "Get the brief" }: { cta?: string }) {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();

    if (form.get("company")) {
      setStatus("done");
      return;
    }
    if (!newsletter.action) {
      if (process.env.NODE_ENV === "development") {
        setStatus("done");
      } else {
        setStatus("error");
        setError(`Signups open very soon. Follow ${site.handle} for the launch.`);
      }
      return;
    }

    setStatus("loading");
    setError("");
    try {
      // Providers' public form endpoints don't send CORS headers, so the response is opaque:
      // only a network failure is detectable here.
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
        role="status"
        className="flex items-center justify-center gap-3 rounded-[1.75rem] border border-white/15 bg-white/[0.04] px-6 py-4 text-center text-snow sm:rounded-full"
      >
        <span className="size-2 shrink-0 rounded-full bg-duo" />
        You&apos;re in. Confirm in your inbox, and the first brief lands Sunday.
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="w-full">
      <div className="flex flex-col gap-2 rounded-[1.75rem] border border-white/12 bg-white/[0.04] p-2 backdrop-blur-md transition focus-within:border-white/30 sm:flex-row sm:rounded-full">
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
          className="min-w-0 flex-1 bg-transparent px-4 py-3 text-base text-snow placeholder:text-white/35 focus:outline-none"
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
          className="bg-duo rounded-full px-6 py-3 font-medium text-ink transition hover:brightness-110 disabled:opacity-70"
        >
          {status === "loading" ? "Joining…" : cta}
        </button>
      </div>
      <p aria-live="polite" className="mt-3 min-h-5 text-sm text-rose-300">
        {status === "error" ? error : ""}
      </p>
    </form>
  );
}
