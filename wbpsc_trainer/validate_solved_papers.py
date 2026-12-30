#!/usr/bin/env python3
"""Validate solved_papers_data.js against official PDF answer keys and quality rules."""

from __future__ import annotations

import json
import re
import subprocess
from collections import defaultdict

from import_solved_papers_2026 import (
    LETTER_TO_IDX,
    PDF_DIR,
    SESSIONS,
    booklet_starts,
    extract_questions,
    parse_answer_key,
    pymupdf,
    os,
)

INSTRUCTION_PAT = re.compile(
    r"multiplechoice|multiplegenchoice|darken the circle|OMR Sheet|Ball Point|"
    r"booklet consists|answer-type|probable answers|whiteener|fully blackened",
    re.I,
)


def load_js_questions() -> tuple[list[dict], dict[str, list[dict]]]:
    js = (
        "global.window = {}; require('./solved_papers_data.js'); "
        "process.stdout.write(JSON.stringify(window.WBPSC_SOLVED_PAPERS));"
    )
    res = subprocess.run(
        ["node", "-e", js],
        cwd=os.path.dirname(os.path.abspath(__file__)),
        capture_output=True,
        text=True,
        check=True,
    )
    data = json.loads(res.stdout)
    return data.get("catalog") or [], data.get("questions") or {}


def quality_issues(q: dict) -> list[str]:
    issues: list[str] = []
    stem = re.sub(r"^\[[^\]]+\]\s*", "", q.get("q") or "")
    opts = q.get("options") or []
    ans = q.get("ans")

    if ans is None or ans < 0 or ans > 3:
        issues.append("invalid_ans_index")
    elif not str(opts[ans] if ans < len(opts) else "").strip():
        issues.append("empty_correct_option")

    if INSTRUCTION_PAT.search(stem):
        issues.append("instruction_boilerplate_stem")
    if re.match(r"^All questions are", stem, re.I):
        issues.append("fake_mcq_from_instructions")

    good_opts = sum(1 for o in opts if len(str(o or "").strip()) >= 3)
    if good_opts < 3:
        issues.append("too_few_valid_options")

    for o in opts:
        if o and INSTRUCTION_PAT.search(str(o)):
            issues.append("instruction_in_option")
        if o and re.search(r"Find out which of the four", str(o)):
            issues.append("omr_text_in_option")

    if len(stem) < 20:
        issues.append("very_short_stem")

    return issues


