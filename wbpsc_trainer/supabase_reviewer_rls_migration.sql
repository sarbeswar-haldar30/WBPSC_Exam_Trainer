-- WBPSC Exam Trainer — Phase 5.1 Additive Reviewer Authorization & RLS Migration
-- Safe to run AFTER supabase_verification_migration.sql.
-- Does NOT weaken existing RLS or grant write access to arbitrary authenticated students.

create table if not exists public.authorized_reviewers (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'reviewer' check (role in ('reviewer', 'admin')),
  note text default '',
  added_at timestamptz not null default now()
);

alter table public.authorized_reviewers enable row level security;

-- Each signed-in user may check ONLY their own authorization row.
drop policy if exists "Read own reviewer status" on public.authorized_reviewers;
create policy "Read own reviewer status"
  on public.authorized_reviewers for select
  using (auth.uid() = user_id);

-- Helper: true ONLY when auth.uid() is explicitly listed in public.authorized_reviewers.
create or replace function public.is_authorized_reviewer()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.authorized_reviewers ar
    where ar.user_id = auth.uid()
  );
$$;

-- Authorized reviewers can insert/update verification rows (public users CANNOT).
drop policy if exists "Authorized reviewer insert verifications" on public.question_verifications;
create policy "Authorized reviewer insert verifications"
  on public.question_verifications for insert
  with check (public.is_authorized_reviewer());

drop policy if exists "Authorized reviewer update verifications" on public.question_verifications;
create policy "Authorized reviewer update verifications"
  on public.question_verifications for update
  using (public.is_authorized_reviewer())
  with check (public.is_authorized_reviewer());

-- Authorized reviewers can append immutable audit rows (no UPDATE or DELETE policy for anyone).
drop policy if exists "Authorized reviewer insert revisions" on public.question_revisions;
create policy "Authorized reviewer insert revisions"
  on public.question_revisions for insert
  with check (public.is_authorized_reviewer());

-- To authorize a reviewer, run manually in Supabase SQL Editor:
-- insert into public.authorized_reviewers (user_id, role, note)
-- values ('<USER_UUID_FROM_AUTH_USERS>', 'admin', 'Project owner');
