-- pgTAP for migration 0009 (bug-bash P1 slice C). Run after 0001-0009
-- against a disposable database; everything rolls back.
begin;
create extension if not exists pgtap with schema extensions;
select plan(23);

create schema tests;
grant usage on schema tests to anon, authenticated;
create function tests.login(p uuid) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claims', json_build_object('sub', p, 'role', 'authenticated')::text, true);
  perform set_config('role', 'authenticated', true);
end;
$$;

insert into auth.users (id, email) values
  ('c0000000-0000-0000-0000-000000000001', 'admin9@test.dev'),
  ('c0000000-0000-0000-0000-000000000021', 'solver9@test.dev'),
  ('c0000000-0000-0000-0000-000000000022', 'solver9b@test.dev');

select tests.login('c0000000-0000-0000-0000-000000000001');
select lives_ok($$ select public.claim_handle('admin9', 'in', '{math}') $$, 'admin profile');
reset role;
update public.profiles set is_admin = true where handle = 'admin9';

select tests.login('c0000000-0000-0000-0000-000000000021');
select lives_ok($$ select public.claim_handle('solver9', 'in', '{math}') $$, 'solver profile');
reset role;
select tests.login('c0000000-0000-0000-0000-000000000022');
select lives_ok($$ select public.claim_handle('solver9b', 'in', '{math}') $$, 'second solver profile');
reset role;

-- Round A: clock says solving (window open), phase says gauntlet.
insert into public.rounds (title, kind, phase, setting_closes_at, solve_starts_at, solve_ends_at, auto_phase)
values ('Bug bash A', 'rated', 'gauntlet',
        now() - interval '2 days', now() - interval '1 hour', now() + interval '1 day', true)
returning id as round_a \gset
insert into public.problems (round_id, setter_id, title, field_tag, statement, answer_format, answer_kind, letter, points)
values (:round_a, 'c0000000-0000-0000-0000-000000000001', 'Problem A', 'math',
        'A statement long enough to pass validation checks.', 'integer', 'integer', 'A', 500)
returning id as problem_a \gset
insert into public.problem_secrets (problem_id, answer, reference_solution)
values (:'problem_a', '42', 'The reference solution explains everything.');
insert into public.registrations (round_id, user_id, as_solver, as_setter)
values (:round_a, 'c0000000-0000-0000-0000-000000000021', true, false),
       (:round_a, 'c0000000-0000-0000-0000-000000000022', true, false);

-- 1. Phase, not clock, releases problems/standings.
select tests.login('c0000000-0000-0000-0000-000000000021');
select throws_ok($$ select * from public.get_round_problems(:round_a) $$,
  'P0001', 'round_not_started', 'problems sealed while phase is gauntlet, clock notwithstanding');
select throws_ok($$ select * from public.get_standings(:round_a) $$,
  'P0001', 'round_not_started', 'standings sealed while phase is gauntlet');
reset role;
select tests.login('c0000000-0000-0000-0000-000000000001');
select is((select count(*)::int from public.get_round_problems(:round_a)), 1,
  'admin preview still sees problems in any phase');

-- 4. Auto-phase: gauntlet -> solving inside the window, problems ready.
select is((public.admin_apply_auto_phase(:round_a) ->> 'phase'), 'solving',
  'derived_phase moves gauntlet to solving when due and ready');
reset role;
select tests.login('c0000000-0000-0000-0000-000000000021');
select is((select count(*)::int from public.get_round_problems(:round_a)), 1,
  'solver sees problems once phase is solving');

-- 2. submit_answer serialises per (round, user) and honours prior accepts.
select ok(position('pg_advisory_xact_lock' in
    pg_get_functiondef('public.submit_answer(uuid, text)'::regprocedure)) > 0,
  'submit_answer takes an advisory xact lock');
select is(public.submit_answer(:'problem_a', '41'), 'wrong', 'wrong answer judged');
select throws_ok($$ select public.submit_answer(:'problem_a', '42') $$,
  'P0001', 'too_many_submissions', 'rate limit applies inside the lock');
reset role;
update public.submissions set submitted_at = now() - interval '1 minute'
 where round_id = :round_a;
insert into public.submissions (round_id, problem_id, user_id, answer, verdict, submitted_at)
values (:round_a, :'problem_a', 'c0000000-0000-0000-0000-000000000021', '42', 'accepted',
        now() - interval '1 minute');
select tests.login('c0000000-0000-0000-0000-000000000021');
select throws_ok($$ select public.submit_answer(:'problem_a', '42') $$,
  'P0001', 'already_accepted', 'second accept rejected');
reset role;

-- 3. Clone: letters travel only with their secrets.
select tests.login('c0000000-0000-0000-0000-000000000001');
select lives_ok($$ select public.admin_clone_round(:round_a, 'Bug bash clone bare', 7, false) $$,
  'clone without secrets');
