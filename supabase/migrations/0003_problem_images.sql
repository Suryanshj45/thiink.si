-- thiink.si contest platform: optional image on a problem statement.
--
-- Design (v1, us-set rounds):
--   * The image file lives in a PRIVATE Supabase Storage bucket, `problem-images`.
--     The problem row stores only the object path (`image_path`), never a public URL.
--   * Browsers render the image through a short-lived signed URL. Creating one needs
--     SELECT on storage.objects, which the policies below grant only to: the setter
--     who uploaded it (their own folder), admins, an assigned checker who has started,
--     and anyone once the problem is lettered and its round's solve window has opened
--     (or the round is finished). Before that, the image is not discoverable: the
--     bucket is private, paths are unguessable UUIDs, and no RPC returns the path to
--     solvers/checkers outside those windows.
--   * Uploads go straight from the setter's browser to their own folder
--     (`<user-id>/<uuid>.<ext>`); submit_problem only accepts a path inside the
--     caller's folder, so a setter cannot attach someone else's image.
--   * Alt text is required with an image (accessibility). Setters are told to describe
--     the image without giving away the answer; a fully descriptive alt text would
--     hand a text model the same information, so keep it brief.

alter table public.problems
  add column image_path text
    check (image_path is null or image_path ~ '^[0-9a-f-]{36}/[A-Za-z0-9._-]{1,120}\.(png|jpg|jpeg|webp|gif)$'),
  add column image_alt text
    check (image_alt is null or char_length(btrim(image_alt)) between 3 and 500),
  add constraint problems_image_alt_required check ((image_path is null) = (image_alt is null));

-- ============================================================================
-- Storage bucket + policies
-- ============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'problem-images', 'problem-images', false, 5242880,
  array['image/png', 'image/jpeg', 'image/webp', 'image/gif']
)
on conflict (id) do update
  set public = false,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Setters upload into, and manage, only their own folder. Admins manage everything.
create policy "setters upload problem images" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'problem-images'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy "setters update their problem images" on storage.objects
  for update to authenticated
  using (
    bucket_id = 'problem-images'
    and ((storage.foldername(name))[1] = (select auth.uid())::text or public.is_admin())
  )
  with check (
    bucket_id = 'problem-images'
    and ((storage.foldername(name))[1] = (select auth.uid())::text or public.is_admin())
  );

create policy "setters delete their problem images" on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'problem-images'
    and ((storage.foldername(name))[1] = (select auth.uid())::text or public.is_admin())
  );

-- Reading (which is what lets a browser mint a signed URL) is phase-aware.
create policy "problem images readable when released" on storage.objects
  for select to anon, authenticated
  using (
    bucket_id = 'problem-images'
    and (
      (storage.foldername(name))[1] = (select auth.uid())::text
      or public.is_admin()
      or exists (
        select 1
          from public.problems p
          join public.rounds r on r.id = p.round_id
         where p.image_path = storage.objects.name
           and (
             p.setter_id = (select auth.uid())
             or (
               p.letter is not null
               and r.solve_starts_at is not null
               and now() >= r.solve_starts_at
               and r.phase in ('solving', 'finished')
             )
             or exists (
               select 1 from public.checker_assignments ca
                where ca.problem_id = p.id
                  and ca.checker_id = (select auth.uid())
                  and ca.started_at is not null
             )
           )
      )
    )
  );

-- ============================================================================
-- submit_problem: accept an optional image path + alt text
-- ============================================================================

drop function public.submit_problem(bigint, text, text, text, text, text, text, numeric, text, boolean);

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
  p_original boolean,
  p_image_path text default null,
  p_image_alt text default null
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
  -- Image is optional, but path and alt text come together, and the path must be
  -- inside the caller's own upload folder.
  if (p_image_path is null) <> (p_image_alt is null) then
    raise exception 'image_invalid';
  end if;
  if p_image_path is not null and (
    p_image_path !~ ('^' || v::text || '/[A-Za-z0-9._-]{1,120}\.(png|jpg|jpeg|webp|gif)$')
    or char_length(btrim(p_image_alt)) not between 3 and 500
  ) then
    raise exception 'image_invalid';
  end if;

  perform pg_advisory_xact_lock(hashtext('submit_problem'), hashtext(v::text || ':' || p_round_id::text));
  select count(*) into n from public.problems where round_id = p_round_id and setter_id = v;
  if n >= r.max_problems_per_setter then
    raise exception 'problem_limit_reached';
  end if;

  insert into public.problems (round_id, setter_id, title, field_tag, statement, answer_format, answer_kind, image_path, image_alt)
  values (p_round_id, v, btrim(p_title), p_field_tag, btrim(p_statement), btrim(p_answer_format), p_answer_kind, p_image_path, btrim(p_image_alt))
  returning id into pid;
  insert into public.problem_secrets (problem_id, answer, tolerance, reference_solution)
  values (pid, btrim(p_answer), p_tolerance, btrim(p_reference_solution));
  return pid;
end;
$$;

-- ============================================================================
-- get_checker_problem: include the image (checker has started; still no answer)
-- ============================================================================

drop function public.get_checker_problem(uuid);

create function public.get_checker_problem(p_problem_id uuid)
returns table (
  title text, field_tag text, statement text, answer_format text,
  image_path text, image_alt text,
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
    select p.title, p.field_tag, p.statement, p.answer_format, p.image_path, p.image_alt, a.started_at,
           a.started_at + make_interval(mins => r.check_minutes), a.submitted_at
      from public.problems p
      join public.rounds r on r.id = p.round_id
     where p.id = p_problem_id;
end;
$$;

-- ============================================================================
-- get_round_problems: include the image (only reachable once solving opens,
-- or for admins previewing)
-- ============================================================================

drop function public.get_round_problems(bigint);

create function public.get_round_problems(p_round_id bigint)
returns table (
  problem_id uuid, letter text, title text, field_tag text, points integer,
  statement text, answer_format text, image_path text, image_alt text,
  solved_count bigint, my_verdict text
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
           p.image_path, p.image_alt,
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

-- Recreated functions lose their grants; restore the 0001 pattern.
revoke execute on function
  public.submit_problem(bigint, text, text, text, text, text, text, numeric, text, boolean, text, text),
  public.get_checker_problem(uuid),
  public.get_round_problems(bigint)
from public, anon, authenticated;
grant execute on function
  public.submit_problem(bigint, text, text, text, text, text, text, numeric, text, boolean, text, text),
  public.get_checker_problem(uuid),
  public.get_round_problems(bigint)
to authenticated;
grant execute on function public.get_round_problems(bigint) to anon;
