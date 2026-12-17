-- thiink.si decision app schema (app.thiink.si)
-- Numbered 0002 to follow the existing contest schema (0001_core.sql) if both
-- share one Supabase project. Review before applying anywhere; do not run
-- against production without Suryansh's approval.
--
-- Conventions mirror supabase/README.md: reads via RLS, writes server-side
-- (service role) or via security-definer functions; anon/authenticated get
-- no direct insert/update/delete on app tables.

create table public.decisions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  question text not null check (char_length(question) between 8 and 300),
  options jsonb not null,
  context text not null default '',
  constraints text not null default '',
  success text not null default '',
  fear text not null default '',
  horizon text not null check (horizon in ('3 months', '1 year', '3 years', '5+ years')),
  reversibility text not null check (
    reversibility in ('easily_reversible', 'costly_to_reverse', 'mostly_irreversible')
  ),
  values text[] not null default '{}',
  check_back_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index decisions_user_idx on public.decisions (user_id, created_at desc);

create table public.council_runs (
  id uuid primary key default gen_random_uuid(),
  decision_id uuid not null references public.decisions (id) on delete cascade,
  status text not null default 'pending'
    check (status in ('pending', 'researching', 'deliberating', 'complete', 'failed')),
  model text,
  search_provider text,
  cost_usd numeric(10, 4),
  error text,
  created_at timestamptz not null default now(),
  completed_at timestamptz
);
create index council_runs_decision_idx on public.council_runs (decision_id, created_at desc);

create table public.council_takes (
  id uuid primary key default gen_random_uuid(),
  run_id uuid not null references public.council_runs (id) on delete cascade,
  mind text not null check (mind in ('researcher', 'sceptic', 'simulator', 'future_self')),
  headline text not null,
  take text not null,
  leans_to_option_index int,
  key_points jsonb not null default '[]',
  created_at timestamptz not null default now(),
  unique (run_id, mind)
);

create table public.sources (
  id uuid primary key default gen_random_uuid(),
  run_id uuid not null references public.council_runs (id) on delete cascade,
  title text not null,
  url text not null,
  published_at timestamptz,
  claim text not null,
  created_at timestamptz not null default now()
);
create index sources_run_idx on public.sources (run_id);

create table public.briefs (
  id uuid primary key default gen_random_uuid(),
  decision_id uuid not null references public.decisions (id) on delete cascade,
  run_id uuid references public.council_runs (id) on delete set null,
  recommendation text not null,
  recommended_option_index int not null,
  confidence_percent int not null check (confidence_percent between 0 and 100),
  summary text not null,
  dissent text not null default '',
  risks jsonb not null default '[]',
  what_would_change jsonb not null default '[]',
  next_actions jsonb not null default '[]',
  option_assessments jsonb not null default '[]',
  uncertainty_note text not null default '',
  created_at timestamptz not null default now()
);
create index briefs_decision_idx on public.briefs (decision_id, created_at desc);

create table public.world_watch_checks (
  id uuid primary key default gen_random_uuid(),
  decision_id uuid not null references public.decisions (id) on delete cascade,
  material_change boolean not null default false,
  recommendation_holds boolean,
  summary text not null default '',
  watch_next jsonb not null default '[]',
  sources jsonb not null default '[]',
  cost_usd numeric(10, 4),
  created_at timestamptz not null default now()
);
create index world_watch_decision_idx
  on public.world_watch_checks (decision_id, created_at desc);

create table public.outcomes (
  id uuid primary key default gen_random_uuid(),
  decision_id uuid not null references public.decisions (id) on delete cascade,
  what_happened text not null,
  chose_option_index int,
  rating int check (rating between 1 and 5),
  would_decide_same boolean,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (decision_id)
);

create table public.invite_codes (
  code text primary key,
  note text not null default '',
  max_uses int not null default 1 check (max_uses > 0),
  uses int not null default 0 check (uses >= 0),
  expires_at timestamptz,
  created_at timestamptz not null default now()
);

-- Row-level security: owners read their own rows; writes are server-side.
alter table public.decisions enable row level security;
alter table public.council_runs enable row level security;
alter table public.council_takes enable row level security;
alter table public.sources enable row level security;
alter table public.briefs enable row level security;
alter table public.world_watch_checks enable row level security;
alter table public.outcomes enable row level security;
alter table public.invite_codes enable row level security;

create policy "owners read own decisions" on public.decisions
  for select to authenticated using (auth.uid() = user_id);

create policy "owners read own council runs" on public.council_runs
  for select to authenticated using (
    exists (select 1 from public.decisions d
            where d.id = council_runs.decision_id and d.user_id = auth.uid())
  );

create policy "owners read own council takes" on public.council_takes
  for select to authenticated using (
    exists (select 1 from public.council_runs r
            join public.decisions d on d.id = r.decision_id
            where r.id = council_takes.run_id and d.user_id = auth.uid())
  );

create policy "owners read own sources" on public.sources
  for select to authenticated using (
    exists (select 1 from public.council_runs r
            join public.decisions d on d.id = r.decision_id
            where r.id = sources.run_id and d.user_id = auth.uid())
  );

create policy "owners read own briefs" on public.briefs
  for select to authenticated using (
    exists (select 1 from public.decisions d
            where d.id = briefs.decision_id and d.user_id = auth.uid())
  );

create policy "owners read own world watch" on public.world_watch_checks
  for select to authenticated using (
    exists (select 1 from public.decisions d
            where d.id = world_watch_checks.decision_id and d.user_id = auth.uid())
  );

create policy "owners read own outcomes" on public.outcomes
  for select to authenticated using (
    exists (select 1 from public.decisions d
            where d.id = outcomes.decision_id and d.user_id = auth.uid())
  );

-- invite_codes: no client policies (server-only).
-- No insert/update/delete grants for anon/authenticated: writes go through
-- server API routes using the service role, per repo convention.
revoke insert, update, delete on
  public.decisions, public.council_runs, public.council_takes, public.sources,
  public.briefs, public.world_watch_checks, public.outcomes, public.invite_codes
  from anon, authenticated;
