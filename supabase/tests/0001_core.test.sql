begin;
create extension if not exists pgtap with schema extensions;
select plan(68);

-- ---------------------------------------------------------------------------
-- Helpers (rolled back with the transaction)
-- ---------------------------------------------------------------------------
create schema tests;
grant usage on schema tests to anon, authenticated;

create function tests.login(p uuid) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claims', json_build_object('sub', p, 'role', 'authenticated')::text, true);
  perform set_config('role', 'authenticated', true);
end;
$$;

create table tests.ids (k text primary key, v uuid not null);
grant select on tests.ids to anon, authenticated;
create function tests.id(p text) returns uuid language sql stable as $$ select v from tests.ids where k = p $$;
grant execute on function tests.id(text) to anon, authenticated;

-- admin ...01, setters ...11/12/13, setter-only ...14, solver ...21, outsider ...22
insert into auth.users (id, email) values
  ('a0000000-0000-0000-0000-000000000001', 'admin@test.dev'),
  ('a0000000-0000-0000-0000-000000000011', 's1@test.dev'),
  ('a0000000-0000-0000-0000-000000000012', 's2@test.dev'),
  ('a0000000-0000-0000-0000-000000000013', 's3@test.dev'),
  ('a0000000-0000-0000-0000-000000000014', 's4@test.dev'),
  ('a0000000-0000-0000-0000-000000000021', 'u1@test.dev'),
  ('a0000000-0000-0000-0000-000000000022', 'u2@test.dev');

-- ---------------------------------------------------------------------------
-- Accounts
-- ---------------------------------------------------------------------------
select tests.login('a0000000-0000-0000-0000-000000000001');
select lives_ok($$ select public.claim_handle('admin_x', 'in', '{math}') $$, 'claim_handle creates a profile');
reset role;

select tests.login('a0000000-0000-0000-0000-000000000011');
select public.claim_handle('setter_one', 'in', '{math,puzzle}');
reset role;
select tests.login('a0000000-0000-0000-0000-000000000012');
select public.claim_handle('setter_two');
reset role;
select tests.login('a0000000-0000-0000-0000-000000000013');
select public.claim_handle('setter_three');
reset role;
select tests.login('a0000000-0000-0000-0000-000000000014');
select public.claim_handle('setter_only');
reset role;
select tests.login('a0000000-0000-0000-0000-000000000021');
select public.claim_handle('solver_one');
reset role;

select tests.login('a0000000-0000-0000-0000-000000000022');
select throws_ok($$ select public.claim_handle('SETTER_ONE') $$, 'P0001', 'handle_taken', 'handles are unique regardless of case');
select throws_ok($$ select public.claim_handle('x!') $$, 'P0001', 'handle_invalid', 'handle format is enforced');
select public.claim_handle('outsider');
select throws_ok($$ select public.claim_handle('outsider2') $$, 'P0001', 'handle_locked', 'a claimed handle cannot change');
reset role;

update public.profiles set is_admin = true where id = 'a0000000-0000-0000-0000-000000000001';

-- ---------------------------------------------------------------------------
-- Rounds and registration
-- ---------------------------------------------------------------------------
select tests.login('a0000000-0000-0000-0000-000000000011');
select throws_ok($$ select public.admin_create_round('Sneaky round', 'rated', now() + interval '1 day') $$,
  'P0001', 'not_authorised', 'non-admins cannot create rounds');
reset role;

select tests.login('a0000000-0000-0000-0000-000000000001');
select lives_ok($$ select public.admin_create_round('Admin made', 'rated', now() + interval '2 days') $$, 'admins can create rounds');
reset role;

insert into public.rounds (id, title, kind, phase, setting_closes_at, solve_starts_at, solve_ends_at) overriding system value values
  (9001, 'Round zero test', 'round_zero', 'setting', now() + interval '1 day', null, null),
  (9002, 'Summary test', 'round_zero', 'checking', now() - interval '1 day', null, null),
  (9003, 'Rated test', 'rated', 'setting', now() + interval '1 hour', now() + interval '2 hours', now() + interval '4 hours');

