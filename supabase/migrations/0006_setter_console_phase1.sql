-- thiink.si setter console phase 1 (before ML-1).
-- Schedule + auto-phase (opt-in, default OFF so Round 1 behaviour is unchanged),
-- editorials with spoiler gate + upsolve, announcements/clarifications,
-- participants/grading, clone, preflight, and an append-only audit log.
-- Secrets stay in problem_secrets; no function below returns a secret value
-- except clone, which copies secrets server-side only when the admin asks.

-- ============================================================================
-- Schedule columns
-- ============================================================================

alter table public.rounds
  add column announce_at timestamptz,
  add column registration_opens_at timestamptz,
  add column registration_closes_at timestamptz,
  add column defence_starts_at timestamptz,
  add column defence_ends_at timestamptz,
  add column editorial_publishes_at timestamptz,
  add column results_publishes_at timestamptz,
  add column auto_phase boolean not null default false;

comment on column public.rounds.auto_phase is
  'Opt-in: when true, admin_apply_auto_phase / apply_due_auto_phases may move the phase from the schedule. Default false preserves manual phase control (Round 1).';

alter table public.rounds add constraint rounds_schedule_order check (
  (announce_at is null or registration_opens_at is null or announce_at <= registration_opens_at)
  and (registration_opens_at is null or registration_closes_at is null or registration_opens_at <= registration_closes_at)
  and (registration_closes_at is null or solve_starts_at is null or registration_closes_at <= solve_starts_at)
  and (solve_ends_at is null or defence_starts_at is null or solve_ends_at <= defence_starts_at)
  and (defence_starts_at is null or defence_ends_at is null or defence_starts_at <= defence_ends_at)
  and (solve_ends_at is null or editorial_publishes_at is null or solve_ends_at <= editorial_publishes_at)
  and (solve_ends_at is null or results_publishes_at is null or solve_ends_at <= results_publishes_at)
);

-- Upsolve submissions (after editorial) never pollute contest standings.
alter table public.submissions
  add column is_upsolve boolean not null default false;

-- ============================================================================
-- Tables: editorials, announcements, grading, audit
-- ============================================================================

create table public.editorials (
  id uuid primary key default gen_random_uuid(),
  round_id bigint not null references public.rounds (id) on delete cascade,
  problem_id uuid references public.problems (id) on delete cascade,
  title text not null check (char_length(title) between 3 and 160),
  body text not null default '' check (char_length(body) <= 60000),
  status text not null default 'draft' check (status in ('draft', 'published')),
  publish_at timestamptz,
  published_at timestamptz,
  updated_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index editorials_round_intro_unique on public.editorials (round_id) where problem_id is null;
create unique index editorials_problem_unique on public.editorials (problem_id) where problem_id is not null;
create index editorials_round_idx on public.editorials (round_id);

create table public.announcements (
  id uuid primary key default gen_random_uuid(),
  round_id bigint not null references public.rounds (id) on delete cascade,
  problem_id uuid references public.problems (id) on delete set null,
  kind text not null default 'announcement' check (kind in ('announcement', 'clarification')),
  audience text not null default 'all' check (audience in ('all', 'registered')),
  title text not null check (char_length(title) between 3 and 160),
  body text not null default '' check (char_length(body) <= 20000),
  pinned boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'published')),
  publish_at timestamptz,
  published_at timestamptz,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index announcements_round_idx on public.announcements (round_id, pinned desc, created_at desc);

