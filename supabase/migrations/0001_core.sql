-- thiink.si contest platform: core schema.
-- Reads go through row-level security. Every write goes through a SECURITY DEFINER
-- function below, which also enforces round phases and time windows. Answers live in
-- problem_secrets and are only ever compared inside these functions.

create schema if not exists private;

-- ============================================================================
-- Tables
-- ============================================================================

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  handle text not null constraint profiles_handle_format check (handle ~ '^[A-Za-z0-9_]{3,24}$'),
  country text constraint profiles_country_format check (country is null or country ~ '^[a-z]{2}$' or country = 'other'),
  fields text[] not null default '{}',
  is_admin boolean not null default false,
  solver_rating integer,
  setter_rating integer,
  created_at timestamptz not null default now()
);
create unique index profiles_handle_unique on public.profiles (lower(handle));

create table public.rounds (
  id bigint generated always as identity primary key,
  title text not null check (char_length(title) between 3 and 120),
  kind text not null default 'rated' check (kind in ('round_zero', 'rated')),
  phase text not null default 'draft'
    check (phase in ('draft', 'setting', 'gauntlet', 'checking', 'solving', 'finished')),
  setting_closes_at timestamptz not null,
  solve_starts_at timestamptz,
  solve_ends_at timestamptz,
  max_problems_per_setter integer not null default 3 check (max_problems_per_setter between 1 and 20),
  check_minutes integer not null default 120 check (check_minutes between 10 and 600),
  created_at timestamptz not null default now(),
  constraint rounds_solve_window check (
    (solve_starts_at is null and solve_ends_at is null)
    or (solve_starts_at is not null and solve_ends_at > solve_starts_at)
  )
);

