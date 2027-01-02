"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { site } from "@/content/site";
import { Wordmark } from "./Wordmark";
import { useSession } from "@/lib/session";

const linkClass =
  "nav-link inline-flex min-h-11 items-center rounded-lg px-3 text-sm text-fog transition-colors hover:bg-white/[0.05] hover:text-snow";

export function Nav({ overlay = false }: { overlay?: boolean } = {}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const session = useSession();
  const signedIn = session.status === "signed_in" || session.status === "error";
  const handle = session.status === "signed_in" ? session.profile?.handle : null;
  const isAdmin = session.status === "signed_in" && !!session.profile?.is_admin;
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={overlay ? "nav-overlay fixed inset-x-0 top-0 z-50" : "site-nav sticky inset-x-0 top-0 z-50 border-b border-white/10"}>
      <nav aria-label="Main" className="shell py-2">
        <div className="flex items-center justify-between gap-2">
          <Link href="/" className="inline-flex min-h-11 items-center px-2 text-xl" aria-label="thiink.si home">
            <Wordmark />
          </Link>
          <ul className={`hidden items-center lg:flex ${overlay ? "opacity-70 transition-opacity hover:opacity-100" : ""}`}>
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`${linkClass} ${pathname === item.href ? "bg-white/[0.06] text-snow" : ""}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex shrink-0 items-center gap-1">
            {signedIn ? (
              <Link
                href={isAdmin ? "/admin/" : "/arena/"}
                className={`btn btn-primary btn-shine min-h-11 px-4 text-sm ${overlay ? "max-sm:hidden" : ""}`}
              >
                {handle ? `@${handle}` : "Enter the Arena"}
              </Link>
            ) : session.status === "signed_out" ? (
              <>
                <Link
                  href="/signin/?next=%2Farena%2F"
                  aria-current={pathname === "/signin/" ? "page" : undefined}
                  className={`${linkClass} hidden aria-[current=page]:bg-white/[0.06] aria-[current=page]:text-snow sm:inline-flex`}
                >
                  Sign in
                </Link>
                <Link
                  href="/signup/?next=%2Farena%2F"
                  className={`btn btn-primary btn-shine min-h-11 px-4 text-sm ${overlay ? "max-sm:hidden" : ""}`}
                >
                  Join free
                </Link>
              </>
            ) : (
              <span aria-hidden="true" className="h-9 w-24 rounded-full bg-white/[0.06]" />
            )}
            <button
              ref={buttonRef}
              type="button"
              aria-expanded={open}
              aria-controls={menuId}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
              className="inline-flex size-11 items-center justify-center rounded-lg text-fog transition hover:bg-white/[0.06] hover:text-snow lg:hidden"
            >
              <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current [stroke-width:1.7] [stroke-linecap:round]" aria-hidden="true">
                {open ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
        {open && (
          <ul id={menuId} className="menu-sheet border-t border-white/10 px-2 pb-2 pt-2 lg:hidden">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="flex min-h-11 items-center rounded-lg px-3 text-base text-snow transition hover:bg-white/[0.06] aria-[current=page]:bg-white/[0.06]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {signedIn ? (
              <li className="sm:hidden">
                <Link
                  href={isAdmin ? "/admin/" : "/arena/"}
                  onClick={() => setOpen(false)}
                  className="btn btn-primary btn-shine my-1 flex min-h-11 items-center justify-center px-3 text-base"
                >
                  {handle ? `@${handle}` : "Enter the Arena"}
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
          </ul>
        )}
      </nav>
    </header>
  );
}
