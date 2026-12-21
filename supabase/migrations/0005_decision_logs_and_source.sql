-- thiink.si: decision logs (Round 1 must-fix) + privacy-safe source capture.
-- Decision log is scored (1000) and required for top-10 eligibility in
-- AI-allowed rounds. Writes only via SECURITY DEFINER RPCs below.
-- Source capture stores only a sanitised utm_source/medium/campaign slug
-- (no referrer, no full URL, no IP) on the registration row, first-touch wins.

create table public.decision_logs (
  round_id bigint not null references public.rounds (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  tools text not null default '' check (char_length(tools) <= 1000),
  approach text not null default '' check (char_length(approach) <= 6000),
  verification text not null default '' check (char_length(verification) <= 6000),
  failures text not null default '' check (char_length(failures) <= 6000),
  hardest text not null default '' check (char_length(hardest) <= 2000),
  feedback text not null default '' check (char_length(feedback) <= 2000),
  submitted_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (round_id, user_id)
);
create index decision_logs_round_idx on public.decision_logs (round_id);

alter table public.decision_logs enable row level security;
create policy "decision logs are owner or admin" on public.decision_logs
  for select using (user_id = (select auth.uid()) or public.is_admin());
revoke insert, update, delete, truncate on public.decision_logs from anon, authenticated;
revoke all on public.decision_logs from anon;

alter table public.registrations
  add column source text check (source is null or source ~ '^[a-z0-9][a-z0-9._/-]{0,119}$');
comment on column public.registrations.source is
  'Sanitised first-touch utm slug (source/medium/campaign), privacy-safe channel attribution only.';

create function public.get_my_decision_log(p_round_id bigint)
returns public.decision_logs
language plpgsql stable security definer set search_path = ''
as $$
declare
  v uuid := private.current_user_id();
  result public.decision_logs;
begin
  select * into result from public.decision_logs where round_id = p_round_id and user_id = v;
  if not found then return null; end if;
  return result;
end;
$$;

create function public.upsert_decision_log(
  p_round_id bigint,
  p_tools text default '',
  p_approach text default '',
  p_verification text default '',
  p_failures text default '',
  p_hardest text default '',
  p_feedback text default ''
) returns public.decision_logs
language plpgsql security definer set search_path = ''
as $$
declare
  v uuid := private.current_user_id();
  r public.rounds;
  result public.decision_logs;
begin
  select * into r from public.rounds where id = p_round_id;
  if not found or (r.phase = 'draft' and not public.is_admin()) then
    raise exception 'round_not_found';
  end if;
  if not public.is_admin() then
    if not exists (select 1 from public.registrations
                    where round_id = p_round_id and user_id = v and as_solver) then
      raise exception 'not_registered';
    end if;
    -- Log may be written during solving and for 24h after the window closes.
    if r.solve_ends_at is not null and now() > r.solve_ends_at + interval '24 hours' then
      raise exception 'decision_log_closed';
    end if;
  end if;
  if char_length(btrim(coalesce(p_tools,''))) < 3
     or char_length(btrim(coalesce(p_approach,''))) < 40
     or char_length(btrim(coalesce(p_verification,''))) < 40 then
    raise exception 'decision_log_incomplete';
  end if;
  insert into public.decision_logs
    (round_id, user_id, tools, approach, verification, failures, hardest, feedback)
  values (p_round_id, v,
          left(btrim(coalesce(p_tools,'')), 1000),
          left(btrim(coalesce(p_approach,'')), 6000),
          left(btrim(coalesce(p_verification,'')), 6000),
          left(btrim(coalesce(p_failures,'')), 6000),
          left(btrim(coalesce(p_hardest,'')), 2000),
          left(btrim(coalesce(p_feedback,'')), 2000))
  on conflict (round_id, user_id) do update
    set tools = excluded.tools, approach = excluded.approach,
        verification = excluded.verification, failures = excluded.failures,
        hardest = excluded.hardest, feedback = excluded.feedback,
        updated_at = now()
  returning * into result;
  return result;
end;
$$;

create function public.admin_list_decision_logs(p_round_id bigint)
returns table (
  user_id uuid, handle text, tools text, approach text, verification text,
  failures text, hardest text, feedback text,
  submitted_at timestamptz, updated_at timestamptz
)
language plpgsql stable security definer set search_path = ''
as $$
begin
  perform private.require_admin();
  return query
    select d.user_id, p.handle, d.tools, d.approach, d.verification,
           d.failures, d.hardest, d.feedback, d.submitted_at, d.updated_at
      from public.decision_logs d
      join public.profiles p on p.id = d.user_id
     where d.round_id = p_round_id
     order by d.updated_at;
end;
$$;

-- register_for_round gains p_source (first-touch wins). Drop old signature.
drop function public.register_for_round(bigint, boolean, boolean);

create function public.register_for_round(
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
  if p_as_setter and not (has_existing and existing.as_setter)
     and not (r.phase = 'setting' and now() <= r.setting_closes_at) then
    raise exception 'setting_closed';
  end if;
  if p_as_solver and not (has_existing and existing.as_solver)
     and r.solve_starts_at is not null and now() >= r.solve_starts_at then
    raise exception 'registration_closed';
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

revoke execute on function
  public.get_my_decision_log(bigint),
  public.upsert_decision_log(bigint, text, text, text, text, text, text),
  public.admin_list_decision_logs(bigint),
  public.register_for_round(bigint, boolean, boolean, text)
from public, anon, authenticated;
grant execute on function
  public.get_my_decision_log(bigint),
  public.upsert_decision_log(bigint, text, text, text, text, text, text),
  public.admin_list_decision_logs(bigint),
  public.register_for_round(bigint, boolean, boolean, text)
to authenticated;
