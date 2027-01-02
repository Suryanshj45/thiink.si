"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

/**
 * Route error boundary. Before this existed, any client throw (or a
 * stale JS chunk after a deploy, when an open tab navigates to a route
 * whose chunk hash changed) replaced the whole site with Next's bare
 * "This page couldn't load" screen — no nav, no recovery but Reload.
 * Chunk-load failures self-heal with one hard reload; everything else
 * gets a themed retry / Arena escape. The fallback is rendered
 * immediately (no reveal animation) and takes focus, so it is never
 * an invisible or undiscoverable dead end.
 */

// Covers webpack/Turbopack ("Loading chunk … failed", CSS chunks),
// Chrome ("Failed to fetch dynamically imported module"), Firefox
// ("error loading dynamically imported module") and Safari
// ("Importing a module script failed").
const CHUNK_ERROR =
  /ChunkLoadError|Loading (?:CSS )?chunk|Failed to (?:fetch|load) (?:dynamically imported module|chunk|module)|error loading dynamically imported module|Importing a module script failed|dynamically imported module/i;

const GUARD_KEY = "thiink-chunk-reload";
// A guard older than this is stale (a later deploy in the same tab)
// and must not suppress a fresh self-heal reload. The old guard stored
// only the pathname and was never cleared, so the second deploy in a
// session never auto-reloaded.
const GUARD_TTL_MS = 60_000;

export default function RouteError({
  error,
  reset,
  retry,
}: {
  error: Error & { digest?: string };
  reset?: () => void;
  retry?: () => void;
}) {
  const chunkError = CHUNK_ERROR.test(`${error.name} ${error.message}`);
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
        // We already reloaded for this path moments ago and it still
        // fails: stop looping, show the fallback, focus it.
        headingRef.current?.focus();
        return;
      }
      sessionStorage.setItem(GUARD_KEY, `${location.pathname}@${Date.now()}`);
    } catch {
      // Storage unavailable: don't risk a reload loop; the visible
      // Reload button below is the recovery path.
      headingRef.current?.focus();
      return;
    }
    location.reload();
  }, [chunkError]);

  const recover = () => {
    if (chunkError) {
      // Manual reload always goes through; clear the guard first so a
      // later stale-chunk error can self-heal again.
      try {
        sessionStorage.removeItem(GUARD_KEY);
      } catch {
        // ignore: reload still works
      }
      location.reload();
    } else if (retry) {
      retry();
    } else {
      reset?.();
    }
  };

  return (
    <main role="alert" className="mx-auto flex min-h-[60svh] max-w-md flex-col items-start justify-center px-6 py-20">
      <p className="eyebrow">Something broke</p>
      <h1 ref={headingRef} tabIndex={-1} className="display-section mt-5 outline-none">
        This page hit a snag.
      </h1>
      <p className="lead-lg mt-5 text-fog">
        {chunkError
          ? "A new version of the site was deployed while this tab was open. Reloading gets the fresh one."
          : "The page failed to load. Retrying usually fixes it; your account and progress are untouched."}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={recover} className="btn btn-primary min-h-12 px-6">
          {chunkError ? "Reload page" : "Try again"}
        </button>
        <Link href="/arena/" className="btn btn-secondary min-h-12 px-6">
          Go to the Arena
        </Link>
        <Link href="/" className="btn btn-secondary min-h-12 px-6">
          Home
        </Link>
      </div>
    </main>
  );
}
