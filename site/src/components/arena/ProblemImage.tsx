"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";

/**
 * A problem's image, fetched through a short-lived signed URL.
 * The bucket is private and storage policies decide who may read it and when
 * (setter/admin always, checker after starting, everyone once solving opens),
 * so a failed sign here means "not released to you yet", not a broken image.
 *
 * Signed URLs expire (1h): the URL is re-signed before expiry, and an image
 * load error (expired/revoked URL) triggers a bounded re-sign — at most two
 * automatic refreshes, then an error state with a manual retry — so a long
 * solve session never strands the solver on a broken image.
 *
 * Tap/click enlarges into a native modal <dialog>: initial focus on the
 * visible Close button, focus trapped by the platform, Esc/backdrop/Close
 * dismiss, and focus returns to the enlarge button.
 */

const SIGN_TTL_SECONDS = 3600;
const REFRESH_BEFORE_EXPIRY_MS = 55 * 60 * 1000;
const MAX_AUTO_REFRESHES = 2;

type Phase = "loading" | "ready" | "sign-failed" | "img-failed";

export function ProblemImage({ path, alt }: { path: string | null; alt: string | null }) {
  // State is keyed by path: when the caller swaps the image, stale URL /
  // phase / loaded values for the old path are ignored during render
  // instead of being reset from an effect.
  const [image, setImage] = useState<{ path: string | null; url: string | null; phase: Phase; loaded: boolean }>({
    path,
    url: null,
    phase: "loading",
    loaded: false,
  });
  const current =
    image.path === path ? image : { path, url: null, phase: "loading" as Phase, loaded: false };
  const { url, phase, loaded } = current;
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = path !== null && openFor === path;
  const setOpen = useCallback(
    (next: boolean) => setOpenFor(next ? path : null),
    [path],
  );
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  // Automatic recoveries are capped so a permanently unavailable image
  // settles into the error state instead of looping re-signs.
  const autoRefreshesRef = useRef(0);
  // Inline + enlarged <img> share a URL; dedupe their twin error events.
  const lastFailedUrlRef = useRef<string | null>(null);
  const signRetriesRef = useRef(0);
  const retryTimerRef = useRef<number | null>(null);
  const mountedRef = useRef(true);
  const signRef = useRef<(() => Promise<void>) | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (retryTimerRef.current !== null) window.clearTimeout(retryTimerRef.current);
    };
  }, []);

  const sign = useCallback((): Promise<void> => {
    if (!path) return Promise.resolve();
    const onFailure = () => {
      if (!mountedRef.current) return;
      if (signRetriesRef.current < MAX_AUTO_REFRESHES) {
        signRetriesRef.current += 1;
        retryTimerRef.current = window.setTimeout(
          () => void signRef.current?.(),
          600 * signRetriesRef.current,
        );
      } else {
        setImage((prev) =>
          prev.path === path
            ? { ...prev, phase: "sign-failed" }
            : { path, url: null, phase: "sign-failed", loaded: false },
        );
      }
    };
    return supabase()
      .storage.from("problem-images")
      .createSignedUrl(path, SIGN_TTL_SECONDS)
      .then(({ data, error }) => {
        if (!mountedRef.current) return;
        if (error || !data?.signedUrl) {
          onFailure();
          return;
        }
        signRetriesRef.current = 0;
        lastFailedUrlRef.current = null;
        const signedUrl = data.signedUrl;
        setImage((prev) =>
          prev.path === path
            ? { ...prev, url: signedUrl, phase: "ready" }
            : { path, url: signedUrl, phase: "ready", loaded: false },
        );
      }, onFailure);
  }, [path]);

  useEffect(() => {
    signRef.current = sign;
  }, [sign]);

  // (Re)sign whenever the image changes; reset recovery budgets per image.
  useEffect(() => {
    autoRefreshesRef.current = 0;
    signRetriesRef.current = 0;
    if (path) void sign();
  }, [path, sign]);

  // Proactively re-sign before the URL expires so an image left open (or
  // enlarged) through a long solve window keeps working.
  useEffect(() => {
    if (!url) return;
    const timer = window.setTimeout(() => void sign(), REFRESH_BEFORE_EXPIRY_MS);
    return () => window.clearTimeout(timer);
  }, [url, sign]);

  const retryManually = useCallback(() => {
    autoRefreshesRef.current = 0;
    signRetriesRef.current = 0;
    setImage({ path, url: null, phase: "loading", loaded: false });
    void sign();
  }, [path, sign]);

  const onImgError = useCallback(() => {
    if (url && lastFailedUrlRef.current === url) return;
    lastFailedUrlRef.current = url;
    // Most likely an expired/revoked signed URL: re-sign, bounded.
    if (autoRefreshesRef.current < MAX_AUTO_REFRESHES) {
      autoRefreshesRef.current += 1;
      void sign();
    } else {
      setImage((prev) => ({ ...prev, phase: "img-failed" }));
      setOpenFor(null);
    }
  }, [sign, url]);

  // Drive the native dialog from state: showModal gives the focus trap,
  // inert background and Esc handling; we add initial focus, scroll lock
  // and explicit focus return to the opener.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
      const previousOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = "hidden";
      return () => {
        document.documentElement.style.overflow = previousOverflow;
      };
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  if (!path) return null;

  if (phase === "sign-failed" || phase === "img-failed") {
    return (
      <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-fog">
        <p>
          {phase === "sign-failed"
            ? "This problem has an image that isn't available to you yet."
            : "This problem's image couldn't be loaded."}
          {alt ? <span className="mt-1 block">Image description: {alt}</span> : null}
        </p>
        <button
          type="button"
          onClick={retryManually}
          className="mt-3 inline-flex min-h-11 items-center rounded-md border border-white/20 px-4 text-sm font-medium text-snow transition hover:border-white/40 hover:bg-white/[0.04] focus-visible:outline-2 focus-visible:outline-machine"
        >
          Try loading the image again
        </button>
      </div>
    );
  }

  return (
    <>
      <figure className="mt-4">
        <button
          ref={openerRef}
          type="button"
          onClick={() => url && setOpen(true)}
          disabled={!url}
          aria-haspopup="dialog"
          aria-label={alt ? `Enlarge problem image: ${alt}` : "Enlarge problem image"}
          className="relative block aspect-[4/3] max-h-[32rem] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-machine disabled:cursor-default"
        >
          {/* Reserved aspect box: no layout shift while the signed URL and
              image load, whatever the image's own dimensions. */}
          {!loaded && (
            <span aria-hidden className="absolute inset-0 flex items-center justify-center text-sm text-fog">
              Loading image…
            </span>
          )}
          {url && (
            // Signed, expiring URL from Supabase Storage; next/image cannot optimise it in a static export.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={url}
              alt={alt ?? ""}
              onLoad={() =>
                setImage((prev) => (prev.path === path ? { ...prev, loaded: true } : prev))
              }
              onError={onImgError}
              className={`absolute inset-0 h-full w-full object-contain transition-opacity motion-reduce:transition-none ${loaded ? "opacity-100" : "opacity-0"}`}
            />
          )}
        </button>
        <figcaption className="mt-2 text-xs text-fog">
          {loaded ? "Tap the image to enlarge." : <span role="status">Loading image…</span>}
        </figcaption>
      </figure>
      {url && (
        <dialog
          ref={dialogRef}
          aria-label={alt ? `Problem image enlarged: ${alt}` : "Problem image enlarged"}
          onClose={() => {
            setOpen(false);
            openerRef.current?.focus();
          }}
          onClick={(e) => {
            // Backdrop clicks land on the dialog element itself.
            if (e.target === dialogRef.current) setOpen(false);
          }}
          className="problem-image-dialog m-auto max-h-[100dvh] w-full max-w-[100vw] border-0 bg-transparent p-4 text-snow"
        >
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-[max(1rem,env(safe-area-inset-right))] top-[max(1rem,env(safe-area-inset-top))] z-10 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 bg-black/70 px-4 text-sm font-medium text-white transition hover:bg-black/90 focus-visible:outline-2 focus-visible:outline-machine"
          >
            Close <span aria-hidden>✕</span>
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={url}
            alt={alt ?? ""}
            onError={onImgError}
            className="max-h-[calc(100dvh-2rem)] max-w-full object-contain"
          />
        </dialog>
      )}
    </>
  );
}
