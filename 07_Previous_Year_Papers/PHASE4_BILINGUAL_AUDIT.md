# WBPSC Exam Trainer — Phase 4 Bilingual Translation Audit

- **Baseline commit:** `1aaafd0366440d335012c614dd0d19326c4118f3`
- **Bilingual schema (backward-compatible):** Existing `q`, `q_bn`, `options`, `options_bn`, `exp`, `exp_bn` fields are preserved so every reader, mock engine, backup file, and Supabase sync stays 100% compatible.
- **Why the dashboard showed 1,543 pending earlier:** It counted `233` `English` grammar/vocabulary questions as missing Bengali. Those are properly **`not_applicable`**, leaving **`1,332`** genuinely pending Bengali items prior to the Phase 4 expansion.

## Baseline Coverage by Subject (Before Phase 4 Expansions)

| Subject | Total | Has Bengali (`q_bn`) | Pending Translation | Status |
| :--- | ---: | ---: | ---: | :--- |
| Arithmetic | 119 | 100 | 19 | `data.js` 100% bilingual |
| Bengali | 15 | 15 | 0 | 100% Bengali |
| English | 233 | 0 | 0 | `not_applicable` (grammar/vocab) |
| Geography | 497 | 15 | 482 | Backfill via daily Gemini PATCH |
| History | 21 | 15 | 6 | Expanded to **100** bilingual in `data.js` |
| Polity | 24 | 15 | 9 | Expanded to **100** bilingual in `data.js` |
| Science | 23 | 15 | 8 | Expanded to **100** bilingual in `data.js` |
| WB_GK | 823 | 15 | 808 | Backfill via daily Gemini PATCH |

## Governance Rule
- All newly authored practice questions in History, Polity, and General Science carry `source: "Original Practice Question"`, `status: "needs_review"`, and `translationStatus: "needs_review"`. They are **not** marked `verified` until manually reviewed.
