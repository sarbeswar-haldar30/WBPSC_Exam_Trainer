#!/usr/bin/env python3
"""
WBPSC Daily Web Intelligence Crawler & Supabase Auto-Sync
Uses ONLY Python 3 standard library (zero pip installs required).

Every day, this script:
1. Searches public web/RSS feeds across 5 exam categories:
   - Upcoming exam dates, calendars, admit cards & official notifications
   - Syllabus & exam pattern updates
   - Previous Year Question (PYQ) papers, shift analyses & answer keys
   - Study materials, notes & mock test releases
   - Topic-wise high-yield updates (WB schemes, History, Geo, Polity, Science, Economy)
2. Deduplicates deterministically using SHA-256 IDs (no duplicate rows across runs).
3. Updates:
   - wbpsc_trainer/exam_intel.js
   - wbpsc_trainer/study_updates.js (merges fresh alerts so the web app shows them live)
   - wbpsc_trainer/ca_archive/WBPSC_Daily_Intel_Report.md
4. Optional AI Enrichment (if GEMINI_API_KEY env var is set):
   - Generates verified practice MCQs & concise study notes from the day's fresh findings
   - Appends them to wbpsc_trainer/daily_ai_questions.js (auto-synced to Supabase too)
5. Direct Supabase Cloud Sync (if SUPABASE_URL & SUPABASE_SECRET_KEY env vars are set):
   - Upserts current_affairs, study_updates, and daily_ai_questions directly into Supabase!
"""

import datetime
import hashlib
import html
import json
import os
import re
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ARCHIVE_DIR = os.path.join(BASE_DIR, "ca_archive")
EXAM_INTEL_JS = os.path.join(BASE_DIR, "exam_intel.js")
STUDY_UPDATES_JS = os.path.join(BASE_DIR, "study_updates.js")
CA_JS = os.path.join(BASE_DIR, "current_affairs.js")
AI_QS_JS = os.path.join(BASE_DIR, "daily_ai_questions.js")
REPORT_MD = os.path.join(ARCHIVE_DIR, "WBPSC_Daily_Intel_Report.md")

SEARCH_FEEDS = [
    (
        "exam_date",
        "Exam Dates & Notifications",
        "https://news.google.com/rss/search?q=WBPSC+(Clerkship+OR+Miscellaneous+OR+WBCS+OR+%22Food+SI%22+OR+IDO)+(notification+OR+%22exam+date%22+OR+%22admit+card%22+OR+schedule)+when:14d&hl=en-IN&gl=IN&ceid=IN:en",
    ),
    (
        "syllabus_pattern",
        "Syllabus & Exam Pattern",
        "https://news.google.com/rss/search?q=WBPSC+(syllabus+OR+%22exam+pattern%22+OR+%22marking+scheme%22+OR+cutoff)+when:30d&hl=en-IN&gl=IN&ceid=IN:en",
    ),
    (
        "pyq_paper",
        "Previous Year Papers & Answer Keys",
        "https://news.google.com/rss/search?q=WBPSC+(%22previous+year%22+OR+%22answer+key%22+OR+%22question+paper%22+OR+%22paper+analysis%22)+when:30d&hl=en-IN&gl=IN&ceid=IN:en",
    ),
    (
        "study_material",
        "Study Materials & Practice Sets",
        "https://news.google.com/rss/search?q=WBPSC+(%22study+material%22+OR+%22mock+test%22+OR+preparation+OR+notes)+when:14d&hl=en-IN&gl=IN&ceid=IN:en",
    ),
    (
        "topic_deep_dive",
        "WB Schemes & High-Yield GK",
        "https://news.google.com/rss/search?q=(%22West+Bengal%22+scheme+OR+GI+tag+OR+budget+OR+bill)+OR+(India+ISRO+OR+RBI+OR+%22Supreme+Court%22+OR+Amendment)+when:7d&hl=en-IN&gl=IN&ceid=IN:en",
    ),
]


def stable_id(prefix, key_text):
    digest = hashlib.sha256(key_text.encode("utf-8")).hexdigest()[:10].upper()
    return f"{prefix}-{digest}"


def clean_text(raw):
    text = html.unescape(raw or "")
    text = re.sub(r"<[^>]+>", " ", text)
    return re.sub(r"\s+", " ", text).strip()


def detect_exam_tag(text):
    t = text.lower()
    tags = []
    if "clerkship" in t:
        tags.append("clerkship")
    if "miscellaneous" in t or "misc " in t:
        tags.append("misc")
    if "wbcs" in t:
        tags.append("wbcs")
    if "food si" in t or "food-si" in t:
        tags.append("foodsi")
    if "ido" in t or "industrial development officer" in t:
        tags.append("ido")
    return tags or ["general"]


