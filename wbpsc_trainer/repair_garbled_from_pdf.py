#!/usr/bin/env python3
"""Find garbled questions and try to recover English text from official PDFs."""

from __future__ import annotations

import json
import os
import re
import subprocess

from import_solved_papers_2026 import (
    PDF_DIR,
    SESSIONS,
    booklet_starts,
    readability_score,
    split_stem_and_options,
    soften_glued_english,
    clean_option_text,
    OPTION_MARKER,
    pymupdf,
)

BASE = os.path.dirname(os.path.abspath(__file__))


def load_questions() -> list[dict]:
    js = (
        "global.window = {}; require('./solved_papers_data.js'); "
        "const o={}; "
        "for (const [ek,l] of Object.entries(window.WBPSC_SOLVED_PAPERS.questions)) "
        "for (const q of l) o[q.id]={...q,exam_key:ek}; "
        "process.stdout.write(JSON.stringify(o));"
    )
    res = subprocess.run(
        ["node", "-e", js], cwd=BASE, capture_output=True, text=True, check=True
    )
    return list(json.loads(res.stdout).values())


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
    alpha = re.findall(r"[a-zA-Z]", stem_wo)
    if alpha:
        vr = len(re.findall(r"[aeiouAEIOU]", stem_wo)) / len(alpha)
        if vr < 0.2 and len(stem_wo) > 35:
            score += 5
    for w in stem_wo.split():
        if len(w) > 4 and re.search(r"[a-zA-Z]", w) and re.search(r"[0-9]", w):
            if not re.match(r"^\(?[ivx]+\)?$", w, re.I):
                score += 1
    return score


# Broader option markers for recovery pass
RELAXED_OPTION = re.compile(
    r"(?:"
    r"[\(（\[]\s*[A-Da-d]\s*[\)）\]]"
    r"|[\(（]\s*[cC]\s*[\)）]"
    r"|(?<![A-Za-z])[a@®]3?\s*[\)）]"
    r"|(?<![A-Za-z])q\s*3\s*[\)）]"
    r"|(?<![A-Za-z])[Gg]\s*[\)）]"
    r"|(?<![A-Za-z])q\s*]\s*>"
    r"|(?<![A-Za-z])0\s*[\)）]"
    r"|(?<![A-Za-z])[aA]\s*\)\s*\)"
    r")",
    re.M,
)


def split_relaxed(body: str) -> tuple[str, list[str]]:
    markers = list(RELAXED_OPTION.finditer(body))
    if len(markers) < 4:
        return "", []
    first = markers[0].start()
    stem = soften_glued_english(re.sub(r"\s+", " ", body[:first].strip()))
    opts = []
    for i, m in enumerate(markers[:4]):
        start = m.end()
        end = (
            markers[i + 1].start()
            if i + 1 < 4
            else markers[4].start() if len(markers) > 4 else len(body)
        )
        opts.append(clean_option_text(body[start:end]))
    return stem, opts


def parse_id(qid: str) -> tuple[int, str, int] | None:
    m = re.match(r"SQ26-S(\d+)-([A-D])-(\d+)", qid)
    if not m:
        return None
    return int(m.group(1)), m.group(2), int(m.group(3))


def booklet_text(session: int, series: str) -> str:
    prefix = SESSIONS[session - 1][0]
    qpath = os.path.join(
        PDF_DIR, [f for f in os.listdir(PDF_DIR) if f.startswith(prefix) and "Question" in f][0]
    )
    doc = pymupdf.open(qpath)
    starts = booklet_starts(doc)[:4]
    si = "ABCD".index(series)
    start_p = starts[si]
    end_p = starts[si + 1] if si + 1 < len(starts) else min(start_p + 24, len(doc))
    return "\n".join(doc[i].get_text() for i in range(start_p, end_p))


def raw_stem_candidates(text: str, num: int) -> list[str]:
    """English/Bengali blocks before option (A) — used when structured parse fails."""
    stems: list[str] = []
    for m in re.finditer(rf"(?<!\d){num}\.\s+", text):
        rest = text[m.end() : m.end() + 2500]
        am = OPTION_MARKER.search(rest)
        if not am:
            continue
        block = rest[: am.start()]
        stem = soften_glued_english(re.sub(r"\s+", " ", block.strip()))
        if len(stem) >= 20 and stem not in stems:
            stems.append(stem)
    return stems


def candidates_for_question(text: str, num: int) -> list[tuple[str, list[str], float]]:
    pattern = re.compile(rf"(?ms)^\s*{num}\.\s+(.*?)(?=^\s*\d{{1,3}}\.\s+|\Z)")
    out = []
    for m in pattern.finditer(text):
        body = m.group(1).strip()
        for splitter in (split_stem_and_options, split_relaxed):
            stem, opts = splitter(body)
            if len(stem) < 10 or len(opts) != 4:
                continue
            if sum(1 for o in opts if len(o) > 1) < 2:
                continue
            out.append((stem, opts, readability_score(stem, opts)))
    out.sort(key=lambda x: -x[2])
    return out


def option_fingerprint(opts: list) -> str | None:
    if not opts or len(opts) != 4:
        return None
    letter_opts = sum(1 for o in opts if re.search(r"[a-zA-Z]{4,}", str(o)))
    if letter_opts < 2:
        return None
    parts = []
    for o in opts:
        s = re.sub(r"\s+", "", str(o).lower())
        s = re.sub(r"^rs\.?", "", s)
        s = re.sub(r"[^a-z0-9]+", "", s)
        parts.append(s)
    return "|".join(parts)


def word_jaccard(a: str, b: str) -> float:
    wa = set(re.findall(r"[a-z]{4,}", a.lower()))
    wb = set(re.findall(r"[a-z]{4,}", b.lower()))
    if not wa or not wb:
        return 0.0
    return len(wa & wb) / len(wa | wb)


