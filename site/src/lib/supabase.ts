import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "./db-types";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

export const supabaseConfigured = url !== "" && key !== "";

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];

let client: SupabaseClient<Database> | undefined;

/** Browser-only client. Check `supabaseConfigured` before calling. */
export function supabase(): SupabaseClient<Database> {
  if (!supabaseConfigured) {
    throw new Error("Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.");
  }
  client ??= createClient<Database>(url, key, {
    auth: {
      flowType: "pkce",
      detectSessionInUrl: false,
      persistSession: true,
      autoRefreshToken: true,
      // Tags each emailed link with its flow so an older or resent link still finds its verifier.
      // Needs wildcard entries (".../**") in the Supabase redirect allow list.
      experimental: { appendPkceFlowIdToRedirects: true },
    },
  });
  return client;
}

/** Absolute link that Supabase puts in its emails; must match an allowed redirect URL in Supabase Auth. */
export function authRedirectUrl(next: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${window.location.origin}${base}/auth/callback/?next=${encodeURIComponent(next)}`;
}

/** Error code raised by a database function (`raise exception 'handle_taken'`), or null. */
export function rpcErrorCode(error: { code?: string; message?: string } | null): string | null {
  return error?.code === "P0001" && error.message ? error.message : null;
}

const authMessages: Record<string, string> = {
  invalid_credentials: "That email and password don't match.",
  email_not_confirmed: "Confirm your email first. The link is in your inbox.",
  weak_password: "Pick a stronger password: at least 8 characters.",
  user_already_exists: "An account with this email already exists. Sign in instead.",
  email_address_invalid: "That email address doesn't look right.",
  email_address_not_authorized: "Emails can't be sent to this address yet.",
  over_email_send_rate_limit: "Too many emails sent. Wait a few minutes and try again.",
  over_request_rate_limit: "Too many attempts. Wait a minute and try again.",
  signup_disabled: "Sign-ups are closed right now.",
  email_provider_disabled: "Email sign-in is turned off right now.",
  same_password: "That's your current password. Choose a new one.",
  otp_expired: "This link has expired or was already used.",
  flow_state_expired: "This link has expired.",
  flow_state_not_found: "This link was opened in a different browser from the one you started in, or it expired.",
  bad_code_verifier: "This link was opened in a different browser from the one you started in.",
  pkce_code_verifier_not_found: "This link was opened in a different browser from the one you started in.",
  captcha_failed: "The bot check didn't pass. Complete it again, then retry.",
};

export function authErrorMessage(error: { code?: string; name?: string; status?: number; message?: string }): string {
  if (error.code && authMessages[error.code]) return authMessages[error.code];
  // Supabase sometimes reports the CAPTCHA rejection only in the message.
  if (/captcha/i.test(error.message ?? "")) return authMessages.captcha_failed;
  if (error.name === "AuthRetryableFetchError" || error.status === 0) {
    return "Couldn't reach the server. Check your connection and try again.";
  }
  return "Something went wrong. Try again in a moment.";
}
