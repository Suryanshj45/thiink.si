# thiink.si contest database

Supabase (Postgres, Auth, row-level security) backend for the contest platform. The site stays a static export on Cloudflare Pages and talks to Supabase from the browser with the public anon key.

## Rules the schema enforces

- **Reads** go through row-level security. **Writes** go only through the functions below. The `anon` and `authenticated` roles have no insert, update or delete rights on any table.
- **Answers** live in `problem_secrets`. Only the problem's setter and admins can read them. Judging happens inside the functions, so an answer never reaches a solver's or checker's browser.
- **Round phases and time windows** are enforced in the database using the database clock (`server_now()`), not the browser clock.
- Helpers sit in the `private` schema, which the API does not expose.

## Local setup

Needs Docker and Node. From the repo root (`thiink-si/`):

```bash
npx -y supabase@3.4.0 start -x realtime,imgproxy,postgres-meta,studio,edge-runtime,logflare,vector,supavisor
npx -y supabase@3.4.0 db reset      # rebuild the database from migrations/
npx -y supabase@3.4.0 test db       # run tests/ with pgTAP
npx -y supabase@3.4.0 gen types typescript --local > site/src/lib/db-types.ts
npx -y supabase@3.4.0 stop
```

Local URLs: API `http://127.0.0.1:54321`, database `postgresql://postgres:postgres@127.0.0.1:54322/postgres`, test inbox (Mailpit) `http://127.0.0.1:54324`. `supabase status` prints the local keys. These are fixed demo keys, safe only on your machine.

Config lives in `config.jsonc` (CLI v3 format). Email+password sign-up with email confirmation is on, and passwords need at least 8 characters.

### Making yourself admin

Admin rights are never granted through the API. After signing up and claiming a handle, run this once in the SQL editor (local or hosted):

```sql
update public.profiles set is_admin = true where lower(handle) = lower('your_handle');
```

## Round lifecycle

| Phase | What happens | Who acts |
|---|---|---|
| `draft` | Hidden from everyone except admins | Admin sets dates |
| `setting` | Setters register and submit up to `max_problems_per_setter` problems until `setting_closes_at` | Setters |
| `gauntlet` | Retired Round Zero review phase (historical; rated rounds use organizer review, no model benchmarking) | Admin |
| `checking` | Round zero only. Each survivor gets 3 human checkers (never its setter), each with `check_minutes` (default 120) once they start | Checkers |
| `solving` | Rated rounds. Released problems (with a letter) are open between `solve_starts_at` and `solve_ends_at` | Solvers |
| `finished` | Standings frozen; setter names revealed through `get_problem_stats` | — |

The admin moves rounds between phases with `admin_set_phase`. Any order is allowed, so mistakes can be undone.

**Gauntlet outcome** (recomputed on every logged try): no tries = `pending`, 0 correct = `survivor`, exactly 1 correct = `near_miss`, 2 or more = `dropped`.

**Round-zero decision** (`round_zero_summary`): `go` at ≥5 validated survivors from ≥3 different setters, `rerun` at ≥3 validated, otherwise `kill`. A survivor is validated once any checker answers it correctly in time.

## Answer matching

Every problem has an `answer_kind`:

| Kind | Matches when | Example |
|---|---|---|
| `integer` | Numbers are equal. Spaces and thousands separators are ignored | `1021` matches ` 1,021 ` |
| `fraction` | Exact rational equality (cross-multiplied) | `1/2` matches `2/4` and `0.5`; `1/3` does not match `0.333` |
| `decimal` | Absolute difference ≤ the problem's `tolerance` (required) | `64.6` ± `0.05` matches `64.62` |
| `text` | Equal after lowercasing and collapsing whitespace | `North East` matches ` north   east ` |

Numbers also accept a sign, decimals and scientific notation (`1e6`). Answers must be 1–200 characters.

## Tables

| Table | Who can read it |
|---|---|
| `profiles` | Everyone |
| `rounds` | Everyone, except `draft` rounds (admins only) |
| `registrations` | Everyone |
| `problems` | The problem's setter and admins. Solvers get problems through `get_round_problems` once the round starts |
| `problem_secrets` | The problem's setter and admins. Never `anon` |
| `gauntlet_attempts` | The problem's setter and admins |
| `checker_assignments` | Admins only. Checkers use `get_my_checks`, which leaves out the answer and whether it was right |
| `submissions` | The submitting user and admins |
| `fairplay_events` | Admins only |

## Functions

Call from the site with `supabase.rpc('<name>', { ...args })`. Errors come back with code `P0001`, and the message is one of the error codes listed below. Map those codes to friendly text in the UI.

Every signed-in function except `claim_handle` also raises `not_authenticated` (no session) and `profile_required` (no handle claimed yet). Admin functions also raise `not_authorised`.

"Anon" means the function also works without signing in.

