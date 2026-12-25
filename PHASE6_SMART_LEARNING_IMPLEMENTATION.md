# Phase 6 — Smart Learning & Personalised Revision Engine

## 1. Architecture
- **New module:** `wbpsc_trainer/smart_learning.js` (pure client-side Vanilla JS, zero paid AI APIs, zero mutations to `data.js` / `pyq_data.js`).
- **Storage keys (isolated from question bank):**
  - `wbpsc_sl_attempts` — individual attempt events (capped at last 4,000)
  - `wbpsc_sl_srs` — per-question spaced-repetition state & mistake count
  - `wbpsc_sl_prefs` — daily study time (`30 | 60 | 90 | 120` min)
  - `wbpsc_sl_daily_plan` — generated plan & completion state for today
- **Supabase additive migration:** `wbpsc_trainer/supabase_smart_learning_migration.sql` creates `public.smart_learning_state` with per-user RLS (`auth.uid() = user_id`).

## 2. Performance Calculation Methodology
- Weighted accuracy uses **actual attempted-question counts** (`correct / total`), never unweighted averages of test percentages.
- **Classification thresholds (minimum `10` attempts required):**
  - `Strong`: `≥ 80%`
  - `Moderate`: `60–79%`
  - `Needs Improvement`: `40–59%`
  - `Weak`: `< 40%`
  - `Insufficient Data`: `< 10` attempts
- **Prep Index formula (transparent, NOT a passing probability):**
  `round(overallAccuracy * 0.6 + min(100, totalAttempts / 300 * 100) * 0.4)`

## 3. Spaced-Repetition Algorithm
- Interval ladder: **`1d → 3d → 7d → 14d → 30d`**
- Any incorrect answer increments `mistakes`, resets `streak` to `0`, and schedules review in **`1 day`**.
- Consecutive correct revisions advance up the interval ladder and mark the card `mastered: true` at `streak ≥ 3`.

## 4. Files Added / Modified
- `wbpsc_trainer/smart_learning.js` *(new)*
- `wbpsc_trainer/supabase_smart_learning_migration.sql` *(new)*
- `wbpsc_trainer/index.html` (`Smart Learning` nav tab + view + `?v=20261224g`)
- `wbpsc_trainer/app.js` (2 minimal hooks: `switchView("smart")` & `submitQuiz()` → `recordTest(qz)`)
- `wbpsc_trainer/styles.css` (responsive `.sl-*` styles matching dark/light UI)
- `wbpsc_trainer/sw.js` (added `./smart_learning.js`, bumped to `wbpsc-trainer-v9`)
- `PHASE6_SMART_LEARNING_IMPLEMENTATION.md` *(new)*

## 5. Automated Test Results
- `node -c` on `smart_learning.js`, `app.js`, `verification.js`, `sw.js`: **PASS**
- Unit tests (`new user`, `<10 attempts`, `Strong`, `Weak`, `SRS 1→3→7→14d`, `daily plan 60m`, `weekly trend`): **PASS**
- Cross-device Supabase sync of `smart_learning_state`: **NOT TESTED** (run `supabase_smart_learning_migration.sql` manually if you want cloud backup of Smart Learning state).

## 6. Remaining Limitations & Phase 6.1 Findings
- Smart Learning is currently **`localStorage`-only** (`cloud_sync.js` does not yet sync `wbpsc_sl_*` to `public.smart_learning_state`). Cross-device sync requires applying `supabase_smart_learning_migration.sql` and wiring push/pull inside `cloud_sync.js`.
- **Phase 6.1 fix:** Replaced UTC `toISOString().slice(0,10)` with `localDayKey()` so study streaks work accurately in IST (`+05:30`), and added a bilingual zero-data welcome card with a 1-click **`Start 10Q Practice Session`** button.
- See [PHASE6_1_VALIDATION_REPORT.md](PHASE6_1_VALIDATION_REPORT.md) for full test results.
