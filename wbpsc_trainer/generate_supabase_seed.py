#!/usr/bin/env python3
"""
Reads all local WBPSC trainer JS data files via Node.js (zero parsing fragility)
and emits a complete, idempotent Supabase Postgres schema + seed SQL file:
  wbpsc_trainer/supabase_schema_and_seed.sql
"""

import json
import os
import re
import subprocess

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
OUT_SQL = os.path.join(BASE_DIR, "supabase_schema_and_seed.sql")
MANIFEST_JS = os.path.join(BASE_DIR, "study_md_manifest.js")


def load_study_md_manifest():
    if not os.path.isfile(MANIFEST_JS):
        return []
    with open(MANIFEST_JS, encoding="utf-8") as f:
        text = f.read()
    m = re.search(r"window\.WBPSC_STUDY_MD\s*=\s*(\{.*\})\s*;", text, re.S)
    if not m:
        return []
    try:
        payload = json.loads(m.group(1))
    except json.JSONDecodeError:
        return []
    return payload.get("documents") or []

NODE_DUMP = r"""
global.window = {};
require('./data.js');
require('./pyq_data.js');
require('./solved_papers_data.js');
require('./study_data.js');
require('./study_updates.js');
require('./current_affairs.js');
process.stdout.write(JSON.stringify(global.window));
"""


def sql_str(val):
    if val is None:
        return "NULL"
    s = str(val).replace("'", "''")
    return f"'{s}'"


def sql_json(val):
    s = json.dumps(val, ensure_ascii=False).replace("'", "''")
    return f"'{s}'::jsonb"


