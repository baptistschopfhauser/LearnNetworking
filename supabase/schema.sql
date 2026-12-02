-- Run once in Supabase: Dashboard → SQL Editor → New query → paste → Run.
-- One row per user holding their whole progress (XP, lessons, flashcards, high scores) as JSON.
create table if not exists public.progress (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;

-- Each user can only see and change their own row.
create policy "own progress: select" on public.progress for select using (auth.uid() = user_id);
create policy "own progress: insert" on public.progress for insert with check (auth.uid() = user_id);
create policy "own progress: update" on public.progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Needed when "Grant API access to new tables automatically" is off; harmless otherwise.
grant select, insert, update on public.progress to authenticated;
