"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useId, useRef, useState } from "react";
import { withNext } from "@/lib/arena";
import { signOut, useSession, type Session } from "@/lib/session";
import { Wordmark } from "../Wordmark";

const AUTH_PATHS = ["/signin", "/signup", "/auth"];

export function ArenaNav({ variant = "pill" }: { variant?: "pill" | "bar" }) {
  const bar = variant === "bar";
  return (
    <header className={bar ? "sticky inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/92 backdrop-blur-md" : "fixed inset-x-0 top-0 z-50 px-4 pt-4"}>
      <nav
        aria-label="Arena"
        className={
          bar
            ? "mx-auto flex h-14 w-full max-w-[1600px] items-center justify-between gap-3 px-3 sm:px-5 xl:px-6"
            : "mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border border-white/10 bg-ink/60 py-2 pl-5 pr-2 shadow-[0_10px_40px_-10px_rgb(0_0_0/0.6)] backdrop-blur-xl"
        }
      >
        <div className="flex min-w-0 items-center gap-3">
          <Link href="/" className="text-xl">
            <Wordmark />
          </Link>
          <Link
            href="/arena/"
            className="inline-flex min-h-11 items-center rounded-full border border-white/12 px-3 font-mono text-[11px] uppercase tracking-wider text-fog transition hover:border-white/35 hover:text-snow"
          >
            Arena
          </Link>
          <Link href="/manifesto/" className="hidden min-h-11 items-center text-sm text-fog transition hover:text-snow md:inline-flex">
            Manifesto
          </Link>
          <Link href="/rules/" className="hidden min-h-11 items-center text-sm text-fog transition hover:text-snow sm:inline-flex">
            Rules
          </Link>
        </div>
        <Suspense fallback={<AccountPlaceholder />}>
          <Account />
        </Suspense>
      </nav>
    </header>
  );
}

function AccountPlaceholder() {
  return <span aria-hidden="true" className="h-9 w-24 rounded-full bg-white/[0.06]" />;
}

/** Where to come back to after signing in from here. On auth pages, pass their own `next` along. */
function useReturnPath(): string | null {
  const pathname = usePathname();
  const params = useSearchParams();
  if (AUTH_PATHS.some((p) => pathname.startsWith(p))) return params.get("next");
  const query = params.toString();
  return query ? `${pathname}?${query}` : pathname;
}

function Account() {
  const session = useSession();
  const next = useReturnPath();

  if (session.status === "loading") return <AccountPlaceholder />;
  if (session.status === "unconfigured") return null;
  if (session.status === "signed_out") {
    return (
      <div className="flex shrink-0 items-center gap-1">
        <Link
          href={withNext("/signin/", next)}
          className="inline-flex min-h-11 items-center rounded-full px-3 text-sm text-fog transition hover:text-snow"
        >
          Sign in
        </Link>
        <Link
          href={withNext("/signup/", next)}
          className="inline-flex min-h-11 items-center rounded-full bg-snow px-4 text-sm font-medium text-ink transition hover:bg-white"
        >
          Sign up
        </Link>
      </div>
    );
  }
  return <AccountMenu session={session} />;
}

function AccountMenu({ session }: { session: Extract<Session, { status: "signed_in" | "error" }> }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const router = useRouter();
  const profile = session.status === "signed_in" ? session.profile : null;
  const label = profile?.handle ?? "Account";

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  async function onSignOut() {
    setBusy(true);
    try {
      await signOut();
    } finally {
      setBusy(false);
      setOpen(false);
    }
    router.replace("/signin/");
  }

  const item = "block w-full rounded-xl px-3 py-2 text-left text-sm text-snow transition hover:bg-white/[0.06]";

  return (
    <div ref={rootRef} className="relative min-w-0">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((o) => !o)}
        className="flex max-w-44 items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] py-1.5 pl-1.5 pr-3 text-sm text-snow transition hover:border-white/30"
      >
        <span
          aria-hidden="true"
          className="bg-duo grid size-6 shrink-0 place-items-center rounded-full text-xs font-semibold uppercase text-ink"
        >
          {label.charAt(0)}
        </span>
        <span className="truncate">{label}</span>
      </button>
      {open && (
        <div
          id={menuId}
          className="absolute right-0 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-2xl border border-white/10 bg-ink-2 p-2 shadow-[0_20px_50px_-12px_rgb(0_0_0/0.8)]"
        >
          <p className="truncate px-3 pb-2 pt-1 text-xs text-fog">Signed in as {session.user.email}</p>
          {session.status === "error" && <p className="px-3 pb-2 text-xs text-rose-300">{session.message}</p>}
          {session.status === "signed_in" && !profile && (
            <Link href="/onboarding/" onClick={() => setOpen(false)} className={item}>
              Choose your handle
            </Link>
          )}
          {profile && (
            <Link href="/check/" onClick={() => setOpen(false)} className={item}>
              Your checks
            </Link>
          )}
          {profile?.is_admin && (
            <Link href="/admin/" onClick={() => setOpen(false)} className={item}>
              Organizer console
            </Link>
          )}
          <button type="button" onClick={onSignOut} disabled={busy} className={item}>
            {busy ? "Signing out…" : "Sign out"}
          </button>
        </div>
      )}
    </div>
  );
}
