#!/usr/bin/env python3
"""
Extract WBPSC Clerkship Part-I 2026 solved papers from official PDFs
(question booklets + answer keys) into wbpsc_trainer/solved_papers_data.js

Source folder (not linked in the app UI):
  08_Reference_PDFs/WBPSC_Clerkship_2026_Q&A/
"""

from __future__ import annotations

import json
import os
import re
from datetime import date

import pymupdf

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
REPO_ROOT = os.path.dirname(BASE_DIR)
PDF_DIR = os.path.join(REPO_ROOT, "08_Reference_PDFs", "WBPSC_Clerkship_2026_Q&A")
OUT_JS = os.path.join(BASE_DIR, "solved_papers_data.js")

LETTER_TO_IDX = {"A": 0, "B": 1, "C": 2, "D": 3}

SESSIONS = [
    ("1st", 1, "26.12.2026"),
    ("2nd", 2, "26.12.2026"),
    ("3rd", 3, "27.12.2026"),
]


def parse_answer_key(path: str) -> dict[int, dict[str, str]]:
    text = pymupdf.open(path)[0].get_text()
    end = text.find("Sd/-")
    block = text[:end] if end > 0 else text
    tokens = [x.strip() for x in block.split() if x.strip()]
    start_idx = None
    for i in range(len(tokens) - 4):
        if tokens[i] == "1" and all(tokens[i + 1 + j] in "ABCD" for j in range(4)):
            start_idx = i
            break
    if start_idx is None:
        return {}
    tokens = tokens[start_idx:]
    answers: dict[int, dict[str, str]] = {}
    i = 0
    while i < len(tokens):
        if tokens[i].isdigit():
            q = int(tokens[i])
            i += 1
            if i + 3 < len(tokens) and all(tokens[i + j] in "ABCD" for j in range(4)):
                answers[q] = {s: tokens[i + j] for j, s in enumerate("ABCD")}
                i += 4
            else:
                i += 1
        else:
            i += 1
    return answers


OPTION_MARKER = re.compile(
    r"(?:"
    r"[\(（]\s*[A-Da-d]\s*[\)）]"
    r"|(?<![A-Za-z])[a@®]3?\s*[\)）]"
    r"|(?<![A-Za-z])0\s*[\)）]"
    r")",
    re.M,
)


def clean_option_text(txt: str) -> str:
    txt = re.sub(r"\s+", " ", txt.strip())
    txt = re.split(r"www\.kolom|E\]|CIDEC|cmEc|Please Thro", txt, flags=re.I)[0].strip()
    txt = re.sub(r"^[\)\.,;\s]+", "", txt)
    return txt


def split_stem_and_options(body: str) -> tuple[str, list[str]]:
    """WBPSC scans often label B and D both as ``a)`` — assign A,B,C,D by marker order."""
    markers = list(OPTION_MARKER.finditer(body))
    if len(markers) < 4:
        return re.sub(r"\s+", " ", body.strip()), []
    first = markers[0].start()
    stem = re.sub(r"\s+", " ", body[:first].strip())
    opts: list[str] = []
    for i, m in enumerate(markers[:4]):
        start = m.end()
        end = markers[i + 1].start() if i + 1 < 4 else markers[4].start() if len(markers) > 4 else len(body)
        opts.append(clean_option_text(body[start:end]))
    return stem, opts


def extract_questions(text: str) -> dict[int, dict]:
    pattern = re.compile(r"(?ms)^\s*(\d{1,3})\.\s+(.*?)(?=^\s*\d{1,3}\.\s+|\Z)")
    by: dict[int, dict] = {}
    for m in pattern.finditer(text):
        num = int(m.group(1))
        if num < 1 or num > 100:
            continue
        stem, opts = split_stem_and_options(m.group(2).strip())
        if len(stem) < 5 or len(opts) != 4 or sum(1 for o in opts if len(o) > 1) < 2:
            continue
        score = len(stem) + sum(len(o) for o in opts)
        if num not in by or score > by[num]["_score"]:
            by[num] = {"n": num, "q": stem, "options": opts, "_score": score}
    return by


def booklet_starts(doc: pymupdf.Document) -> list[int]:
    starts = []
    for i, page in enumerate(doc):
        if re.search(r"booklet consists of 28 pages", page.get_text(), re.I):
            starts.append(i)
    if 72 not in starts and len(doc) > 72:
        t72 = doc[72].get_text()
        if "TEST" in t72 and "BOO" in t72:
            starts.append(72)
    return sorted(set(starts))


