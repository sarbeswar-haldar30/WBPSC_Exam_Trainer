#!/usr/bin/env python3
"""
Push trainer data to Supabase via REST API (batched upserts).

The generated supabase_schema_and_seed.sql is ~4MB — too large for the Supabase SQL Editor.
Use this script instead (same env vars as daily_web_crawler).

  export SUPABASE_URL="https://xxxx.supabase.co"
  export SUPABASE_SECRET_KEY="sb_secret_..."

  # Only the new markdown index (after running 01_study_documents_only.sql once, or if table exists):
  python3 wbpsc_trainer/push_supabase_seed.py --only study_documents

  # Full bank + patterns + chapters + flashcards + CA + study updates:
  python3 wbpsc_trainer/push_supabase_seed.py --only all
"""

from __future__ import annotations

import argparse
import datetime
import os
import sys

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

from daily_web_crawler import (  # noqa: E402
    CA_JS,
    STUDY_UPDATES_JS,
    load_all_repo_questions,
    load_all_repo_study_data,
    load_js_json,
    supabase_upsert,
)
from generate_supabase_seed import load_study_md_manifest  # noqa: E402


def study_document_rows():
    rows = []
    for i, doc in enumerate(load_study_md_manifest()):
        rows.append(
            {
                "id": doc["id"],
                "title": doc.get("title", ""),
                "topic_group": doc.get("topic_group", ""),
                "chapter_id": doc.get("chapter_id", ""),
                "md_path": doc.get("path", ""),
                "bytes": int(doc.get("bytes") or 0),
                "sort_order": i,
            }
        )
    return rows


def push_all(sb_url: str, sb_secret: str) -> None:
    ca_entries = load_js_json(CA_JS, "WBPSC_CA", [])
    ca_rows = [
        {
            "id": e["id"],
            "date": e.get("date", datetime.date.today().isoformat()),
            "category": e.get("category", "National"),
            "title": e.get("title", ""),
            "title_bn": e.get("title_bn", ""),
            "summary": e.get("summary", ""),
            "summary_bn": e.get("summary_bn", ""),
            "exam_tip": e.get("examTip", ""),
            "mcq": e.get("mcq"),
        }
        for e in ca_entries
        if e.get("id") and e.get("title")
    ]

    su_entries = load_js_json(STUDY_UPDATES_JS, "WBPSC_STUDY_UPDATES", [])
    su_rows = [
        {
            "id": e["id"],
            "date": e.get("date", datetime.date.today().isoformat()),
            "topic_group": e.get("topicGroup", "WBPSC Updates"),
            "title": e.get("title", ""),
            "summary": e.get("summary", ""),
        }
        for e in su_entries
        if e.get("id") and e.get("title")
    ]

    q_rows = load_all_repo_questions()
    study_bundle = load_all_repo_study_data()
    md_rows = study_document_rows()

    print(
        f"Upserting: questions={len(q_rows)}, exam_patterns={len(study_bundle['exams'])}, "
        f"study_chapters={len(study_bundle['chapters'])}, flashcards={len(study_bundle['flashcards'])}, "
        f"current_affairs={len(ca_rows)}, study_updates={len(su_rows)}, study_documents={len(md_rows)}"
    )

    n_q = supabase_upsert(sb_url, sb_secret, "questions", q_rows, batch_size=100)
    n_ex = supabase_upsert(sb_url, sb_secret, "exam_patterns", study_bundle["exams"], batch_size=50)
    n_ch = supabase_upsert(sb_url, sb_secret, "study_chapters", study_bundle["chapters"], batch_size=25)
    n_fc = supabase_upsert(sb_url, sb_secret, "flashcards", study_bundle["flashcards"], batch_size=100)
    n_ca = supabase_upsert(sb_url, sb_secret, "current_affairs", ca_rows, batch_size=80)
    n_su = supabase_upsert(sb_url, sb_secret, "study_updates", su_rows, batch_size=80)
    n_md = supabase_upsert(sb_url, sb_secret, "study_documents", md_rows, batch_size=50)

    print(
        f"Done. rows touched: questions={n_q}, patterns={n_ex}, chapters={n_ch}, "
        f"flashcards={n_fc}, ca={n_ca}, updates={n_su}, documents={n_md}"
    )


def main() -> None:
    parser = argparse.ArgumentParser(description="Batch-upsert WBPSC trainer data to Supabase")
    parser.add_argument(
        "--only",
        choices=["study_documents", "all"],
        default="study_documents",
        help="study_documents (small) or all tables (default: study_documents)",
    )
    args = parser.parse_args()

    sb_url = os.environ.get("SUPABASE_URL", "").strip()
    sb_secret = os.environ.get("SUPABASE_SECRET_KEY", "").strip()
    if not sb_url or not sb_secret:
        print("Set SUPABASE_URL and SUPABASE_SECRET_KEY (Secret key from Dashboard → API).", file=sys.stderr)
        sys.exit(1)

    if args.only == "study_documents":
        rows = study_document_rows()
        if not rows:
            print("No documents in study_md_manifest.js — run build_study_md_manifest.py first.", file=sys.stderr)
            sys.exit(1)
        n = supabase_upsert(sb_url, sb_secret, "study_documents", rows, batch_size=50)
        print(f"Upserted study_documents: {n} rows")
        return

    push_all(sb_url, sb_secret)


if __name__ == "__main__":
    main()