select tests.login('a0000000-0000-0000-0000-000000000011');
select public.register_for_round(9001, true, true);
select public.register_for_round(9003, true, true);
reset role;
select tests.login('a0000000-0000-0000-0000-000000000012');
select public.register_for_round(9001, true, true);
reset role;
select tests.login('a0000000-0000-0000-0000-000000000013');
select public.register_for_round(9001, true, true);
reset role;
select tests.login('a0000000-0000-0000-0000-000000000014');
select public.register_for_round(9001, false, true);
reset role;
select tests.login('a0000000-0000-0000-0000-000000000021');
select public.register_for_round(9001, true, false);
select public.register_for_round(9003, true, false);
reset role;

-- ---------------------------------------------------------------------------
-- Setters
-- ---------------------------------------------------------------------------
select tests.login('a0000000-0000-0000-0000-000000000022');
select throws_ok($$ select public.submit_problem(9001, 'Nope title', 'math', 'A statement that is long enough.', 'integer', 'integer', '1', null, 'Because reasons.', true) $$,
  'P0001', 'not_registered_as_setter', 'unregistered users cannot submit problems');
reset role;

select tests.login('a0000000-0000-0000-0000-000000000011');
select lives_ok($$ select public.submit_problem(9001, 'S1 survivor', 'math', 'Survivor statement long enough here.', 'integer', 'integer', '604', null, 'Reference solution text.', true) $$,
  'setter submits problem 1');
select lives_ok($$ select public.submit_problem(9001, 'S1 near miss', 'math', 'Near miss statement long enough here.', 'exact fraction', 'fraction', '1/2', null, 'Reference solution text.', true) $$,
  'setter submits problem 2');
select lives_ok($$ select public.submit_problem(9001, 'S1 dropped', 'engineering', 'Dropped statement long enough here.', '3 significant figures', 'decimal', '64.6', 0.05, 'Reference solution text.', true) $$,
  'setter submits problem 3');
select throws_ok($$ select public.submit_problem(9001, 'S1 fourth', 'math', 'Fourth statement long enough here.', 'integer', 'integer', '4', null, 'Reference solution text.', true) $$,
  'P0001', 'problem_limit_reached', 'a 4th problem in one round is rejected');
reset role;

select tests.login('a0000000-0000-0000-0000-000000000012');
select throws_ok($$ select public.submit_problem(9001, 'Not original', 'math', 'Statement that is long enough.', 'integer', 'integer', '1', null, 'Reference solution text.', false) $$,
  'P0001', 'originality_required', 'the originality pledge is required');
select throws_ok($$ select public.submit_problem(9001, 'No tolerance', 'math', 'Statement that is long enough.', 'decimal', 'decimal', '1.5', null, 'Reference solution text.', true) $$,
  'P0001', 'answer_invalid', 'decimal answers need a tolerance');
select public.submit_problem(9001, 'S2 one', 'puzzle', 'Setter two statement long enough.', 'integer', 'integer', '7', null, 'Reference solution text.', true);
select public.submit_problem(9001, 'S2 two', 'puzzle', 'Setter two second statement long.', 'integer', 'integer', '8', null, 'Reference solution text.', true);
select throws_ok($$ select public.submit_problem(9001, 'S2 image no alt', 'puzzle', 'Setter two image statement long.', 'integer', 'integer', '9', null, 'Reference solution text.', true, 'a0000000-0000-0000-0000-000000000012/grid.png', null) $$,
  'P0001', 'image_invalid', 'an image without alt text is rejected');
select throws_ok($$ select public.submit_problem(9001, 'S2 image foreign', 'puzzle', 'Setter two image statement long.', 'integer', 'integer', '9', null, 'Reference solution text.', true, 'a0000000-0000-0000-0000-000000000011/grid.png', 'A grid of squares') $$,
  'P0001', 'image_invalid', 'an image from another setter folder is rejected');
select lives_ok($$ select public.submit_problem(9001, 'S2 image', 'puzzle', 'Setter two image statement long.', 'integer', 'integer', '9', null, 'Reference solution text.', true, 'a0000000-0000-0000-0000-000000000012/grid.png', 'A grid of squares') $$,
  'setter submits a problem with an image from their own folder');
reset role;

insert into tests.ids select title, id from public.problems where round_id = 9001;

-- ---------------------------------------------------------------------------
-- Row-level security
-- ---------------------------------------------------------------------------
set local role anon;
select set_config('request.jwt.claims', '{"role":"anon"}', true);
select throws_ok($$ select count(*) from public.problem_secrets $$, '42501', null, 'anonymous users cannot read answers');
select is_empty($$ select * from public.problems $$, 'anonymous users see no problems');
reset role;

