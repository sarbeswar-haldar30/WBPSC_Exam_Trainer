#!/usr/bin/env python3
"""Heuristic scan for unreadable OCR-garbled question stems in solved_papers_data.js."""

from __future__ import annotations

import json
import re
import subprocess
import os


def load_questions() -> list[dict]:
    js = (
        "global.window = {}; require('./solved_papers_data.js'); "
        "process.stdout.write(JSON.stringify(window.WBPSC_SOLVED_PAPERS.questions));"
    )
    res = subprocess.run(
        ["node", "-e", js],
        cwd=os.path.dirname(os.path.abspath(__file__)),
        capture_output=True,
        text=True,
        check=True,
    )
    by_key = json.loads(res.stdout)
    out: list[dict] = []
    for ek, lst in by_key.items():
        for q in lst:
            out.append({**q, "exam_key": ek})
    return out


def strip_prefix(q: str) -> str:
    return re.sub(r"^\[[^\]]+\]\s*", "", q or "")


def garble_score(stem: str) -> int:
    if len(stem) < 15:
        return 0
    score = 0
    if re.search(r"[`©®¢£±\\«»#]", stem):
        score += 2
    backtick_words = re.findall(r"`[^`]+`", stem)
    stem_wo = stem
    for b in backtick_words:
        stem_wo = stem_wo.replace(b, "")
    if re.search(r"`", stem_wo):
        score += 2
    if re.search(r"\b(synonym|antonym)\b", stem, re.I) and backtick_words:
        score = max(0, score - 3)
    for w in stem_wo.split():
        if len(w) > 4 and re.search(r"[a-zA-Z]", w) and re.search(r"[0-9]", w):
            if not re.match(r"^\(?[ivx]+\)?$", w, re.I):
                score += 1
    alpha = re.findall(r"[a-zA-Z]", stem_wo)
    if alpha:
        vowels = len(re.findall(r"[aeiouAEIOU]", stem_wo))
        if vowels / len(alpha) < 0.2 and len(stem_wo) > 35:
            score += 5
    return score


def main() -> None:
    all_q = load_questions()
    threshold = 4
    rows = []
    for q in all_q:
        stem = strip_prefix(q["q"])
        s = garble_score(stem)
        if s >= threshold:
            rows.append((s, q["id"], stem[:100], q.get("options", [])))

    rows.sort(key=lambda x: -x[0])
    print(f"Total questions: {len(all_q)}")
    print(f"Likely garbled (score >= {threshold}): {len(rows)}")
    print()
    for s, qid, preview, opts in rows[:40]:
        print(f"{s:2d}  {qid}  {preview}")
        if any(re.search(r"^[\{=]|`\w", str(o)) for o in opts):
            print(f"      opts: {opts[:2]}...")


if __name__ == "__main__":
    main()