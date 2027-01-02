"use client";

import Link from "next/link";
import { useEffect } from "react";

/**
 * Route error boundary. Before this existed, any client throw (or a
 * stale JS chunk after a deploy, when an open tab navigates to a route
 * whose chunk hash changed) replaced the whole site with Next's bare
 * "This page couldn't load" screen — no nav, no recovery but Reload.
 * Chunk-load failures self-heal with one hard reload; everything else
 * gets a themed retry / Arena escape.
 */
export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const chunkError = /ChunkLoadError|Loading chunk|Failed to fetch dynamically imported module|Importing a module script failed/i.test(
    `${error.name} ${error.message}`,
  );

  useEffect(() => {
    if (!chunkError) return;
    const key = "thiink-chunk-reload";
    try {
      if (sessionStorage.getItem(key) === location.pathname) return;
      sessionStorage.setItem(key, location.pathname);
    } catch {
      // storage unavailable: still reload once via the button below
      return;
    }
    location.reload();
  }, [chunkError]);

  return (
    <main className="mx-auto flex min-h-[60svh] max-w-md flex-col items-start justify-center px-6 py-20">
      <p className="eyebrow">Something broke</p>
      <h1 className="display-section mt-5">This page hit a snag.</h1>
      <p className="lead-lg mt-5 text-fog">
        {chunkError
          ? "A new version of the site was deployed while this tab was open. Reloading gets the fresh one."
          : "The page failed to load. Retrying usually fixes it; your account and progress are untouched."}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => (chunkError ? location.reload() : reset())}
          className="btn btn-primary min-h-12 px-6"
        >
          {chunkError ? "Reload page" : "Try again"}
        </button>
        <Link href="/arena/" className="btn btn-secondary min-h-12 px-6">
          Go to the Arena
        </Link>
      </div>
    </main>
  );
}
