-- Run once in Supabase: Dashboard → SQL Editor → New query → paste → Run.
-- One row per user holding their whole progress (XP, lessons, flashcards, high scores) as JSON.
create table if not exists public.progress (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;

-- Each user can only see and change their own row.
drop policy if exists "own progress: select" on public.progress;
create policy "own progress: select" on public.progress for select using (auth.uid() = user_id);
drop policy if exists "own progress: insert" on public.progress;
create policy "own progress: insert" on public.progress for insert with check (auth.uid() = user_id);
drop policy if exists "own progress: update" on public.progress;
create policy "own progress: update" on public.progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Needed when "Grant API access to new tables automatically" is off; harmless otherwise.
grant select, insert, update on public.progress to authenticated;

-- "Delete my account" button (added in Phase 2). Safe to run again.
-- Deletes the calling user; their progress row goes with it (on delete cascade).
create or replace function public.delete_my_account() returns void
language sql security definer set search_path = '' as $$
  delete from auth.users where id = auth.uid();
$$;
revoke execute on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- ============ Phase 4: weekly leaderboard and leagues. Safe to run again. ============
-- One row per user. Only rows with public = true are visible to others (opt-in in the profile).
create table if not exists public.profiles (
  user_id      uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '' check (char_length(display_name) <= 60),
  -- only Google profile photos, so nobody can make every visitor load an image from their own server
  avatar_url   text check (avatar_url is null or avatar_url like 'https://lh3.googleusercontent.com/%'),
  public       boolean not null default false,
  week_xp      integer not null default 0 check (week_xp between 0 and 20000),
  week_start   date,                                -- Monday of the week week_xp belongs to
  league       smallint not null default 0 check (league between 0 and 5), -- 0 Bronze … 5 Diamond
  last_result  smallint not null default 0,         -- +1 promoted, -1 relegated last week
  updated_at   timestamptz not null default now()
);
alter table public.profiles enable row level security;

drop policy if exists "profiles: read public or own" on public.profiles;
create policy "profiles: read public or own" on public.profiles for select using (public or auth.uid() = user_id);
drop policy if exists "profiles: insert own" on public.profiles;
create policy "profiles: insert own" on public.profiles for insert with check (auth.uid() = user_id);
drop policy if exists "profiles: update own" on public.profiles;
create policy "profiles: update own" on public.profiles for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- league and last_result are changed only by rotate_leagues() below, never by the app
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to anon, authenticated;
grant insert (user_id, display_name, avatar_url, public, week_xp, week_start, updated_at) on public.profiles to authenticated;
grant update (user_id, display_name, avatar_url, public, week_xp, week_start, updated_at) on public.profiles to authenticated;
create index if not exists profiles_board on public.profiles (week_start, league, week_xp desc) where public;

-- End of the week: per league, the top 20 % (at least the winner) move up;
-- in leagues with 5+ players the bottom 20 % move down. Only public players with XP that week count.
create or replace function public.rotate_leagues() returns void
language sql security definer set search_path = '' as $$
  update public.profiles set last_result = 0 where last_result <> 0;
  with ranked as (
    select user_id, league,
           row_number() over (partition by league order by week_xp desc, updated_at) as rn,
           count(*)     over (partition by league) as n
    from public.profiles
    where public and week_xp > 0 and week_start = date_trunc('week', now())::date
  ), moves as (
    select user_id,
           case when rn <= greatest(1, floor(n * 0.2)) and league < 5 then 1
                when n >= 5 and rn > n - floor(n * 0.2) and league > 0 then -1
                else 0 end as d
    from ranked
  )
  update public.profiles p set league = p.league + m.d, last_result = m.d
  from moves m where p.user_id = m.user_id and m.d <> 0;
$$;
revoke execute on function public.rotate_leagues() from public, anon, authenticated;

-- Run it every Sunday 21:55 UTC (= 22:55 / 23:55 German time, before the new week starts there).
create extension if not exists pg_cron;
select cron.schedule('packetcraft-leagues', '55 21 * * 0', 'select public.rotate_leagues()');