def load_js_json(path, var_name, default):
    if not os.path.exists(path):
        return default
    with open(path, "r", encoding="utf-8") as f:
        text = f.read()
    m = re.search(rf"window\.{re.escape(var_name)}\s*=\s*(\[.*\]|\{{.*\}})\s*;?\s*$", text, re.DOTALL)
    if not m:
        return default
    try:
        return json.loads(m.group(1))
    except json.JSONDecodeError:
        return default


def save_js_json(path, header_comment, var_name, payload):
    with open(path, "w", encoding="utf-8") as f:
        f.write(f"{header_comment}window.{var_name} = {json.dumps(payload, ensure_ascii=False, indent=2)};\n")


def fetch_feed(category, topic_label, url, limit=5):
    from rss_fetch_utils import fetch_bytes

    items = []
    xml_data = fetch_bytes(url, timeout=25)
    root = ET.fromstring(xml_data)
    for item in root.findall(".//item")[:limit]:
        raw_title = clean_text(item.findtext("title"))
        title = re.sub(r"\s+-\s+[^-]+$", "", raw_title).strip()
        if not title:
            continue
        desc = clean_text(item.findtext("description"))
        link = clean_text(item.findtext("link"))
        pub_raw = item.findtext("pubDate")
        date_str = datetime.date.today().isoformat()
        if pub_raw:
            try:
                date_str = parsedate_to_datetime(pub_raw).date().isoformat()
            except Exception:
                pass
        exams = detect_exam_tag(f"{title} {desc}")
        norm_key = re.sub(r"\W+", "", title.lower())
        item_id = stable_id("INTEL", f"{category}:{norm_key}")
        items.append({
            "id": item_id,
            "date": date_str,
            "category": category,
            "topicGroup": topic_label,
            "exams": exams,
            "title": title,
            "summary": desc if desc and desc != title else title,
            "url": link,
        })
    return items


