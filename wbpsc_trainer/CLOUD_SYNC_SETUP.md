# Free Cloud Login & Cross-Device Progress Sync (Supabase Setup)

Your trainer works **100% offline** by default. When you want **real user login (Email/Password)**, **automatic phone ↔ laptop sync**, and a **central table to view all students' progress**, connect a free **Supabase** project (~3 minutes):

---

## Step 1: Create a Free Supabase Project
1. Go to [https://supabase.com](https://supabase.com) and sign in with GitHub.
2. Click **New project**, pick a name (e.g. `wbpsc-exam-trainer`), choose the closest region (e.g. `Mumbai / ap-south-1`), set a database password, and click **Create new project**.

## Step 2: Create the `user_progress` Table (Copy-Paste SQL)
1. In your Supabase dashboard, open **SQL Editor** → **New query**.
2. Paste and click **Run**:

```sql
create table if not exists public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text,
  student_name text default '',
  history jsonb default '[]'::jsonb,
  mastered jsonb default '[]'::jsonb,
  custom_ca jsonb default '[]'::jsonb,
  target_exams jsonb default '[]'::jsonb,
  completed_chapters jsonb default '[]'::jsonb,
  updated_at timestamptz default now()
);

-- If you already created user_progress earlier, run this too:
alter table public.user_progress
  add column if not exists target_exams jsonb default '[]'::jsonb,
  add column if not exists completed_chapters jsonb default '[]'::jsonb;

alter table public.user_progress enable row level security;

create policy "Users can read own progress"
  on public.user_progress for select
  using (auth.uid() = user_id);

create policy "Users can insert own progress"
  on public.user_progress for insert
  with check (auth.uid() = user_id);

create policy "Users can update own progress"
  on public.user_progress for update
  using (auth.uid() = user_id);
```

## Step 3: Paste Your Project URL & Anon Key
1. In Supabase, go to **Project Settings** → **API**.
2. Copy:
   - **Project URL** (`https://xxxx.supabase.co`)
   - **`anon` / `public` key** (starts with `eyJ...`)
3. Open `wbpsc_trainer/supabase_config.js` and paste them in:
   ```js
   window.WBPSC_SUPABASE_CONFIG = {
     url: "https://xxxx.supabase.co",
     anonKey: "eyJ..."
   };
   ```
4. Commit and push to GitHub. Your live GitHub Pages site now supports **Sign Up / Sign In** and **automatic cross-device sync**!

> **Is it safe to commit the `anon` key?**
> Yes. The Supabase `anon` key is designed for public browser apps. Row-Level Security (RLS) above guarantees each student can only read and modify their own row. **Never** commit the `service_role` key.

## Step 3b: Database content — use GitHub Actions (not the big SQL file)

If **`SUPABASE_URL`** and **`SUPABASE_SECRET_KEY`** are already in GitHub Actions secrets, you **do not need manual data queries**. Each daily run (or **Run workflow**) executes `daily_web_crawler.py`, which upserts questions, chapters, CA, `study_documents`, etc. in batches.

Do **not** paste `supabase_schema_and_seed.sql` into the SQL Editor (~4MB → “Query is too large”).

**One-time exception:** if tables do not exist yet, run only `wbpsc_trainer/supabase_sql/00_schema_tables_only.sql` once (creates empty tables + RLS). Data fills on the next workflow run.

---

## Step 4: How You (Owner) View Every Student's Progress
- Open your Supabase dashboard → **Table Editor** → **`user_progress`**.
- You will see every signed-in student's `email`, `student_name`, `history` (all mock scores & accuracy), `mastered` flashcards, and `updated_at` timestamp in one place.

*(Optional tip: Under **Authentication → Providers → Email**, you can disable "Confirm email" if you want students to start syncing immediately without waiting for a confirmation link.)*