### Accounts and rounds

| Function | Arguments | Returns | Errors |
|---|---|---|---|
| `is_admin` (anon) | — | `boolean` | — |
| `server_now` (anon) | — | `timestamptz`: database clock, used for countdowns | — |
| `claim_handle` | `p_handle text`, `p_country text = null` (2-letter lowercase or `other`), `p_fields text[] = '{}'` (each one of the problem field tags) | `profiles` row. Calling again with the same handle updates country and fields | `not_authenticated`, `handle_invalid` (needs 3–24 of `A–Z a–z 0–9 _`), `country_invalid`, `fields_invalid`, `handle_locked` (already claimed a different handle), `handle_taken` (case-insensitive) |
| `list_rounds` (anon) | — | Rows of `id, title, kind, phase, setting_closes_at, solve_starts_at, solve_ends_at, solvers, setters, problems_submitted, survivors` | — |
| `get_round_overview` (anon) | `p_round_id bigint` | `jsonb`: round fields, `max_problems_per_setter`, `check_minutes`, `solvers`, `setters`, `problems_submitted`, `my_registration` (`{as_solver, as_setter, division}` or null), `my_problem_count`, `server_now` | `round_not_found` |
| `register_for_round` | `p_round_id bigint`, `p_as_solver boolean`, `p_as_setter boolean` | `registrations` row. Calling again updates your roles. Division is 1 if solver rating ≥ 1900, else 2 | `round_not_found`, `round_finished`, `role_required`, `setting_closed` (adding setter role after setting closed), `registration_closed` (adding or dropping solver role after the solve start), `has_problems` (dropping setter role while you have problems) |
| `unregister_from_round` | `p_round_id bigint` | — | `round_not_found`, `has_problems`, `has_checks`, `registration_closed` |

### Setters

