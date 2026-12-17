"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

/**
 * A problem's image, fetched through a short-lived signed URL.
 * The bucket is private and storage policies decide who may read it and when
 * (setter/admin always, checker after starting, everyone once solving opens),
 * so a failed sign here means "not released to you yet", not a broken image.
 * Tap/click enlarges to a full-screen overlay; Esc or tap closes.
 */
export function ProblemImage({ path, alt }: { path: string | null; alt: string | null }) {
  const [url, setUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!path) return;
    let live = true;
    supabase()
      .storage.from("problem-images")
      .createSignedUrl(path, 3600)
      .then(({ data, error }) => {
        if (!live) return;
        if (error || !data?.signedUrl) setFailed(true);
        else setUrl(data.signedUrl);
      });
    return () => {
      live = false;
    };
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!path) return null;
  if (failed) {
    return (
      <p className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-fog">
        This problem has an image that isn&apos;t available to you yet.
        {alt ? <span className="mt-1 block">Image description: {alt}</span> : null}
      </p>
    );
  }
  if (!url) {
    return <p className="mt-4 text-sm text-fog">Loading image…</p>;
  }
  return (
    <>
      <figure className="mt-4">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Enlarge problem image"
          className="block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-machine"
        >
          {/* Signed, expiring URL from Supabase Storage; next/image cannot optimise it in a static export. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt={alt ?? ""} className="mx-auto max-h-[32rem] w-auto max-w-full object-contain" />
        </button>
        <figcaption className="mt-2 text-xs text-fog">Tap the image to enlarge.</figcaption>
      </figure>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt ?? "Problem image"}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-black/90 p-4"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt={alt ?? ""} className="max-h-full max-w-full object-contain" />
        </div>
      )}
    </>
  );
}
