/**
 * Privacy-safe channel attribution: first-touch utm slug only.
 * Stores "source/medium/campaign" (sanitised) in localStorage; never the
 * full URL, referrer, or any identifier. Sent once at round registration.
 */
const KEY = "thiink:source";
const SLUG = /^[a-z0-9][a-z0-9._-]{0,39}$/;

function clean(value: string | null): string | null {
  if (!value) return null;
  const v = value.trim().toLowerCase();
  return SLUG.test(v) ? v : null;
}

export function captureSource(): void {
  try {
    if (localStorage.getItem(KEY)) return;
    const q = new URLSearchParams(location.search);
    const parts = [clean(q.get("utm_source")), clean(q.get("utm_medium")), clean(q.get("utm_campaign"))].filter(
      Boolean,
    ) as string[];
    if (parts.length) localStorage.setItem(KEY, parts.join("/").slice(0, 120));
  } catch {
    // storage unavailable: attribution is optional, never break the page
  }
}

export function storedSource(): string | null {
  try {
    captureSource();
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}
