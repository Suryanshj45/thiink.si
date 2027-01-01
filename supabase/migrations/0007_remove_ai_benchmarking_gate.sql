-- 0007: remove AI benchmarking from the product (2027-01-02 decision).
-- The Arena is a training ground like Codeforces: problems are lettered
-- into a round by organizer review, not by surviving a model gauntlet.
-- This only relaxes admin_set_round_problem: an active problem can be
-- lettered. No problems, secrets, scores or round data change. The
-- gauntlet columns/tables remain for retired Round Zero history; the
-- site no longer surfaces them for rated rounds.
create or replace function public.admin_set_round_problem(p_problem_id uuid, p_letter text, p_points integer default null)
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
  if pr.status <> 'active' then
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
