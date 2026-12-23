# Portable WBPSC Exam Trainer — Sharing, Auto-Install & Smartphone Guide

This folder (`wbpsc_trainer`) is **100% self-contained**. You can zip or copy it to any **macOS, Windows, Linux, or Smartphone** device.

---

## 1. Desktop (Windows / macOS / Linux) — One-Click Auto-Scheduler
Double-click the launcher for your OS **once**:
- **Windows:** `run_daily_update.bat`
- **macOS:** `run_daily_update.command`
- **Linux:** `run_daily_update.sh`

### What If Python 3 Is NOT Installed?
- **Windows (10/11):** `run_daily_update.bat` automatically installs Python 3.12 via `winget` and continues.
- **macOS:** `run_daily_update.command` installs Python 3 via `brew install python3` (if Homebrew is installed) or triggers `xcode-select --install` (macOS Command Line Tools, which includes Python 3) and tells you to re-run once finished.
- **Linux:** `run_daily_update.sh` automatically installs `python3` via `apt-get`, `dnf`, or `pacman` (with `sudo`).

Once Python 3 is ready, the launcher asks for your preferred daily time (`HH:MM`, default `08:00`), registers the OS background scheduler (`schtasks` / `launchd` / `cron`), and runs both `update_daily_ca.py` and `update_study_topics.py` immediately.

---

## 2. Smartphone (Android / iOS) — How It Works
- **What works on a phone:** Opening `index.html` in a mobile browser gives full access to the **Study Guide, Exam Patterns, Mock Tests, Flashcards, Bilingual (`EN+বাং`) mode, Progress tracking, and the 6-month Current Affairs**.
- **What does NOT work on a phone:** `.bat`, `.command`, `.sh`, and OS background schedulers (`cron`/`launchd`/`schtasks`) cannot run on Android/iOS.
- **How to get today's news on a phone:**
  1. **One-Tap Browser Sync:** Open **Daily CA** → tap **"🔄 Fetch Today's News"** to pull today's West Bengal & National headlines directly in the mobile browser (saved to `localStorage`).
  2. **Best Way for Sharing with Many Phone Users (Free):** Upload the `wbpsc_trainer` folder to a free **GitHub Pages** or **Netlify** site so everyone opens a single URL on their phone.
