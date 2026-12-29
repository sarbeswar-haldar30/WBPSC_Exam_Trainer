#!/usr/bin/env python3
"""
Compare official answer-key indices with independently computed MCQ answers.
Writes wbpsc_trainer/solved_papers_verification.js for the Solved Papers UI.

Usage:
  GEMINI_API_KEY=... python3 verify_solved_dual_answers.py
  python3 verify_solved_dual_answers.py --no-ai    # key column only; computed = null
"""

from __future__ import annotations

import argparse
import json
import os
import re
import subprocess
import time
import urllib.error
import urllib.parse
import urllib.request
from collections import defaultdict

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
OUT_JS = os.path.join(BASE_DIR, "solved_papers_verification.js")
IDX_TO_LETTER = {0: "A", 1: "B", 2: "C", 3: "D"}
LETTER_TO_IDX = {v: k for k, v in IDX_TO_LETTER.items()}


def call_gemini_json(prompt: str, api_key: str, timeout: int = 90) -> object:
    body = json.dumps(
        {
            "contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseMimeType": "application/json", "temperature": 0.1},
        }
    ).encode("utf-8")
    last_err = None
    for model_id in ("gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash-lite"):
        url = (
            f"https://generativelanguage.googleapis.com/v1beta/models/{model_id}:generateContent"
            f"?key={urllib.parse.quote(api_key)}"
        )
        req = urllib.request.Request(url, data=body, headers={"Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                res = json.loads(resp.read().decode("utf-8"))
                raw = res["candidates"][0]["content"]["parts"][0]["text"]
                return json.loads(raw)
        except urllib.error.HTTPError as exc:
            last_err = f"{model_id} HTTP {exc.code}"
            if exc.code in (404, 429, 503):
                time.sleep(2)
                continue
            raise RuntimeError(last_err) from exc
    raise RuntimeError(last_err or "Gemini unavailable")


def load_questions() -> list[dict]:
    js = (
        "global.window = {}; require('./solved_papers_data.js'); "
        "const out=[]; "
        "for (const list of Object.values(window.WBPSC_SOLVED_PAPERS.questions||{})) "
        "  for (const q of list) out.push(q); "
        "process.stdout.write(JSON.stringify(out));"
    )
    proc = subprocess.run(
        ["node", "-e", js],
        cwd=BASE_DIR,
        capture_output=True,
        text=True,
        check=True,
    )
    return json.loads(proc.stdout)


def clean_stem(qtext: str) -> str:
    return re.sub(r"^\[[^\]]+\]\s*", "", qtext or "").strip()


def try_local_numeric(stem: str, options: list[str]) -> int | None:
    """Best-effort math match when options are numeric and stem looks computational."""
    nums = []
    for o in options:
        o = (o or "").strip().replace(",", "")
        m = re.search(r"-?\d+(?:\.\d+)?", o)
        nums.append(float(m.group(0)) if m else None)
    if sum(n is not None for n in nums) < 3:
        return None
    sl = stem.lower()
    if not any(k in sl for k in ("sum", "average", "ratio", "percent", "profit", "loss", "hcf", "lcm", "×", "*", "+", "÷", "/")):
        return None
    # recurring decimal pattern 0.5 + 0.6 style
    decs = re.findall(r"0?\.\d+|o\.\d+", sl, re.I)
    if len(decs) >= 2 and "sum" in sl:
        try:
            vals = []
            for d in decs[:2]:
                d = d.replace("o.", "0.")
                vals.append(float(d))
            target = sum(vals)
            best_i, best_diff = None, 1e9
            for i, n in enumerate(nums):
                if n is None:
                    continue
                diff = abs(n - target)
                if diff < best_diff:
                    best_diff = diff
                    best_i = i
            if best_i is not None and best_diff < 0.15:
                return best_i
        except ValueError:
            pass
    return None


def gemini_batch(items: list[dict], api_key: str) -> dict[str, dict]:
    payload = []
    for q in items:
        stem = clean_stem(q["q"])
        opts = q.get("options") or []
        payload.append(
            {
                "id": q["id"],
                "subject": q.get("subject", ""),
                "question": stem,
                "options": {IDX_TO_LETTER[i]: opts[i] for i in range(min(4, len(opts)))},
            }
        )
    prompt = (
        "You verify WBPSC Clerkship MCQs. For EACH item solve independently from the question and "
        "options only (do not use an external answer key). If the text is too garbled to solve, "
        "set answer_letter to null.\n"
        "Return a JSON array of objects: "
        '{"id":string,"answer_letter":"A"|"B"|"C"|"D"|null,"note":string}\n\n'
        f"Items:\n{json.dumps(payload, ensure_ascii=False)}"
    )
    raw = call_gemini_json(prompt, api_key)
    out: dict[str, dict] = {}
    if isinstance(raw, list):
        for row in raw:
            if not isinstance(row, dict) or not row.get("id"):
                continue
            letter = row.get("answer_letter")
            if letter and str(letter).upper() in LETTER_TO_IDX:
                out[row["id"]] = {
                    "computed": LETTER_TO_IDX[str(letter).upper()],
                    "method": "ai",
                    "note": str(row.get("note") or "")[:200],
                }
            else:
                out[row["id"]] = {"computed": None, "method": "ai", "note": "unsolved"}
    return out


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--no-ai", action="store_true", help="Skip Gemini; only export answer-key side")
    parser.add_argument("--batch-size", type=int, default=20)
    parser.add_argument("--max", type=int, default=0, help="Limit questions (0 = all)")
    args = parser.parse_args()

    questions = load_questions()
    if args.max:
        questions = questions[: args.max]

    api_key = "" if args.no_ai else os.environ.get("GEMINI_API_KEY", "").strip()

    by_id: dict[str, dict] = {}
    need_ai: list[dict] = []

    for q in questions:
        key_idx = int(q["ans"])
        key_letter = IDX_TO_LETTER[key_idx]
        key_text = (q.get("options") or [""] * 4)[key_idx] if 0 <= key_idx < 4 else ""
        stem = clean_stem(q["q"])
        opts = q.get("options") or []
        local_idx = try_local_numeric(stem, opts)
        row = {
            "id": q["id"],
            "subject": q.get("subject", ""),
            "paper_q": q.get("paper_q"),
            "key": key_idx,
            "key_letter": key_letter,
            "key_text": key_text or "",
            "computed": local_idx,
            "computed_letter": IDX_TO_LETTER[local_idx] if local_idx is not None else None,
            "computed_text": opts[local_idx] if local_idx is not None and local_idx < len(opts) else "",
            "method": "local" if local_idx is not None else None,
            "note": "",
        }
        if local_idx is None:
            need_ai.append(q)
        by_id[q["id"]] = row

    if api_key and need_ai:
        print(f"[AI] Solving {len(need_ai)} questions in batches of {args.batch_size}...")
        for i in range(0, len(need_ai), args.batch_size):
            batch = need_ai[i : i + args.batch_size]
            try:
                solved = gemini_batch(batch, api_key)
            except Exception as exc:
                print(f"[WARN] batch {i // args.batch_size + 1} failed: {exc}")
                time.sleep(3)
                continue
            for q in batch:
                info = solved.get(q["id"])
                if not info:
                    continue
                row = by_id[q["id"]]
                cidx = info.get("computed")
                row["computed"] = cidx
                row["computed_letter"] = IDX_TO_LETTER[cidx] if cidx is not None else None
                opts = q.get("options") or []
                row["computed_text"] = opts[cidx] if cidx is not None and cidx < len(opts) else ""
                row["method"] = info.get("method") or "ai"
                row["note"] = info.get("note") or ""
            print(f"  batch {i // args.batch_size + 1}/{(len(need_ai) + args.batch_size - 1) // args.batch_size}")
            time.sleep(0.5)
    elif need_ai and not api_key:
        print("[INFO] GEMINI_API_KEY not set — computed answers only where local math matched.")

    # classify
    match = mismatch = unverified = 0
    by_subject = defaultdict(lambda: {"total": 0, "match": 0, "mismatch": 0, "unverified": 0})

    for row in by_id.values():
        sub = row.get("subject") or "Unknown"
        by_subject[sub]["total"] += 1
        cidx = row.get("computed")
        if cidx is None:
            unverified += 1
            by_subject[sub]["unverified"] += 1
            row["status"] = "unverified"
        elif cidx == row["key"]:
            match += 1
            by_subject[sub]["match"] += 1
            row["status"] = "match"
        else:
            mismatch += 1
            by_subject[sub]["mismatch"] += 1
            row["status"] = "mismatch"

    total = len(by_id)
    summary = {
        "total": total,
        "match": match,
        "mismatch": mismatch,
        "unverified": unverified,
        "match_pct": round(100 * match / total, 1) if total else 0,
        "mismatch_pct": round(100 * mismatch / total, 1) if total else 0,
        "unverified_pct": round(100 * unverified / total, 1) if total else 0,
        "agreement_among_verified_pct": round(100 * match / (match + mismatch), 1) if (match + mismatch) else None,
        "by_subject": dict(by_subject),
        "generated_by": "verify_solved_dual_answers.py",
    }

    mismatches = [row for row in by_id.values() if row["status"] == "mismatch"]

    lines = [
        "// Answer key vs independently computed answers (verify_solved_dual_answers.py)",
        "",
        "window.WBPSC_SOLVED_VERIFY = {",
        f"  summary: {json.dumps(summary, ensure_ascii=False)},",
        f"  byId: {json.dumps(by_id, ensure_ascii=False)},",
        "};",
        "",
    ]
    with open(OUT_JS, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))

    print("=" * 60)
    print("KEY vs COMPUTED — SUMMARY")
    print("=" * 60)
    print(f"Total questions:     {total}")
    print(f"Match (same letter):   {match} ({summary['match_pct']}%)")
    print(f"Mismatch:              {mismatch} ({summary['mismatch_pct']}%)")
    print(f"Could not compute:     {unverified} ({summary['unverified_pct']}%)")
    if match + mismatch:
        print(f"Agreement when both known: {summary['agreement_among_verified_pct']}%")
    print("\nBy subject:")
    for sub, st in sorted(by_subject.items()):
        print(
            f"  {sub}: match {st['match']}, mismatch {st['mismatch']}, "
            f"unverified {st['unverified']} / {st['total']}"
        )
    print(f"\nWrote {OUT_JS}")
    print(f"\nSample mismatches ({min(8, len(mismatches))}):")
    for row in mismatches[:8]:
        print(
            f"  {row['id']} key={row['key_letter']} ({row['key_text'][:40]!r}) "
            f"computed={row['computed_letter']} ({str(row.get('computed_text',''))[:40]!r})"
        )


if __name__ == "__main__":
    main()