"use client";

import Link from "next/link";
import { useSession } from "@/lib/session";

/**
 * The one auth-aware call to action. Marketing surfaces are statically
 * rendered, so a hard-coded "Create account" link is wrong for every
 * signed-in visitor (the bug Suryansh hit as admin on /arena/).
 * Every signup CTA goes through here:
 *   loading / unconfigured -> neutral Arena link (never a false signup)
 *   signed_out             -> the signup label the caller asked for
 *   signed_in, no handle   -> Choose your handle
 *   signed_in, admin       -> Organizer console (or caller signed-in label)
 *   signed_in / error      -> Enter the Arena (or caller signed-in label)
 */
export function AuthCta({
  signedOutLabel = "Create account",
  signedInLabel = "Enter the Arena",
  signedInHref = "/arena/",
  className = "btn btn-primary btn-shine min-h-13 px-8 text-base",
  onClick,
}: {
  signedOutLabel?: string;
  signedInLabel?: string;
  signedInHref?: string;
  className?: string;
  onClick?: () => void;
}) {
  const session = useSession();

  if (session.status === "signed_out") {
    return (
      <Link href="/signup/?next=%2Farena%2F" className={className} onClick={onClick}>
        {signedOutLabel}
      </Link>
    );
  }
  if (session.status === "signed_in" && !session.profile) {
    return (
      <Link href="/onboarding/?next=%2Farena%2F" className={className} onClick={onClick}>
        Choose your handle
      </Link>
    );
  }
  if (session.status === "signed_in" && session.profile?.is_admin && signedInHref === "/arena/") {
    return (
      <Link href="/admin/" className={className} onClick={onClick}>
        Organizer console
      </Link>
    );
  }
  // loading, unconfigured, signed_in, error: never tell a possibly
  // signed-in person to create an account.
  return (
    <Link href={signedInHref} className={className} onClick={onClick}>
      {session.status === "loading" || session.status === "unconfigured" ? "Enter the Arena" : signedInLabel}
    </Link>
  );
}

/** Inline-text variant for prose / fallback copy. */
export function AuthCtaText({ className = "font-medium text-snow underline underline-offset-4" }: { className?: string }) {
  const session = useSession();
  if (session.status === "signed_out") {
    return (
      <Link href="/signup/" className={className}>
        Create an Arena account
      </Link>
    );
  }
  if (session.status === "signed_in" && !session.profile) {
    return (
      <Link href="/onboarding/?next=%2Farena%2F" className={className}>
        Choose your handle
      </Link>
    );
  }
  return (
    <Link href="/arena/" className={className}>
      Enter the Arena
    </Link>
  );
}
