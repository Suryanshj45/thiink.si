-- Fix checker assignment ignoring the checker opt-in.
--
-- In a round_zero round the registration UI labels as_solver as "Checker"
-- (site/src/app/round/RoundView.tsx); in rated rounds it is "Solver".
-- admin_assign_checkers previously picked from every registrant, so people
-- who registered as setters only (as_solver = false) could be assigned
-- human checks they never agreed to do. This replaces the function with an
-- identical signature, security definer setting and search_path, adding
-- only the as_solver filter. The no-self-check rule is preserved.
-- Existing grants are unaffected by create or replace.

-- Fills each survivor up to p_per_problem checkers, picking the least-loaded
-- registrants who opted in as checkers (as_solver; the "Checker" role in a
-- round_zero round, "Solver" in a rated round), never the problem's setter.
-- Setter-only registrants (as_solver = false) are never assigned checks.
create or replace function public.admin_assign_checkers(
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
             and g.as_solver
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
