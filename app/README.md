# Thiink app — personal decision superintelligence

Scaffold for **app.thiink.si**, separate from `../site/` (the live marketing /
contest site) so the live site is untouched. Next.js 16 (App Router) +
React 19 + Tailwind CSS 4 + Supabase, aligned with `site/` versions.

## Product

Bring a consequential decision. A council of four minds — Researcher (live
research, cited sources), Sceptic, Simulator, You in 5 Years — argues it out
and returns a decision brief: recommendation, confidence, dissent, risks,
what would change the answer, next actions. Decisions are saved, watched for
material world changes, and followed up on outcome.

## Run locally

```bash
cd app
npm install
cp .env.example .env.local   # fill in; never commit real values
npm run dev                  # http://localhost:3000
npm run lint
npm run build
```

Without provider keys the UI runs and API routes return
`501 providers_not_wired` by design.

## Architecture

| Piece | Choice | Notes |
| --- | --- | --- |
| Frontend | Next.js 16 App Router | Not a static export (API routes required) |
| Hosting | Cloudflare Pages + Workers | `wrangler.jsonc`; confirm Next adapter (e.g. OpenNext) at deploy time |
| Database/Auth | Supabase Postgres + Auth | Migration in `supabase/migrations/0002_decision_app.sql`; RLS owner-only reads, server-side writes |
| LLM | Provider TBD | Server-only key; structured outputs per mind + synthesis |
| Search | Provider TBD | Sanitised topic queries only; cite only returned sources |
| Beta gate | Invite codes | Stub in `src/lib/invite.ts`; move to `invite_codes` table + Auth before launch |

Council runs take 1–2 minutes with research: production design is an async
job (Cloudflare Queues) with polling/streaming progress, per-run cost logging,
rate limits, and a spend kill switch.

## Environment variables (names only)

Public: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`,
`NEXT_PUBLIC_SITE_URL`.
Server-only secrets: `SUPABASE_SERVICE_ROLE_KEY`, `LLM_PROVIDER`,
`LLM_API_KEY`, `SEARCH_PROVIDER`, `SEARCH_API_KEY`, `INVITE_CODES`.
See `.env.example`. In production, secrets go in Cloudflare Workers secrets,
never in git or chat.

## Pages

- `/` home + templates
- `/decision/new` structured intake (invite-gated)
- `/council` deliberation view
- `/brief` decision brief + shareable summary
- `/memory` saved decisions / outcomes (TODO: Supabase-backed list)
- `/about` product + MVP scope
- `POST /api/council`, `POST /api/world-watch` — stubs with provider TODOs

## Before anything goes live (needs Suryansh's approval)

1. Push a branch / open a PR (nothing here is pushed yet).
2. Create or choose the Supabase project; apply migration; set Auth redirect
   URLs for app.thiink.si; update privacy policy (accounts + stored decisions
   replace the current local-storage-only claims).
3. Provide LLM/search API keys via secure entry; wire providers; add rate
   limits, Turnstile, cost caps.
4. Add `app` DNS record in Cloudflare and deploy to Pages/Workers.
5. Invite-only beta first; noindex until public launch decision.