select tests.login('a0000000-0000-0000-0000-000000000021');
select is((select count(*) from public.problem_secrets), 0::bigint, 'solvers cannot read answers');
select is_empty($$ select * from public.problems $$, 'solvers cannot read unreleased problems');
reset role;

select tests.login('a0000000-0000-0000-0000-000000000012');
select is((select count(*) from public.problem_secrets), 2::bigint, 'a setter reads only their own answers');
select is((select count(*) from public.problems where setter_id = 'a0000000-0000-0000-0000-000000000011'), 0::bigint,
  'a setter cannot see other setters'' problems');
reset role;

select tests.login('a0000000-0000-0000-0000-000000000011');
select is((select count(*) from public.problem_secrets), 3::bigint, 'setter one reads their three answers');
select throws_ok($$ insert into public.submissions (round_id, problem_id, user_id, answer, verdict)
                    values (9001, tests.id('S1 survivor'), 'a0000000-0000-0000-0000-000000000011', 'x', 'accepted') $$,
  '42501', null, 'tables cannot be written directly');
reset role;

-- ---------------------------------------------------------------------------
-- Model gauntlet
-- ---------------------------------------------------------------------------
select tests.login('a0000000-0000-0000-0000-000000000011');
select throws_ok($$ select public.admin_log_gauntlet_attempt(tests.id('S1 survivor'), 'Model A', 1, false) $$,
  'P0001', 'not_authorised', 'only admins log gauntlet tries');
reset role;

select tests.login('a0000000-0000-0000-0000-000000000001');
do $$
declare m text; t int;
begin
  foreach m in array array['Model A', 'Model B', 'Model C'] loop
    for t in 1..3 loop
      perform public.admin_log_gauntlet_attempt(tests.id('S1 survivor'), m, t, false, '41');
      perform public.admin_log_gauntlet_attempt(tests.id('S1 near miss'), m, t, (m = 'Model B' and t = 2));
    end loop;
  end loop;
  perform public.admin_log_gauntlet_attempt(tests.id('S2 one'), 'Model A', 1, false);
  perform public.admin_log_gauntlet_attempt(tests.id('S2 two'), 'Model A', 1, false);
end;
$$;
select is((select gauntlet from public.problems where id = tests.id('S1 survivor')), 'survivor', 'nine wrong tries make a survivor');
select is((select gauntlet from public.problems where id = tests.id('S1 near miss')), 'near_miss', 'exactly one correct try makes a near miss');
select is(public.admin_log_gauntlet_attempt(tests.id('S1 dropped'), 'Model A', 1, true), 'near_miss', 'one correct try so far is a near miss');
select is(public.admin_log_gauntlet_attempt(tests.id('S1 dropped'), 'Model B', 1, true), 'dropped', 'two correct tries drop the problem');

-- ---------------------------------------------------------------------------
-- Human check
-- ---------------------------------------------------------------------------
select public.admin_set_phase(9001, 'checking');
select is((select count(*) from public.admin_assign_checkers(9001) where assigned = 3)::int, 3, 'every survivor gets 3 checkers');
reset role;

select is((select count(*) from public.checker_assignments ca join public.problems p on p.id = ca.problem_id
            where p.setter_id = ca.checker_id)::int, 0, 'no one checks their own problem');
select is((select count(*) from public.checker_assignments
            where checker_id = 'a0000000-0000-0000-0000-000000000014')::int, 0,
  'setter-only registrants are never assigned checks');
select ok((select max(c) from (select count(*) c from public.checker_assignments group by checker_id) x) <= 3,
  'no checker gets more than 3 problems');

select tests.login('a0000000-0000-0000-0000-000000000012');
select throws_ok($$ select * from public.get_checker_problem(tests.id('S1 survivor')) $$,
  'P0001', 'not_started', 'the statement stays hidden until the checker starts');
select ok(public.checker_start(tests.id('S1 survivor')) is not null, 'checker_start returns a deadline');
select is((select statement from public.get_checker_problem(tests.id('S1 survivor'))), 'Survivor statement long enough here.',
  'a started checker sees the statement');
reset role;

select tests.login('a0000000-0000-0000-0000-000000000011');
select throws_ok($$ select * from public.get_checker_problem(tests.id('S1 survivor')) $$,
  'P0001', 'not_assigned', 'a setter cannot check their own problem');
reset role;

