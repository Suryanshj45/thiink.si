-- 0009: bug-bash P1 slice C (admin / setter / checker / solve).
-- NOT applied by this change; apply only with explicit approval.
--
-- Fixes, all as function replacements based on the latest definitions
-- (get_round_problems from 0003; derived_phase, admin_set_phase,
-- admin_clone_round, submit_answer, get_standings from 0006):
--
-- 1. Phase, not the clock, releases problems and standings.
--    get_round_problems / get_standings previously opened to non-admins as
--    soon as solve_starts_at passed, even while the round was still in
--    setting / gauntlet / checking (e.g. the organizer had not opened
--    solving, or had pulled it back). Non-admins now need BOTH
--    phase in ('solving', 'finished') AND the solve start reached.
--    Admins keep the preview bypass in every phase (including draft).
--    Setters and checkers are unaffected: they never used these RPCs for
--    early access -- setters read their own problems, checkers use
--    get_checker_problem for their assigned problem only, and neither
--    gains access to the full lettered set here. Upsolve is preserved:
--    'solving' after the window and 'finished' both stay readable.
--    The error code stays 'round_not_started' so existing UI copy holds.
--
-- 2. submit_answer check-then-insert race. The already-accepted and
--    5-second rate-limit checks ran before the insert with nothing
--    serialising two concurrent submissions from the same solver, so
--    both could pass (duplicate accepts, rate-limit bypass). A
--    transaction-scoped advisory lock keyed by (round, user) now
--    serialises that solver's submissions for the round; it is released
--    automatically at commit/rollback. A lettered problem with no sealed
--    answer now raises 'problems_not_ready' instead of silently judging
--    every answer 'wrong'.
--
-- 3. Clone without secrets produced lettered, unjudgeable problems.
--    admin_clone_round now keeps a letter (and points) only when the
--    secret is actually copied and the problem is active; otherwise the
--    clone is unlettered until an organizer seals an answer and letters
--    it. Belt and braces: moving a round to 'solving' (manual or
--    auto-phase) requires at least one lettered active problem and a
--    sealed answer for every lettered problem ('problems_not_ready').
--
-- 4. derived_phase could resurrect or pre-finish a round: it returned
--    'finished' from any phase once results time passed, 'solving' even
--    for a finished round inside its solve window, and 'setting' long
--    after the solve window. It is now a forward-only allowlist:
--      draft                -> setting   (registration/announce reached,
--                                         solve not yet started)
--      setting / gauntlet   -> solving   (inside the solve window and
--                                         problems ready, see 3)
--      solving / checking   -> finished  (results time reached and the
--                                         solve window over; checking is
--                                         the round-zero track, which
--                                         finishes without a solve phase)
--    Every other (from, to) pair returns null = leave it alone. Manual
--    admin_set_phase moves are unchanged (organizers may still move a
--    round backwards deliberately), except the solving gate in 3 and
--    requiring both ends of the solve window.
--
-- 5. Upsolve predicate, canonical: the solve window has ended, the phase
--    is 'solving' or 'finished', AND at least one editorial for the round
--    is published with publish_at due. The editorial_publishes_at
--    schedule date alone does NOT open upsolve (the solve-room UI used
--    the date while the database used the published editorial, so the
--    UI could offer answers the database rejected, and vice versa).
--    The UI now reads get_editorials and applies this same predicate.

-- ============================================================================
-- Helper: are the lettered problems judgeable?
-- ============================================================================

create function private.round_problems_ready(p_round_id bigint) returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
           select 1 from public.problems p
            where p.round_id = p_round_id and p.letter is not null and p.status = 'active'
         )
     and not exists (
           select 1 from public.problems p
            left join public.problem_secrets s on s.problem_id = p.id
            where p.round_id = p_round_id and p.letter is not null
              and (p.status <> 'active' or s.problem_id is null)
         );
$$;

revoke execute on function private.round_problems_ready(bigint)
  from public, anon, authenticated;

-- ============================================================================
-- derived_phase: forward-only allowlist (replaces 0006)
-- ============================================================================