def infer_subject(n: int, qtext: str) -> str:
    ql = qtext.lower()
    if n <= 42:
        eng_kw = (
            "synonym", "antonym", "tense", "voice", "idiom", "grammar", "preposition",
            "sentence", "adjective", "adverb", "phrasal", "clause", "complex", "compound",
            "fill in the blank", "passive", "active", "indirect", "noun", "verb",
        )
        if any(w in ql for w in eng_kw):
            return "English"
    ar_kw = (
        "ratio", "profit", "loss", "percent", "average", "interest", "men", "women",
        "days", "hours", " km", "rs ", "cost price", "discount", "triangle", "square",
        "fraction", "probability",
    )
    if any(w in ql for w in ar_kw):
        return "Arithmetic"
    return "General Studies"


def js_escape(s: str) -> str:
    return json.dumps(s, ensure_ascii=False)


def build_papers() -> tuple[list[dict], dict[str, list[dict]]]:
    catalog: list[dict] = []
    questions: dict[str, list[dict]] = {}

    for prefix, session_num, exam_date in SESSIONS:
        q_files = [f for f in os.listdir(PDF_DIR) if f.startswith(prefix) and "Question" in f]
        ak_files = [f for f in os.listdir(PDF_DIR) if f.startswith(prefix) and "Answer" in f]
        if not q_files or not ak_files:
            raise FileNotFoundError(f"Missing PDFs for {prefix} in {PDF_DIR}")

        doc = pymupdf.open(os.path.join(PDF_DIR, q_files[0]))
        answer_key = parse_answer_key(os.path.join(PDF_DIR, ak_files[0]))
        all_starts = booklet_starts(doc)
        starts = all_starts[:4]
        while len(starts) < 4:
            starts.append((starts[-1] + 24) if starts else 0)

        for si, series in enumerate("ABCD"):
            start_p = starts[si]
            if si + 1 < len(all_starts):
                end_p = all_starts[si + 1]
            elif start_p + 24 <= len(doc):
                end_p = start_p + 24
            else:
                end_p = len(doc)

            text = "\n".join(doc[i].get_text() for i in range(start_p, end_p))
            parsed = extract_questions(text)
            exam_key = f"clerkship2026_s{session_num}_{series.lower()}"
            paper_id = f"clerkship-2026-s{session_num}-set-{series.lower()}"

            qs_out: list[dict] = []
            for n in range(1, 101):
                if n not in parsed or n not in answer_key:
                    continue
                letter = answer_key[n][series]
                item = parsed[n]
                prefix_label = f"[Clerkship 2026 S{session_num} Set {series} Q{n}]"
                qs_out.append(
                    {
                        "id": f"SQ26-S{session_num}-{series}-{n:03d}",
                        "subject": infer_subject(n, item["q"]),
                        "q": f"{prefix_label} {item['q']}",
                        "options": item["options"],
                        "ans": LETTER_TO_IDX[letter],
                        "exp": (
                            f"Official WBPSC answer key (Session {session_num}, "
                            f"Booklet Series {series}, Q{n}): correct option {letter}."
                        ),
                        "paper_q": n,
                    }
                )

            title = (
                f"Clerkship Part-I 2026 — Session {session_num} "
                f"(Set {series}) — {exam_date}"
            )
            catalog.append(
                {
                    "id": paper_id,
                    "exam_key": exam_key,
                    "exam": "Clerkship",
                    "part": "Part-I",
                    "year": 2026,
                    "session": session_num,
                    "set": series,
                    "title": title,
                    "exam_date": exam_date,
                    "advt_no": "13/2024",
                    "sections": "English, General Studies & Arithmetic",
                    "question_count": len(qs_out),
                    "marking": {"pos": 1, "neg": 0.25},
                    "duration_mins": 90,
                }
            )
            questions[exam_key] = qs_out

    catalog.sort(key=lambda x: (x["year"], x["session"], x["set"]))
    return catalog, questions


def write_js(catalog: list[dict], questions: dict[str, list[dict]]) -> None:
    lines = [
        "// Official WBPSC Clerkship Part-I solved papers (extracted from PDFs — not PDF links)",
        f"// Generated {date.today().isoformat()} by import_solved_papers_2026.py",
        "",
        "window.WBPSC_SOLVED_PAPERS = {",
        f"  catalog: {json.dumps(catalog, ensure_ascii=False, indent=2)},",
        "  questions: {",
    ]
    for ek in sorted(questions.keys()):
        lines.append(f"    {js_escape(ek)}: {json.dumps(questions[ek], ensure_ascii=False)},")
    lines.append("  }")
    lines.append("};")
    lines.append("")

    with open(OUT_JS, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))


def main() -> None:
    if not os.path.isdir(PDF_DIR):
        raise SystemExit(f"PDF folder not found: {PDF_DIR}")
    catalog, questions = build_papers()
    write_js(catalog, questions)
    total = sum(len(v) for v in questions.values())
    print(
        f"Wrote {OUT_JS}\n"
        f"  papers: {len(catalog)}\n"
        f"  questions: {total}\n"
        f"  counts per paper: {[c['question_count'] for c in catalog]}"
    )


if __name__ == "__main__":
    main()