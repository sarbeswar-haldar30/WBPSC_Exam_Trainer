#!/usr/bin/env python3
"""
Copy long-form study markdown into wbpsc_trainer/study_content/ and emit a light
manifest (study_md_manifest.js). Supabase only needs titles/paths if synced later —
body text stays in .md files served by the static app/GitHub Pages.
"""

from __future__ import annotations

import json
import os
import re
import shutil
from datetime import datetime, timezone

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
REPO_ROOT = os.path.dirname(BASE_DIR)
CONTENT_DIR = os.path.join(BASE_DIR, "study_content")
MANIFEST_JS = os.path.join(BASE_DIR, "study_md_manifest.js")
SOURCES_JSON = os.path.join(BASE_DIR, "study_content_sources.json")


def slugify(name: str) -> str:
    s = name.replace(".md", "")
    s = re.sub(r"[^\w\-]+", "_", s, flags=re.UNICODE)
    return s.strip("_").lower()[:80] or "doc"


def title_from_md(path: str) -> str:
    try:
        with open(path, encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if line.startswith("# "):
                    return line[2:].strip()
                if line and not line.startswith("---"):
                    break
    except OSError:
        pass
    base = os.path.basename(path).replace(".md", "").replace("_", " ")
    return base


def guess_chapter_id(filename: str, mapping: dict) -> str:
    for prefix, ch_id in mapping.items():
        if prefix in filename:
            return ch_id
    return ""


def should_skip(name: str, excludes: list[str]) -> bool:
    upper = name.upper()
    return not name.lower().endswith(".md") or any(x in upper for x in excludes)


def collect_sources(cfg: dict) -> list[dict]:
    entries: list[dict] = []
    global_ex = [x.upper() for x in cfg.get("exclude_name_substrings", [])]
    chapter_map = cfg.get("filename_chapter_map", {})

    for root in cfg.get("copy_roots", []):
        rel = root["dir"]
        topic = root.get("topic_group", "Study")
        local_ex = [x.upper() for x in root.get("exclude_name_substrings", global_ex)]
        src_path = os.path.join(REPO_ROOT, rel)

        if os.path.isfile(src_path) and rel.endswith(".md"):
            if should_skip(os.path.basename(src_path), local_ex):
                continue
            entries.append(
                {
                    "src": src_path,
                    "dest_subdir": "syllabus",
                    "topic_group": topic,
                    "chapter_id": root.get("chapter_id") or guess_chapter_id(os.path.basename(src_path), chapter_map),
                }
            )
            continue

        if not os.path.isdir(src_path):
            continue

        sub_slug = slugify(os.path.basename(rel))
        for fname in sorted(os.listdir(src_path)):
            if should_skip(fname, local_ex):
                continue
            entries.append(
                {
                    "src": os.path.join(src_path, fname),
                    "dest_subdir": sub_slug,
                    "topic_group": topic,
                    "chapter_id": guess_chapter_id(fname, chapter_map),
                }
            )

    return entries


def main() -> None:
    with open(SOURCES_JSON, encoding="utf-8") as f:
        cfg = json.load(f)

    if os.path.isdir(CONTENT_DIR):
        shutil.rmtree(CONTENT_DIR)
    os.makedirs(CONTENT_DIR, exist_ok=True)

    manifest_docs: list[dict] = []
    seen_ids: set[str] = set()

    for item in collect_sources(cfg):
        fname = os.path.basename(item["src"])
        dest_dir = os.path.join(CONTENT_DIR, item["dest_subdir"])
        os.makedirs(dest_dir, exist_ok=True)
        dest_path = os.path.join(dest_dir, fname)
        shutil.copy2(item["src"], dest_path)

        doc_id = slugify(f"{item['dest_subdir']}_{fname}")
        if doc_id in seen_ids:
            doc_id = f"{doc_id}_{len(seen_ids)}"
        seen_ids.add(doc_id)

        rel_path = os.path.relpath(dest_path, BASE_DIR).replace("\\", "/")
        size = os.path.getsize(dest_path)
        manifest_docs.append(
            {
                "id": doc_id,
                "title": title_from_md(dest_path),
                "topic_group": item["topic_group"],
                "chapter_id": item["chapter_id"],
                "path": rel_path,
                "bytes": size,
            }
        )

    synced = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    payload = {"synced_at": synced, "documents": manifest_docs}

    with open(MANIFEST_JS, "w", encoding="utf-8") as f:
        f.write("// Long-form study notes as markdown files. Built by build_study_md_manifest.py\n")
        f.write("// Supabase: store only id/title/path metadata — not full body text.\n\n")
        f.write("window.WBPSC_STUDY_MD = ")
        json.dump(payload, f, ensure_ascii=False, indent=2)
        f.write(";\n")

    print(
        f"Wrote {len(manifest_docs)} docs under {CONTENT_DIR}\n"
        f"Manifest: {MANIFEST_JS} ({sum(d['bytes'] for d in manifest_docs)} bytes total)"
    )


if __name__ == "__main__":
    main()