create or replace function private.derived_phase(r public.rounds) returns text
language plpgsql stable security definer set search_path = ''
as $$
begin
  -- draft -> setting, only before solving was due to start.
  if r.phase = 'draft'
     and coalesce(r.registration_opens_at, r.announce_at) is not null
     and now() >= coalesce(r.registration_opens_at, r.announce_at)
     and (r.solve_starts_at is null or now() < r.solve_starts_at) then
    return 'setting';
  end if;
  -- setting / gauntlet -> solving, inside the window, problems judgeable.
  -- Never from draft (skips registration/review), checking (round-zero
  -- track), solving (already there) or finished (no resurrection).
  if r.phase in ('setting', 'gauntlet')
     and r.solve_starts_at is not null and now() >= r.solve_starts_at
     and r.solve_ends_at is not null and now() <= r.solve_ends_at
     and private.round_problems_ready(r.id) then
    return 'solving';
  end if;
  -- solving / checking -> finished, results due and solve window over.
  -- Never pre-finishes a round that has not reached solving/checking.
  if r.phase in ('solving', 'checking')
     and r.results_publishes_at is not null and now() >= r.results_publishes_at
     and (r.solve_ends_at is null or now() > r.solve_ends_at) then
    return 'finished';
  end if;
  return null;
end;
$$;

-- ============================================================================
-- admin_set_phase: solving gate (replaces 0006)
-- ============================================================================

create or replace function public.admin_set_phase(p_round_id bigint, p_phase text, p_reason text default null)
returns public.rounds
language plpgsql security definer set search_path = ''
as $$
declare
  r public.rounds;
  v_from text;
begin
  perform private.require_admin();
  if p_phase is null or p_phase not in ('draft', 'setting', 'gauntlet', 'checking', 'solving', 'finished') then
    raise exception 'phase_invalid';
  end if;
  select * into r from public.rounds where id = p_round_id;
  if not found then raise exception 'round_not_found'; end if;
  if p_phase = 'solving' then
    if r.solve_starts_at is null or r.solve_ends_at is null then
      raise exception 'solve_window_required';
    end if;
    if not private.round_problems_ready(p_round_id) then
      raise exception 'problems_not_ready';
    end if;
  end if;
  v_from := r.phase;
  update public.rounds set phase = p_phase where id = p_round_id returning * into r;
  perform private.audit(p_round_id, 'phase_change', 'round:' || p_round_id,
    jsonb_build_object('from', v_from, 'to', p_phase, 'reason', left(coalesce(p_reason, ''), 500)));
  return r;
end;
$$;

-- ============================================================================
-- admin_clone_round: no letter without its secret (replaces 0006)
-- ============================================================================

create or replace function public.admin_clone_round(
  p_source_round_id bigint,
  p_title text,
  p_shift_days integer default 0,
  p_include_secrets boolean default false
) returns public.rounds
language plpgsql security definer set search_path = ''
as $$
declare
  src public.rounds;
  result public.rounds;
  v_shift interval := make_interval(days => coalesce(p_shift_days, 0));
  prob record;
  v_new_problem uuid;
  v_has_secret boolean;
  v_keep_letter boolean;
begin
  perform private.require_admin();
  select * into src from public.rounds where id = p_source_round_id;
  if not found then raise exception 'round_not_found'; end if;
  if char_length(btrim(coalesce(p_title, ''))) not between 3 and 120 then
    raise exception 'title_invalid';
  end if;

  insert into public.rounds (
    title, kind, phase, ai_allowed, setting_closes_at, solve_starts_at, solve_ends_at,
    max_problems_per_setter, check_minutes, announce_at, registration_opens_at,
    registration_closes_at, defence_starts_at, defence_ends_at,
    editorial_publishes_at, results_publishes_at, auto_phase)
  values (
    btrim(p_title), src.kind, 'draft', src.ai_allowed,
    src.setting_closes_at + v_shift,
    src.solve_starts_at + v_shift, src.solve_ends_at + v_shift,
    src.max_problems_per_setter, src.check_minutes,
    src.announce_at + v_shift, src.registration_opens_at + v_shift,
    src.registration_closes_at + v_shift, src.defence_starts_at + v_shift,
    src.defence_ends_at + v_shift, src.editorial_publishes_at + v_shift,
    src.results_publishes_at + v_shift, false)
  returning * into result;

  for prob in select * from public.problems where round_id = src.id order by letter nulls last, created_at loop
    select exists (select 1 from public.problem_secrets s where s.problem_id = prob.id)
      into v_has_secret;
    -- A letter is a promise that the problem can be judged. Keep it only
    -- when the sealed answer travels with the clone; otherwise the
    -- problem arrives unlettered for organizer review.
    v_keep_letter := prob.letter is not null
      and prob.status = 'active'
      and coalesce(p_include_secrets, false)
      and v_has_secret;
    insert into public.problems (
      round_id, setter_id, title, field_tag, statement, answer_format, answer_kind,
      status, gauntlet, validation, letter, points, image_path, image_alt)
    values (result.id, prob.setter_id, prob.title, prob.field_tag, prob.statement,
            prob.answer_format, prob.answer_kind, prob.status, prob.gauntlet,
            prob.validation,
            case when v_keep_letter then prob.letter end,
            case when v_keep_letter then prob.points end,
            prob.image_path, prob.image_alt)
    returning id into v_new_problem;
    if coalesce(p_include_secrets, false) then
      insert into public.problem_secrets (problem_id, answer, tolerance, reference_solution)
      select v_new_problem, s.answer, s.tolerance, s.reference_solution
        from public.problem_secrets s where s.problem_id = prob.id;
    end if;
    insert into public.editorials (round_id, problem_id, title, body, status)
    select result.id, v_new_problem, e.title, e.body, 'draft'
      from public.editorials e where e.problem_id = prob.id;
  end loop;

  insert into public.editorials (round_id, problem_id, title, body, status)
  select result.id, null, e.title, e.body, 'draft'
    from public.editorials e where e.round_id = src.id and e.problem_id is null;

  insert into public.announcements (round_id, kind, audience, title, body, pinned, status)
  select result.id, a.kind, a.audience, a.title, a.body, a.pinned, 'draft'
    from public.announcements a where a.round_id = src.id;

  perform private.audit(result.id, 'round_cloned', 'round:' || result.id,
    jsonb_build_object('source_round_id', src.id, 'include_secrets', coalesce(p_include_secrets, false)));
  return result;
