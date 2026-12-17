// Invite-only beta gate (stub).
// Server: API routes check the x-invite-code header against INVITE_CODES.
// Client: code is kept in localStorage and sent with API calls.
// TODO before public launch: replace with Supabase Auth + invite table,
// rate limiting, and Turnstile (see README / deployment plan).
export function inviteCodes(): string[] {
  return (process.env.INVITE_CODES ?? "")
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean);
}

export function isInviteValid(code: string | null): boolean {
  const codes = inviteCodes();
  if (codes.length === 0) return true; // gate disabled when unconfigured (local dev)
  return code !== null && codes.includes(code);
}
