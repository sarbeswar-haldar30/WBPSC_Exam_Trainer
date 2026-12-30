-- One-time: create content tables (no data). Fits SQL Editor (~3KB).
-- With GitHub Actions secrets set, daily_web_crawler.py upserts all rows — no manual seed file.

create table if not exists public.exam_patterns (
  id text primary key,
  name text not null,
  name_bn text default '',
  qual text default '',
  qual_bn text default '',
  stages jsonb default '[]'::jsonb,
  focus text default '',
  focus_bn text default '',
  modules jsonb default '[]'::jsonb,
  default_date text default '',
  sort_order integer default 0,
  updated_at timestamptz default now()
);
alter table public.exam_patterns enable row level security;
drop policy if exists "Public read exam_patterns" on public.exam_patterns;
create policy "Public read exam_patterns" on public.exam_patterns for select using (true);

create table if not exists public.study_chapters (
  id text primary key,
  title text not null,
  title_bn text default '',
  exam_tag text default '',
  sections jsonb default '[]'::jsonb,
  sort_order integer default 0,
  updated_at timestamptz default now()
);
alter table public.study_chapters enable row level security;
drop policy if exists "Public read study_chapters" on public.study_chapters;
create policy "Public read study_chapters" on public.study_chapters for select using (true);

create table if not exists public.questions (
  id text primary key,
  subject text not null,
  q text not null,
  q_bn text default '',
  options jsonb not null,
  options_bn jsonb default 'null'::jsonb,
  ans integer not null,
  exp text default '',
  exp_bn text default '',
  source_type text default 'bank',
  exam_key text default ''
);
alter table public.questions enable row level security;
drop policy if exists "Public read questions" on public.questions;
create policy "Public read questions" on public.questions for select using (true);

create table if not exists public.flashcards (
  id text primary key,
  deck text not null,
  front text not null,
  front_bn text default '',
  back text not null,
  back_bn text default ''
);
alter table public.flashcards enable row level security;
drop policy if exists "Public read flashcards" on public.flashcards;
create policy "Public read flashcards" on public.flashcards for select using (true);

create table if not exists public.current_affairs (
  id text primary key,
  date text not null,
  category text not null,
  title text not null,
  title_bn text default '',
  summary text default '',
  summary_bn text default '',
  exam_tip text default '',
  mcq jsonb default 'null'::jsonb
);
alter table public.current_affairs enable row level security;
drop policy if exists "Public read current_affairs" on public.current_affairs;
create policy "Public read current_affairs" on public.current_affairs for select using (true);

create table if not exists public.study_updates (
  id text primary key,
  date text not null,
  topic_group text not null,
  title text not null,
  summary text default ''
);
alter table public.study_updates enable row level security;
drop policy if exists "Public read study_updates" on public.study_updates;
create policy "Public read study_updates" on public.study_updates for select using (true);

create table if not exists public.study_documents (
  id text primary key,
  title text not null,
  topic_group text default '',
  chapter_id text default '',
  md_path text not null,
  bytes integer default 0,
  sort_order integer default 0,
  updated_at timestamptz default now()
);
alter table public.study_documents enable row level security;
drop policy if exists "Public read study_documents" on public.study_documents;
create policy "Public read study_documents" on public.study_documents for select using (true);