-- thiink.si contest platform: per-round AI-allowed flag.
-- Research rounds (e.g. "Break the AI") allow AI tools and score human+AI
-- uplift over a published AI-only baseline, with offline checker scoring.
-- Classic rounds keep the no-AI fair-play rule. Default false preserves the
-- existing behaviour for every round created before this migration.

alter table public.rounds
  add column ai_allowed boolean not null default false;

comment on column public.rounds.ai_allowed is
  'True for AI-allowed research rounds: participants may use AI tools, declare them in a decision log, and are scored (offline) on uplift over a published AI-only baseline. False for classic no-AI rounds.';

-- list_rounds: return type gains ai_allowed, so drop and recreate.
drop function public.list_rounds();

create function public.list_rounds()
returns table (
  id bigint, title text, kind text, phase text, ai_allowed boolean,
  setting_closes_at timestamptz, solve_starts_at timestamptz, solve_ends_at timestamptz,
  solvers bigint, setters bigint, problems_submitted bigint, survivors bigint
)
language sql stable security definer set search_path = ''
as $$
  select r.id, r.title, r.kind, r.phase, r.ai_allowed, r.setting_closes_at, r.solve_starts_at, r.solve_ends_at,
         (select count(*) from public.registrations g where g.round_id = r.id and g.as_solver),
         (select count(*) from public.registrations g where g.round_id = r.id and g.as_setter),
         (select count(*) from public.problems p where p.round_id = r.id),
         (select count(*) from public.problems p
           where p.round_id = r.id and p.status = 'active' and p.gauntlet = 'survivor')
    from public.rounds r
   where r.phase <> 'draft' or public.is_admin()
   order by coalesce(r.solve_starts_at, r.setting_closes_at) desc, r.id desc;
$$;

-- get_round_overview: same signature, payload gains ai_allowed.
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
    'id', r.id,
    'title', r.title,
    'kind', r.kind,
    'phase', r.phase,
    'ai_allowed', r.ai_allowed,
    'setting_closes_at', r.setting_closes_at,
    'solve_starts_at', r.solve_starts_at,
    'solve_ends_at', r.solve_ends_at,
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

-- admin_create_round / admin_update_round gain p_ai_allowed. Drop the old
-- signatures so there is exactly one overload each; existing callers that omit
-- the new argument keep working via the default.
drop function public.admin_create_round(text, text, timestamptz, timestamptz, timestamptz, integer, integer);

create function public.admin_create_round(
  p_title text,
  p_kind text,
  p_setting_closes_at timestamptz,
  p_solve_starts_at timestamptz default null,
  p_solve_ends_at timestamptz default null,
  p_max_problems_per_setter integer default 3,
  p_check_minutes integer default 120,
  p_ai_allowed boolean default false
) returns public.rounds
language plpgsql security definer set search_path = ''
as $$
declare
  result public.rounds;
begin
  perform private.require_admin();
  if p_kind is null or p_kind not in ('round_zero', 'rated') then
    raise exception 'kind_invalid';
  end if;
  if (p_solve_starts_at is null) <> (p_solve_ends_at is null)
     or (p_solve_starts_at is not null and p_solve_ends_at <= p_solve_starts_at) then
    raise exception 'solve_window_invalid';
  end if;
  insert into public.rounds (title, kind, ai_allowed, setting_closes_at, solve_starts_at, solve_ends_at, max_problems_per_setter, check_minutes)
  values (btrim(p_title), p_kind, coalesce(p_ai_allowed, false), p_setting_closes_at, p_solve_starts_at, p_solve_ends_at,
          coalesce(p_max_problems_per_setter, 3), coalesce(p_check_minutes, 120))
  returning * into result;
  return result;
end;
$$;

drop function public.admin_update_round(bigint, text, timestamptz, timestamptz, timestamptz, integer, integer);

create function public.admin_update_round(
  p_round_id bigint,
  p_title text,
  p_setting_closes_at timestamptz,
  p_solve_starts_at timestamptz,
  p_solve_ends_at timestamptz,
  p_max_problems_per_setter integer,
  p_check_minutes integer,
  p_ai_allowed boolean default null
) returns public.rounds
language plpgsql security definer set search_path = ''
as $$
declare
  result public.rounds;
begin
  perform private.require_admin();
  if (p_solve_starts_at is null) <> (p_solve_ends_at is null)
     or (p_solve_starts_at is not null and p_solve_ends_at <= p_solve_starts_at) then
    raise exception 'solve_window_invalid';
  end if;
  if p_solve_starts_at is null and exists (select 1 from public.rounds where id = p_round_id and phase = 'solving') then
    raise exception 'solve_window_required';
  end if;
  update public.rounds
     set title = btrim(p_title),
         ai_allowed = coalesce(p_ai_allowed, ai_allowed),
         setting_closes_at = p_setting_closes_at,
         solve_starts_at = p_solve_starts_at,
         solve_ends_at = p_solve_ends_at,
         max_problems_per_setter = p_max_problems_per_setter,
         check_minutes = p_check_minutes
   where id = p_round_id
  returning * into result;
  if not found then
    raise exception 'round_not_found';
  end if;
  return result;
end;
$$;

-- Privileges: recreated functions lose the grants from 0001; restore exactly
-- the same shape (authenticated for all, anon only for the public reads).
revoke execute on function
  public.list_rounds(),
  public.get_round_overview(bigint),
  public.admin_create_round(text, text, timestamptz, timestamptz, timestamptz, integer, integer, boolean),
  public.admin_update_round(bigint, text, timestamptz, timestamptz, timestamptz, integer, integer, boolean)
from public, anon, authenticated;
grant execute on function
  public.list_rounds(),
  public.get_round_overview(bigint),
  public.admin_create_round(text, text, timestamptz, timestamptz, timestamptz, integer, integer, boolean),
  public.admin_update_round(bigint, text, timestamptz, timestamptz, timestamptz, integer, integer, boolean)
to authenticated;
grant execute on function
  public.list_rounds(),
  public.get_round_overview(bigint)
to anon;