select is((select count(*)::int from public.problems p
            join public.rounds r on r.id = p.round_id
           where r.title = 'Bug bash clone bare' and p.letter is not null), 0,
  'clone without secrets is unlettered');
select lives_ok($$ select public.admin_clone_round(:round_a, 'Bug bash clone sealed', 7, true) $$,
  'clone with secrets');
select is((select count(*)::int from public.problems p
            join public.rounds r on r.id = p.round_id
           where r.title = 'Bug bash clone sealed' and p.letter = 'A'), 1,
  'clone with secrets keeps its letter');
reset role;

-- 3b. Solving gate: lettered but unsealed cannot open solving.
insert into public.rounds (title, kind, phase, setting_closes_at, solve_starts_at, solve_ends_at, auto_phase)
values ('Bug bash B', 'rated', 'gauntlet',
        now() - interval '2 days', now() - interval '1 hour', now() + interval '1 day', true)
returning id as round_b \gset
insert into public.problems (round_id, setter_id, title, field_tag, statement, answer_format, answer_kind, letter, points)
values (:round_b, 'c0000000-0000-0000-0000-000000000001', 'Problem B', 'math',
        'A statement long enough to pass validation checks.', 'integer', 'integer', 'A', 500)
returning id as problem_b \gset
select tests.login('c0000000-0000-0000-0000-000000000001');
select throws_ok($$ select public.admin_set_phase(:round_b, 'solving') $$,
  'P0001', 'problems_not_ready', 'manual solving blocked without a sealed answer');
select is((public.admin_apply_auto_phase(:round_b) ->> 'changed'), 'false',
  'auto-phase will not open solving without a sealed answer');
reset role;

-- 4b. No resurrection / pre-finish from derived_phase.
insert into public.rounds (title, kind, phase, setting_closes_at, solve_starts_at, solve_ends_at,
                           registration_opens_at, results_publishes_at, auto_phase)
values ('Bug bash finished', 'rated', 'finished',
        now() - interval '3 days', now() - interval '1 hour', now() + interval '1 day',
        now() - interval '2 days', now() + interval '2 days', true)
returning id as round_fin \gset
insert into public.rounds (title, kind, phase, setting_closes_at, solve_starts_at, solve_ends_at,
                           registration_opens_at, results_publishes_at, auto_phase)
values ('Bug bash draft', 'rated', 'draft',
        now() - interval '3 days', now() - interval '2 days', now() - interval '1 day',
        now() - interval '4 days', now() - interval '1 hour', true)
returning id as round_draft \gset
select tests.login('c0000000-0000-0000-0000-000000000001');
select is((public.admin_apply_auto_phase(:round_fin) ->> 'phase'), 'finished',
  'finished round is not resurrected into its solve window');
select is((public.admin_apply_auto_phase(:round_draft) ->> 'changed'), 'false',
  'draft round is not pre-finished or late-opened by the schedule');
reset role;

-- 5. Upsolve: published editorial + phase solving/finished, not the date.
insert into public.rounds (title, kind, phase, setting_closes_at, solve_starts_at, solve_ends_at,
                           editorial_publishes_at)
values ('Bug bash upsolve', 'rated', 'finished',
        now() - interval '3 days', now() - interval '2 days', now() - interval '1 day',
        now() - interval '1 hour')
returning id as round_up \gset
insert into public.problems (round_id, setter_id, title, field_tag, statement, answer_format, answer_kind, letter, points)
values (:round_up, 'c0000000-0000-0000-0000-000000000001', 'Problem U', 'math',
        'A statement long enough to pass validation checks.', 'integer', 'integer', 'A', 500)
returning id as problem_u \gset
insert into public.problem_secrets (problem_id, answer, reference_solution)
values (:'problem_u', '7', 'The reference solution explains everything.');
insert into public.registrations (round_id, user_id, as_solver, as_setter)
values (:round_up, 'c0000000-0000-0000-0000-000000000021', true, false),
       (:round_up, 'c0000000-0000-0000-0000-000000000022', true, false);
select tests.login('c0000000-0000-0000-0000-000000000021');
select throws_ok($$ select public.submit_answer(:'problem_u', '7') $$,
  'P0001', 'round_over', 'editorial date alone does not open upsolve');
reset role;
insert into public.editorials (round_id, problem_id, title, body, status, published_at)
values (:round_up, null, 'Editorial', 'Intro body that is long enough.', 'published', now());
select tests.login('c0000000-0000-0000-0000-000000000021');
select is(public.submit_answer(:'problem_u', '7'), 'upsolve_accepted',
  'published editorial opens upsolve in a finished round');
reset role;
update public.rounds set phase = 'gauntlet' where id = :round_up;
select tests.login('c0000000-0000-0000-0000-000000000022');
select throws_ok($$ select public.submit_answer(:'problem_u', '7') $$,
  'P0001', 'round_over', 'upsolve closes if the phase is pulled back from solving/finished');
reset role;

select * from finish();
rollback;
