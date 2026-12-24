-- WBPSC Exam Trainer — Phase 5: Question Verification & Audit Trail Schema
-- Safe to run in Supabase SQL Editor. Preserves all existing tables and data.

create table if not exists public.question_verifications (
  question_id text primary key,
  status text not null default 'needs_review'
    check (status in (
      'needs_review',
      'verified',
      'incorrect_answer',
      'incorrect_explanation',
      'incorrect_translation',
      'needs_revision',
      'rejected'
    )),
  reviewer text,
  reviewed_at timestamptz,
  notes text default '',
  answer_verified boolean default false,
  explanation_verified boolean default false,
  translation_q_status text default 'needs_review',
  translation_opts_status text default 'needs_review',
  translation_exp_status text default 'needs_review',
  updated_at timestamptz not null default now()
);

create table if not exists public.question_revisions (
  id uuid primary key default gen_random_uuid(),
  question_id text not null,
  field_changed text not null,
  previous_value jsonb,
  new_value jsonb,
  reviewer text not null,
  reason text default '',
  created_at timestamptz not null default now()
);

alter table public.question_verifications enable row level security;
alter table public.question_revisions enable row level security;

-- Public read access for transparent quality metrics; restrict writes to service_role or authenticated reviewers.
drop policy if exists "Public read question_verifications" on public.question_verifications;
create policy "Public read question_verifications"
  on public.question_verifications for select using (true);

drop policy if exists "Public read question_revisions" on public.question_revisions;
create policy "Public read question_revisions"
  on public.question_revisions for select using (true);
