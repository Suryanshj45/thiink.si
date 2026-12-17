/** Where signed-in users land when no return URL was given. */
export const ARENA_HOME = "/arena/";

const NOT_A_DESTINATION = ["/auth/callback", "/signin", "/signup", "/onboarding"];

/** Return URL from a `?next=` param, or null unless it is a page on this site outside the sign-in flow. */
export function safeNext(raw: string | null | undefined): string | null {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.startsWith("/\\")) return null;
  if (NOT_A_DESTINATION.some((p) => raw.startsWith(p))) return null;
  return raw;
}

export function withNext(path: string, next: string | null): string {
  return next ? `${path}?next=${encodeURIComponent(next)}` : path;
}

export const FIELD_TAGS = [
  { id: "math", label: "Math" },
  { id: "code", label: "Code" },
  { id: "physics", label: "Physics" },
  { id: "puzzle", label: "Puzzles" },
  { id: "engineering", label: "Engineering" },
  { id: "finance", label: "Finance" },
  { id: "other", label: "Other" },
] as const;

export type FieldTag = (typeof FIELD_TAGS)[number]["id"];
