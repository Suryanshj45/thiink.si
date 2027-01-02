"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { site } from "@/content/site";
import { Wordmark } from "./Wordmark";
import { useSession } from "@/lib/session";

const linkClass =
  "nav-link inline-flex min-h-11 items-center rounded-lg px-3 text-sm text-fog transition-colors hover:bg-white/[0.05] hover:text-snow";

/** Prefix match so /companies/<slug>/ still marks Companies current.
 *  Hash links (/#curriculum) are never "current page". */
function isCurrent(pathname: string | null, href: string) {
  if (!pathname || href.includes("#")) return false;
  return pathname === href || pathname.startsWith(href);
}

export function Nav({ overlay = false }: { overlay?: boolean } = {}) {
  const pathname = usePathname();
  // Menu state is keyed to the pathname it was opened on, so any
  // navigation (back/forward, programmatic) closes it by derivation
  // rather than an effect.
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor !== null && openFor === (pathname ?? "");
  const setOpen = (next: boolean) => setOpenFor(next ? (pathname ?? "") : null);
  const session = useSession();
  const signedIn = session.status === "signed_in" || session.status === "error";
  const handle = session.status === "signed_in" ? session.profile?.handle : null;
  const isAdmin = session.status === "signed_in" && !!session.profile?.is_admin;
  // Signed in but no profile yet: next step is claiming a handle, not
  // entering the Arena (mirrors AuthCta). Error keeps the Arena link —
  // we don't know whether a handle exists.
  const needsHandle = session.status === "signed_in" && !session.profile;
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenFor(null);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const accountHref = needsHandle ? "/onboarding/?next=%2Farena%2F" : isAdmin ? "/admin/" : "/arena/";
  const accountLabel = needsHandle
    ? "Choose your handle"
    : handle
      ? isAdmin
        ? `@${handle} · Console`
        : `@${handle}`
      : isAdmin
        ? "Organizer console"
        : "Enter the Arena";
  const accountAriaLabel = needsHandle
    ? "Choose your handle"
    : isAdmin
      ? handle
        ? `Organizer console, signed in as @${handle}`
        : "Organizer console"
      : handle
        ? `Enter the Arena, signed in as @${handle}`
        : "Enter the Arena";

  return (
    <header
      data-open={open || undefined}
      className={overlay ? "nav-overlay fixed inset-x-0 top-0 z-50" : "site-nav sticky inset-x-0 top-0 z-50 border-b border-white/10"}
    >
      {/* Without JS the toggle can never open the menu and the session
          never resolves: show the menu (with its noscript Join/Sign in
          links) and hide the dead toggle + loading skeleton. */}
      <noscript>
        <style>{`@media (max-width:1023px){.nav-menu{display:block!important}.nav-menu-button{display:none!important}.nav-auth-placeholder{display:none!important}.nav-noscript-only{display:list-item!important}}`}</style>
      </noscript>
      <nav aria-label="Main" className="shell py-2">
        <div className="flex items-center justify-between gap-2">
          <Link href="/" className="inline-flex min-h-11 shrink-0 items-center px-2 text-xl" aria-label="thiink.si home">
            <Wordmark />
          </Link>
          <ul className={`hidden items-center lg:flex ${overlay ? "opacity-70 transition-opacity hover:opacity-100 focus-within:opacity-100" : ""}`}>
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                  className={`${linkClass} ${isCurrent(pathname, item.href) ? "bg-white/[0.06] text-snow" : ""}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex shrink-0 items-center gap-1">
            {signedIn ? (
              <Link
                href={accountHref}
                aria-label={accountAriaLabel}
                title={handle ? `@${handle}` : undefined}
                className={`btn btn-primary btn-shine nav-cta min-h-11 max-w-[11rem] px-4 text-sm sm:max-w-[14rem] ${overlay ? "max-sm:hidden" : ""}`}
              >
                <span className="truncate">{accountLabel}</span>
              </Link>
            ) : session.status === "signed_out" ? (
              <>
                <Link
                  href="/signin/?next=%2Farena%2F"
                  aria-current={isCurrent(pathname, "/signin/") ? "page" : undefined}
                  className={`${linkClass} hidden aria-[current=page]:bg-white/[0.06] aria-[current=page]:text-snow sm:inline-flex`}
                >
                  Sign in
                </Link>
                <Link
                  href="/signup/?next=%2Farena%2F"
                  aria-current={isCurrent(pathname, "/signup/") ? "page" : undefined}
                  className={`btn btn-primary btn-shine nav-cta min-h-11 px-4 text-sm ${overlay ? "max-sm:hidden" : ""}`}
                >
                  Join free
                </Link>
              </>
            ) : (
              <span aria-hidden="true" className="nav-auth-placeholder h-9 w-24 rounded-full bg-white/[0.06]" />
            )}
            <button
              ref={buttonRef}
              type="button"
              aria-expanded={open}
              aria-controls={menuId}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen(!open)}
              className="nav-menu-button inline-flex size-11 items-center justify-center rounded-lg text-fog transition hover:bg-white/[0.06] hover:text-snow lg:hidden"
            >
              <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current [stroke-width:1.7] [stroke-linecap:round]" aria-hidden="true">
                {open ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
        {/* Always rendered (hidden when closed) so noscript can reveal
            it; solid bg keeps text legible over hero film and paper. */}
        <ul
          id={menuId}
          hidden={!open}
          className="nav-menu menu-sheet max-h-[calc(100svh-4.5rem)] overflow-y-auto border-t border-white/10 bg-ink px-2 pb-2 pt-2 lg:hidden"
        >
          {site.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                className="flex min-h-11 items-center rounded-lg px-3 text-base text-snow transition hover:bg-white/[0.06] aria-[current=page]:bg-white/[0.06]"
              >
                {item.label}
              </Link>
            </li>
          ))}
          {signedIn ? (
            <li className="sm:hidden">
              <Link
                href={accountHref}
                aria-label={accountAriaLabel}
                onClick={() => setOpen(false)}
                className="btn btn-primary btn-shine my-1 flex min-h-11 items-center justify-center px-3 text-base"
              >
                <span className="max-w-full truncate">{accountLabel}</span>
              </Link>
            </li>
          ) : session.status === "signed_out" ? (
            <>
              <li className="sm:hidden">
                <Link
                  href="/signup/?next=%2Farena%2F"
                  onClick={() => setOpen(false)}
                  className="btn btn-primary btn-shine my-1 flex min-h-11 items-center justify-center px-3 text-base"
                >
                  Join free
                </Link>
              </li>
              <li>
                <Link
                  href="/signin/?next=%2Farena%2F"
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center rounded-xl px-3 text-base text-snow transition hover:bg-white/[0.06] sm:hidden"
                >
                  Sign in
                </Link>
              </li>
            </>
          ) : null}
          {/* Session state is unknowable without JS; these plain links
              are the no-JS path in. CSS keeps them display:none with
              JS on; only the noscript style above reveals them. */}
          <li className="nav-noscript-only">
            <a href="/signup/?next=%2Farena%2F" className="btn btn-primary my-1 flex min-h-11 items-center justify-center px-3 text-base">
              Join free
            </a>
          </li>
          <li className="nav-noscript-only">
            <a href="/signin/?next=%2Farena%2F" className="flex min-h-11 items-center rounded-xl px-3 text-base text-snow">
              Sign in
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
