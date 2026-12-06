-- Run this once in Supabase: Dashboard > SQL Editor > New query > paste > Run.
-- It creates the two tables the site uses and locks them down with row-level security.

-- 1) Lesson progress: one row per user per lesson.
create table if not exists public.progress (
  user_id      uuid not null references auth.users (id) on delete cascade,
  lesson_id    text not null,
  score        int  not null default 0,
  total        int  not null default 0,
  xp           int  not null default 0,
  completed_at timestamptz,
  updated_at   timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

alter table public.progress enable row level security;

drop policy if exists "Users read own progress" on public.progress;
create policy "Users read own progress" on public.progress
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Users insert own progress" on public.progress;
create policy "Users insert own progress" on public.progress
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "Users update own progress" on public.progress;
create policy "Users update own progress" on public.progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- 2) Newsletter subscribers. Visitors can add their email but nobody can read
--    the list from the website. You see it in Table Editor and can export a CSV.
create table if not exists public.subscribers (
  id         bigint generated always as identity primary key,
  email      text not null unique check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and length(email) <= 254),
  source     text check (length(source) <= 60),
  created_at timestamptz not null default now()
);

alter table public.subscribers enable row level security;

drop policy if exists "Anyone can subscribe" on public.subscribers;
create policy "Anyone can subscribe" on public.subscribers
  for insert to anon, authenticated with check (true);