def global_pdf_stem_index() -> dict[str, tuple[str, list[str], float]]:
    """Parse every booklet with relaxed markers; best stem per option fingerprint."""
    index: dict[str, tuple[str, list[str], float]] = {}
    for prefix, session_num, _ in SESSIONS:
        qpath = os.path.join(
            PDF_DIR,
            [f for f in os.listdir(PDF_DIR) if f.startswith(prefix) and "Question" in f][0],
        )
        doc = pymupdf.open(qpath)
        starts = booklet_starts(doc)[:4]
        while len(starts) < 4:
            starts.append((starts[-1] + 24) if starts else 0)
        for si in range(4):
            end_p = starts[si + 1] if si + 1 < len(starts) else min(starts[si] + 24, len(doc))
            text = "\n".join(doc[i].get_text() for i in range(starts[si], end_p))
            for num in range(1, 101):
                for stem, opts, read in candidates_for_question(text, num):
                    fp = option_fingerprint(opts)
                    if not fp:
                        continue
                    g = garble_score(stem)
                    if g > 3:
                        continue
                    prev = index.get(fp)
                    if not prev or (g, -read) < (garble_score(prev[0]), -prev[2]):
                        index[fp] = (stem, opts, read)
    return index


def cross_set_stem_fixes(qs: list[dict]) -> dict[str, dict]:
    """Same MCQ often repeats across sets; copy the most readable stem in each option group."""
    by_fp: dict[str, list[tuple[int, str, dict]]] = {}
    for q in qs:
        fp = option_fingerprint(q.get("options"))
        if not fp:
            continue
        stem = strip_prefix(q["q"])
        by_fp.setdefault(fp, []).append((garble_score(stem), readability_score(stem, q["options"]), q))

    fixes: dict[str, dict] = {}
    for fp, members in by_fp.items():
        members.sort(key=lambda x: (x[0], -x[1]))
        best_g, best_r, best_q = members[0]
        if best_g > 2:
            continue
        for g, r, q in members[1:]:
            if g >= 4 and best_r > r + 3:
                fixes[q["id"]] = {"q": strip_prefix(best_q["q"]), "options": q["options"]}
    return fixes


def main() -> None:
    qs = load_questions()
    garbled = [q for q in qs if garble_score(strip_prefix(q["q"])) >= 4]
    print(f"Garbled in data: {len(garbled)}")

    fixes = cross_set_stem_fixes(qs)
    print(f"Cross-set stem copies (in data): {len(fixes)}")

    pdf_index = global_pdf_stem_index()
    print(f"PDF stem index entries: {len(pdf_index)}")
    for q in qs:
        if q["id"] in fixes:
            continue
        fp = option_fingerprint(q.get("options"))
        if not fp:
            continue
        hit = pdf_index.get(fp)
        if not hit:
            continue
        cur = strip_prefix(q["q"])
        stem_pdf, _, _ = hit
        opts = q.get("options") or []
        cur_r = readability_score(cur, opts)
        pdf_r = readability_score(stem_pdf, opts)
        cur_g = garble_score(cur)
        pdf_g = garble_score(stem_pdf)
        jac = word_jaccard(cur, stem_pdf)
        ok = (
            pdf_r > cur_r + 2.5
            and pdf_g < cur_g
            and (cur_g >= 5 or jac >= 0.08 or pdf_r > cur_r + 8)
        )
        if ok:
            fixes[q["id"]] = {"q": stem_pdf, "options": opts}

    print(f"Total fixes after PDF index: {len(fixes)}")

    unfixable = []
    for q in garbled:
        if q["id"] in fixes:
            continue
        pid = parse_id(q["id"])
        if not pid:
            unfixable.append(q["id"])
            continue
        session, series, num = pid
        text = booklet_text(session, series)
        cands = candidates_for_question(text, num)
        cur_stem = strip_prefix(q["q"])
        opts = q.get("options") or []
        cur_read = readability_score(cur_stem, opts)
        cur_g = garble_score(cur_stem)
        best_stem = cands[0][0] if cands else ""
        best_opts = (cands[0][1] if cands else []) or opts
        best_read = cands[0][2] if cands else -99.0
        best_g = garble_score(best_stem) if best_stem else 99

        for stem in raw_stem_candidates(text, num):
            r = readability_score(stem, opts)
            g = garble_score(stem)
            if g < best_g or (g == best_g and r > best_read):
                best_stem, best_read, best_g, best_opts = stem, r, g, opts

        improved = bool(
            best_stem
            and (
                garble_score(best_stem) < garble_score(cur_stem)
                or (best_read > cur_read + 1.5 and garble_score(best_stem) <= 3)
            )
        )
        if improved:
            fixes[q["id"]] = {"q": best_stem, "options": best_opts or opts}
        else:
            unfixable.append(q["id"])

    print(f"Total fixes written: {len(fixes)}")
    print(f"Still need override/manual: {len(unfixable)}")

    out_path = os.path.join(BASE, "solved_papers_overrides.json")
    existing = {}
    if os.path.isfile(out_path):
        with open(out_path, encoding="utf-8") as f:
            existing = json.load(f)

    existing.update(fixes)
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(existing, f, ensure_ascii=False, indent=2)
    print(f"Wrote {out_path} ({len(existing)} total overrides)")

    unfix_path = os.path.join(BASE, "solved_papers_unfixable.json")
    with open(unfix_path, "w", encoding="utf-8") as f:
        json.dump(sorted(set(unfixable)), f, indent=2)
    print(f"Wrote {unfix_path} ({len(set(unfixable))} ids)")


if __name__ == "__main__":
    main()