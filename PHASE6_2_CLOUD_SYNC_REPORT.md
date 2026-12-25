# Phase 6.2 — Smart Learning Cloud Synchronisation Report

## 1. Database Structure & RLS
Uses the additive migration [supabase_smart_learning_migration.sql](wbpsc_trainer/supabase_smart_learning_migration.sql):
- Table: `public.smart_learning_state` (`user_id` PK referencing `auth.users(id)`, `attempts jsonb`, `srs_schedule jsonb`, `preferences jsonb`, `daily_plan jsonb`, `updated_at timestamptz`).
- **RLS enabled** with strict per-user policies (`auth.uid() = user_id` for `SELECT`, `INSERT`, `UPDATE`). No public reads/writes, no reviewer privilege escalation, zero `service_role` keys in frontend code.

## 2. Synchronisation & Conflict-Resolution Architecture
Implemented inside [smart_learning.js](wbpsc_trainer/smart_learning.js) (`mergeSmartState()` + `syncWithSupabase()`):
- **`wbpsc_sl_attempts`:** Deduplicated union keyed by stable `${ts}|${id}|${sel}`, sorted ascending by timestamp, capped at last `4,000` events. Empty cloud data **never** overwrites valid local records.
- **`wbpsc_sl_srs`:** Per-question newest-`lastAttempt`-wins merge (tie-breaker: `mistakes + streak`).
- **`wbpsc_sl_daily_plan`:** Newer `date` wins; same-date plans **union `done: true`** flags so completed tasks are never lost across devices.
- **`wbpsc_sl_prefs`:** Preserves valid local `dailyMins` or falls back to cloud.
- **Offline / Retry:** Listens to browser `online` / `offline` events and retries automatically on reconnection.
- **Honest status badge (`#sl-sync-status`):** Shows `Local only` / `Login required` / `Offline` / `Syncing...` / `Synced` (only after server confirmation) / `Sync failed (<code>)`.

## 3. Test Results
| Test | Result | Notes |
| :--- | :--- | :--- |
| `node -c` on `smart_learning.js`, `cloud_sync.js`, `sw.js` | `PASS` | Clean syntax. |
| Empty cloud does not wipe valid local records | `PASS` | Verified in Node unit test. |
| Repeated sync creates zero duplicate attempts | `PASS` | Stable key `ts|id|sel` verified in Node unit test. |
| Concurrent SRS newest-wins merge | `PASS` | Verified in Node unit test. |
| Same-date daily plan unions `done: true` flags | `PASS` | Verified in Node unit test. |
| Live two-browser cross-device sync | `NOT TESTED` | Requires applying `supabase_smart_learning_migration.sql` in Supabase SQL Editor and signing in on two sessions. |
| Cross-user RLS isolation test | `NOT TESTED` | Enforced by `auth.uid() = user_id` policy; verify with two test accounts after running SQL migration. |

## 4. Files Changed
- `wbpsc_trainer/smart_learning.js` (`mergeSmartState`, `syncWithSupabase`, `#sl-sync-status`, online/offline retry)
- `wbpsc_trainer/cloud_sync.js` (triggers `syncWithSupabase()` after Supabase init)
- `wbpsc_trainer/index.html` (sync status badge + manual Sync button + `?v=20261225b`)
- `wbpsc_trainer/sw.js` (`wbpsc-trainer-v11`)
- `PHASE6_2_CLOUD_SYNC_REPORT.md` *(new)*

## 5. Manual Prerequisite
Run [supabase_smart_learning_migration.sql](wbpsc_trainer/supabase_smart_learning_migration.sql) once in the Supabase SQL Editor if you have not already created `public.smart_learning_state`.