select tests.login('a0000000-0000-0000-0000-000000000013');
select public.checker_start(tests.id('S1 survivor'));
reset role;
update public.checker_assignments set started_at = now() - interval '3 hours'
 where problem_id = tests.id('S1 survivor') and checker_id = 'a0000000-0000-0000-0000-000000000013';
select tests.login('a0000000-0000-0000-0000-000000000013');
select throws_ok($$ select public.checker_submit(tests.id('S1 survivor'), '604') $$,
  'P0001', 'time_up', 'answers after 2 hours are rejected');
reset role;

select tests.login('a0000000-0000-0000-0000-000000000012');
select lives_ok($$ select public.checker_submit(tests.id('S1 survivor'), ' 604 ') $$, 'a checker submits in time');
select is((select count(*) from public.checker_assignments)::int, 0, 'checkers cannot read whether they were right');
select is((select count(*) from public.get_my_checks() where submitted_at is not null)::int, 1, 'checkers see their own checks');
reset role;
select is((select validation from public.problems where id = tests.id('S1 survivor')), 'validated',
  'a correct check validates the problem');

-- ---------------------------------------------------------------------------
-- Answer matching
-- ---------------------------------------------------------------------------
select ok(private.answers_match('integer', '1021', null, ' 1,021 '), 'integers ignore spaces and thousands separators');
select ok(not private.answers_match('integer', '42', null, '41'), 'wrong integers are rejected');
select ok(private.answers_match('fraction', '1/2', null, '2/4') and private.answers_match('fraction', '1/2', null, '0.5'),
  'equal fractions match');
select ok(not private.answers_match('fraction', '1/3', null, '0.333'), 'fractions are compared exactly');
select ok(private.answers_match('decimal', '64.6', 0.05, '64.62') and not private.answers_match('decimal', '64.6', 0.05, '64.7'),
  'decimals respect the tolerance');
select ok(private.answers_match('text', 'North East', null, '  north   east '), 'text ignores case and extra spaces');

-- ---------------------------------------------------------------------------
-- Round-zero decision
-- ---------------------------------------------------------------------------
insert into public.problems (round_id, setter_id, title, field_tag, statement, answer_format, answer_kind, gauntlet)
select 9002,
       case when g <= 2 then 'a0000000-0000-0000-0000-000000000011'::uuid
            when g <= 4 then 'a0000000-0000-0000-0000-000000000012'::uuid
            when g <= 6 then 'a0000000-0000-0000-0000-000000000013'::uuid
            else 'a0000000-0000-0000-0000-000000000011'::uuid end,
       'Sum ' || g, 'math', 'Summary fixture statement text.', 'integer', 'integer', 'survivor'
  from generate_series(1, 7) g;

update public.problems set validation = 'validated' where round_id = 9002 and title in ('Sum 1', 'Sum 3');
select tests.login('a0000000-0000-0000-0000-000000000001');
select is(public.round_zero_summary(9002)->>'decision', 'kill', '2 validated survivors means kill');
reset role;

update public.problems set validation = 'validated' where round_id = 9002 and title in ('Sum 2', 'Sum 4');
select tests.login('a0000000-0000-0000-0000-000000000001');
select is(public.round_zero_summary(9002)->>'decision', 'rerun', '4 validated survivors means rerun');
reset role;

update public.problems set validation = 'validated' where round_id = 9002 and title = 'Sum 5';
select tests.login('a0000000-0000-0000-0000-000000000001');
select is(public.round_zero_summary(9002)->>'decision', 'go', '5 validated survivors from 3 setters means go');
reset role;

update public.problems set validation = 'pending' where round_id = 9002 and title = 'Sum 5';
update public.problems set validation = 'validated' where round_id = 9002 and title = 'Sum 7';
select tests.login('a0000000-0000-0000-0000-000000000001');
select is(public.round_zero_summary(9002)->>'decision', 'rerun', '5 validated survivors from only 2 setters means rerun');
reset role;

select tests.login('a0000000-0000-0000-0000-000000000021');
select throws_ok($$ select public.round_zero_summary(9002) $$, 'P0001', 'not_authorised', 'only admins see the round-zero summary');
reset role;

-- ---------------------------------------------------------------------------
-- Solve round
-- ---------------------------------------------------------------------------
select tests.login('a0000000-0000-0000-0000-000000000011');
select public.submit_problem(9003, 'Rated A', 'math', 'Rated problem statement long enough.', 'integer', 'integer', '604', null, 'Reference solution text.', true);
reset role;
insert into tests.ids select title, id from public.problems where round_id = 9003;

