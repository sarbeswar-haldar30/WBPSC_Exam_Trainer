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

### What Updates Automatically Every Day
- **Current Affairs** (`current_affairs.js` + `ca_archive/YYYY-MM.md` + Supabase `current_affairs`)
- **Exam Dates, Syllabus/Pattern Alerts, PYQ Releases & Study Materials** (`exam_intel.js` + `study_updates.js` + `ca_archive/WBPSC_Daily_Intel_Report.md` + Supabase `study_updates`)
- **Daily Practice MCQs** (`daily_ai_questions.js` + Supabase `questions`, whenever `GEMINI_API_KEY` is configured)
- **Full SQL Seed Backup** (`wbpsc_trainer/supabase_schema_and_seed.sql`)

### Run Manually on Your Computer (Optional)
```bash
export SUPABASE_URL="https://ritmhfzclhymnrkblmfe.supabase.co"
export SUPABASE_SECRET_KEY="sb_secret_..."
# optional: export GEMINI_API_KEY="..."
python3 wbpsc_trainer/daily_web_crawler.py
```
