#!/usr/bin/env python3
"""
Portable Daily Current Affairs Updater for WBPSC Exam Trainer.
Uses ONLY Python 3 standard library — works on macOS, Windows, and Linux with zero pip installs.
Fetches today's West Bengal, National, International, and Sports news via public RSS,
updates current_affairs.js, and saves monthly Markdown docs in ca_archive/.
"""

import datetime
import html
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CA_JS_PATH = os.path.join(BASE_DIR, "current_affairs.js")
ARCHIVE_DIR = os.path.join(BASE_DIR, "ca_archive")


def make_gnews_search_url(query, hl="en-IN", gl="IN", ceid="IN:en"):
    encoded_q = urllib.parse.quote(query, safe="")
    return f"https://news.google.com/rss/search?q={encoded_q}&hl={hl}&gl={gl}&ceid={ceid}"


RSS_FEEDS = [
    ("West Bengal", make_gnews_search_url("West Bengal government OR Kolkata when:2d", "en-IN", "IN", "IN:en"), False),
    ("National", make_gnews_search_url("India RBI OR ISRO OR Cabinet OR Supreme Court when:2d", "en-IN", "IN", "IN:en"), False),
    ("International", "https://news.google.com/rss/headlines/section/TOPIC/WORLD?hl=en-IN&gl=IN&ceid=IN:en", False),
    ("Awards & Sports", make_gnews_search_url("India sports OR award OR champion when:2d", "en-IN", "IN", "IN:en"), False),
    ("West Bengal (BN)", make_gnews_search_url("পশ্চিমবঙ্গ সরকার OR কলকাতা when:2d", "bn", "IN", "IN:bn"), True),
    ("National (BN)", make_gnews_search_url("ভারত সরকার OR ISRO OR RBI when:2d", "bn", "IN", "IN:bn"), True),
]


def load_existing_ca():
    if not os.path.exists(CA_JS_PATH):
        return []
    with open(CA_JS_PATH, "r", encoding="utf-8") as f:
        text = f.read()
    m = re.search(r"window\.WBPSC_CA\s*=\s*(\[.*\])\s*;?\s*$", text, re.DOTALL)
    if not m:
        return []
    try:
        return json.loads(m.group(1))
    except json.JSONDecodeError:
        return []


def clean_text(raw):
    text = html.unescape(raw or "")
    text = re.sub(r"<[^>]+>", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def fetch_rss_items(category, url, limit=4, is_bengali=False):
    items = []
    # Normalize category label (e.g. "West Bengal (BN)" -> "West Bengal")
    clean_cat = re.sub(r"\s*\(BN\)\s*$", "", category).strip()
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (WBPSC-Trainer)"})
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            xml_data = resp.read()
        root = ET.fromstring(xml_data)
    except urllib.error.HTTPError as exc:
        raise RuntimeError(f"HTTP {exc.code} fetching {category}: {exc.reason}")
    except ET.ParseError as exc:
        raise RuntimeError(f"Invalid XML from {category}: {exc}")
    for item in root.findall(".//item")[:limit]:
        title = clean_text(item.findtext("title"))
        # Strip trailing " - Source Name" from Google News titles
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
        summary_val = desc if desc and desc != title_clean else title_clean
        items.append({
            "id": f"CA-{date_str}-{abs(hash(title_clean)) % 100000}",
            "date": date_str,
            "category": clean_cat,
            "title": title_clean,
            "title_bn": title_clean if is_bengali else "",
            "summary": summary_val,
            "summary_bn": summary_val if is_bengali else "",
            "examTip": f"Auto-fetched daily update ({clean_cat}).",
            "mcq": None,
        })
    return items


def save_ca_js(entries):
    header = (
        "// 6-Month+ Daily Current Affairs Database (Bilingual: EN + বাংলা)\n"
        "// Auto-updated by update_daily_ca.py or via the in-app '+ Add Daily CA' button.\n\n"
    )
    payload = json.dumps(entries, ensure_ascii=False, indent=2)
    with open(CA_JS_PATH, "w", encoding="utf-8") as f:
        f.write(f"{header}window.WBPSC_CA = {payload};\n")


def export_monthly_markdown(entries):
    os.makedirs(ARCHIVE_DIR, exist_ok=True)
    by_month = {}
    for e in entries:
        month = (e.get("date") or "unknown")[:7]
        by_month.setdefault(month, []).append(e)

    for month, items in by_month.items():
        items_sorted = sorted(items, key=lambda x: x.get("date", ""), reverse=True)
        lines = [f"# WBPSC Current Affairs Digest — {month}\n"]
        for it in items_sorted:
            lines.append(f"## [{it['date']}] ({it['category']}) {it['title']}")
            if it.get("title_bn"):
                lines.append(f"**বাংলা:** {it['title_bn']}")
            lines.append(f"\n{it['summary']}")
            if it.get("summary_bn"):
                lines.append(f"\n*{it['summary_bn']}*")
            if it.get("examTip"):
                lines.append(f"\n- **Exam Tip:** {it['examTip']}")
            lines.append("\n---\n")
        out_path = os.path.join(ARCHIVE_DIR, f"{month}.md")
        with open(out_path, "w", encoding="utf-8") as f:
            f.write("\n".join(lines))


def main():
    existing = load_existing_ca()
    seen_titles = {re.sub(r"\W+", "", (e.get("title") or "").lower()) for e in existing}
    added = []

    for category, url, is_bn in RSS_FEEDS:
        try:
            fetched = fetch_rss_items(category, url, limit=3, is_bengali=is_bn)
            for item in fetched:
                key = re.sub(r"\W+", "", item["title"].lower())
                if key and key not in seen_titles:
                    seen_titles.add(key)
                    added.append(item)
        except Exception as exc:
            print(f"[WARN] Could not fetch {category}: {exc}", file=sys.stderr)

    merged = sorted(added + existing, key=lambda x: x.get("date", ""), reverse=True)
    save_ca_js(merged)
    export_monthly_markdown(merged)
    print(f"Updated current_affairs.js: +{len(added)} new items (total {len(merged)} items).")
    print(f"Exported monthly Markdown digests to {ARCHIVE_DIR}")


if __name__ == "__main__":
    main()
