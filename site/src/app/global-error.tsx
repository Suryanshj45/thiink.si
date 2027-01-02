"use client";

import { useEffect, useRef } from "react";

/**
 * Last-resort boundary for failures in the root layout itself, which
 * src/app/error.tsx cannot catch. It replaces the whole document, so
 * it must render its own <html>/<body> and cannot rely on globals.css,
 * fonts or shared components — everything here is inline and
 * self-contained on purpose. Stale-chunk failures get the same
 * one-shot self-heal reload (with expiring guard) as error.tsx.
 */
const CHUNK_ERROR =
  /ChunkLoadError|Loading (?:CSS )?chunk|Failed to (?:fetch|load) (?:dynamically imported module|chunk|module)|error loading dynamically imported module|Importing a module script failed|dynamically imported module/i;
const GUARD_KEY = "thiink-chunk-reload";
const GUARD_TTL_MS = 60_000;

export default function GlobalError({
  error,
  reset,
  retry,
}: {
  error: Error & { digest?: string };
  reset?: () => void;
  retry?: () => void;
}) {
  const chunkError = CHUNK_ERROR.test(`${error?.name ?? ""} ${error?.message ?? ""}`);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!chunkError) {
      headingRef.current?.focus();
      return;
    }
    try {
      const raw = sessionStorage.getItem(GUARD_KEY);
      const [path, stamp] = (raw ?? "").split("@");
      if (path === location.pathname && Date.now() - Number(stamp) < GUARD_TTL_MS) {
        headingRef.current?.focus();
        return;
      }
      sessionStorage.setItem(GUARD_KEY, `${location.pathname}@${Date.now()}`);
    } catch {
      headingRef.current?.focus();
      return;
    }
    location.reload();
  }, [chunkError]);

  const recover = () => {
    if (chunkError) {
      try {
        sessionStorage.removeItem(GUARD_KEY);
      } catch {
        // ignore: reload still works
      }
      location.reload();
    } else if (retry) {
      retry();
    } else if (reset) {
      reset();
    } else {
      location.reload();
    }
  };

  return (
    <html lang="en">
      <head>
        <title>Something broke · thiink.si</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="dark" />
      </head>
      <body
        style={{
          margin: 0,
          minHeight: "100svh",
          background: "#0a0b0e",
          color: "#f3f1ec",
          fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "2rem 1.5rem",
          boxSizing: "border-box",
        }}
      >
        <main role="alert" style={{ maxWidth: "28rem" }}>
          <p style={{ margin: 0, fontSize: "0.8125rem", fontWeight: 600, letterSpacing: "0.09em", textTransform: "uppercase", color: "#aab0be" }}>
            Something broke
          </p>
          <h1
            ref={headingRef}
            tabIndex={-1}
            style={{ margin: "1rem 0 0", fontFamily: "Georgia, serif", fontWeight: 400, fontSize: "2.75rem", lineHeight: 1.05, outline: "none" }}
          >
            This page hit a snag.
          </h1>
          <p style={{ margin: "1.25rem 0 0", fontSize: "1.125rem", lineHeight: 1.6, color: "#b9bdc9" }}>
            {chunkError
              ? "A new version of the site was deployed while this tab was open. Reloading gets the fresh one."
              : "The page failed to load. Retrying usually fixes it; your account and progress are untouched."}
          </p>
          <div style={{ marginTop: "2rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <button
              type="button"
              onClick={recover}
              style={{
                minHeight: "3rem",
                padding: "0.625rem 1.5rem",
                border: 0,
                borderRadius: "0.625rem",
                background: "#f3f1ec",
                color: "#0a0b0e",
                fontSize: "1rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {chunkError ? "Reload page" : "Try again"}
            </button>
            {/* Plain anchors on purpose: a stale chunk is exactly when
                client-side <Link> navigation cannot be trusted; a
                full document load gets fresh code. */}
            <a
              href="/arena/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "3rem",
                padding: "0.625rem 1.5rem",
                border: "1px solid rgb(243 241 236 / 0.35)",
                borderRadius: "0.625rem",
                color: "#f3f1ec",
                fontSize: "1rem",
                fontWeight: 600,
                textDecoration: "none",
                boxSizing: "border-box",
              }}
            >
              Go to the Arena
            </a>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- full load intended, see above */}
            <a
              href="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "3rem",
                padding: "0.625rem 1.5rem",
                border: "1px solid rgb(243 241 236 / 0.35)",
                borderRadius: "0.625rem",
                color: "#f3f1ec",
                fontSize: "1rem",
                fontWeight: 600,
                textDecoration: "none",
                boxSizing: "border-box",
              }}
            >
              Home
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