| Function | Arguments | Returns | Errors |
|---|---|---|---|
| `submit_problem` | `p_round_id bigint`, `p_title text` (3–120), `p_field_tag text` (`math`, `code`, `physics`, `puzzle`, `engineering`, `finance`, `other`), `p_statement text` (20–20000), `p_answer_format text` (3–200, shown to solvers, e.g. "an integer"), `p_answer_kind text`, `p_answer text`, `p_tolerance numeric` (required for `decimal`, else null), `p_reference_solution text` (10–20000), `p_original boolean` (must be true), `p_image_path text` + `p_image_alt text` (optional, together; path inside the caller's `problem-images` storage folder) | Problem `uuid` | `round_not_found`, `not_registered_as_setter`, `setting_closed`, `originality_required`, `title_invalid`, `field_invalid`, `statement_invalid`, `answer_format_invalid`, `answer_kind_invalid`, `answer_invalid`, `solution_required`, `image_invalid`, `problem_limit_reached` |
| `withdraw_problem` | `p_problem_id uuid` | — | `problem_not_found` (not yours or missing), `setting_closed` |

Setters read their own problems, answers and gauntlet reports straight from the `problems`, `problem_secrets` and `gauntlet_attempts` tables.

### Admin

| Function | Arguments | Returns | Errors |
|---|---|---|---|
| `admin_create_round` | `p_title text`, `p_kind text` (`round_zero` or `rated`), `p_setting_closes_at timestamptz`, `p_solve_starts_at = null`, `p_solve_ends_at = null`, `p_max_problems_per_setter = 3`, `p_check_minutes = 120` | `rounds` row (phase `draft`) | `kind_invalid`, `solve_window_invalid` |
| `admin_update_round` | `p_round_id`, `p_title`, `p_setting_closes_at`, `p_solve_starts_at`, `p_solve_ends_at`, `p_max_problems_per_setter`, `p_check_minutes` (all required; pass current values to keep them) | `rounds` row | `solve_window_invalid`, `solve_window_required` (clearing the window while solving), `round_not_found` |
| `admin_set_phase` | `p_round_id bigint`, `p_phase text` | `rounds` row | `phase_invalid`, `round_not_found`, `solve_window_required` (moving to `solving` without a window) |
| `admin_log_gauntlet_attempt` | `p_problem_id uuid`, `p_model text`, `p_try_number int` (1–10), `p_is_correct boolean`, `p_model_answer = ''`, `p_mode = ''`, `p_tools_on = true` | New gauntlet outcome (`text`). Logging the same model and try again overwrites it | `problem_not_found`, `model_invalid`, `try_number_invalid`, `result_required` |
| `admin_delete_gauntlet_attempt` | `p_attempt_id bigint` | New gauntlet outcome | `attempt_not_found` |
| `admin_set_problem_invalid` | `p_problem_id uuid`, `p_invalid boolean`, `p_note text = null` | — | `problem_not_found` |
| `admin_set_round_problem` | `p_problem_id uuid`, `p_letter text` (`A`–`Z`, or null to unrelease), `p_points int = null` | — | `problem_not_found`, `letter_invalid`, `not_a_survivor`, `points_invalid`, `letter_taken` |
| `admin_assign_checkers` | `p_round_id bigint`, `p_per_problem = 3`, `p_max_per_checker = 3` | Rows of `problem_id, title, assigned, missing`. Only registrants who opted in as checkers (`as_solver`) are assigned, never the problem's setter. Safe to run again; only fills gaps | `round_not_found` |
| `admin_remove_checker` | `p_problem_id uuid`, `p_checker_id uuid` | — | `assignment_not_removable` (missing or already submitted) |
| `round_zero_summary` | `p_round_id bigint` | `jsonb`: `submitted, invalid, untested, survivors, near_misses, dropped, validated, validated_setters, open_checks, decision` | `round_not_found` |

Admins also read every table directly (row-level security lets them see all rows).

### Checkers

| Function | Arguments | Returns | Errors |
|---|---|---|---|
| `get_my_checks` | — | Rows of `problem_id, round_id, round_title, phase, title, field_tag, answer_format, check_minutes, started_at, deadline, submitted_at` | — |
| `checker_start` | `p_problem_id uuid` | Deadline `timestamptz`. Starts the clock the first time; later calls return the same deadline | `not_assigned`, `already_submitted`, `checking_closed` |
| `get_checker_problem` | `p_problem_id uuid` | One row of `title, field_tag, statement, answer_format, image_path, image_alt, started_at, deadline, submitted_at` | `not_assigned`, `not_started` |
| `checker_submit` | `p_problem_id uuid`, `p_answer text` | — (never says whether it was right) | `not_assigned`, `checking_closed`, `not_started`, `already_submitted`, `time_up` |

### Solve round

| Function | Arguments | Returns | Errors |
|---|---|---|---|
| `get_round_problems` (anon) | `p_round_id bigint` | Rows of `problem_id, letter, title, field_tag, points, statement, answer_format, image_path, image_alt, solved_count, my_verdict` (`accepted`, `wrong` or null) | `round_not_found`, `round_not_started` (admins exempt) |
| `submit_answer` | `p_problem_id uuid`, `p_answer text` | `accepted` or `wrong` | `problem_not_found`, `round_not_running`, `round_not_started`, `round_over`, `not_registered_as_solver`, `own_problem`, `answer_required`, `already_accepted`, `too_many_submissions` (one per 5 seconds per round) |
| `get_standings` (anon) | `p_round_id bigint` | Rows of `rank, user_id, handle, solver_rating, division, solved, penalty_minutes, last_accept_at`. Ranked by solved, then penalty: minutes from start to each first accept, plus 10 per earlier wrong try | `round_not_found`, `round_not_started` (admins exempt) |
| `get_problem_stats` (anon) | `p_round_id bigint` | Rows of `problem_id, letter, title, field_tag, points, setter_handle, humans_solved` | `round_not_found`, `not_available_yet` (until `finished`; admins exempt) |
| `log_fairplay_event` | `p_round_id bigint`, `p_kind text` (`paste`, `copy`, `hidden`, `visible`, `blur`, `focus`), `p_problem_id uuid = null`, `p_detail text = null` | — (silently ignored outside `solving` or `checking`, or past 500 events per user per round) | `event_kind_invalid`, `round_not_found`, `not_registered` |

## Writing a new migration

- Supabase grants `EXECUTE` on every new `public` function to `anon` and `authenticated` by default. End each migration by revoking from `public` and `anon`, then grant `anon` only the read functions meant to be public, as `0001_core.sql` does.
- New functions: `security definer`, `set search_path = ''`, schema-qualified names, `raise exception '<snake_case_code>'` for errors, and add the codes to this file.
- Add pgTAP tests under `tests/` and keep `supabase test db` green.

## Problem images

A problem may carry one image. The file lives in the private `problem-images`
storage bucket (migration `0003`); the row stores only `image_path` and
`image_alt`. Setters upload from the setter desk into their own
`<user-id>/` folder (PNG/JPEG/WebP/GIF, 5 MB max). Browsers render through
short-lived signed URLs, and storage policies allow reading only for the
setter, admins, a checker who has started, and everyone once the problem is
lettered and the solve window has opened — so images cannot be discovered
before the round starts. Alt text is required; keep it brief so it does not
hand a text model the problem.


Migration `0004` adds `rounds.ai_allowed` (default false): AI-allowed rounds permit declared AI tools with offline scoring on tasks, decision log and live defence (AI benchmarking removed 2027-01-02; migration 0007 drops the gauntlet-survivor lettering gate); classic rounds keep the no-AI rule. `list_rounds`/`get_round_overview` expose the flag; `admin_create_round`/`admin_update_round` accept `p_ai_allowed`.
