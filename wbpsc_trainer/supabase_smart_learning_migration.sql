-- WBPSC Exam Trainer — Phase 6: Smart Learning & Personalised Revision Schema
-- Safe additive migration. Does NOT modify existing tables, questions, or RLS policies.

create table if not exists public.smart_learning_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  attempts jsonb not null default '[]'::jsonb,
  srs_schedule jsonb not null default '{}'::jsonb,
  preferences jsonb not null default '{"dailyMins":60}'::jsonb,
  daily_plan jsonb,
  updated_at timestamptz not null default now()
);

alter table public.smart_learning_state enable row level security;

drop policy if exists "Users read own smart learning" on public.smart_learning_state;
create policy "Users read own smart learning"
  on public.smart_learning_state for select
  using (auth.uid() = user_id);

drop policy if exists "Users insert own smart learning" on public.smart_learning_state;
create policy "Users insert own smart learning"
  on public.smart_learning_state for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users update own smart learning" on public.smart_learning_state;
create policy "Users update own smart learning"
  on public.smart_learning_state for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