def main():
    res = subprocess.run(
        ["node", "-e", NODE_DUMP],
        cwd=BASE_DIR,
        capture_output=True,
        text=True,
        check=True,
    )
    data = json.loads(res.stdout)

    lines = [
        "-- =============================================================================",
        "-- WBPSC Exam Trainer — Complete Supabase Schema & Seed Data",
        "-- WARNING: This file is ~4MB — too large for Supabase SQL Editor.",
        "-- Use: python3 wbpsc_trainer/push_supabase_seed.py --only all",
        "-- Or run only: wbpsc_trainer/supabase_sql/01_study_documents_only.sql in SQL Editor.",
        "-- =============================================================================",
        "",
        "-- 1. Exam Patterns Table",
        """create table if not exists public.exam_patterns (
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
);""",
        "alter table public.exam_patterns enable row level security;",
        "drop policy if exists \"Public read exam_patterns\" on public.exam_patterns;",
        "create policy \"Public read exam_patterns\" on public.exam_patterns for select using (true);",
        "",
        "-- 2. Study Chapters Table",
        """create table if not exists public.study_chapters (
  id text primary key,
  title text not null,
  title_bn text default '',
  exam_tag text default '',
  sections jsonb default '[]'::jsonb,
  sort_order integer default 0,
  updated_at timestamptz default now()
);""",
        "alter table public.study_chapters enable row level security;",
        "drop policy if exists \"Public read study_chapters\" on public.study_chapters;",
        "create policy \"Public read study_chapters\" on public.study_chapters for select using (true);",
        "",
        "-- 3. Questions & PYQs Table",
        """create table if not exists public.questions (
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
);""",
        "alter table public.questions enable row level security;",
        "drop policy if exists \"Public read questions\" on public.questions;",
        "create policy \"Public read questions\" on public.questions for select using (true);",
        "",
        "-- 4. Flashcards Table",
        """create table if not exists public.flashcards (
  id text primary key,
  deck text not null,
  front text not null,
  front_bn text default '',
  back text not null,
  back_bn text default ''
);""",
        "alter table public.flashcards enable row level security;",
        "drop policy if exists \"Public read flashcards\" on public.flashcards;",
        "create policy \"Public read flashcards\" on public.flashcards for select using (true);",
        "",
        "-- 5. Current Affairs Table",
        """create table if not exists public.current_affairs (
  id text primary key,
  date text not null,
  category text not null,
  title text not null,
  title_bn text default '',
  summary text default '',
  summary_bn text default '',
  exam_tip text default '',
  mcq jsonb default 'null'::jsonb
);""",
        "alter table public.current_affairs enable row level security;",
        "drop policy if exists \"Public read current_affairs\" on public.current_affairs;",
        "create policy \"Public read current_affairs\" on public.current_affairs for select using (true);",
        "",
        "-- 6. Exam Topics & Study Updates Table",
        """create table if not exists public.study_updates (
  id text primary key,
  date text not null,
  topic_group text not null,
  title text not null,
  summary text default ''
);""",
        "alter table public.study_updates enable row level security;",
        "drop policy if exists \"Public read study_updates\" on public.study_updates;",
        "create policy \"Public read study_updates\" on public.study_updates for select using (true);",
        "",
        "-- 7. Study markdown index (body text lives in repo .md files, not in DB)",
        """create table if not exists public.study_documents (
  id text primary key,
  title text not null,
  topic_group text default '',
  chapter_id text default '',
  md_path text not null,
  bytes integer default 0,
  sort_order integer default 0,
  updated_at timestamptz default now()
);""",
        "alter table public.study_documents enable row level security;",
        "drop policy if exists \"Public read study_documents\" on public.study_documents;",
        "create policy \"Public read study_documents\" on public.study_documents for select using (true);",
        "",
        "-- =============================================================================",
        "-- SEED DATA",
        "-- =============================================================================",
        "",
    ]

    default_dates = {"clerkship": "2026-12-26", "misc": "", "wbcs": "", "foodsi": "", "ido": ""}
    exams = data["WBPSC_STUDY"]["exams"]
    for i, ex in enumerate(exams):
        lines.append(
            "insert into public.exam_patterns (id, name, name_bn, qual, qual_bn, stages, focus, focus_bn, modules, default_date, sort_order) values ("
            f"{sql_str(ex['id'])}, {sql_str(ex['name'])}, {sql_str(ex.get('name_bn', ''))}, "
            f"{sql_str(ex.get('qual', ''))}, {sql_str(ex.get('qual_bn', ''))}, "
            f"{sql_json(ex.get('stages', []))}, {sql_str(ex.get('focus', ''))}, "
            f"{sql_str(ex.get('focus_bn', ''))}, {sql_json(ex.get('modules', []))}, "
            f"{sql_str(default_dates.get(ex['id'], ''))}, {i}"
            ") on conflict (id) do update set name=excluded.name, name_bn=excluded.name_bn, qual=excluded.qual, qual_bn=excluded.qual_bn, stages=excluded.stages, focus=excluded.focus, focus_bn=excluded.focus_bn, modules=excluded.modules, default_date=excluded.default_date, sort_order=excluded.sort_order, updated_at=now();"
        )

    lines.append("")
    chapters = data["WBPSC_STUDY"]["chapters"]
    for i, ch in enumerate(chapters):
        lines.append(
            "insert into public.study_chapters (id, title, title_bn, exam_tag, sections, sort_order) values ("
            f"{sql_str(ch['id'])}, {sql_str(ch['title'])}, {sql_str(ch.get('title_bn', ''))}, "
            f"{sql_str(ch.get('examTag', ''))}, {sql_json(ch.get('sections', []))}, {i}"
            ") on conflict (id) do update set title=excluded.title, title_bn=excluded.title_bn, exam_tag=excluded.exam_tag, sections=excluded.sections, sort_order=excluded.sort_order, updated_at=now();"
        )

    lines.append("")
    for q in data["WBPSC_DATA"]["questions"]:
        lines.append(
            "insert into public.questions (id, subject, q, q_bn, options, options_bn, ans, exp, exp_bn, source_type, exam_key) values ("
            f"{sql_str(q['id'])}, {sql_str(q['subject'])}, {sql_str(q['q'])}, {sql_str(q.get('q_bn', ''))}, "
            f"{sql_json(q['options'])}, {sql_json(q.get('options_bn'))}, {int(q['ans'])}, "
            f"{sql_str(q.get('exp', ''))}, {sql_str(q.get('exp_bn', ''))}, 'bank', ''"
            ") on conflict (id) do update set subject=excluded.subject, q=excluded.q, q_bn=excluded.q_bn, options=excluded.options, options_bn=excluded.options_bn, ans=excluded.ans, exp=excluded.exp, exp_bn=excluded.exp_bn;"
        )

    for exam_key, qlist in data["WBPSC_PYQS"].items():
        for q in qlist:
            lines.append(
                "insert into public.questions (id, subject, q, q_bn, options, options_bn, ans, exp, exp_bn, source_type, exam_key) values ("
                f"{sql_str(q['id'])}, {sql_str(q['subject'])}, {sql_str(q['q'])}, {sql_str(q.get('q_bn', ''))}, "
                f"{sql_json(q['options'])}, {sql_json(q.get('options_bn'))}, {int(q['ans'])}, "
                f"{sql_str(q.get('exp', ''))}, {sql_str(q.get('exp_bn', ''))}, 'pyq', {sql_str(exam_key)}"
                ") on conflict (id) do update set subject=excluded.subject, q=excluded.q, q_bn=excluded.q_bn, options=excluded.options, options_bn=excluded.options_bn, ans=excluded.ans, exp=excluded.exp, exp_bn=excluded.exp_bn, source_type='pyq', exam_key=excluded.exam_key;"
            )

    solved = (data.get("WBPSC_SOLVED_PAPERS") or {}).get("questions") or {}
    for exam_key, qlist in solved.items():
        for q in qlist:
            lines.append(
                "insert into public.questions (id, subject, q, q_bn, options, options_bn, ans, exp, exp_bn, source_type, exam_key) values ("
                f"{sql_str(q['id'])}, {sql_str(q['subject'])}, {sql_str(q['q'])}, {sql_str(q.get('q_bn', ''))}, "
                f"{sql_json(q['options'])}, {sql_json(q.get('options_bn'))}, {int(q['ans'])}, "
                f"{sql_str(q.get('exp', ''))}, {sql_str(q.get('exp_bn', ''))}, 'solved', {sql_str(exam_key)}"
                ") on conflict (id) do update set subject=excluded.subject, q=excluded.q, q_bn=excluded.q_bn, options=excluded.options, options_bn=excluded.options_bn, ans=excluded.ans, exp=excluded.exp, exp_bn=excluded.exp_bn, source_type='solved', exam_key=excluded.exam_key;"
            )

    lines.append("")
    for fc in data["WBPSC_DATA"]["flashcards"]:
        lines.append(
            "insert into public.flashcards (id, deck, front, front_bn, back, back_bn) values ("
            f"{sql_str(fc['id'])}, {sql_str(fc['deck'])}, {sql_str(fc['front'])}, {sql_str(fc.get('front_bn', ''))}, "
            f"{sql_str(fc['back'])}, {sql_str(fc.get('back_bn', ''))}"
            ") on conflict (id) do update set deck=excluded.deck, front=excluded.front, front_bn=excluded.front_bn, back=excluded.back, back_bn=excluded.back_bn;"
        )

    lines.append("")
    for ca in data["WBPSC_CA"]:
        lines.append(
            "insert into public.current_affairs (id, date, category, title, title_bn, summary, summary_bn, exam_tip, mcq) values ("
            f"{sql_str(ca['id'])}, {sql_str(ca['date'])}, {sql_str(ca['category'])}, "
            f"{sql_str(ca['title'])}, {sql_str(ca.get('title_bn', ''))}, "
            f"{sql_str(ca.get('summary', ''))}, {sql_str(ca.get('summary_bn', ''))}, "
            f"{sql_str(ca.get('examTip', ''))}, {sql_json(ca.get('mcq'))}"
            ") on conflict (id) do update set date=excluded.date, category=excluded.category, title=excluded.title, title_bn=excluded.title_bn, summary=excluded.summary, summary_bn=excluded.summary_bn, exam_tip=excluded.exam_tip, mcq=excluded.mcq;"
        )

    lines.append("")
    for su in data["WBPSC_STUDY_UPDATES"]:
        lines.append(
            "insert into public.study_updates (id, date, topic_group, title, summary) values ("
            f"{sql_str(su['id'])}, {sql_str(su['date'])}, {sql_str(su['topicGroup'])}, "
            f"{sql_str(su['title'])}, {sql_str(su.get('summary', ''))}"
            ") on conflict (id) do update set date=excluded.date, topic_group=excluded.topic_group, title=excluded.title, summary=excluded.summary;"
        )

    md_docs = load_study_md_manifest()
    lines.append("")
    for i, doc in enumerate(md_docs):
        lines.append(
            "insert into public.study_documents (id, title, topic_group, chapter_id, md_path, bytes, sort_order) values ("
            f"{sql_str(doc['id'])}, {sql_str(doc.get('title', ''))}, {sql_str(doc.get('topic_group', ''))}, "
            f"{sql_str(doc.get('chapter_id', ''))}, {sql_str(doc.get('path', ''))}, {int(doc.get('bytes') or 0)}, {i}"
            ") on conflict (id) do update set title=excluded.title, topic_group=excluded.topic_group, chapter_id=excluded.chapter_id, md_path=excluded.md_path, bytes=excluded.bytes, sort_order=excluded.sort_order, updated_at=now();"
        )

    with open(OUT_SQL, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")

    print(
        f"Generated {OUT_SQL}:\n"
        f"  exam_patterns:  {len(exams)}\n"
        f"  study_chapters: {len(chapters)}\n"
        f"  questions:      {len(data['WBPSC_DATA']['questions']) + sum(len(v) for v in data['WBPSC_PYQS'].values()) + sum(len(v) for v in solved.values())}\n"
        f"  flashcards:     {len(data['WBPSC_DATA']['flashcards'])}\n"
        f"  current_affairs:{len(data['WBPSC_CA'])}\n"
        f"  study_updates:  {len(data['WBPSC_STUDY_UPDATES'])}\n"
        f"  study_documents:{len(md_docs)} (metadata only)"
    )


if __name__ == "__main__":
    main()
