// Turnstile bot-check wiring (prepared 2027-01-02, before 7 Jan
// registration). Supabase CAPTCHA, once enabled, rejects signup, sign-in,
// reset and resend calls without a fresh captchaToken, so every such
// call site must pass one and reset the single-use widget after each
// attempt. Empty NEXT_PUBLIC_TURNSTILE_SITE_KEY must stay a graceful
// no-op so the site works before CAPTCHA is enabled in Supabase.
import { readFileSync } from "node:fs";

let failed = false;
const read = (rel) => readFileSync(new URL(rel, import.meta.url), "utf8");
function need(rel, needles) {
  const text = read(rel);
  for (const needle of needles) {
    if (!text.includes(needle)) {
      console.error(`FAIL ${rel}: missing ${needle}`);
      failed = true;
    }
  }
}

need("../public/_headers", [
  "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com https://challenges.cloudflare.com",
  "frame-src https://challenges.cloudflare.com",
]);
need("../.env.example", ["NEXT_PUBLIC_TURNSTILE_SITE_KEY="]);
need("../src/components/arena/Turnstile.tsx", [
  "NEXT_PUBLIC_TURNSTILE_SITE_KEY",
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",
  "expired-callback",
  "error-callback",
  "if (!turnstileConfigured) return null",
]);
// signUp + resend (signup form and its check-inbox resend)
need("../src/app/signup/SignUpForm.tsx", [
  "captchaToken: captchaToken ?? undefined",
  "<Turnstile ref={turnstileRef} onToken={handleCaptchaToken} />",
  "turnstileConfigured && !captchaToken",
]);
// signInWithPassword + resetPasswordForEmail + resend confirmation
need("../src/app/signin/SignInForm.tsx", [
  "options: { captchaToken: captchaToken ?? undefined }",
  "captchaToken: captchaToken ?? undefined,",
  "<Turnstile ref={turnstileRef} onToken={handleCaptchaToken} />",
  "turnstileConfigured && !captchaToken",
]);
// captcha_failed maps to a retryable message; a fresh token clears the banner.
need("../src/lib/supabase.ts", ["captcha_failed"]);
need("../src/components/arena/Turnstile.tsx", ["setFailed(false)"]);

// Every captcha-protected Supabase call in the two forms must carry a
// token: count call sites vs captchaToken passes.
for (const rel of ["../src/app/signup/SignUpForm.tsx", "../src/app/signin/SignInForm.tsx"]) {
  const text = read(rel);
  const calls = (text.match(/auth\.(signUp|signInWithPassword|resetPasswordForEmail|resend)\(/g) ?? []).length;
  const tokens = (text.match(/captchaToken: captchaToken \?\? undefined/g) ?? []).length;
  if (calls !== tokens) {
    console.error(`FAIL ${rel}: ${calls} captcha-protected auth calls but ${tokens} captchaToken passes`);
    failed = true;
  }
  const resets = (text.match(/turnstileRef\.current\?\.reset\(\)/g) ?? []).length;
  if (resets < calls) {
    console.error(`FAIL ${rel}: widget reset ${resets}x for ${calls} auth calls (tokens are single-use)`);
    failed = true;
  }
}

// The secret key must never enter the frontend bundle or repo env files.
for (const rel of ["../.env.example", "../src/components/arena/Turnstile.tsx"]) {
  if (/TURNSTILE_SECRET|secret[_-]?key\s*=\s*\S/i.test(read(rel))) {
    console.error(`FAIL ${rel}: Turnstile secret material present`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log("turnstile checks pass");
