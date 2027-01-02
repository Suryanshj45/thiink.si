# Turnstile bot check — enablement runbook

Prepared 2027-01-02 ahead of registration opening 7 Jan 2027. The frontend
wiring ships first and is a no-op until a site key is configured, so this
can merge before anything is enabled. **Do not enable CAPTCHA in Supabase
until the deployed site is sending tokens** — with CAPTCHA on, Supabase
rejects signup, sign-in, password reset and resend calls that carry no
token, which would lock everyone out.

## What the code does

- `site/src/components/arena/Turnstile.tsx` renders the widget only when
  `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is set at build time. Empty key: no
  widget, no token, auth behaves exactly as before (graceful fallback).
- Signup, sign-in, password reset and both resend flows pass
  `captchaToken` to Supabase and reset the widget after every attempt
  (tokens are single-use and expire after ~300s). Submit stays disabled
  until a token exists, only when a site key is configured.
- CSP (`site/public/_headers`) allows `https://challenges.cloudflare.com`
  in `script-src` and `frame-src`.

## Enablement steps (need Suryansh's approval at each external step)

1. **Cloudflare dashboard → Turnstile → Add widget.** Name e.g.
   `thiink.si auth`, hostnames `thiink.si` and `www.thiink.si` (add the
   `*.thiink-si.pages.dev` preview host only if testing on previews —
   Turnstile hostnames are exact/subdomain-scoped, so preview deploys
   will not solve a thiink.si-only widget). Widget mode: Managed.
   This produces a **site key** (public) and a **secret key**.
2. **Cloudflare Pages → thiink-si → Settings → Variables and secrets →
   Production:** set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` to the site key,
   then redeploy (merge this PR or trigger a deployment). Verify the
   widget renders on https://thiink.si/signup/ and /signin/ and that a
   token is produced. Auth still works at this point because Supabase
   CAPTCHA is not yet enforcing.
3. **Supabase dashboard → Authentication → Bot and Abuse Protection:**
   enable CAPTCHA protection, provider **Cloudflare Turnstile**, paste
   the **secret key** (only here — never in the repo, Pages env or chat),
   save.
4. **Smoke test immediately:** fresh signup with a controlled second
   email (confirmation arrives), sign-in, wrong-password retry (fresh
   token), password reset email, resend confirmation. Also confirm the
   admin account can still sign in.
5. If anything fails: disable CAPTCHA in Supabase first (instant
   rollback, frontend keeps sending tokens harmlessly), then debug.
   Removing the Pages env var + redeploy returns to the no-widget state.

## Notes

- Preview deploys have no Supabase env today, so the widget can be
  eyeballed there only if a preview hostname is added to the widget and
  the site key is set for Preview env too. Production smoke test in
  step 4 is the real proof.
- Old cached bundles without token wiring will fail auth once CAPTCHA is
  on; with no users yet (pre-7 Jan) that risk is minimal. Enable before
  registration opens, not after.
