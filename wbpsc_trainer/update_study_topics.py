#!/usr/bin/env python3
"""
WBPSC Exam Topics & Study Material Auto-Updater.
Uses ONLY Python 3 standard library.
Fetches latest WBPSC exam notifications, syllabus/pattern updates, and trending exam topics
and writes study_updates.js + ca_archive/WBPSC_Exam_Topics_Updates.md.
"""

import datetime
import html
import json
import os
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UPDATES_JS_PATH = os.path.join(BASE_DIR, "study_updates.js")
ARCHIVE_DIR = os.path.join(BASE_DIR, "ca_archive")
MD_PATH = os.path.join(ARCHIVE_DIR, "WBPSC_Exam_Topics_Updates.md")

TOPIC_FEEDS = [
    ("WBPSC Exams & Notifications", "https://news.google.com/rss/search?q=WBPSC+Clerkship+OR+Miscellaneous+OR+WBCS+OR+%22Food+SI%22+when:7d&hl=en-IN&gl=IN&ceid=IN:en"),
    ("WB Schemes & Governance", "https://news.google.com/rss/search?q=%22West+Bengal%22+scheme+OR+policy+OR+bill+when:7d&hl=en-IN&gl=IN&ceid=IN:en"),
    ("Polity, Economy & Science", "https://news.google.com/rss/search?q=India+RBI+OR+ISRO+OR+Supreme+Court+OR+Constitution+when:7d&hl=en-IN&gl=IN&ceid=IN:en"),
]


def load_existing():
    if not os.path.exists(UPDATES_JS_PATH):
        return []
    with open(UPDATES_JS_PATH, "r", encoding="utf-8") as f:
        text = f.read()
    m = re.search(r"window\.WBPSC_STUDY_UPDATES\s*=\s*(\[.*\])\s*;?\s*$", text, re.DOTALL)
    if not m:
        return []
    try:
        return json.loads(m.group(1))
    except json.JSONDecodeError:
        return []


def clean_text(raw):
    text = html.unescape(raw or "")
    text = re.sub(r"<[^>]+>", " ", text)
    return re.sub(r"\s+", " ", text).strip()


def fetch_topic_items(topic_group, url, limit=4):
    items = []
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (WBPSC-Study-Updater)"})
    with urllib.request.urlopen(req, timeout=15) as resp:
        xml_data = resp.read()
    root = ET.fromstring(xml_data)
    for item in root.findall(".//item")[:limit]:
        title = clean_text(item.findtext("title"))
        title_clean = re.sub(r"\s+-\s+[^-]+$", "", title).strip()
        desc = clean_text(item.findtext("description"))
        pub_raw = item.findtext("pubDate")
        date_str = datetime.date.today().isoformat()
        if pub_raw:
            try:
                date_str = parsedate_to_datetime(pub_raw).date().isoformat()
            except Exception:
                pass
        if not title_clean:
            continue
        items.append({
            "id": f"SU-{date_str}-{abs(hash(title_clean)) % 100000}",
            "date": date_str,
            "topicGroup": topic_group,
            "title": title_clean,
            "summary": desc if desc and desc != title_clean else title_clean,
        })
    return items


def save_outputs(entries):
    header = (
        "// Auto-Updated WBPSC Exam Topics & Study Material Alerts\n"
        "// Updated daily by update_study_topics.py\n\n"
    )
    with open(UPDATES_JS_PATH, "w", encoding="utf-8") as f:
        f.write(f"{header}window.WBPSC_STUDY_UPDATES = {json.dumps(entries, ensure_ascii=False, indent=2)};\n")

    os.makedirs(ARCHIVE_DIR, exist_ok=True)
    lines = ["# WBPSC Exam Topics & Study Material Updates\n"]
    for it in entries[:60]:
        lines.append(f"## [{it['date']}] ({it['topicGroup']}) {it['title']}")
        lines.append(f"\n{it['summary']}\n\n---\n")
    with open(MD_PATH, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))


def main():
    existing = load_existing()
    seen = {re.sub(r"\W+", "", (e.get("title") or "").lower()) for e in existing}
    added = []

    for group, url in TOPIC_FEEDS:
        try:
            for item in fetch_topic_items(group, url, limit=3):
                key = re.sub(r"\W+", "", item["title"].lower())
                if key and key not in seen:
                    seen.add(key)
                    added.append(item)
        except Exception as exc:
            print(f"[WARN] Could not fetch {group}: {exc}", file=sys.stderr)

    merged = sorted(added + existing, key=lambda x: x.get("date", ""), reverse=True)[:80]
    save_outputs(merged)
    print(f"Updated study_updates.js: +{len(added)} new exam topic updates (total {len(merged)}).")


if __name__ == "__main__":
    main()