def main() -> None:
    catalog, by_key = load_js_questions()
    all_q = []
    for ek, lst in by_key.items():
        meta = next((c for c in catalog if c["exam_key"] == ek), {})
        for q in lst:
            all_q.append({**q, "exam_key": ek, "set": meta.get("set"), "session": meta.get("session")})

    # --- Answer key alignment ---
    ans_mismatch = []
    missing_from_key = defaultdict(list)
    extra_not_in_pdf = []

    for prefix, session_num, _ in SESSIONS:
        ak_files = [f for f in os.listdir(PDF_DIR) if f.startswith(prefix) and "Answer" in f]
        q_files = [f for f in os.listdir(PDF_DIR) if f.startswith(prefix) and "Question" in f]
        if not ak_files or not q_files:
            continue
        official = parse_answer_key(os.path.join(PDF_DIR, ak_files[0]))
        doc = pymupdf.open(os.path.join(PDF_DIR, q_files[0]))
        all_starts = booklet_starts(doc)

        for series in "ABCD":
            ek = f"clerkship2026_s{session_num}_{series.lower()}"
            stored = {q["paper_q"]: q for q in by_key.get(ek, []) if q.get("paper_q")}

            for n in range(1, 101):
                if n not in official:
                    continue
                letter = official[n][series]
                expected_idx = LETTER_TO_IDX[letter]
                if n not in stored:
                    missing_from_key[ek].append(n)
                    continue
                sq = stored[n]
                if sq.get("ans") != expected_idx:
                    ans_mismatch.append(
                        {
                            "id": sq["id"],
                            "n": n,
                            "stored_ans": sq.get("ans"),
                            "expected_letter": letter,
                            "expected_idx": expected_idx,
                        }
                    )

    # --- Quality on all stored ---
    by_issue: dict[str, list] = defaultdict(list)
    severe_ids = set()
    for q in all_q:
        iss = quality_issues(q)
        if not iss:
            continue
        for i in iss:
            by_issue[i].append(q)
        if any(
            x in iss
            for x in (
                "empty_correct_option",
                "fake_mcq_from_instructions",
                "instruction_boilerplate_stem",
                "invalid_ans_index",
            )
        ):
            severe_ids.add(q["id"])

    # Papers summary
    paper_stats = []
    for c in sorted(catalog, key=lambda x: (x["year"], x["session"], x["set"])):
        ek = c["exam_key"]
        qs = by_key.get(ek, [])
        miss = len(missing_from_key.get(ek, []))
        paper_severe = sum(1 for q in qs if q["id"] in severe_ids)
        paper_stats.append(
            {
                "paper": f"S{c['session']} Set {c['set']}",
                "exam_key": ek,
                "stored": len(qs),
                "missing_vs_key": miss,
                "severe": paper_severe,
            }
        )

    total = len(all_q)
    missing_total = sum(len(v) for v in missing_from_key.values())
    ok_clean = total - len({q["id"] for q in all_q if quality_issues(q)})

    print("=" * 60)
    print("WBPSC 2026 SOLVED PAPERS — VALIDATION REPORT")
    print("=" * 60)
    print(f"Total questions in app:     {total}")
    print(f"Official slots (12×100):    1200")
    print(f"Missing vs answer key:      {missing_total}  ({100*missing_total/1200:.1f}% of full papers)")
    print(f"Answer index mismatches:    {len(ans_mismatch)}  (stored ans ≠ official key)")
    print(f"Questions with ANY issue:   {total - ok_clean}  ({100*(total-ok_clean)/total:.1f}%)")
    print(f"Severe (unusable / broken): {len(severe_ids)}  ({100*len(severe_ids)/total:.1f}%)")
    print(f"Fully clean (heuristic):    {ok_clean}  ({100*ok_clean/total:.1f}%)")
    print()

    if ans_mismatch:
        print("ANSWER MISMATCHES (first 10):")
        for row in ans_mismatch[:10]:
            print(f"  {row}")
        print()
    else:
        print("✓ Every stored question’s ans index matches the official answer key for that set.")
        print()

    print("Issue breakdown:")
    for k, arr in sorted(by_issue.items(), key=lambda x: -len(x[1])):
        print(f"  {k}: {len(arr)}")
    print()

    print("Per paper:")
    for ps in paper_stats:
        flag = " ⚠" if ps["severe"] or ps["missing_vs_key"] > 10 else ""
        print(
            f"  {ps['paper']}: {ps['stored']}/100 stored, "
            f"{ps['missing_vs_key']} missing, {ps['severe']} severe{flag}"
        )
    print()

    print("Severe items (full list):")
    for qid in sorted(severe_ids):
        q = next(x for x in all_q if x["id"] == qid)
        stem = re.sub(r"^\[[^\]]+\]\s*", "", q["q"])[:70]
        print(f"  {qid} ans={q.get('ans')} | {stem}...")

    # Export JSON summary for tooling
    # Garbled OCR heuristic (see scan_garbled_questions.py)

    def _strip_prefix(q: str) -> str:
        return re.sub(r"^\[[^\]]+\]\s*", "", q or "")

    def _garble_score(stem: str) -> int:
        score = 0
        if re.search(r"[`©®¢£±\\]", stem):
            score += 2
        for w in stem.split():
            if len(w) > 4 and re.search(r"[a-zA-Z]", w) and re.search(r"[0-9]", w):
                score += 1
        alpha = re.findall(r"[a-zA-Z]", stem)
        if alpha:
            vr = len(re.findall(r"[aeiouAEIOU]", stem)) / len(alpha)
            if vr < 0.18 and len(stem) > 35:
                score += 5
        return score

    garbled_ids = [
        q["id"]
        for q in all_q
        if _garble_score(_strip_prefix(q.get("q") or "")) >= 4
    ]

    summary_path = os.path.join(os.path.dirname(__file__), "solved_papers_validation_report.json")
    with open(summary_path, "w", encoding="utf-8") as f:
        json.dump(
            {
                "total": total,
                "missing_total": missing_total,
                "ans_mismatch_count": len(ans_mismatch),
                "severe_count": len(severe_ids),
                "severe_ids": sorted(severe_ids),
                "garbled_count": len(garbled_ids),
                "garbled_ids": sorted(garbled_ids),
                "paper_stats": paper_stats,
                "issue_counts": {k: len(v) for k, v in by_issue.items()},
            },
            f,
            indent=2,
        )
    print(f"\nWrote {summary_path}")


if __name__ == "__main__":
    main()