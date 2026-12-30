# Daily Auto-Crawl & Supabase Live Sync Setup

Your GitHub Actions workflow (`.github/workflows/daily_update.yml`) runs automatically **every day at 08:00 AM IST (`02:30 UTC`)** and also supports manual runs via **Actions → Run workflow**.

To let the daily crawler **push fresh updates directly into your Supabase database** and **auto-generate practice MCQs from new exam news**, add these secrets once in GitHub:

1. Open your GitHub repository → **Settings → Secrets and variables → Actions → New repository secret**.
2. Add the following secrets (never commit keys into code!):

| Secret Name | Required? | Where to Find It |
| :--- | :--- | :--- |
| `SUPABASE_URL` | Yes (for live DB sync) | `https://ritmhfzclhymnrkblmfe.supabase.co` |
| `SUPABASE_SECRET_KEY` | Yes (for live DB sync) | Supabase Dashboard → **Connect / Project Settings → API Keys → Secret Key (`sb_secret_...`)** |
| `GEMINI_API_KEY` | Optional (for daily AI MCQs) | Google AI Studio (`aistudio.google.com`) → **Get API key** (free tier available) |

**You do not need to run `supabase_schema_and_seed.sql` in the SQL Editor** (it is ~4MB and will fail). With the two Supabase secrets above, **`daily_web_crawler.py` upserts all content in batches** every time this workflow runs.

To sync **now** without waiting for 08:00 IST: GitHub → **Actions** → *Daily WBPSC Current Affairs & Study Topics Update* → **Run workflow**.

*(One-time, if crawler logs `study_documents` **HTTP 404**: run `wbpsc_trainer/supabase_sql/01_study_documents_only.sql` in SQL Editor (~12 KB). Optional: add GitHub secret **`SUPABASE_DB_URL`** — Postgres URI from Supabase → **Connect** — and the workflow will apply that file automatically.)*

### What Updates Automatically Every Day

- **Reading library markdown** (`study_content/*.md`, `study_md_manifest.js`) via `build_study_md_manifest.py` — long notes stay in files; Supabase gets small `study_documents` rows via the same crawler step.
- **Question bank, PYQs, solved papers, exam patterns, study chapters, flashcards** (batched upsert when secrets are set)
- **Current Affairs** (`current_affairs.js` + `ca_archive/YYYY-MM.md` + Supabase `current_affairs`)
- **Exam Dates, Syllabus/Pattern Alerts, PYQ Releases & Study Materials** (`exam_intel.js` + `study_updates.js` + `ca_archive/WBPSC_Daily_Intel_Report.md` + Supabase `study_updates`)
- **Daily Practice MCQs** (`daily_ai_questions.js` + Supabase `questions`, whenever `GEMINI_API_KEY` is configured)
- **SQL backup file** (`supabase_schema_and_seed.sql`) — generated for archival only, not for pasting into Supabase.

### Run Manually on Your Computer (Optional)
Only if you want to test without GitHub Actions — same as the workflow:

```bash
export SUPABASE_URL="https://ritmhfzclhymnrkblmfe.supabase.co"
export SUPABASE_SECRET_KEY="sb_secret_..."
python3 wbpsc_trainer/build_study_md_manifest.py
python3 wbpsc_trainer/daily_web_crawler.py
```
