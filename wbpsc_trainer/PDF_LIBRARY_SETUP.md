# PDF Library — Supabase Storage Upload Guide (2 Minutes)

All **78 reference PDFs** (224 MB) are already copied locally to `08_Reference_PDFs/` and indexed in `wbpsc_trainer/pdf_library.js`. Follow these 2 steps to host them on your **free Supabase Storage** (1 GB free tier) so they open cleanly on the live GitHub Pages site without bloating GitHub:

## Step 1: Create a Public Bucket in Supabase
1. Open your Supabase Dashboard → **Storage** (bucket icon on the left sidebar).
2. Click **New bucket**.
3. Name: **`wbpsc-pdfs`**
4. Toggle **Public bucket** → **ON**
5. Click **Create bucket**.

## Step 2: Upload All 78 PDFs in One Command
Copy your **Secret key** (`sb_secret_...` or `service_role` key) from Supabase **Project Settings → API Keys**, and run in Terminal (macOS/Linux):

```bash
cd /Users/sarbeswarhaldar/Downloads/WBPSC_Tutorials
SUPABASE_SERVICE_KEY="PASTE_YOUR_SECRET_KEY_HERE" python3 wbpsc_trainer/upload_pdfs_to_supabase.py
```

- It uploads all 78 PDFs safely with URL-safe keys (including Bengali filenames like `বাক্য.pdf`, `বাচ্য.pdf`, `সমাস.pdf`, `দেশ_ও_মুদ্রা_২০০_MCQ.pdf`).
- Your secret key is **only** passed in the terminal environment and is **never** saved or committed to GitHub.
- Once finished, every **Open / Download PDF** button inside the **PDF Library** tab on `https://sarbeswar-haldar30.github.io/WBPSC_Exam_Trainer/` works instantly!