create table public.registrations (
  round_id bigint not null references public.rounds (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  as_solver boolean not null default false,
  as_setter boolean not null default false,
  division smallint not null default 2 check (division in (1, 2)),
  registered_at timestamptz not null default now(),
  primary key (round_id, user_id),
  check (as_solver or as_setter)
);

create table public.problems (
  id uuid primary key default gen_random_uuid(),
  round_id bigint not null references public.rounds (id) on delete cascade,
  setter_id uuid not null references public.profiles (id) on delete cascade,
  title text not null check (char_length(title) between 3 and 120),
  field_tag text not null check (field_tag in ('math', 'code', 'physics', 'puzzle', 'engineering', 'finance', 'other')),
  statement text not null check (char_length(statement) between 20 and 20000),
  answer_format text not null check (char_length(answer_format) between 3 and 200),
  answer_kind text not null check (answer_kind in ('integer', 'fraction', 'decimal', 'text')),
  status text not null default 'active' check (status in ('active', 'invalid')),
  gauntlet text not null default 'pending' check (gauntlet in ('pending', 'survivor', 'near_miss', 'dropped')),
  validation text not null default 'pending' check (validation in ('pending', 'validated')),
  admin_note text check (char_length(admin_note) <= 1000),
  letter text check (letter ~ '^[A-Z]$'),
  points integer check (points > 0),
  created_at timestamptz not null default now(),
  unique (round_id, letter)
);
create index problems_round_idx on public.problems (round_id);
create index problems_setter_idx on public.problems (setter_id);

create table public.problem_secrets (
  problem_id uuid primary key references public.problems (id) on delete cascade,
  answer text not null,
  tolerance numeric check (tolerance is null or tolerance >= 0),
  reference_solution text not null
);

create table public.gauntlet_attempts (
  id bigint generated always as identity primary key,
  problem_id uuid not null references public.problems (id) on delete cascade,
  model text not null check (char_length(model) between 1 and 120),
  mode text not null default '' check (char_length(mode) <= 120),
  tools_on boolean not null default true,
  try_number smallint not null check (try_number between 1 and 10),
  model_answer text not null default '' check (char_length(model_answer) <= 2000),
  is_correct boolean not null,
  logged_by uuid references public.profiles (id) on delete set null,
  logged_at timestamptz not null default now(),
  unique (problem_id, model, try_number)
);

create table public.checker_assignments (
  problem_id uuid not null references public.problems (id) on delete cascade,
  checker_id uuid not null references public.profiles (id) on delete cascade,
  assigned_at timestamptz not null default now(),
  started_at timestamptz,
  submitted_at timestamptz,
  answer text,
  is_correct boolean,
  primary key (problem_id, checker_id)
);
create index checker_assignments_checker_idx on public.checker_assignments (checker_id);

create table public.submissions (
  id bigint generated always as identity primary key,
  round_id bigint not null references public.rounds (id) on delete cascade,
  problem_id uuid not null references public.problems (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  answer text not null,
  verdict text not null check (verdict in ('accepted', 'wrong')),
  submitted_at timestamptz not null default now()
);
create index submissions_round_user_idx on public.submissions (round_id, user_id, submitted_at);
create index submissions_problem_user_idx on public.submissions (problem_id, user_id);

create table public.fairplay_events (
  id bigint generated always as identity primary key,
  round_id bigint not null references public.rounds (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  kind text not null check (kind in ('paste', 'copy', 'hidden', 'visible', 'blur', 'focus')),
  problem_id uuid references public.problems (id) on delete set null,
  detail text check (char_length(detail) <= 500),
  created_at timestamptz not null default now()
);
create index fairplay_events_round_user_idx on public.fairplay_events (round_id, user_id);

-- ============================================================================
-- Helpers
-- ============================================================================

create function public.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$
  select coalesce((select p.is_admin from public.profiles p where p.id = auth.uid()), false);
$$;

create function public.server_now() returns timestamptz
language sql stable
as $$ select now(); $$;

create function private.current_user_id() returns uuid
language plpgsql stable security definer set search_path = ''
as $$
declare
  v uuid := auth.uid();
begin
  if v is null then
    raise exception 'not_authenticated';
  end if;
  if not exists (select 1 from public.profiles where id = v) then
    raise exception 'profile_required';
  end if;
  return v;
end;
$$;

create function private.require_admin() returns uuid
language plpgsql stable security definer set search_path = ''
as $$
declare
  v uuid := private.current_user_id();
begin
  if not exists (select 1 from public.profiles where id = v and is_admin) then
    raise exception 'not_authorised';
  end if;
  return v;
end;
$$;

-- Accepts "1021", "-3", "2.50", "1e6" and thousands separators like "1,021".
create function private.parse_number(p text) returns numeric
language plpgsql immutable set search_path = ''
as $$
declare
  s text := replace(btrim(coalesce(p, '')), ' ', '');
begin
  if s ~ '^[+-]?\d{1,3}(,\d{3})+(\.\d+)?$' then
    s := replace(s, ',', '');
  end if;
  if char_length(s) between 1 and 100 and s ~ '^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d{1,3})?$' then
    return s::numeric;
  end if;
  return null;
end;
$$;

-- Returns {numerator, denominator} for "p/q" or a plain number.
create function private.parse_ratio(p text) returns numeric[]
language plpgsql immutable set search_path = ''
as $$
declare
  s text := replace(btrim(coalesce(p, '')), ' ', '');
  parts text[];
  n numeric;
  d numeric;
begin
  if position('/' in s) > 0 then
    parts := string_to_array(s, '/');
    if array_length(parts, 1) <> 2 then
      return null;
    end if;
    n := private.parse_number(parts[1]);
    d := private.parse_number(parts[2]);
    if n is null or d is null or d = 0 then
      return null;
    end if;
    return array[n, d];
  end if;
  n := private.parse_number(s);
  if n is null then
    return null;
  end if;
  return array[n, 1::numeric];
end;
$$;

create function private.answers_match(p_kind text, p_expected text, p_tolerance numeric, p_given text)
returns boolean
language plpgsql immutable set search_path = ''
as $$
declare
  e numeric;
  g numeric;
  er numeric[];
  gr numeric[];
begin
  if p_given is null or char_length(btrim(p_given)) not between 1 and 200 then
    return false;
  end if;
  if p_kind = 'integer' then
    e := private.parse_number(p_expected);
    g := private.parse_number(p_given);
    return e is not null and g is not null and e = g;
  elsif p_kind = 'fraction' then
    er := private.parse_ratio(p_expected);
    gr := private.parse_ratio(p_given);
    return er is not null and gr is not null and er[1] * gr[2] = gr[1] * er[2];
  elsif p_kind = 'decimal' then
    e := private.parse_number(p_expected);
    g := private.parse_number(p_given);
    return e is not null and g is not null and abs(e - g) <= coalesce(p_tolerance, 0);
  end if;
  return lower(regexp_replace(btrim(p_expected), '\s+', ' ', 'g'))
       = lower(regexp_replace(btrim(p_given), '\s+', ' ', 'g'));
end;
$$;

create function private.valid_answer(p_kind text, p_answer text, p_tolerance numeric) returns boolean
language plpgsql immutable set search_path = ''
as $$
declare
  n numeric;
begin
  if p_answer is null or char_length(btrim(p_answer)) not between 1 and 200 then
    return false;
  end if;
  if p_kind = 'integer' then
    n := private.parse_number(p_answer);
    return n is not null and n = trunc(n);
  elsif p_kind = 'fraction' then
    return private.parse_ratio(p_answer) is not null;
  elsif p_kind = 'decimal' then
    return private.parse_number(p_answer) is not null and p_tolerance is not null and p_tolerance >= 0;
  elsif p_kind = 'text' then
    return true;
  end if;
  return false;
end;
$$;

-- 0 correct tries: survivor. Exactly 1: near miss. 2 or more: dropped.
create function private.refresh_gauntlet(p_problem uuid) returns text
language plpgsql security definer set search_path = ''
as $$
declare
  v_tries integer;
  v_correct integer;
  v_outcome text;
begin
  select count(*), count(*) filter (where is_correct)
    into v_tries, v_correct
    from public.gauntlet_attempts
   where problem_id = p_problem;
  v_outcome := case
    when v_tries = 0 then 'pending'
    when v_correct = 0 then 'survivor'
    when v_correct = 1 then 'near_miss'
    else 'dropped'
  end;
  update public.problems
     set gauntlet = v_outcome,
         letter = case when v_outcome = 'survivor' then letter end,
         points = case when v_outcome = 'survivor' then points end
   where id = p_problem;
  return v_outcome;
end;
$$;

-- ============================================================================
-- Row-level security (reads only; there are no write policies)
-- ============================================================================

alter table public.profiles enable row level security;
alter table public.rounds enable row level security;
alter table public.registrations enable row level security;
alter table public.problems enable row level security;
alter table public.problem_secrets enable row level security;
alter table public.gauntlet_attempts enable row level security;
alter table public.checker_assignments enable row level security;
alter table public.submissions enable row level security;
alter table public.fairplay_events enable row level security;

create policy "profiles are public" on public.profiles
  for select using (true);

create policy "published rounds are public" on public.rounds
  for select using (phase <> 'draft' or public.is_admin());

create policy "registrations are public" on public.registrations
  for select using (true);

create policy "setters see their own problems" on public.problems
  for select using (setter_id = (select auth.uid()) or public.is_admin());

create policy "setters see their own answers" on public.problem_secrets
  for select using (
    public.is_admin()
    or exists (select 1 from public.problems p where p.id = problem_id and p.setter_id = (select auth.uid()))
  );

create policy "setters see their own gauntlet reports" on public.gauntlet_attempts
  for select using (
    public.is_admin()
    or exists (select 1 from public.problems p where p.id = problem_id and p.setter_id = (select auth.uid()))
  );

-- Checkers read their own assignments through get_my_checks(), which leaves out
-- answer and is_correct; a checker must never learn whether they were right.
create policy "admins see checker assignments" on public.checker_assignments
  for select using (public.is_admin());

create policy "solvers see their own submissions" on public.submissions
  for select using (user_id = (select auth.uid()) or public.is_admin());

create policy "admins see fair-play events" on public.fairplay_events
  for select using (public.is_admin());

-- ============================================================================
-- Accounts and rounds
-- ============================================================================

create function public.claim_handle(p_handle text, p_country text default null, p_fields text[] default '{}')
returns public.profiles
language plpgsql security definer set search_path = ''
as $$
declare
  v uuid := auth.uid();
  existing public.profiles;
  result public.profiles;
begin
  if v is null then
    raise exception 'not_authenticated';
  end if;
  if p_handle is null or p_handle !~ '^[A-Za-z0-9_]{3,24}$' then
    raise exception 'handle_invalid';
  end if;
  if p_country is not null and p_country !~ '^[a-z]{2}$' and p_country <> 'other' then
    raise exception 'country_invalid';
  end if;
  if exists (
    select 1 from unnest(coalesce(p_fields, '{}')) f
     where f not in ('math', 'code', 'physics', 'puzzle', 'engineering', 'finance', 'other')
  ) then
    raise exception 'fields_invalid';
  end if;

  select * into existing from public.profiles where id = v;
  if found and existing.handle <> p_handle then
    raise exception 'handle_locked';
  end if;
  if exists (select 1 from public.profiles where lower(handle) = lower(p_handle) and id <> v) then
    raise exception 'handle_taken';
  end if;

  insert into public.profiles (id, handle, country, fields)
  values (v, p_handle, p_country, coalesce(p_fields, '{}'))
  on conflict (id) do update set country = excluded.country, fields = excluded.fields
  returning * into result;
  return result;
exception
  when unique_violation then
    raise exception 'handle_taken';
end;
$$;

create function public.list_rounds()
returns table (
  id bigint, title text, kind text, phase text,
  setting_closes_at timestamptz, solve_starts_at timestamptz, solve_ends_at timestamptz,
  solvers bigint, setters bigint, problems_submitted bigint, survivors bigint
)
language sql stable security definer set search_path = ''
as $$
  select r.id, r.title, r.kind, r.phase, r.setting_closes_at, r.solve_starts_at, r.solve_ends_at,
         (select count(*) from public.registrations g where g.round_id = r.id and g.as_solver),
         (select count(*) from public.registrations g where g.round_id = r.id and g.as_setter),
         (select count(*) from public.problems p where p.round_id = r.id),
         (select count(*) from public.problems p
           where p.round_id = r.id and p.status = 'active' and p.gauntlet = 'survivor')
    from public.rounds r
   where r.phase <> 'draft' or public.is_admin()
   order by coalesce(r.solve_starts_at, r.setting_closes_at) desc, r.id desc;
$$;

create function public.get_round_overview(p_round_id bigint) returns jsonb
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

create function public.register_for_round(p_round_id bigint, p_as_solver boolean, p_as_setter boolean)
returns public.registrations
language plpgsql security definer set search_path = ''
as $$
declare
  v uuid := private.current_user_id();
  r public.rounds;
  existing public.registrations;
  has_existing boolean;
  v_division smallint;
  result public.registrations;
begin
  select * into r from public.rounds where id = p_round_id;
  if not found or r.phase = 'draft' then
    raise exception 'round_not_found';
  end if;
  if r.phase = 'finished' then
    raise exception 'round_finished';
  end if;
  if not (coalesce(p_as_solver, false) or coalesce(p_as_setter, false)) then
    raise exception 'role_required';
  end if;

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

  insert into public.registrations (round_id, user_id, as_solver, as_setter, division)
  values (p_round_id, v, p_as_solver, p_as_setter, coalesce(v_division, 2))
  on conflict (round_id, user_id) do update
    set as_solver = excluded.as_solver, as_setter = excluded.as_setter
  returning * into result;
  return result;
end;
$$;

create function public.unregister_from_round(p_round_id bigint) returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v uuid := private.current_user_id();
  r public.rounds;
begin
  select * into r from public.rounds where id = p_round_id;
  if not found then
    raise exception 'round_not_found';
  end if;
  if exists (select 1 from public.problems where round_id = p_round_id and setter_id = v) then
    raise exception 'has_problems';
  end if;
  if exists (select 1 from public.checker_assignments ca join public.problems p on p.id = ca.problem_id
              where p.round_id = p_round_id and ca.checker_id = v) then
    raise exception 'has_checks';
  end if;
  if r.solve_starts_at is not null and now() >= r.solve_starts_at then
    raise exception 'registration_closed';
  end if;
  delete from public.registrations where round_id = p_round_id and user_id = v;
end;
$$;

-- ============================================================================
-- Setters
-- ============================================================================

create function public.submit_problem(
  p_round_id bigint,
  p_title text,
  p_field_tag text,
  p_statement text,
  p_answer_format text,
  p_answer_kind text,
  p_answer text,
  p_tolerance numeric,
  p_reference_solution text,
  p_original boolean
) returns uuid
language plpgsql security definer set search_path = ''
as $$
declare
  v uuid := private.current_user_id();
  r public.rounds;
  n integer;
  pid uuid;
begin
  select * into r from public.rounds where id = p_round_id;
  if not found or r.phase = 'draft' then
    raise exception 'round_not_found';
  end if;
  if not exists (select 1 from public.registrations where round_id = p_round_id and user_id = v and as_setter) then
    raise exception 'not_registered_as_setter';
  end if;
  if r.phase <> 'setting' or now() > r.setting_closes_at then
    raise exception 'setting_closed';
  end if;
  if not coalesce(p_original, false) then
    raise exception 'originality_required';
  end if;
  if char_length(btrim(coalesce(p_title, ''))) not between 3 and 120 then
    raise exception 'title_invalid';
  end if;
  if p_field_tag is null or p_field_tag not in ('math', 'code', 'physics', 'puzzle', 'engineering', 'finance', 'other') then
    raise exception 'field_invalid';
  end if;
  if char_length(btrim(coalesce(p_statement, ''))) not between 20 and 20000 then
    raise exception 'statement_invalid';
  end if;
  if char_length(btrim(coalesce(p_answer_format, ''))) not between 3 and 200 then
    raise exception 'answer_format_invalid';
  end if;
  if p_answer_kind is null or p_answer_kind not in ('integer', 'fraction', 'decimal', 'text') then
    raise exception 'answer_kind_invalid';
  end if;
  if not private.valid_answer(p_answer_kind, p_answer, p_tolerance) then
    raise exception 'answer_invalid';
  end if;
  if char_length(btrim(coalesce(p_reference_solution, ''))) not between 10 and 20000 then
    raise exception 'solution_required';
  end if;

  perform pg_advisory_xact_lock(hashtext('submit_problem'), hashtext(v::text || ':' || p_round_id::text));
  select count(*) into n from public.problems where round_id = p_round_id and setter_id = v;
  if n >= r.max_problems_per_setter then
    raise exception 'problem_limit_reached';
  end if;

  insert into public.problems (round_id, setter_id, title, field_tag, statement, answer_format, answer_kind)
  values (p_round_id, v, btrim(p_title), p_field_tag, btrim(p_statement), btrim(p_answer_format), p_answer_kind)
  returning id into pid;
  insert into public.problem_secrets (problem_id, answer, tolerance, reference_solution)
  values (pid, btrim(p_answer), p_tolerance, btrim(p_reference_solution));
  return pid;
end;
$$;

create function public.withdraw_problem(p_problem_id uuid) returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v uuid := private.current_user_id();
  pr public.problems;
  r public.rounds;
begin
  select * into pr from public.problems where id = p_problem_id and setter_id = v;
  if not found then
    raise exception 'problem_not_found';
  end if;
  select * into r from public.rounds where id = pr.round_id;
  if r.phase <> 'setting' or now() > r.setting_closes_at then
    raise exception 'setting_closed';
  end if;
  delete from public.problems where id = p_problem_id;
end;
$$;

-- ============================================================================
-- Admin
-- ============================================================================

create function public.admin_create_round(
  p_title text,
  p_kind text,
  p_setting_closes_at timestamptz,
  p_solve_starts_at timestamptz default null,
  p_solve_ends_at timestamptz default null,
  p_max_problems_per_setter integer default 3,
  p_check_minutes integer default 120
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
  insert into public.rounds (title, kind, setting_closes_at, solve_starts_at, solve_ends_at, max_problems_per_setter, check_minutes)
  values (btrim(p_title), p_kind, p_setting_closes_at, p_solve_starts_at, p_solve_ends_at,
          coalesce(p_max_problems_per_setter, 3), coalesce(p_check_minutes, 120))
  returning * into result;
  return result;
end;
$$;

create function public.admin_update_round(
  p_round_id bigint,
  p_title text,
  p_setting_closes_at timestamptz,
  p_solve_starts_at timestamptz,
  p_solve_ends_at timestamptz,
  p_max_problems_per_setter integer,
  p_check_minutes integer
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

create function public.admin_set_phase(p_round_id bigint, p_phase text) returns public.rounds
language plpgsql security definer set search_path = ''
as $$
declare
  r public.rounds;
begin
  perform private.require_admin();
  if p_phase is null or p_phase not in ('draft', 'setting', 'gauntlet', 'checking', 'solving', 'finished') then
    raise exception 'phase_invalid';
  end if;
  select * into r from public.rounds where id = p_round_id;
  if not found then
    raise exception 'round_not_found';
  end if;
  if p_phase = 'solving' and r.solve_starts_at is null then
    raise exception 'solve_window_required';
  end if;
  update public.rounds set phase = p_phase where id = p_round_id returning * into r;
  return r;
end;
$$;

create function public.admin_log_gauntlet_attempt(
  p_problem_id uuid,
  p_model text,
  p_try_number integer,
  p_is_correct boolean,
  p_model_answer text default '',
  p_mode text default '',
  p_tools_on boolean default true
) returns text
language plpgsql security definer set search_path = ''
as $$
declare
  v uuid := private.require_admin();
begin
  if not exists (select 1 from public.problems where id = p_problem_id) then
    raise exception 'problem_not_found';
  end if;
  if char_length(btrim(coalesce(p_model, ''))) not between 1 and 120 then
    raise exception 'model_invalid';
  end if;
  if p_try_number is null or p_try_number not between 1 and 10 then
    raise exception 'try_number_invalid';
  end if;
  if p_is_correct is null then
    raise exception 'result_required';
  end if;
  insert into public.gauntlet_attempts (problem_id, model, mode, tools_on, try_number, model_answer, is_correct, logged_by)
  values (p_problem_id, btrim(p_model), coalesce(p_mode, ''), coalesce(p_tools_on, true), p_try_number,
          coalesce(p_model_answer, ''), p_is_correct, v)
  on conflict (problem_id, model, try_number) do update
    set mode = excluded.mode,
        tools_on = excluded.tools_on,
        model_answer = excluded.model_answer,
        is_correct = excluded.is_correct,
        logged_by = excluded.logged_by,
        logged_at = now();
  return private.refresh_gauntlet(p_problem_id);
end;
$$;

create function public.admin_delete_gauntlet_attempt(p_attempt_id bigint) returns text
language plpgsql security definer set search_path = ''
as $$
declare
  pid uuid;
begin
  perform private.require_admin();
  delete from public.gauntlet_attempts where id = p_attempt_id returning problem_id into pid;
  if pid is null then
    raise exception 'attempt_not_found';
  end if;
  return private.refresh_gauntlet(pid);
end;
$$;

create function public.admin_set_problem_invalid(p_problem_id uuid, p_invalid boolean, p_note text default null)
returns void
language plpgsql security definer set search_path = ''
as $$
begin
  perform private.require_admin();
  update public.problems
     set status = case when p_invalid then 'invalid' else 'active' end,
         admin_note = coalesce(p_note, admin_note),
         letter = case when p_invalid then null else letter end,
         points = case when p_invalid then null else points end
   where id = p_problem_id;
  if not found then
    raise exception 'problem_not_found';
  end if;
end;
$$;

create function public.admin_set_round_problem(p_problem_id uuid, p_letter text, p_points integer default null)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  pr public.problems;
begin
  perform private.require_admin();
  select * into pr from public.problems where id = p_problem_id;
  if not found then
    raise exception 'problem_not_found';
  end if;
  if p_letter is null then
    update public.problems set letter = null, points = null where id = p_problem_id;
    return;
  end if;
  if p_letter !~ '^[A-Z]$' then
    raise exception 'letter_invalid';
  end if;
  if pr.status <> 'active' or pr.gauntlet <> 'survivor' then
    raise exception 'not_a_survivor';
  end if;
  if p_points is null or p_points <= 0 then
    raise exception 'points_invalid';
  end if;
  if exists (select 1 from public.problems where round_id = pr.round_id and letter = p_letter and id <> pr.id) then
    raise exception 'letter_taken';
  end if;
  update public.problems set letter = p_letter, points = p_points where id = p_problem_id;
end;
$$;

-- Fills each survivor up to p_per_problem checkers, picking the least-loaded
-- registrants of the round, never the problem's setter.
create function public.admin_assign_checkers(
  p_round_id bigint,
  p_per_problem integer default 3,
  p_max_per_checker integer default 3
) returns table (problem_id uuid, title text, assigned integer, missing integer)
language plpgsql security definer set search_path = ''
as $$
#variable_conflict use_column
declare
  prob record;
  have integer;
  need integer;
  got integer;
begin
  perform private.require_admin();
  if not exists (select 1 from public.rounds r where r.id = p_round_id) then
    raise exception 'round_not_found';
  end if;
  for prob in
    select p.id, p.title, p.setter_id
      from public.problems p
     where p.round_id = p_round_id and p.status = 'active' and p.gauntlet = 'survivor'
     order by p.created_at
  loop
    select count(*) into have from public.checker_assignments ca where ca.problem_id = prob.id;
    need := greatest(p_per_problem - have, 0);
    got := 0;
    if need > 0 then
      insert into public.checker_assignments (problem_id, checker_id)
      select prob.id, c.user_id
        from (
          select g.user_id,
                 (select count(*)
                    from public.checker_assignments ca2
                    join public.problems p2 on p2.id = ca2.problem_id
                   where ca2.checker_id = g.user_id and p2.round_id = p_round_id) as load
            from public.registrations g
           where g.round_id = p_round_id
             and g.user_id <> prob.setter_id
             and not exists (select 1 from public.checker_assignments ca3
                              where ca3.problem_id = prob.id and ca3.checker_id = g.user_id)
        ) c
       where c.load < p_max_per_checker
       order by c.load, random()
       limit need;
      get diagnostics got = row_count;
    end if;
    problem_id := prob.id;
    title := prob.title;
    assigned := have + got;
    missing := greatest(p_per_problem - have - got, 0);
    return next;
  end loop;
end;
$$;

create function public.admin_remove_checker(p_problem_id uuid, p_checker_id uuid) returns void
language plpgsql security definer set search_path = ''
as $$
begin
  perform private.require_admin();
  delete from public.checker_assignments
   where problem_id = p_problem_id and checker_id = p_checker_id and submitted_at is null;
  if not found then
    raise exception 'assignment_not_removable';
  end if;
end;
$$;

create function public.round_zero_summary(p_round_id bigint) returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  s record;
  v_decision text;
begin
  perform private.require_admin();
  if not exists (select 1 from public.rounds where id = p_round_id) then
    raise exception 'round_not_found';
  end if;
  select
    count(*) as submitted,
    count(*) filter (where p.status = 'invalid') as invalid,
    count(*) filter (where p.status = 'active' and p.gauntlet = 'pending') as untested,
    count(*) filter (where p.status = 'active' and p.gauntlet = 'survivor') as survivors,
    count(*) filter (where p.status = 'active' and p.gauntlet = 'near_miss') as near_misses,
    count(*) filter (where p.status = 'active' and p.gauntlet = 'dropped') as dropped,
    count(*) filter (where p.status = 'active' and p.gauntlet = 'survivor' and p.validation = 'validated') as validated,
    count(distinct p.setter_id) filter (where p.status = 'active' and p.gauntlet = 'survivor' and p.validation = 'validated') as validated_setters
  into s
  from public.problems p
  where p.round_id = p_round_id;

  v_decision := case
    when s.validated >= 5 and s.validated_setters >= 3 then 'go'
    when s.validated >= 3 then 'rerun'
    else 'kill'
  end;

  return jsonb_build_object(
    'submitted', s.submitted,
    'invalid', s.invalid,
    'untested', s.untested,
    'survivors', s.survivors,
    'near_misses', s.near_misses,
    'dropped', s.dropped,
    'validated', s.validated,
    'validated_setters', s.validated_setters,
    'open_checks', (
      select count(*)
        from public.checker_assignments ca
        join public.problems p on p.id = ca.problem_id
        join public.rounds r on r.id = p.round_id
       where p.round_id = p_round_id
         and ca.submitted_at is null
         and (ca.started_at is null or ca.started_at + make_interval(mins => r.check_minutes) > now())
    ),
    'decision', v_decision
  );
end;
$$;

-- ============================================================================
-- Checkers
-- ============================================================================

create function public.get_my_checks()
returns table (
  problem_id uuid, round_id bigint, round_title text, phase text, title text, field_tag text,
  answer_format text, check_minutes integer, started_at timestamptz, deadline timestamptz, submitted_at timestamptz
)
language sql stable security definer set search_path = ''
as $$
  select p.id, r.id, r.title, r.phase, p.title, p.field_tag, p.answer_format, r.check_minutes,
         ca.started_at,
         ca.started_at + make_interval(mins => r.check_minutes),
         ca.submitted_at
    from public.checker_assignments ca
    join public.problems p on p.id = ca.problem_id
    join public.rounds r on r.id = p.round_id
   where ca.checker_id = auth.uid()
   order by r.id desc, ca.assigned_at;
$$;

create function public.checker_start(p_problem_id uuid) returns timestamptz
language plpgsql security definer set search_path = ''
as $$
declare
  v uuid := private.current_user_id();
  a public.checker_assignments;
  v_round public.rounds;
begin
  select * into a from public.checker_assignments where problem_id = p_problem_id and checker_id = v;
  if not found then
    raise exception 'not_assigned';
  end if;
  select r.* into v_round from public.rounds r join public.problems p on p.round_id = r.id where p.id = p_problem_id;
  if a.submitted_at is not null then
    raise exception 'already_submitted';
  end if;
  if v_round.phase <> 'checking' then
    raise exception 'checking_closed';
  end if;
  if a.started_at is null then
    update public.checker_assignments set started_at = now()
     where problem_id = p_problem_id and checker_id = v
    returning started_at into a.started_at;
  end if;
  return a.started_at + make_interval(mins => v_round.check_minutes);
end;
$$;

create function public.get_checker_problem(p_problem_id uuid)
returns table (
  title text, field_tag text, statement text, answer_format text,
  started_at timestamptz, deadline timestamptz, submitted_at timestamptz
)
language plpgsql stable security definer set search_path = ''
as $$
#variable_conflict use_column
declare
  v uuid := private.current_user_id();
  a public.checker_assignments;
begin
  select * into a from public.checker_assignments ca where ca.problem_id = p_problem_id and ca.checker_id = v;
  if not found then
    raise exception 'not_assigned';
  end if;
  if a.started_at is null then
    raise exception 'not_started';
  end if;
  return query
    select p.title, p.field_tag, p.statement, p.answer_format, a.started_at,
           a.started_at + make_interval(mins => r.check_minutes), a.submitted_at
      from public.problems p
      join public.rounds r on r.id = p.round_id
     where p.id = p_problem_id;
end;
$$;

-- Records the answer but never tells the checker whether it was right.
create function public.checker_submit(p_problem_id uuid, p_answer text) returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v uuid := private.current_user_id();
  a public.checker_assignments;
  pr public.problems;
  v_round public.rounds;
  sec public.problem_secrets;
  ok boolean;
begin
  select * into a from public.checker_assignments where problem_id = p_problem_id and checker_id = v;
  if not found then
    raise exception 'not_assigned';
  end if;
  select * into pr from public.problems where id = p_problem_id;
  select * into v_round from public.rounds where id = pr.round_id;
  if v_round.phase <> 'checking' then
    raise exception 'checking_closed';
  end if;
  if a.started_at is null then
    raise exception 'not_started';
  end if;
  if a.submitted_at is not null then
    raise exception 'already_submitted';
  end if;
  if now() > a.started_at + make_interval(mins => v_round.check_minutes) then
    raise exception 'time_up';
  end if;
  select * into sec from public.problem_secrets where problem_id = p_problem_id;
  ok := nullif(btrim(coalesce(p_answer, '')), '') is not null
        and private.answers_match(pr.answer_kind, sec.answer, sec.tolerance, p_answer);
  update public.checker_assignments
     set answer = nullif(btrim(coalesce(p_answer, '')), ''),
         is_correct = ok,
         submitted_at = now()
   where problem_id = p_problem_id and checker_id = v;
  if ok then
    update public.problems set validation = 'validated' where id = p_problem_id;
  end if;
end;
$$;

-- ============================================================================
-- Solve round
-- ============================================================================

create function public.get_round_problems(p_round_id bigint)
returns table (
  problem_id uuid, letter text, title text, field_tag text, points integer,
  statement text, answer_format text, solved_count bigint, my_verdict text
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
  if not public.is_admin() and (r.solve_starts_at is null or now() < r.solve_starts_at) then
    raise exception 'round_not_started';
  end if;
  return query
    select p.id, p.letter, p.title, p.field_tag, p.points, p.statement, p.answer_format,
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

create function public.submit_answer(p_problem_id uuid, p_answer text) returns text
language plpgsql security definer set search_path = ''
as $$
declare
  v uuid := private.current_user_id();
  pr public.problems;
  r public.rounds;
  sec public.problem_secrets;
  v_verdict text;
begin
  select * into pr from public.problems where id = p_problem_id;
  if not found or pr.letter is null then
    raise exception 'problem_not_found';
  end if;
  select * into r from public.rounds where id = pr.round_id;
  if r.phase <> 'solving' then
    raise exception 'round_not_running';
  end if;
  if r.solve_starts_at is null or now() < r.solve_starts_at then
    raise exception 'round_not_started';
  end if;
  if now() > r.solve_ends_at then
    raise exception 'round_over';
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
              where problem_id = pr.id and user_id = v and verdict = 'accepted') then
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
  insert into public.submissions (round_id, problem_id, user_id, answer, verdict)
  values (r.id, pr.id, v, btrim(p_answer), v_verdict);
  return v_verdict;
end;
$$;

-- Rank by problems solved, then penalty: minutes from round start to each first
-- accept, plus 10 per wrong try before that accept.
create function public.get_standings(p_round_id bigint)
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
       where s.round_id = p_round_id
       group by s.user_id, s.problem_id
    ),
    per as (
      select f.user_id, f.problem_id, f.acc_at,
             (select count(*) from public.submissions w
               where w.user_id = f.user_id and w.problem_id = f.problem_id
                 and w.verdict = 'wrong' and w.submitted_at < f.acc_at) as wrongs
        from firsts f
       where f.acc_at is not null
    ),
    agg as (
      select u.user_id,
             count(per.problem_id) as solved,
             coalesce(sum(floor(extract(epoch from per.acc_at - r.solve_starts_at) / 60) + 10 * per.wrongs), 0)::bigint as penalty,
             max(per.acc_at) as last_acc
        from (select distinct s.user_id from public.submissions s where s.round_id = p_round_id) u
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

-- Setter credit; setters stay anonymous until the round is finished.
create function public.get_problem_stats(p_round_id bigint)
returns table (
  problem_id uuid, letter text, title text, field_tag text, points integer,
  setter_handle text, humans_solved bigint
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
  if r.phase <> 'finished' and not public.is_admin() then
    raise exception 'not_available_yet';
  end if;
  return query
    select p.id, p.letter, p.title, p.field_tag, p.points, pf.handle,
           (select count(distinct s.user_id) from public.submissions s
             where s.problem_id = p.id and s.verdict = 'accepted')
      from public.problems p
      join public.profiles pf on pf.id = p.setter_id
     where p.round_id = p_round_id and p.letter is not null
     order by p.letter;
end;
$$;

create function public.log_fairplay_event(
  p_round_id bigint,
  p_kind text,
  p_problem_id uuid default null,
  p_detail text default null
) returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v uuid := private.current_user_id();
  r public.rounds;
begin
  if p_kind is null or p_kind not in ('paste', 'copy', 'hidden', 'visible', 'blur', 'focus') then
    raise exception 'event_kind_invalid';
  end if;
  select * into r from public.rounds where id = p_round_id;
  if not found then
    raise exception 'round_not_found';
  end if;
  if not exists (select 1 from public.registrations where round_id = p_round_id and user_id = v) then
    raise exception 'not_registered';
  end if;
  if r.phase not in ('solving', 'checking') then
    return;
  end if;
  if (select count(*) from public.fairplay_events where round_id = p_round_id and user_id = v) >= 500 then
    return;
  end if;
  insert into public.fairplay_events (round_id, user_id, kind, problem_id, detail)
  values (p_round_id, v, p_kind, p_problem_id, left(p_detail, 500));
end;
$$;

-- ============================================================================
-- Privileges
-- ============================================================================

revoke insert, update, delete, truncate on all tables in schema public from anon, authenticated;
revoke all on public.problem_secrets, public.gauntlet_attempts, public.checker_assignments,
              public.submissions, public.fairplay_events from anon;

revoke all on schema private from public, anon, authenticated;
revoke execute on all functions in schema private from public, anon, authenticated;

revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on all functions in schema public to authenticated;
grant execute on function
  public.is_admin(),
  public.server_now(),
  public.list_rounds(),
  public.get_round_overview(bigint),
  public.get_round_problems(bigint),
  public.get_standings(bigint),
  public.get_problem_stats(bigint)
to anon;