end;
$$;

-- ============================================================================
-- get_round_problems: phase + clock release (replaces 0003)
-- ============================================================================

create or replace function public.get_round_problems(p_round_id bigint)
returns table (
  problem_id uuid, letter text, title text, field_tag text, points integer,
  statement text, answer_format text, image_path text, image_alt text,
  solved_count bigint, my_verdict text
)
language plpgsql stable security definer set search_path = ''
as $$
#variable_conflict use_column
declare
  r public.rounds;
  v uuid := auth.uid();
begin
  select * into r from public.rounds where id = p_round_id;
  if not found or (r.phase = 'draft' and not public.is_admin()) then
    raise exception 'round_not_found';
  end if;
  -- The clock alone never releases problems: the organizer must also have
  -- moved the round to solving (or finished, for reading/upsolve after).
  if not public.is_admin()
     and (r.phase not in ('solving', 'finished')
          or r.solve_starts_at is null or now() < r.solve_starts_at) then
    raise exception 'round_not_started';
  end if;
  return query
    select p.id, p.letter, p.title, p.field_tag, p.points, p.statement, p.answer_format,
           p.image_path, p.image_alt,
           (select count(distinct s.user_id) from public.submissions s
             where s.problem_id = p.id and s.verdict = 'accepted'),
           case
             when v is null then null
             when exists (select 1 from public.submissions s
                           where s.problem_id = p.id and s.user_id = v and s.verdict = 'accepted') then 'accepted'
             when exists (select 1 from public.submissions s
                           where s.problem_id = p.id and s.user_id = v) then 'wrong'
           end
      from public.problems p
     where p.round_id = p_round_id and p.letter is not null
     order by p.letter;
end;
$$;

-- ============================================================================
-- get_standings: phase + clock release (replaces 0006)
-- ============================================================================

create or replace function public.get_standings(p_round_id bigint)
returns table (
  rank bigint, user_id uuid, handle text, solver_rating integer, division smallint,
  solved bigint, penalty_minutes bigint, last_accept_at timestamptz
)
language plpgsql stable security definer set search_path = ''
as $$
#variable_conflict use_column
declare
  r public.rounds;
begin
  select * into r from public.rounds where id = p_round_id;
  if not found or (r.phase = 'draft' and not public.is_admin()) then
    raise exception 'round_not_found';
  end if;
  if not public.is_admin()
     and (r.phase not in ('solving', 'finished')
          or r.solve_starts_at is null or now() < r.solve_starts_at) then
    raise exception 'round_not_started';
  end if;
  return query
    with firsts as (
      select s.user_id, s.problem_id,
             min(s.submitted_at) filter (where s.verdict = 'accepted') as acc_at
        from public.submissions s
       where s.round_id = p_round_id and not s.is_upsolve
       group by s.user_id, s.problem_id
    ),
    per as (
      select f.user_id, f.problem_id, f.acc_at,
             (select count(*) from public.submissions w
               where w.user_id = f.user_id and w.problem_id = f.problem_id
                 and w.verdict = 'wrong' and w.submitted_at < f.acc_at
                 and not w.is_upsolve) as wrongs
        from firsts f
       where f.acc_at is not null
    ),
    agg as (
      select u.user_id,
             count(per.problem_id) as solved,
             coalesce(sum(floor(extract(epoch from per.acc_at - r.solve_starts_at) / 60) + 10 * per.wrongs), 0)::bigint as penalty,
             max(per.acc_at) as last_acc
        from (select distinct s.user_id from public.submissions s
               where s.round_id = p_round_id and not s.is_upsolve) u
        left join per on per.user_id = u.user_id
       group by u.user_id
    )
    select rank() over (order by a.solved desc, a.penalty asc),
           a.user_id, pf.handle, pf.solver_rating, g.division, a.solved, a.penalty, a.last_acc
      from agg a
      join public.profiles pf on pf.id = a.user_id
      left join public.registrations g on g.round_id = p_round_id and g.user_id = a.user_id
     order by 1, pf.handle;
