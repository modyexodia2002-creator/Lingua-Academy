-- =====================================================================
-- Lingua Academy: Supabase setup
-- شغّل الملف ده كله مرة واحدة: Supabase -> SQL Editor -> New query -> Run
-- =====================================================================

-- ---------- 1) الجداول ----------
create table if not exists public.profiles (
  id                 uuid primary key references auth.users(id) on delete cascade,
  username           text not null,
  points             int  not null default 0 check (points >= 0),
  game_points        int  not null default 0 check (game_points >= 0),
  tests              int  not null default 0 check (tests >= 0),
  lessons            text[] not null default '{}',
  passed_exams       text[] not null default '{}',
  exam_best          jsonb  not null default '{}'::jsonb,
  last_gift_date     date,
  game_points_day    date,
  game_points_today  int  not null default 0,
  created_at         timestamptz not null default now()
);
create unique index if not exists profiles_username_key on public.profiles (lower(username));

create table if not exists public.exam_attempts (
  user_id     uuid not null references auth.users(id) on delete cascade,
  attempt_id  uuid not null,
  created_at  timestamptz not null default now(),
  primary key (user_id, attempt_id)
);

-- ---------- 2) الحماية (RLS) ----------
-- المستخدم يقرأ بروفايله بس، ومفيش أي كتابة مباشرة من المتصفح.
-- كل التعديلات بتم عن طريق الدوال تحت (security definer).
alter table public.profiles      enable row level security;
alter table public.exam_attempts enable row level security;

revoke all on public.profiles      from anon, authenticated;
revoke all on public.exam_attempts from anon, authenticated;
grant select on public.profiles to authenticated;

drop policy if exists "read own profile" on public.profiles;
create policy "read own profile" on public.profiles
  for select to authenticated using (auth.uid() = id);

-- ---------- 3) إنشاء البروفايل تلقائيًا عند التسجيل ----------
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  uname text;
begin
  uname := trim(left(translate(coalesce(new.raw_user_meta_data->>'username', ''), '<>&"''\', ''), 20));
  if char_length(uname) < 3 then
    uname := 'learner' || substr(replace(new.id::text, '-', ''), 1, 6);
  end if;
  if exists (select 1 from public.profiles where lower(username) = lower(uname)) then
    uname := left(uname, 14) || '-' || substr(replace(new.id::text, '-', ''), 1, 5);
  end if;
  insert into public.profiles (id, username) values (new.id, uname);
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- 4) الدوال (النقاط بتتحسب هنا مش في المتصفح) ----------
create or replace function public.get_my_profile()
returns jsonb language sql security definer set search_path = public as $$
  select (to_jsonb(p) - 'game_points_day' - 'game_points_today')
         || jsonb_build_object('server_today', current_date)
  from public.profiles p
  where p.id = auth.uid();
$$;

create or replace function public.submit_exam(p_attempt uuid, p_exam_id text, p_score int, p_total int)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  uid     uuid := auth.uid();
  prof    public.profiles;
  prev    int;
  reward  int := 0;
  passed  boolean;
  dup     boolean := false;
begin
  if uid is null then raise exception 'not_authenticated'; end if;
  if p_exam_id !~ '^[a-z]{2}-[0-5]-[0-4]$' then raise exception 'bad_exam_id'; end if;
  if p_total < 1 or p_total > 100 or p_score < 0 or p_score > p_total then
    raise exception 'bad_score';
  end if;
  if (select count(*) from public.exam_attempts
       where user_id = uid and created_at > now() - interval '1 minute') >= 20 then
    raise exception 'too_many_attempts';
  end if;

  begin
    insert into public.exam_attempts (user_id, attempt_id) values (uid, p_attempt);
  exception when unique_violation then
    dup := true;   -- نفس المحاولة اتبعتت قبل كده (إعادة إرسال): مفيش نقاط تانية
  end;

  if not dup then
    select * into prof from public.profiles where id = uid for update;
    prev   := coalesce((prof.exam_best ->> p_exam_id)::int, 0);
    reward := greatest(0, p_score - prev);
    passed := (p_score * 100) >= (80 * p_total);

    update public.profiles set
      tests        = tests + 1,
      points       = points + reward,
      exam_best    = case when reward > 0
                          then exam_best || jsonb_build_object(p_exam_id, p_score)
                          else exam_best end,
      passed_exams = case when passed and not (p_exam_id = any(passed_exams))
                          then array_append(passed_exams, p_exam_id) else passed_exams end,
      lessons      = case when passed and not (p_exam_id = any(lessons))
                          then array_append(lessons, p_exam_id) else lessons end
    where id = uid;
  end if;

  return jsonb_build_object('reward', reward, 'profile', public.get_my_profile());
end $$;

create or replace function public.claim_daily_gift()
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  n   int;
begin
  if uid is null then raise exception 'not_authenticated'; end if;
  update public.profiles
     set points = points + 5, last_gift_date = current_date
   where id = uid and last_gift_date is distinct from current_date;
  get diagnostics n = row_count;
  return jsonb_build_object('reward', case when n > 0 then 5 else 0 end,
                            'profile', public.get_my_profile());
end $$;

create or replace function public.add_game_points(p_points int)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  uid      uuid := auth.uid();
  today    int;
  allowed  int;
begin
  if uid is null then raise exception 'not_authenticated'; end if;
  if p_points < 0 or p_points > 100 then raise exception 'bad_points'; end if;

  select case when game_points_day = current_date then game_points_today else 0 end
    into today from public.profiles where id = uid for update;
  allowed := least(p_points, greatest(0, 600 - today));   -- حد أقصى 600 نقطة ألعاب في اليوم

  update public.profiles
     set game_points = game_points + allowed,
         game_points_today = today + allowed,
         game_points_day = current_date
   where id = uid;
  return jsonb_build_object('reward', allowed, 'profile', public.get_my_profile());
end $$;

create or replace function public.reset_my_progress()
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not_authenticated'; end if;
  update public.profiles
     set points = 0, game_points = 0, tests = 0,
         lessons = '{}', passed_exams = '{}', exam_best = '{}'::jsonb
   where id = auth.uid();
  return jsonb_build_object('profile', public.get_my_profile());
end $$;

-- ---------- 5) الصلاحيات ----------
revoke execute on function public.get_my_profile()                          from public, anon;
revoke execute on function public.submit_exam(uuid, text, int, int)         from public, anon;
revoke execute on function public.claim_daily_gift()                        from public, anon;
revoke execute on function public.add_game_points(int)                      from public, anon;
revoke execute on function public.reset_my_progress()                       from public, anon;
grant  execute on function public.get_my_profile()                          to authenticated;
grant  execute on function public.submit_exam(uuid, text, int, int)         to authenticated;
grant  execute on function public.claim_daily_gift()                        to authenticated;
grant  execute on function public.add_game_points(int)                      to authenticated;
grant  execute on function public.reset_my_progress()                       to authenticated;

-- ---------- 6) حذف الحساب (مطلوب لأي موقع بيجمع بيانات مستخدمين) ----------
create or replace function public.delete_my_account()
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not_authenticated'; end if;
  delete from auth.users where id = auth.uid();   -- بيمسح البروفايل والمحاولات تلقائيًا (cascade)
end $$;
revoke execute on function public.delete_my_account() from public, anon;
grant  execute on function public.delete_my_account() to authenticated;
