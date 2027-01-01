-- thiink.si Companies account-synced progress.
-- Self-grades from /companies practice, synced per signed-in user.
-- Client degrades to localStorage until this is applied. NOT applied yet:
-- needs Suryansh approval (backup first) like every migration.
create table public.company_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  question_id text not null check (question_id ~ '^[a-z]+-[0-9]+$'),
  grade text not null check (grade in ('Nailed it', 'Partial', 'Missed')),
  updated_at timestamptz not null default now(),
  primary key (user_id, question_id)
);
alter table public.company_progress enable row level security;
create policy company_progress_own on public.company_progress
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());
comment on table public.company_progress is
  'Companies self-grade progress, owner-only via RLS. No public/anon access.';
