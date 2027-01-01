-- pgTAP for migration 0006 (setter console phase 1). Run after 0001-0006
-- against a disposable database; everything rolls back.
begin;
create extension if not exists pgtap with schema extensions;
select plan(18);

create schema tests;
grant usage on schema tests to anon, authenticated;
create function tests.login(p uuid) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claims', json_build_object('sub', p, 'role', 'authenticated')::text, true);
  perform set_config('role', 'authenticated', true);
end;
$$;

insert into auth.users (id, email) values
  ('b0000000-0000-0000-0000-000000000001', 'admin6@test.dev'),
  ('b0000000-0000-0000-0000-000000000021', 'solver6@test.dev');

select tests.login('b0000000-0000-0000-0000-000000000001');
select lives_ok($$ select public.claim_handle('admin6', 'in', '{math}') $$, 'admin profile');
reset role;
update public.profiles set is_admin = true where handle = 'admin6';

select tests.login('b0000000-0000-0000-0000-000000000021');
select lives_ok($$ select public.claim_handle('solver6', 'in', '{math}') $$, 'solver profile');
reset role;

-- Round with a past solve window, one lettered problem, sealed answer.
insert into public.rounds (title, kind, phase, ai_allowed, setting_closes_at, solve_starts_at, solve_ends_at)
values ('Console test round', 'rated', 'finished', true,
        now() - interval '3 days', now() - interval '2 days', now() - interval '1 day')
returning id \gset
insert into public.problems (round_id, setter_id, title, field_tag, statement, answer_format, answer_kind, gauntlet, letter, points)
values (:id, 'b0000000-0000-0000-0000-000000000001', 'Test problem A', 'math',
        'A statement long enough to pass validation checks.', 'integer', 'integer', 'survivor', 'A', 500)
returning id as problem_id \gset
insert into public.problem_secrets (problem_id, answer, reference_solution)
values (:'problem_id', '42', 'The reference solution explains everything.');
insert into public.registrations (round_id, user_id, as_solver, as_setter)
values (:id, 'b0000000-0000-0000-0000-000000000021', true, false);

select tests.login('b0000000-0000-0000-0000-000000000001');
select is((select auto_phase from public.rounds where id = :id), false,
  'auto_phase defaults off (Round 1 behaviour preserved)');
select lives_ok($$ select public.admin_update_schedule(:id,
  null, now() - interval '4 days', now() - interval '2 days', null, null, now(), now() + interval '1 day', false) $$,
  'admin can set schedule');
select throws_ok($$ select public.admin_update_schedule(:id,
  null, now(), now() - interval '1 day', null, null, null, null, false) $$,
  'P0001', 'schedule_order_invalid', 'out-of-order schedule rejected');
select lives_ok($$ select public.admin_upsert_editorial(:id, null, 'Editorial', 'Intro body that is long enough.', 'published', null) $$,
  'admin publishes editorial');
select lives_ok($$ select public.admin_upsert_announcement(:id, null, 'clarification', 'all', 'Clarification A', 'Body', true, 'published', null, :'problem_id') $$,
  'admin publishes clarification');
select lives_ok($$ select public.admin_set_grade(:id, 'b0000000-0000-0000-0000-000000000021', 'defence', 800, 1000, 'strong') $$,
  'admin sets defence grade');
select throws_ok($$ select public.admin_set_grade(:id, 'b0000000-0000-0000-0000-000000000021', 'defence', 1200, 1000, '') $$,
  'P0001', 'score_invalid', 'over-max grade rejected');
select is((select count(*)::int from public.admin_list_participants(:id)), 1, 'participants list');
select ok((public.admin_round_preflight(:id) -> 'checks') is not null, 'preflight returns checks');
select ok(position('42' in public.admin_round_preflight(:id)::text) = 0, 'preflight never leaks the secret');
select lives_ok($$ select public.admin_clone_round(:id, 'Console test clone', 7, false) $$, 'clone without secrets');
select is((select count(*)::int from public.problem_secrets s
            join public.problems p on p.id = s.problem_id
            join public.rounds r on r.id = p.round_id
           where r.title = 'Console test clone'), 0, 'clone excluded secrets by default');
select ok((select count(*) from public.audit_log where round_id = :id) >= 3, 'audit rows written');
reset role;

-- Solver: editorial visible after solve end, upsolve accepted and flagged,
-- standings unaffected, grading/audit not readable.
select tests.login('b0000000-0000-0000-0000-000000000021');
select is((select count(*)::int from public.get_editorials(:id)), 1, 'solver sees published editorial');
select is(public.submit_answer(:'problem_id', '42'), 'upsolve_accepted', 'upsolve verdict flagged');
select is((select count(*)::int from public.get_standings(:id)), 0, 'upsolve excluded from standings');
select throws_ok($$ select public.admin_set_grade(:id, 'b0000000-0000-0000-0000-000000000021', 'manual', 1, 1000, '') $$,
  'P0001', 'not_authorised', 'non-admin cannot grade');
reset role;

select * from finish();
rollback;