select tests.login('a0000000-0000-0000-0000-000000000001');
select public.admin_log_gauntlet_attempt(tests.id('Rated A'), 'Model A', 1, false);
select public.admin_set_round_problem(tests.id('Rated A'), 'A', 500);
select public.admin_update_round(9003, 'Rated test', now() - interval '20 minutes', now() - interval '10 minutes', now() + interval '110 minutes', 3, 120);
select public.admin_set_phase(9003, 'solving');
reset role;

select tests.login('a0000000-0000-0000-0000-000000000021');
select is((select count(*) from public.get_round_problems(9003))::int, 1, 'solvers see released problems once the round starts');
select is(public.submit_answer(tests.id('Rated A'), '603'), 'wrong', 'a wrong answer is judged wrong');
reset role;
update public.submissions set submitted_at = now() - interval '1 minute' where user_id = 'a0000000-0000-0000-0000-000000000021';

select tests.login('a0000000-0000-0000-0000-000000000021');
select is(public.submit_answer(tests.id('Rated A'), '604'), 'accepted', 'the right answer is accepted');
select throws_ok($$ select public.submit_answer(tests.id('Rated A'), '604') $$, 'P0001', 'already_accepted', 'a solved problem cannot be resubmitted');
reset role;

select tests.login('a0000000-0000-0000-0000-000000000011');
select throws_ok($$ select public.submit_answer(tests.id('Rated A'), '604') $$, 'P0001', 'own_problem', 'setters cannot answer their own problem');
reset role;

select tests.login('a0000000-0000-0000-0000-000000000022');
select throws_ok($$ select public.submit_answer(tests.id('Rated A'), '604') $$, 'P0001', 'not_registered_as_solver', 'unregistered users cannot submit answers');
select throws_ok($$ select public.register_for_round(9003, true, false) $$, 'P0001', 'registration_closed', 'solver registration closes when the round starts');
reset role;

select tests.login('a0000000-0000-0000-0000-000000000021');
select public.log_fairplay_event(9003, 'paste', tests.id('Rated A'), 'pasted 3 characters');
reset role;
select is((select count(*) from public.fairplay_events where round_id = 9003)::int, 1, 'fair-play events are recorded');

select results_eq(
  $$ select handle, solved, penalty_minutes from public.get_standings(9003) $$,
  $$ values ('solver_one'::text, 1::bigint, 20::bigint) $$,
  'standings count solves and add 10 minutes per wrong try');

select tests.login('a0000000-0000-0000-0000-000000000001');
select throws_ok($$ select public.admin_update_round(9003, 'Rated test', now() - interval '20 minutes', null, null, 3, 120) $$,
  'P0001', 'solve_window_required', 'the solve window cannot be removed while solving');
select public.admin_update_round(9003, 'Rated test', now() - interval '20 minutes', now() + interval '1 hour', now() + interval '3 hours', 3, 120);
reset role;
select tests.login('a0000000-0000-0000-0000-000000000021');
select throws_ok($$ select public.submit_answer(tests.id('Rated A'), '1') $$, 'P0001', 'round_not_started', 'answers before the start are rejected');
reset role;

select tests.login('a0000000-0000-0000-0000-000000000001');
select public.admin_update_round(9003, 'Rated test', now() - interval '3 hours', now() - interval '2 hours', now() - interval '1 minute', 3, 120);
reset role;
select tests.login('a0000000-0000-0000-0000-000000000021');
select throws_ok($$ select public.submit_answer(tests.id('Rated A'), '1') $$, 'P0001', 'round_over', 'answers after the end are rejected');
reset role;

-- AI-allowed rounds (migration 0004): default off, admin can flag, overview exposes it.
select is((select ai_allowed from public.rounds where id = 9003), false, 'rounds default to classic no-AI');
select tests.login('a0000000-0000-0000-0000-000000000001');
select public.admin_update_round(9003, 'Rated test', now() - interval '3 hours', now() - interval '2 hours', now() - interval '1 minute', 3, 120, true);
reset role;
select is((select (public.get_round_overview(9003) ->> 'ai_allowed')::boolean), true, 'overview exposes ai_allowed after admin flags the round');
select is((select ai_allowed from public.list_rounds() where id = 9003), true, 'list_rounds exposes ai_allowed');

select * from finish();
rollback;