end;
$$;

-- ============================================================================
-- submit_answer: per-(round, user) advisory lock + canonical upsolve
-- (replaces 0006)
-- ============================================================================

create or replace function public.submit_answer(p_problem_id uuid, p_answer text) returns text
language plpgsql security definer set search_path = ''
as $$
declare
  v uuid := private.current_user_id();
  pr public.problems;
  r public.rounds;
  sec public.problem_secrets;
  v_verdict text;
  v_upsolve boolean := false;
begin
  select * into pr from public.problems where id = p_problem_id;
  if not found or pr.letter is null then
    raise exception 'problem_not_found';
  end if;
  select * into r from public.rounds where id = pr.round_id;
  if r.solve_starts_at is null or r.solve_ends_at is null or now() < r.solve_starts_at then
    raise exception 'round_not_started';
  end if;
  if now() > r.solve_ends_at then
    -- Canonical upsolve predicate (see header, point 5): window over,
    -- phase solving/finished, and a published, due editorial exists.
    v_upsolve := r.phase in ('solving', 'finished') and exists (
      select 1 from public.editorials e
       where e.round_id = r.id and e.status = 'published'
         and (e.publish_at is null or e.publish_at <= now()));
    if not v_upsolve then
      raise exception 'round_over';
    end if;
  elsif r.phase <> 'solving' then
    raise exception 'round_not_running';
  end if;
  if not exists (select 1 from public.registrations where round_id = r.id and user_id = v and as_solver) then
    raise exception 'not_registered_as_solver';
  end if;
  if pr.setter_id = v then
    raise exception 'own_problem';
  end if;
  if char_length(btrim(coalesce(p_answer, ''))) not between 1 and 200 then
    raise exception 'answer_required';
  end if;

  -- Serialise this solver's submissions in this round so the
  -- already-accepted and rate-limit checks below cannot race the insert
  -- (two concurrent submits both passing the checks). Transaction-scoped:
  -- released on commit/rollback, no cleanup needed.
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('submit_answer:' || r.id::text || ':' || v::text, 0));

  if exists (select 1 from public.submissions
              where problem_id = pr.id and user_id = v and verdict = 'accepted'
                and is_upsolve = v_upsolve) then
    raise exception 'already_accepted';
  end if;
  if exists (select 1 from public.submissions
              where round_id = r.id and user_id = v and submitted_at > now() - interval '5 seconds') then
    raise exception 'too_many_submissions';
  end if;

  select * into sec from public.problem_secrets where problem_id = pr.id;
  if not found then
    raise exception 'problems_not_ready';
  end if;
  v_verdict := case
    when private.answers_match(pr.answer_kind, sec.answer, sec.tolerance, p_answer) then 'accepted'
    else 'wrong'
  end;
  insert into public.submissions (round_id, problem_id, user_id, answer, verdict, is_upsolve)
  values (r.id, pr.id, v, btrim(p_answer), v_verdict, v_upsolve);
  return case when v_upsolve then 'upsolve_' || v_verdict else v_verdict end;
end;
$$;

-- ============================================================================
-- Privileges (re-assert the 0003/0006 pattern for replaced functions)
-- ============================================================================

revoke execute on function
  public.admin_set_phase(bigint, text, text),
  public.admin_clone_round(bigint, text, integer, boolean),
  public.get_round_problems(bigint),
  public.get_standings(bigint),
  public.submit_answer(uuid, text)
from public, anon, authenticated;
grant execute on function
  public.admin_set_phase(bigint, text, text),
  public.admin_clone_round(bigint, text, integer, boolean),
  public.get_round_problems(bigint),
  public.get_standings(bigint),
  public.submit_answer(uuid, text)
to authenticated;
grant execute on function
  public.get_round_problems(bigint),
  public.get_standings(bigint)
to anon;