def call_gemini_json(prompt, api_key, timeout=45):
    """Calls current Gemini Flash model with automatic fallbacks and returns parsed JSON."""
    body = json.dumps({
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"responseMimeType": "application/json", "temperature": 0.2},
    }).encode("utf-8")
    res = None
    last_err = None
    for model_id in ("gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash-lite"):
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model_id}:generateContent?key={urllib.parse.quote(api_key)}"
        req = urllib.request.Request(url, data=body, headers={"Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                res = json.loads(resp.read().decode("utf-8"))
                print(f"[AI] Using Gemini model: {model_id}")
                break
        except urllib.error.HTTPError as exc:
            err_body = exc.read().decode("utf-8", errors="ignore")[:220]
            last_err = f"{model_id} HTTP {exc.code}: {err_body}"
            if exc.code in (404, 429, 503):
                continue
            raise RuntimeError(last_err)
    if res is None:
        raise RuntimeError(last_err or "No Gemini model responded successfully")
    raw_text = res["candidates"][0]["content"]["parts"][0]["text"]
    return json.loads(raw_text)


def supabase_select(supabase_url, secret_key, query_path):
    endpoint = f"{supabase_url.rstrip('/')}/rest/v1/{query_path}"
    req = urllib.request.Request(
        endpoint,
        method="GET",
        headers={
            "apikey": secret_key,
            "Authorization": f"Bearer {secret_key}",
            "Accept": "application/json",
        },
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def supabase_patch_row(supabase_url, secret_key, table, row_id, fields):
    endpoint = f"{supabase_url.rstrip('/')}/rest/v1/{table}?id=eq.{urllib.parse.quote(str(row_id))}"
    payload = json.dumps(fields, ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(
        endpoint,
        data=payload,
        method="PATCH",
        headers={
            "apikey": secret_key,
            "Authorization": f"Bearer {secret_key}",
            "Content-Type": "application/json",
            "Prefer": "return=minimal",
        },
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        _ = resp.read()


def has_bengali_unicode(s):
    return bool(re.search(r"[\u0980-\u09FF]", str(s or "")))


def backfill_bilingual_supabase(sb_url, sb_secret, gemini_key, q_limit=25, ca_limit=15):
    """Translates & verifies missing Bengali fields in Supabase using Gemini (safe daily batch)."""
    # 1. Backfill missing Bengali on current_affairs
    try:
        missing_ca = supabase_select(
            sb_url,
            sb_secret,
            f"current_affairs?select=id,title,summary&or=(title_bn.is.null,title_bn.eq.)&limit={ca_limit}",
        )
        if missing_ca:
            prompt = (
                "Translate the following current affairs headlines and summaries into accurate, natural "
                "Unicode Bengali suitable for WBPSC exam preparation. Return a STRICT JSON array of objects "
                "with exact keys: id, title_bn, summary_bn.\n\n"
                + json.dumps(missing_ca, ensure_ascii=False)
            )
            translated = call_gemini_json(prompt, gemini_key, timeout=60)
            n = 0
            if isinstance(translated, list):
                by_id = {r["id"]: r for r in missing_ca}
                for item in translated:
                    tid = item.get("id")
                    tbn = str(item.get("title_bn", "")).strip()
                    sbn = str(item.get("summary_bn", "")).strip()
                    if tid in by_id and has_bengali_unicode(tbn):
                        supabase_patch_row(sb_url, sb_secret, "current_affairs", tid, {
                            "title_bn": tbn,
                            "summary_bn": sbn if has_bengali_unicode(sbn) else tbn,
                        })
                        n += 1
            if n:
                print(f"[BILINGUAL] Backfilled Bengali for {n} current_affairs items in Supabase.")
    except Exception as exc:
        print(f"[WARN] Bengali CA backfill skipped: {exc}", file=sys.stderr)

    # 2. Backfill missing Bengali on questions
    try:
        missing_qs = supabase_select(
            sb_url,
            sb_secret,
            f"questions?select=id,subject,q,options,ans,exp&or=(q_bn.is.null,q_bn.eq.)&limit={q_limit}",
        )
        if missing_qs:
            payload = [
                {"id": r["id"], "q": r["q"], "options": r["options"], "exp": r.get("exp", "")}
                for r in missing_qs
                if isinstance(r.get("options"), list) and len(r["options"]) == 4
            ]
            if payload:
                prompt = (
                    "Translate the following WBPSC exam MCQs into accurate, natural Unicode Bengali. "
                    "Keep proper nouns, dates, formulas, and English-grammar quote words accurate. "
                    "Return a STRICT JSON array of objects with exact keys: "
                    "id, q_bn (string), options_bn (array of exactly 4 Bengali strings), exp_bn (string).\n\n"
                    + json.dumps(payload, ensure_ascii=False)
                )
                translated = call_gemini_json(prompt, gemini_key, timeout=90)
                n = 0
                if isinstance(translated, list):
                    valid_ids = {r["id"] for r in payload}
                    for item in translated:
                        qid = item.get("id")
                        qbn = str(item.get("q_bn", "")).strip()
                        obn = item.get("options_bn")
                        ebn = str(item.get("exp_bn", "")).strip()
                        if (
                            qid in valid_ids
                            and has_bengali_unicode(qbn)
                            and isinstance(obn, list)
                            and len(obn) == 4
                        ):
                            supabase_patch_row(sb_url, sb_secret, "questions", qid, {
                                "q_bn": qbn,
                                "options_bn": [str(o).strip() for o in obn],
                                "exp_bn": ebn,
                            })
                            n += 1
                if n:
                    print(f"[BILINGUAL] Backfilled verified Bengali for {n} questions in Supabase.")
    except Exception as exc:
        print(f"[WARN] Bengali questions backfill skipped: {exc}", file=sys.stderr)


def generate_ai_mcqs(new_items, api_key):
    """Optional: Uses Gemini REST API to turn fresh exam news into practice MCQs."""
    if not api_key or not new_items:
        return []
    digest = "\n".join(
        f"- [{it['topicGroup']}] {it['title']}: {it['summary'][:200]}"
        for it in new_items[:10]
    )
    prompt = (
        "You are a bilingual WBPSC exam question setter. From the recent news items below, create 5 high-yield "
        "objective MCQs suitable for WBPSC Clerkship, Miscellaneous, Food SI, IDO, or WBCS Prelims. "
        "Every question MUST include BOTH accurate English AND natural Bengali translations. "
        "Return STRICT JSON array of objects with exact keys: "
        "subject (one of: History, Geography, Polity, Science, WB_GK, English, Arithmetic, Current_Affairs), "
        "q (English question text), q_bn (Bengali question text), "
        "options (array of exactly 4 short English strings), options_bn (array of exactly 4 short Bengali strings), "
        "ans (integer 0-3), exp (1-sentence English explanation), exp_bn (1-sentence Bengali explanation).\n\n"
        f"Recent items:\n{digest}"
    )
    body = json.dumps({
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"responseMimeType": "application/json", "temperature": 0.2},
    }).encode("utf-8")
    res = None
    last_err = None
    for model_id in ("gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash-lite"):
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model_id}:generateContent?key={urllib.parse.quote(api_key)}"
        req = urllib.request.Request(url, data=body, headers={"Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=30) as resp:
                res = json.loads(resp.read().decode("utf-8"))
                print(f"[AI] Using Gemini model: {model_id}")
                break
        except urllib.error.HTTPError as exc:
            err_body = exc.read().decode("utf-8", errors="ignore")[:220]
            last_err = f"{model_id} HTTP {exc.code}: {err_body}"
            if exc.code in (404, 429, 503):
                continue
            raise RuntimeError(last_err)
    if res is None:
        raise RuntimeError(last_err or "No Gemini model responded successfully")
    raw_text = res["candidates"][0]["content"]["parts"][0]["text"]
    parsed = json.loads(raw_text)
    if not isinstance(parsed, list):
        return []
    today = datetime.date.today().isoformat()
    valid = []
    for i, q in enumerate(parsed):
        if (
            isinstance(q, dict)
            and q.get("q")
            and isinstance(q.get("options"), list)
            and len(q["options"]) == 4
            and isinstance(q.get("ans"), int)
            and 0 <= q["ans"] <= 3
        ):
            qid = stable_id(f"AI-{today}", q["q"])
            opts_bn = q.get("options_bn") if isinstance(q.get("options_bn"), list) and len(q["options_bn"]) == 4 else []
            valid.append({
                "id": qid,
                "subject": str(q.get("subject", "WB_GK")),
                "q": f"[Daily Update {today}] {str(q['q']).strip()}",
                "q_bn": str(q.get("q_bn", "")).strip(),
                "options": [str(o).strip() for o in q["options"]],
                "options_bn": [str(o).strip() for o in opts_bn],
                "ans": q["ans"],
                "exp": str(q.get("exp", "")).strip(),
                "exp_bn": str(q.get("exp_bn", "")).strip(),
                "source_type": "daily_ai",
                "exam_key": "daily_ca",
            })
    return valid


def load_all_repo_questions():
    """Loads full bank + PYQs from data.js & pyq_data.js using Node (no regex fragility)."""
    js_script = (
        "global.window = {}; "
        "require('./wbpsc_trainer/data.js'); "
        "require('./wbpsc_trainer/pyq_data.js'); "
        "require('./wbpsc_trainer/solved_papers_data.js'); "
        "const rows = []; "
        "for (const q of (window.WBPSC_DATA?.questions || [])) { "
        "  rows.push({ id: q.id, subject: q.subject, q: q.q, q_bn: q.q_bn || '', options: q.options || [], options_bn: q.options_bn || [], ans: q.ans, exp: q.exp || '', exp_bn: q.exp_bn || '', source_type: 'bank', exam_key: null }); "
        "} "
        "for (const [ek, list] of Object.entries(window.WBPSC_PYQS || {})) { "
        "  for (const q of list) { "
        "    rows.push({ id: q.id, subject: q.subject, q: q.q, q_bn: q.q_bn || '', options: q.options || [], options_bn: q.options_bn || [], ans: q.ans, exp: q.exp || '', exp_bn: q.exp_bn || '', source_type: 'pyq', exam_key: ek }); "
        "  } "
        "} "
        "for (const [ek, list] of Object.entries((window.WBPSC_SOLVED_PAPERS||{}).questions || {})) { "
        "  for (const q of list) { "
        "    rows.push({ id: q.id, subject: q.subject, q: q.q, q_bn: q.q_bn || '', options: q.options || [], options_bn: q.options_bn || [], ans: q.ans, exp: q.exp || '', exp_bn: q.exp_bn || '', source_type: 'solved', exam_key: ek }); "
        "  } "
        "} "
        "process.stdout.write(JSON.stringify(rows));"
    )
    repo_root = os.path.dirname(BASE_DIR)
    proc = subprocess.run(["node", "-e", js_script], cwd=repo_root, capture_output=True, text=True, timeout=30)
    if proc.returncode != 0:
        raise RuntimeError(f"node export failed: {proc.stderr[:200]}")
    return json.loads(proc.stdout)


def load_all_repo_study_data():
    """Loads exam_patterns, study_chapters & flashcards from JS files using Node."""
    js_script = (
        "global.window = {}; "
        "require('./wbpsc_trainer/study_data.js'); "
        "require('./wbpsc_trainer/data.js'); "
        "const defaultDates = { clerkship: '2026-12-26', misc: '', wbcs: '', foodsi: '', ido: '' }; "
        "const exams = (window.WBPSC_STUDY?.exams || []).map((ex, i) => ({ "
        "  id: ex.id, name: ex.name, name_bn: ex.name_bn || '', "
        "  qual: ex.qual || '', qual_bn: ex.qual_bn || '', "
        "  stages: ex.stages || [], focus: ex.focus || '', focus_bn: ex.focus_bn || '', "
        "  modules: ex.modules || [], default_date: defaultDates[ex.id] || '', sort_order: i "
        "})); "
        "const chapters = (window.WBPSC_STUDY?.chapters || []).map((ch, i) => ({ "
        "  id: ch.id, title: ch.title, title_bn: ch.title_bn || '', "
        "  exam_tag: ch.examTag || '', sections: ch.sections || [], sort_order: i "
        "})); "
        "const flashcards = (window.WBPSC_DATA?.flashcards || []).map((fc) => ({ "
        "  id: fc.id, deck: fc.deck, front: fc.front, front_bn: fc.front_bn || '', "
        "  back: fc.back, back_bn: fc.back_bn || '' "
        "})); "
        "process.stdout.write(JSON.stringify({ exams, chapters, flashcards }));"
    )
    repo_root = os.path.dirname(BASE_DIR)
    proc = subprocess.run(["node", "-e", js_script], cwd=repo_root, capture_output=True, text=True, timeout=30)
    if proc.returncode != 0:
        raise RuntimeError(f"node study export failed: {proc.stderr[:200]}")
    return json.loads(proc.stdout)


def supabase_upsert(supabase_url, secret_key, table, rows, batch_size=150):
    if not rows:
        return 0
    endpoint = f"{supabase_url.rstrip('/')}/rest/v1/{table}"
    total = 0
    for i in range(0, len(rows), batch_size):
        chunk = rows[i:i + batch_size]
        payload = json.dumps(chunk, ensure_ascii=False).encode("utf-8")
        req = urllib.request.Request(
            endpoint,
            data=payload,
            method="POST",
            headers={
                "apikey": secret_key,
                "Authorization": f"Bearer {secret_key}",
                "Content-Type": "application/json",
                "Prefer": "resolution=merge-duplicates,return=minimal",
            },
        )
        with urllib.request.urlopen(req, timeout=30) as resp:
            _ = resp.read()
        total += len(chunk)
    return total


def export_markdown_report(intel_items, ai_qs):
    os.makedirs(ARCHIVE_DIR, exist_ok=True)
    today = datetime.date.today().isoformat()
    lines = [
        "# WBPSC Daily Web Intelligence Report",
        "",
        f"*Last auto-updated: {today}*",
        "",
        "Covers upcoming exam dates, syllabus/pattern alerts, PYQs, study materials, and high-yield WB/India GK.",
        "",
        "---",
        "",
    ]
    grouped = {}
    for it in intel_items:
        grouped.setdefault(it.get("topicGroup", "General"), []).append(it)

    for group, items in grouped.items():
        lines.append(f"## {group} ({len(items)})")
        for it in items[:20]:
            ex = ", ".join(it.get("exams") or ["general"])
            link = f" — [Source]({it['url']})" if it.get("url") else ""
            lines.append(f"- **[{it['date']}]** *({ex})* **{it['title']}**{link}")
            if it.get("summary") and it["summary"] != it["title"]:
                lines.append(f"  - {it['summary'][:220]}")
        lines.append("")

    if ai_qs:
        lines.append(f"## Auto-Generated Practice MCQs ({len(ai_qs)})")
        for q in ai_qs[:15]:
            ans_l = "ABCD"[q["ans"]]
            lines.append(f"- **{q['q']}** → **({ans_l}) {q['options'][q['ans']]}** *({q.get('exp', '')})*")
        lines.append("")

    with open(REPORT_MD, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))


def main():
    import time

    # Cool down after update_daily_ca / update_study_topics (same workflow, many RSS hits).
    time.sleep(6)

    existing_intel = load_js_json(EXAM_INTEL_JS, "WBPSC_EXAM_INTEL", [])
    seen_ids = {e.get("id") for e in existing_intel if e.get("id")}
    seen_titles = {re.sub(r"\W+", "", (e.get("title") or "").lower()) for e in existing_intel}

    newly_fetched = []
    for cat, label, url in SEARCH_FEEDS:
        try:
            items = fetch_feed(cat, label, url, limit=5)
            for it in items:
                tkey = re.sub(r"\W+", "", it["title"].lower())
                if it["id"] not in seen_ids and tkey not in seen_titles:
                    seen_ids.add(it["id"])
                    seen_titles.add(tkey)
                    newly_fetched.append(it)
        except Exception as exc:
            print(f"[WARN] Feed '{label}' failed: {exc}", file=sys.stderr)

    merged_intel = sorted(newly_fetched + existing_intel, key=lambda x: x.get("date", ""), reverse=True)[:200]
    save_js_json(
        EXAM_INTEL_JS,
        "// Auto-Updated WBPSC Exam Intelligence (Dates, Syllabus, PYQs, Study Materials)\n"
        "// Updated daily by daily_web_crawler.py\n\n",
        "WBPSC_EXAM_INTEL",
        merged_intel,
    )

    # Also merge fresh items into study_updates.js so the live web UI shows them immediately
    existing_su = load_js_json(STUDY_UPDATES_JS, "WBPSC_STUDY_UPDATES", [])
    su_seen = {re.sub(r"\W+", "", (e.get("title") or "").lower()) for e in existing_su}
    su_added = []
    for it in newly_fetched:
        tkey = re.sub(r"\W+", "", it["title"].lower())
        if tkey not in su_seen:
            su_seen.add(tkey)
            su_added.append({
                "id": it["id"],
                "date": it["date"],
                "topicGroup": it["topicGroup"],
                "title": it["title"],
                "summary": it["summary"],
            })
    merged_su = sorted(su_added + existing_su, key=lambda x: x.get("date", ""), reverse=True)[:100]
    save_js_json(
        STUDY_UPDATES_JS,
        "// Auto-Updated WBPSC Exam Topics & Study Material Alerts\n"
        "// Updated daily by update_study_topics.py & daily_web_crawler.py\n\n",
        "WBPSC_STUDY_UPDATES",
        merged_su,
    )

    # Optional Gemini AI enrichment for brand-new verified MCQs
    existing_ai_qs = load_js_json(AI_QS_JS, "WBPSC_DAILY_AI_QS", [])
    gemini_key = os.environ.get("GEMINI_API_KEY", "").strip()
    new_ai_qs = []
    if gemini_key and newly_fetched:
        try:
            new_ai_qs = generate_ai_mcqs(newly_fetched, gemini_key)
            existing_q_ids = {q.get("id") for q in existing_ai_qs}
            new_ai_qs = [q for q in new_ai_qs if q["id"] not in existing_q_ids]
            print(f"[AI] Generated {len(new_ai_qs)} new practice MCQs via Gemini API.")
        except Exception as exc:
            print(f"[WARN] Gemini AI enrichment failed: {exc}", file=sys.stderr)
    elif not gemini_key:
        print("[INFO] GEMINI_API_KEY not set — skipping AI MCQ generation (RSS/web intelligence still updated).")

    merged_ai_qs = (new_ai_qs + existing_ai_qs)[:300]
    save_js_json(
        AI_QS_JS,
        "// Auto-Generated Daily Practice MCQs (enriched when GEMINI_API_KEY is configured)\n"
        "// Updated daily by daily_web_crawler.py\n\n",
        "WBPSC_DAILY_AI_QS",
        merged_ai_qs,
    )

    export_markdown_report(merged_intel, merged_ai_qs)
    print(
        f"Updated exam_intel.js (+{len(newly_fetched)}, total {len(merged_intel)}), "
        f"study_updates.js (+{len(su_added)}, total {len(merged_su)}), "
        f"daily_ai_questions.js (+{len(new_ai_qs)}, total {len(merged_ai_qs)})."
    )

    # Optional direct Supabase live DB sync
    sb_url = os.environ.get("SUPABASE_URL", "").strip()
    sb_secret = os.environ.get("SUPABASE_SECRET_KEY", "").strip()
    if sb_url and sb_secret:
        try:
            ca_entries = load_js_json(CA_JS, "WBPSC_CA", [])
            # Never overwrite existing non-empty Bengali translations in Supabase with blank strings!
            existing_bn_map = {}
            try:
                cur_ca = supabase_select(sb_url, sb_secret, "current_affairs?select=id,title_bn,summary_bn")
                for r in cur_ca:
                    if r.get("id") and (r.get("title_bn") or r.get("summary_bn")):
                        existing_bn_map[r["id"]] = (r.get("title_bn", ""), r.get("summary_bn", ""))
            except Exception:
                pass
            ca_rows = []
            for e in ca_entries[:60]:
                if not (e.get("id") and e.get("title")):
                    continue
                old_tbn, old_sbn = existing_bn_map.get(e["id"], ("", ""))
                tbn = e.get("title_bn", "") or old_tbn
                sbn = e.get("summary_bn", "") or old_sbn
                ca_rows.append({
                    "id": e["id"],
                    "date": e.get("date", datetime.date.today().isoformat()),
                    "category": e.get("category", "National"),
                    "title": e.get("title", ""),
                    "title_bn": tbn,
                    "summary": e.get("summary", ""),
                    "summary_bn": sbn,
                    "exam_tip": e.get("examTip", ""),
                    "mcq": e.get("mcq"),
                })
            n_ca = supabase_upsert(sb_url, sb_secret, "current_affairs", ca_rows)

            su_rows = [
                {
                    "id": e["id"],
                    "date": e.get("date", datetime.date.today().isoformat()),
                    "topic_group": e.get("topicGroup", "WBPSC Updates"),
                    "title": e.get("title", ""),
                    "summary": e.get("summary", ""),
                }
                for e in merged_su[:60]
                if e.get("id") and e.get("title")
            ]
            n_su = supabase_upsert(sb_url, sb_secret, "study_updates", su_rows)

            n_q = 0
            all_q_rows = []
            try:
                all_q_rows = load_all_repo_questions()
            except Exception as exc:
                print(f"[WARN] Could not export bank+PYQ questions via node: {exc}", file=sys.stderr)
            for q in merged_ai_qs:
                all_q_rows.append({
                    "id": q["id"],
                    "subject": q.get("subject", "WB_GK"),
                    "q": q["q"],
                    "q_bn": q.get("q_bn", ""),
                    "options": q["options"],
                    "options_bn": q.get("options_bn", []),
                    "ans": q["ans"],
                    "exp": q.get("exp", ""),
                    "exp_bn": q.get("exp_bn", ""),
                    "source_type": "daily_ai",
                    "exam_key": "daily_ca",
                })
            if all_q_rows:
                n_q = supabase_upsert(sb_url, sb_secret, "questions", all_q_rows, batch_size=150)

            n_ex, n_ch, n_fc = 0, 0, 0
            try:
                study_bundle = load_all_repo_study_data()
                n_ex = supabase_upsert(sb_url, sb_secret, "exam_patterns", study_bundle["exams"], batch_size=50)
                n_ch = supabase_upsert(sb_url, sb_secret, "study_chapters", study_bundle["chapters"], batch_size=25)
                n_fc = supabase_upsert(sb_url, sb_secret, "flashcards", study_bundle["flashcards"], batch_size=100)
            except Exception as exc:
                print(f"[WARN] Could not sync study_data/flashcards via node: {exc}", file=sys.stderr)

            n_md = 0
            try:
                from generate_supabase_seed import load_study_md_manifest

                md_rows = [
                    {
                        "id": d["id"],
                        "title": d.get("title", ""),
                        "topic_group": d.get("topic_group", ""),
                        "chapter_id": d.get("chapter_id", ""),
                        "md_path": d.get("path", ""),
                        "bytes": int(d.get("bytes") or 0),
                        "sort_order": i,
                    }
                    for i, d in enumerate(load_study_md_manifest())
                ]
                if md_rows:
                    n_md = supabase_upsert(sb_url, sb_secret, "study_documents", md_rows, batch_size=50)
            except urllib.error.HTTPError as exc:
                if exc.code == 404:
                    print(
                        "[WARN] study_documents table not in Supabase (HTTP 404). "
                        "Run once in SQL Editor: wbpsc_trainer/supabase_sql/01_study_documents_only.sql "
                        "— or add GitHub secret SUPABASE_DB_URL and enable ensure_supabase_study_documents.sh in workflow.",
                        file=sys.stderr,
                    )
                else:
                    err_body = exc.read().decode("utf-8", errors="ignore")[:200]
                    print(f"[WARN] Could not sync study_documents: HTTP {exc.code} {err_body}", file=sys.stderr)
            except Exception as exc:
                print(f"[WARN] Could not sync study_documents: {exc}", file=sys.stderr)

            print(
                f"[SUPABASE] Synced live DB: exam_patterns={n_ex}, study_chapters={n_ch}, "
                f"flashcards={n_fc}, current_affairs={n_ca}, study_updates={n_su}, questions={n_q}, "
                f"study_documents={n_md}"
            )

            if gemini_key:
                backfill_bilingual_supabase(sb_url, sb_secret, gemini_key, q_limit=25, ca_limit=15)
        except urllib.error.HTTPError as exc:
            err_body = exc.read().decode("utf-8", errors="ignore")[:300]
            print(f"[WARN] Supabase sync HTTP {exc.code}: {err_body}", file=sys.stderr)
        except Exception as exc:
            print(f"[WARN] Supabase sync failed: {exc}", file=sys.stderr)
    else:
        print("[INFO] SUPABASE_URL / SUPABASE_SECRET_KEY not set — skipped live DB push.")


def backfill_all_missing_bengali(sb_url, sb_secret, gemini_key, batch_size=50, max_batches=80):
    """Loops through all pending non-English questions & CA in Supabase until caught up."""
    total_q = 0
    total_ca = 0
    for b in range(1, max_batches + 1):
        missing_ca = supabase_select(
            sb_url,
            sb_secret,
            f"current_affairs?select=id,title,summary&or=(title_bn.is.null,title_bn.eq.)&limit=20",
        )
        missing_qs = supabase_select(
            sb_url,
            sb_secret,
            f"questions?select=id,subject,q,options,ans,exp&subject=neq.English&or=(q_bn.is.null,q_bn.eq.)&limit={batch_size}",
        )
        if not missing_ca and not missing_qs:
            print(f"[BACKFILL] Complete! All eligible rows now have Bengali translations (CA={total_ca}, Q={total_q}).")
            break
        print(f"[BACKFILL] Batch {b}/{max_batches}: pending_ca={len(missing_ca)}, pending_q={len(missing_qs)}")
        if missing_ca:
            try:
                prompt = (
                    "Translate the following current affairs headlines and summaries into accurate, natural "
                    "Unicode Bengali suitable for WBPSC exam preparation. Return a STRICT JSON array of objects "
                    "with exact keys: id, title_bn, summary_bn.\n\n"
                    + json.dumps(missing_ca, ensure_ascii=False)
                )
                translated = call_gemini_json(prompt, gemini_key, timeout=60)
                if isinstance(translated, list):
                    valid_ids = {r["id"] for r in missing_ca}
                    for item in translated:
                        tid = item.get("id")
                        tbn = str(item.get("title_bn", "")).strip()
                        sbn = str(item.get("summary_bn", "")).strip()
                        if tid in valid_ids and has_bengali_unicode(tbn):
                            supabase_patch_row(sb_url, sb_secret, "current_affairs", tid, {
                                "title_bn": tbn,
                                "summary_bn": sbn if has_bengali_unicode(sbn) else tbn,
                            })
                            total_ca += 1
            except Exception as exc:
                print(f"[WARN] Batch {b} CA error: {exc}", file=sys.stderr)
        if missing_qs:
            payload = [
                {"id": r["id"], "q": r["q"], "options": r["options"], "exp": r.get("exp", "")}
                for r in missing_qs
                if isinstance(r.get("options"), list) and len(r["options"]) == 4
            ]
            if payload:
                try:
                    prompt = (
                        "Translate the following WBPSC exam MCQs into accurate, natural Unicode Bengali. "
                        "Keep proper nouns, dates, formulas, and units accurate. "
                        "Return a STRICT JSON array of objects with exact keys: "
                        "id, q_bn (string), options_bn (array of exactly 4 Bengali strings), exp_bn (string).\n\n"
                        + json.dumps(payload, ensure_ascii=False)
                    )
                    translated = call_gemini_json(prompt, gemini_key, timeout=120)
                    if isinstance(translated, list):
                        valid_ids = {r["id"] for r in payload}
                        for item in translated:
                            qid = item.get("id")
                            qbn = str(item.get("q_bn", "")).strip()
                            obn = item.get("options_bn")
                            ebn = str(item.get("exp_bn", "")).strip()
                            if qid in valid_ids and has_bengali_unicode(qbn) and isinstance(obn, list) and len(obn) == 4:
                                supabase_patch_row(sb_url, sb_secret, "questions", qid, {
                                    "q_bn": qbn,
                                    "options_bn": [str(o).strip() for o in obn],
                                    "exp_bn": ebn,
                                })
                                total_q += 1
                except Exception as exc:
                    print(f"[WARN] Batch {b} Q error: {exc}", file=sys.stderr)
        time.sleep(1)
    print(f"[BACKFILL] Finished run: translated CA={total_ca}, questions={total_q}.")


if __name__ == "__main__":
    if "--backfill-all" in sys.argv:
        _url = os.environ.get("SUPABASE_URL", "").strip()
        _sec = os.environ.get("SUPABASE_SECRET_KEY", "").strip()
        _gem = os.environ.get("GEMINI_API_KEY", "").strip()
        if not (_url and _sec and _gem):
            print("[ERROR] Set SUPABASE_URL, SUPABASE_SECRET_KEY, and GEMINI_API_KEY first.", file=sys.stderr)
            sys.exit(1)
        backfill_all_missing_bengali(_url, _sec, _gem)
    else:
        main()