create table public.grading_scores (
  round_id bigint not null references public.rounds (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  component text not null check (component in ('decision_log', 'defence', 'manual')),
  score numeric not null check (score >= 0),
  max_score numeric not null check (max_score > 0),
  note text not null default '' check (char_length(note) <= 2000),
  graded_by uuid references public.profiles (id) on delete set null,
  updated_at timestamptz not null default now(),
  primary key (round_id, user_id, component),
  check (score <= max_score)
);

create table public.audit_log (
  id bigint generated always as identity primary key,
  round_id bigint references public.rounds (id) on delete set null,
  actor uuid references public.profiles (id) on delete set null,
  action text not null check (char_length(action) between 1 and 80),
  entity text not null default '' check (char_length(entity) <= 120),
  detail jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index audit_log_round_idx on public.audit_log (round_id, created_at desc);

alter table public.editorials enable row level security;
alter table public.announcements enable row level security;
alter table public.grading_scores enable row level security;
alter table public.audit_log enable row level security;

-- Direct reads: admins see everything; everyone else only published, due rows
-- on non-draft rounds. Editorial spoiler gate: solve window must have ended
-- (or no solve window and the round is finished). Registered-audience
-- announcements need a registration. Writes have no policies (RPC only).
create policy "editorials readable when published" on public.editorials
  for select using (
    public.is_admin()
    or (
      status = 'published'
      and (publish_at is null or publish_at <= now())
      and exists (
        select 1 from public.rounds r
         where r.id = round_id and r.phase <> 'draft'
           and ((r.solve_ends_at is not null and now() > r.solve_ends_at)
                or (r.solve_ends_at is null and r.phase = 'finished'))
      )
    )
  );

create policy "announcements readable when published" on public.announcements
  for select using (
    public.is_admin()
    or (
      status = 'published'
      and (publish_at is null or publish_at <= now())
      and exists (select 1 from public.rounds r where r.id = round_id and r.phase <> 'draft')
      and (audience = 'all'
           or exists (select 1 from public.registrations g
                       where g.round_id = announcements.round_id and g.user_id = (select auth.uid())))
    )
  );

create policy "grading is admin only" on public.grading_scores
  for select using (public.is_admin());
create policy "audit is admin only" on public.audit_log
  for select using (public.is_admin());

revoke insert, update, delete, truncate
  on public.editorials, public.announcements, public.grading_scores, public.audit_log
  from anon, authenticated;
revoke all on public.grading_scores, public.audit_log from anon;

create function private.audit(p_round bigint, p_action text, p_entity text, p_detail jsonb default '{}'::jsonb)
returns void
language sql security definer set search_path = ''
as $$
  insert into public.audit_log (round_id, actor, action, entity, detail)
  values (p_round, auth.uid(), p_action, coalesce(p_entity, ''), coalesce(p_detail, '{}'::jsonb));
$$;

-- ============================================================================
-- Schedule + auto phase
-- ============================================================================

create function public.admin_update_schedule(
  p_round_id bigint,
  p_announce_at timestamptz default null,
  p_registration_opens_at timestamptz default null,
  p_registration_closes_at timestamptz default null,
  p_defence_starts_at timestamptz default null,
  p_defence_ends_at timestamptz default null,
  p_editorial_publishes_at timestamptz default null,
  p_results_publishes_at timestamptz default null,
  p_auto_phase boolean default false
) returns public.rounds
language plpgsql security definer set search_path = ''
as $$
declare
  result public.rounds;
begin
  perform private.require_admin();
  update public.rounds
     set announce_at = p_announce_at,
         registration_opens_at = p_registration_opens_at,
         registration_closes_at = p_registration_closes_at,
         defence_starts_at = p_defence_starts_at,
         defence_ends_at = p_defence_ends_at,
         editorial_publishes_at = p_editorial_publishes_at,
         results_publishes_at = p_results_publishes_at,
         auto_phase = coalesce(p_auto_phase, false)
   where id = p_round_id
  returning * into result;
  if not found then raise exception 'round_not_found'; end if;
  perform private.audit(p_round_id, 'schedule_update', 'round:' || p_round_id,
    jsonb_build_object('auto_phase', result.auto_phase));
  return result;
exception
  when check_violation then raise exception 'schedule_order_invalid';
end;
$$;

-- Phase the schedule implies right now, or null for "leave it alone".
-- Safety rails: never auto-open solving without lettered problems; never
-- auto-finish before results_publishes_at; gauntlet/checking stay manual.
create function private.derived_phase(r public.rounds) returns text
language plpgsql stable security definer set search_path = ''
as $$
begin
  if r.results_publishes_at is not null and now() >= r.results_publishes_at
     and r.solve_ends_at is not null and now() > r.solve_ends_at then
    return 'finished';
  end if;
  if r.solve_starts_at is not null and now() >= r.solve_starts_at
     and r.solve_ends_at is not null and now() <= r.solve_ends_at then
    if exists (select 1 from public.problems p where p.round_id = r.id and p.letter is not null) then
      return 'solving';
    end if;
    return null;
  end if;
  if r.phase = 'draft'
     and coalesce(r.registration_opens_at, r.announce_at) is not null
     and now() >= coalesce(r.registration_opens_at, r.announce_at) then
    return 'setting';
  end if;
  return null;
end;
$$;

create function public.admin_apply_auto_phase(p_round_id bigint) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  r public.rounds;
  v_target text;
begin
  perform private.require_admin();
  select * into r from public.rounds where id = p_round_id;
  if not found then raise exception 'round_not_found'; end if;
  if not r.auto_phase then
    return jsonb_build_object('phase', r.phase, 'changed', false, 'reason', 'auto_phase_off');
  end if;
  v_target := private.derived_phase(r);
  if v_target is null or v_target = r.phase then
    return jsonb_build_object('phase', r.phase, 'changed', false, 'reason', 'no_transition_due');
  end if;
  update public.rounds set phase = v_target where id = p_round_id;
  perform private.audit(p_round_id, 'auto_phase', 'round:' || p_round_id,
    jsonb_build_object('from', r.phase, 'to', v_target));
  return jsonb_build_object('phase', v_target, 'changed', true, 'from', r.phase);
end;
$$;

-- For a scheduler (Supabase cron / Cloudflare cron) running as an admin
-- session or service role. Idempotent; only touches auto_phase rounds.
create function public.apply_due_auto_phases() returns integer
language plpgsql security definer set search_path = ''
as $$
declare
  r public.rounds;
  v_target text;
  n integer := 0;
begin
  if auth.uid() is not null then perform private.require_admin(); end if;
  for r in select * from public.rounds where auto_phase and phase <> 'finished' loop
    v_target := private.derived_phase(r);
    if v_target is not null and v_target <> r.phase then
      update public.rounds set phase = v_target where id = r.id;
      perform private.audit(r.id, 'auto_phase', 'round:' || r.id,
        jsonb_build_object('from', r.phase, 'to', v_target, 'via', 'scheduler'));
      n := n + 1;
    end if;
  end loop;
  return n;
end;
$$;

-- Manual phase moves gain an optional reason and an audit row.
drop function public.admin_set_phase(bigint, text);
create function public.admin_set_phase(p_round_id bigint, p_phase text, p_reason text default null)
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
  if p_phase = 'solving' and r.solve_starts_at is null then
    raise exception 'solve_window_required';
  end if;
  v_from := r.phase;
  update public.rounds set phase = p_phase where id = p_round_id returning * into r;
  perform private.audit(p_round_id, 'phase_change', 'round:' || p_round_id,
    jsonb_build_object('from', v_from, 'to', p_phase, 'reason', left(coalesce(p_reason, ''), 500)));
  return r;
end;
$$;

-- ============================================================================
-- Editorials + announcements
-- ============================================================================

create function public.admin_upsert_editorial(
  p_round_id bigint,
  p_problem_id uuid default null,
  p_title text default 'Editorial',
  p_body text default '',
  p_status text default 'draft',
  p_publish_at timestamptz default null
) returns public.editorials
language plpgsql security definer set search_path = ''
as $$
declare
  v uuid := private.require_admin();
  result public.editorials;
begin
  if not exists (select 1 from public.rounds where id = p_round_id) then
    raise exception 'round_not_found';
  end if;
  if p_problem_id is not null and not exists (
    select 1 from public.problems where id = p_problem_id and round_id = p_round_id) then
    raise exception 'problem_not_found';
  end if;
  if p_status is null or p_status not in ('draft', 'published') then
    raise exception 'status_invalid';
  end if;
  if char_length(btrim(coalesce(p_title, ''))) not between 3 and 160 then
    raise exception 'title_invalid';
  end if;
  if p_status = 'published' and char_length(btrim(coalesce(p_body, ''))) < 20 then
    raise exception 'editorial_body_required';
  end if;

  if p_problem_id is null then
    insert into public.editorials (round_id, problem_id, title, body, status, publish_at, updated_by)
    values (p_round_id, null, btrim(p_title), coalesce(p_body, ''), p_status, p_publish_at, v)
    on conflict (round_id) where problem_id is null do update
      set title = excluded.title, body = excluded.body, status = excluded.status,
          publish_at = excluded.publish_at, updated_by = v, updated_at = now(),
          published_at = case when excluded.status = 'published'
                              then coalesce(public.editorials.published_at, now()) else null end
    returning * into result;
  else
    insert into public.editorials (round_id, problem_id, title, body, status, publish_at, updated_by)
    values (p_round_id, p_problem_id, btrim(p_title), coalesce(p_body, ''), p_status, p_publish_at, v)
    on conflict (problem_id) where problem_id is not null do update
      set title = excluded.title, body = excluded.body, status = excluded.status,
          publish_at = excluded.publish_at, updated_by = v, updated_at = now(),
          published_at = case when excluded.status = 'published'
                              then coalesce(public.editorials.published_at, now()) else null end
    returning * into result;
  end if;
  if result.status = 'published' and result.published_at is null then
    update public.editorials set published_at = now() where id = result.id returning * into result;
  end if;
  perform private.audit(p_round_id, 'editorial_' || p_status, 'editorial:' || result.id,
    jsonb_build_object('problem_id', p_problem_id));
  return result;
end;
$$;

create function public.admin_delete_editorial(p_editorial_id uuid) returns void
language plpgsql security definer set search_path = ''
as $$
declare v_round bigint;
begin
  perform private.require_admin();
  delete from public.editorials where id = p_editorial_id returning round_id into v_round;
  if v_round is null then raise exception 'editorial_not_found'; end if;
  perform private.audit(v_round, 'editorial_delete', 'editorial:' || p_editorial_id, '{}'::jsonb);
end;
$$;

-- Admins get drafts too (preview); everyone else only visible published rows.
create function public.get_editorials(p_round_id bigint)
returns table (
  id uuid, problem_id uuid, letter text, title text, body text,
  status text, publish_at timestamptz, published_at timestamptz, updated_at timestamptz
)
language plpgsql stable security definer set search_path = ''
as $$
#variable_conflict use_column
declare r public.rounds;
begin
  select * into r from public.rounds where id = p_round_id;
  if not found or (r.phase = 'draft' and not public.is_admin()) then
    raise exception 'round_not_found';
  end if;
  return query
    select e.id, e.problem_id, p.letter, e.title, e.body, e.status,
           e.publish_at, e.published_at, e.updated_at
      from public.editorials e
      left join public.problems p on p.id = e.problem_id
     where e.round_id = p_round_id
       and (public.is_admin()
            or (e.status = 'published'
                and (e.publish_at is null or e.publish_at <= now())
                and ((r.solve_ends_at is not null and now() > r.solve_ends_at)
                     or (r.solve_ends_at is null and r.phase = 'finished'))))
     order by p.letter nulls first;
end;
$$;

create function public.admin_upsert_announcement(
  p_round_id bigint,
  p_id uuid default null,
  p_kind text default 'announcement',
  p_audience text default 'all',
  p_title text default '',
  p_body text default '',
  p_pinned boolean default false,
  p_status text default 'draft',
  p_publish_at timestamptz default null,
  p_problem_id uuid default null
) returns public.announcements
language plpgsql security definer set search_path = ''
as $$
declare
  v uuid := private.require_admin();
  result public.announcements;
begin
  if not exists (select 1 from public.rounds where id = p_round_id) then
    raise exception 'round_not_found';
  end if;
  if p_kind is null or p_kind not in ('announcement', 'clarification') then
    raise exception 'kind_invalid';
  end if;
  if p_audience is null or p_audience not in ('all', 'registered') then
    raise exception 'audience_invalid';
  end if;
  if p_status is null or p_status not in ('draft', 'published') then
    raise exception 'status_invalid';
  end if;
  if char_length(btrim(coalesce(p_title, ''))) not between 3 and 160 then
    raise exception 'title_invalid';
  end if;
  if p_problem_id is not null and not exists (
    select 1 from public.problems where id = p_problem_id and round_id = p_round_id) then
    raise exception 'problem_not_found';
  end if;

  if p_id is null then
    insert into public.announcements
      (round_id, problem_id, kind, audience, title, body, pinned, status, publish_at, created_by,
       published_at)
    values (p_round_id, p_problem_id, p_kind, p_audience, btrim(p_title), coalesce(p_body, ''),
            coalesce(p_pinned, false), p_status, p_publish_at, v,
            case when p_status = 'published' then now() end)
    returning * into result;
  else
    update public.announcements
       set problem_id = p_problem_id, kind = p_kind, audience = p_audience,
           title = btrim(p_title), body = coalesce(p_body, ''),
           pinned = coalesce(p_pinned, false), status = p_status,
           publish_at = p_publish_at, updated_at = now(),
           published_at = case when p_status = 'published'
                               then coalesce(published_at, now()) else null end
     where id = p_id and round_id = p_round_id
    returning * into result;
    if not found then raise exception 'announcement_not_found'; end if;
  end if;
  perform private.audit(p_round_id, 'announcement_' || p_status, 'announcement:' || result.id,
    jsonb_build_object('kind', p_kind, 'audience', p_audience));
  return result;
end;
$$;

create function public.admin_delete_announcement(p_announcement_id uuid) returns void
language plpgsql security definer set search_path = ''
as $$
declare v_round bigint;
begin
  perform private.require_admin();
  delete from public.announcements where id = p_announcement_id returning round_id into v_round;
  if v_round is null then raise exception 'announcement_not_found'; end if;
  perform private.audit(v_round, 'announcement_delete', 'announcement:' || p_announcement_id, '{}'::jsonb);
end;
$$;

create function public.get_announcements(p_round_id bigint)
returns table (
  id uuid, problem_id uuid, letter text, kind text, audience text, title text,
  body text, pinned boolean, status text, publish_at timestamptz,
  published_at timestamptz, created_at timestamptz
)
language plpgsql stable security definer set search_path = ''
as $$
#variable_conflict use_column
declare r public.rounds;
begin
  select * into r from public.rounds where id = p_round_id;
  if not found or (r.phase = 'draft' and not public.is_admin()) then
    raise exception 'round_not_found';
  end if;
  return query
    select a.id, a.problem_id, p.letter, a.kind, a.audience, a.title, a.body,
           a.pinned, a.status, a.publish_at, a.published_at, a.created_at
      from public.announcements a
      left join public.problems p on p.id = a.problem_id
     where a.round_id = p_round_id
       and (public.is_admin()
            or (a.status = 'published'
                and (a.publish_at is null or a.publish_at <= now())
                and (a.audience = 'all'
                     or exists (select 1 from public.registrations g
                                 where g.round_id = p_round_id and g.user_id = auth.uid()))))
     order by a.pinned desc, coalesce(a.published_at, a.created_at) desc;
end;
$$;

-- ============================================================================
-- Participants + grading
-- ============================================================================

create function public.admin_list_participants(p_round_id bigint)
returns table (
  user_id uuid, handle text, as_solver boolean, as_setter boolean, division smallint,
  source text, registered_at timestamptz, submissions bigint, accepted bigint,
  upsolve_accepted bigint, has_decision_log boolean,
  decision_log_score numeric, defence_score numeric, manual_score numeric
)
language plpgsql stable security definer set search_path = ''
as $$
#variable_conflict use_column
begin
  perform private.require_admin();
  return query
    select g.user_id, pf.handle, g.as_solver, g.as_setter, g.division, g.source,
           g.registered_at,
           (select count(*) from public.submissions s
             where s.round_id = p_round_id and s.user_id = g.user_id and not s.is_upsolve),
           (select count(distinct s.problem_id) from public.submissions s
             where s.round_id = p_round_id and s.user_id = g.user_id
               and s.verdict = 'accepted' and not s.is_upsolve),
           (select count(distinct s.problem_id) from public.submissions s
             where s.round_id = p_round_id and s.user_id = g.user_id
               and s.verdict = 'accepted' and s.is_upsolve),
           exists (select 1 from public.decision_logs d
                    where d.round_id = p_round_id and d.user_id = g.user_id),
           (select gs.score from public.grading_scores gs
             where gs.round_id = p_round_id and gs.user_id = g.user_id and gs.component = 'decision_log'),
           (select gs.score from public.grading_scores gs
             where gs.round_id = p_round_id and gs.user_id = g.user_id and gs.component = 'defence'),
           (select gs.score from public.grading_scores gs
             where gs.round_id = p_round_id and gs.user_id = g.user_id and gs.component = 'manual')
      from public.registrations g
      join public.profiles pf on pf.id = g.user_id
     where g.round_id = p_round_id
     order by g.registered_at;
end;
$$;

create function public.admin_set_grade(
  p_round_id bigint, p_user_id uuid, p_component text,
  p_score numeric, p_max_score numeric default 1000, p_note text default ''
) returns public.grading_scores
language plpgsql security definer set search_path = ''
as $$
declare
  v uuid := private.require_admin();
  result public.grading_scores;
begin
  if p_component is null or p_component not in ('decision_log', 'defence', 'manual') then
    raise exception 'component_invalid';
  end if;
  if p_score is null or p_max_score is null or p_max_score <= 0
     or p_score < 0 or p_score > p_max_score then
    raise exception 'score_invalid';
  end if;
  if not exists (select 1 from public.registrations
                  where round_id = p_round_id and user_id = p_user_id) then
    raise exception 'participant_not_found';
  end if;
  insert into public.grading_scores (round_id, user_id, component, score, max_score, note, graded_by)
  values (p_round_id, p_user_id, p_component, p_score, p_max_score,
          left(coalesce(p_note, ''), 2000), v)
  on conflict (round_id, user_id, component) do update
    set score = excluded.score, max_score = excluded.max_score,
        note = excluded.note, graded_by = v, updated_at = now()
  returning * into result;
  perform private.audit(p_round_id, 'grade_set', 'user:' || p_user_id,
    jsonb_build_object('component', p_component, 'score', p_score, 'max_score', p_max_score));
  return result;
end;
$$;

-- ============================================================================
-- Preflight + clone + audit read
-- ============================================================================

create function public.admin_round_preflight(p_round_id bigint) returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  r public.rounds;
  v_lettered integer;
  v_secrets integer;
  v_points integer;
begin
  perform private.require_admin();
  select * into r from public.rounds where id = p_round_id;
  if not found then raise exception 'round_not_found'; end if;
  select count(*) filter (where p.letter is not null),
         count(*) filter (where p.letter is not null and s.problem_id is not null),
         coalesce(sum(p.points) filter (where p.letter is not null), 0)
    into v_lettered, v_secrets, v_points
    from public.problems p
    left join public.problem_secrets s on s.problem_id = p.id
   where p.round_id = p_round_id and p.status = 'active';
  return jsonb_build_object(
    'round_id', r.id, 'phase', r.phase, 'auto_phase', r.auto_phase,
    'derived_phase', private.derived_phase(r),
    'checks', jsonb_build_array(
      jsonb_build_object('id', 'solve_window', 'ok', r.solve_starts_at is not null,
        'detail', case when r.solve_starts_at is null then 'No solve window set' else 'Solve window set' end),
      jsonb_build_object('id', 'registration_window',
        'ok', r.registration_opens_at is not null and r.registration_closes_at is not null,
        'detail', case when r.registration_opens_at is null
                       then 'Registration window not set (legacy behaviour: open until solve start)'
                       else 'Registration window set' end),
      jsonb_build_object('id', 'lettered_problems', 'ok', v_lettered >= 1,
        'detail', v_lettered || ' lettered problem(s), ' || v_points || ' points'),
      jsonb_build_object('id', 'secrets_present', 'ok', v_lettered > 0 and v_secrets = v_lettered,
        'detail', v_secrets || ' of ' || v_lettered || ' lettered problems have a sealed answer'),
      jsonb_build_object('id', 'editorial_draft',
        'ok', exists (select 1 from public.editorials e where e.round_id = r.id),
        'detail', (select count(*) from public.editorials e where e.round_id = r.id) || ' editorial(s) drafted'),
      jsonb_build_object('id', 'announcement',
        'ok', exists (select 1 from public.announcements a where a.round_id = r.id),
        'detail', (select count(*) from public.announcements a where a.round_id = r.id) || ' announcement(s)'),
      jsonb_build_object('id', 'participants', 'ok', true,
        'detail', (select count(*) from public.registrations g where g.round_id = r.id) || ' registered')
    ),
    'server_now', now()
  );
end;
$$;

create function public.admin_clone_round(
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
    insert into public.problems (
      round_id, setter_id, title, field_tag, statement, answer_format, answer_kind,
      status, gauntlet, validation, letter, points, image_path, image_alt)
    values (result.id, prob.setter_id, prob.title, prob.field_tag, prob.statement,
            prob.answer_format, prob.answer_kind, prob.status, prob.gauntlet,
            prob.validation, prob.letter, prob.points, prob.image_path, prob.image_alt)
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

create function public.admin_list_audit(p_round_id bigint, p_limit integer default 50)
returns table (id bigint, action text, entity text, detail jsonb, actor_handle text, created_at timestamptz)
language plpgsql stable security definer set search_path = ''
as $$
#variable_conflict use_column
begin
  perform private.require_admin();
  return query
    select a.id, a.action, a.entity, a.detail, pf.handle, a.created_at
      from public.audit_log a
      left join public.profiles pf on pf.id = a.actor
     where a.round_id = p_round_id
     order by a.created_at desc
     limit least(greatest(coalesce(p_limit, 50), 1), 200);
end;
$$;

-- ============================================================================
-- Behaviour updates: overview schedule fields, registration window,
-- upsolve submit, standings exclude upsolve
-- ============================================================================

create or replace function public.get_round_overview(p_round_id bigint) returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v uuid := auth.uid();
  r public.rounds;
  reg public.registrations;
  my_reg jsonb := null;
begin
  select * into r from public.rounds where id = p_round_id;
  if not found or (r.phase = 'draft' and not public.is_admin()) then
    raise exception 'round_not_found';
  end if;
  if v is not null then
    select * into reg from public.registrations where round_id = p_round_id and user_id = v;
    if found then
      my_reg := jsonb_build_object('as_solver', reg.as_solver, 'as_setter', reg.as_setter, 'division', reg.division);
    end if;
  end if;
  return jsonb_build_object(
    'id', r.id, 'title', r.title, 'kind', r.kind, 'phase', r.phase,
    'ai_allowed', r.ai_allowed,
    'setting_closes_at', r.setting_closes_at,
    'solve_starts_at', r.solve_starts_at, 'solve_ends_at', r.solve_ends_at,
    'announce_at', r.announce_at,
    'registration_opens_at', r.registration_opens_at,
    'registration_closes_at', r.registration_closes_at,
    'defence_starts_at', r.defence_starts_at, 'defence_ends_at', r.defence_ends_at,
    'editorial_publishes_at', r.editorial_publishes_at,
    'results_publishes_at', r.results_publishes_at,
    'auto_phase', r.auto_phase,
    'max_problems_per_setter', r.max_problems_per_setter,
    'check_minutes', r.check_minutes,
    'solvers', (select count(*) from public.registrations g where g.round_id = r.id and g.as_solver),
    'setters', (select count(*) from public.registrations g where g.round_id = r.id and g.as_setter),
    'problems_submitted', (select count(*) from public.problems p where p.round_id = r.id),
    'my_registration', my_reg,
    'my_problem_count', (select count(*) from public.problems p where p.round_id = r.id and p.setter_id = v),
    'server_now', now()
  );
end;
$$;

-- Registration window enforced only when set; null keeps legacy behaviour.
create or replace function public.register_for_round(
  p_round_id bigint, p_as_solver boolean, p_as_setter boolean, p_source text default null
) returns public.registrations
language plpgsql security definer set search_path = ''
as $$
declare
  v uuid := private.current_user_id();
  r public.rounds;
  existing public.registrations;
  has_existing boolean;
  v_division smallint;
  v_source text := lower(btrim(coalesce(p_source, '')));
  result public.registrations;
begin
  select * into r from public.rounds where id = p_round_id;
  if not found or r.phase = 'draft' then raise exception 'round_not_found'; end if;
  if r.phase = 'finished' then raise exception 'round_finished'; end if;
  if not (coalesce(p_as_solver, false) or coalesce(p_as_setter, false)) then
    raise exception 'role_required';
  end if;
  if v_source = '' or v_source !~ '^[a-z0-9][a-z0-9._/-]{0,119}$' then v_source := null; end if;

  select * into existing from public.registrations where round_id = p_round_id and user_id = v;
  has_existing := found;
  if not has_existing and r.registration_opens_at is not null and now() < r.registration_opens_at then
    raise exception 'registration_not_open';
  end if;
  if p_as_setter and not (has_existing and existing.as_setter)
     and not (r.phase = 'setting' and now() <= r.setting_closes_at) then
    raise exception 'setting_closed';
  end if;
  if p_as_solver and not (has_existing and existing.as_solver) then
    if r.registration_closes_at is not null and now() > r.registration_closes_at then
      raise exception 'registration_closed';
    end if;
    if r.solve_starts_at is not null and now() >= r.solve_starts_at then
      raise exception 'registration_closed';
    end if;
  end if;
  if has_existing and existing.as_setter and not p_as_setter
     and exists (select 1 from public.problems where round_id = p_round_id and setter_id = v) then
    raise exception 'has_problems';
  end if;
  if has_existing and existing.as_solver and not p_as_solver
     and r.solve_starts_at is not null and now() >= r.solve_starts_at then
    raise exception 'registration_closed';
  end if;

  select case when solver_rating >= 1900 then 1 else 2 end into v_division
    from public.profiles where id = v;

  insert into public.registrations (round_id, user_id, as_solver, as_setter, division, source)
  values (p_round_id, v, p_as_solver, p_as_setter, coalesce(v_division, 2), v_source)
  on conflict (round_id, user_id) do update
    set as_solver = excluded.as_solver, as_setter = excluded.as_setter,
        source = coalesce(public.registrations.source, excluded.source)
  returning * into result;
  return result;
end;
$$;

-- Upsolve: after the solve window, once an editorial is visible, registered
-- solvers may keep submitting; those rows are flagged and excluded below.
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
  if r.solve_starts_at is null or now() < r.solve_starts_at then
    raise exception 'round_not_started';
  end if;
  if now() > r.solve_ends_at then
    v_upsolve := exists (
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
  v_verdict := case
    when private.answers_match(pr.answer_kind, sec.answer, sec.tolerance, p_answer) then 'accepted'
    else 'wrong'
  end;
  insert into public.submissions (round_id, problem_id, user_id, answer, verdict, is_upsolve)
  values (r.id, pr.id, v, btrim(p_answer), v_verdict, v_upsolve);
  return case when v_upsolve then 'upsolve_' || v_verdict else v_verdict end;
end;
$$;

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
  if not public.is_admin() and (r.solve_starts_at is null or now() < r.solve_starts_at) then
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
-- Privileges
-- ============================================================================

revoke execute on all functions in schema private from public, anon, authenticated;
revoke execute on function
  public.admin_update_schedule(bigint, timestamptz, timestamptz, timestamptz, timestamptz, timestamptz, timestamptz, timestamptz, boolean),
  public.admin_apply_auto_phase(bigint),
  public.apply_due_auto_phases(),
  public.admin_set_phase(bigint, text, text),
  public.admin_upsert_editorial(bigint, uuid, text, text, text, timestamptz),
  public.admin_delete_editorial(uuid),
  public.get_editorials(bigint),
  public.admin_upsert_announcement(bigint, uuid, text, text, text, text, boolean, text, timestamptz, uuid),
  public.admin_delete_announcement(uuid),
  public.get_announcements(bigint),
  public.admin_list_participants(bigint),
  public.admin_set_grade(bigint, uuid, text, numeric, numeric, text),
  public.admin_round_preflight(bigint),
  public.admin_clone_round(bigint, text, integer, boolean),
  public.admin_list_audit(bigint, integer),
  public.get_round_overview(bigint),
  public.register_for_round(bigint, boolean, boolean, text),
  public.submit_answer(uuid, text),
  public.get_standings(bigint)
from public, anon, authenticated;
grant execute on function
  public.admin_update_schedule(bigint, timestamptz, timestamptz, timestamptz, timestamptz, timestamptz, timestamptz, timestamptz, boolean),
  public.admin_apply_auto_phase(bigint),
  public.apply_due_auto_phases(),
  public.admin_set_phase(bigint, text, text),
  public.admin_upsert_editorial(bigint, uuid, text, text, text, timestamptz),
  public.admin_delete_editorial(uuid),
  public.get_editorials(bigint),
  public.admin_upsert_announcement(bigint, uuid, text, text, text, text, boolean, text, timestamptz, uuid),
  public.admin_delete_announcement(uuid),
  public.get_announcements(bigint),
  public.admin_list_participants(bigint),
  public.admin_set_grade(bigint, uuid, text, numeric, numeric, text),
  public.admin_round_preflight(bigint),
  public.admin_clone_round(bigint, text, integer, boolean),
  public.admin_list_audit(bigint, integer),
  public.get_round_overview(bigint),
  public.register_for_round(bigint, boolean, boolean, text),
  public.submit_answer(uuid, text),
  public.get_standings(bigint)
to authenticated;
grant execute on function
  public.get_editorials(bigint),
  public.get_announcements(bigint),
  public.get_round_overview(bigint),
  public.get_standings(bigint)
to anon;
