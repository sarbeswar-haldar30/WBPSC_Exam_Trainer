#!/usr/bin/env python3
"""
One-Time Interactive Scheduler & Runner for WBPSC Exam Trainer.
When a user double-clicks the launcher once:
1. Prompts for preferred daily update time (HH:MM, 24-hour, default 08:00).
2. Automatically installs a daily background job on macOS (launchd), Windows (Task Scheduler), or Linux (cron).
3. Runs both update_daily_ca.py and update_study_topics.py immediately.
When invoked with `--run-now` (by the OS scheduler), runs both updaters silently and logs to scheduler.log.
"""

import datetime
import os
import platform
import re
import subprocess
import sys

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
LOG_PATH = os.path.join(BASE_DIR, "scheduler.log")
CA_SCRIPT = os.path.join(BASE_DIR, "update_daily_ca.py")
STUDY_SCRIPT = os.path.join(BASE_DIR, "update_study_topics.py")


def run_all_updates():
    ts = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    outputs = [f"=== WBPSC Auto-Update Run: {ts} ==="]
    for label, script in [("Daily CA", CA_SCRIPT), ("Study Topics", STUDY_SCRIPT)]:
        try:
            res = subprocess.run([sys.executable, script], capture_output=True, text=True, check=False)
            if res.stdout.strip():
                outputs.append(f"[{label}] {res.stdout.strip()}")
            if res.stderr.strip():
                outputs.append(f"[{label} WARN] {res.stderr.strip()}")
        except Exception as exc:
            outputs.append(f"[{label} ERROR] {exc}")

    log_block = "\n".join(outputs) + "\n"
    print(log_block)
    with open(LOG_PATH, "a", encoding="utf-8") as f:
        f.write(log_block)


def ask_time():
    print("==========================================================")
    print("  WBPSC Exam Trainer — Automatic Daily Update Setup")
    print("==========================================================")
    print("This will schedule automatic daily updates for:")
    print("  1. Daily Current Affairs (current_affairs.js + ca_archive/)")
    print("  2. Exam Topics & Study Alerts (study_updates.js)")
    print("")
    while True:
        raw = input("Enter daily update time in 24-hour HH:MM (e.g. 08:00) [default 08:00]: ").strip()
        if not raw:
            return 8, 0
        m = re.match(r"^([01]?\d|2[0-3]):([0-5]\d)$", raw)
        if m:
            return int(m.group(1)), int(m.group(2))
        print("Invalid time format. Please enter HH:MM (e.g., 08:00 or 19:30).")


def schedule_macos(hour, minute):
    agents_dir = os.path.expanduser("~/Library/LaunchAgents")
    os.makedirs(agents_dir, exist_ok=True)
    plist_path = os.path.join(agents_dir, "com.wbpsc.trainer.daily.plist")
    plist = f"""<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>com.wbpsc.trainer.daily</string>
  <key>ProgramArguments</key>
  <array>
    <string>{sys.executable}</string>
    <string>{os.path.abspath(__file__)}</string>
    <string>--run-now</string>
  </array>
  <key>StartCalendarInterval</key>
  <dict>
    <key>Hour</key>
    <integer>{hour}</integer>
    <key>Minute</key>
    <integer>{minute}</integer>
  </dict>
  <key>StandardOutPath</key>
  <string>{LOG_PATH}</string>
  <key>StandardErrorPath</key>
  <string>{LOG_PATH}</string>
  <key>RunAtLoad</key>
  <false/>
</dict>
</plist>
"""
    with open(plist_path, "w", encoding="utf-8") as f:
        f.write(plist)
    subprocess.run(["launchctl", "unload", plist_path], capture_output=True)
    res = subprocess.run(["launchctl", "load", plist_path], capture_output=True, text=True)
    if res.returncode == 0:
        print(f"\n[OK] Scheduled macOS LaunchAgent daily at {hour:02d}:{minute:02d} ({plist_path})")
    else:
        print(f"\n[WARN] launchctl load returned: {res.stderr.strip()}")


def schedule_windows(hour, minute):
    task_name = "WBPSC_Trainer_Daily_Update"
    cmd = f'"{sys.executable}" "{os.path.abspath(__file__)}" --run-now'
    time_str = f"{hour:02d}:{minute:02d}"
    res = subprocess.run(
        ["schtasks", "/Create", "/SC", "DAILY", "/TN", task_name, "/TR", cmd, "/ST", time_str, "/F"],
        capture_output=True, text=True
    )
    if res.returncode == 0:
        print(f"\n[OK] Scheduled Windows Task '{task_name}' daily at {time_str}.")
    else:
        print(f"\n[WARN] Could not register Windows Task: {res.stderr.strip()}")


def schedule_linux(hour, minute):
    cron_line = f'{minute} {hour} * * * "{sys.executable}" "{os.path.abspath(__file__)}" --run-now >> "{LOG_PATH}" 2>&1'
    existing = subprocess.run(["crontab", "-l"], capture_output=True, text=True)
    lines = [l for l in (existing.stdout or "").splitlines() if "setup_scheduler.py" not in l]
    lines.append(cron_line)
    proc = subprocess.run(["crontab", "-"], input="\n".join(lines) + "\n", text=True, capture_output=True)
    if proc.returncode == 0:
        print(f"\n[OK] Scheduled Linux cron job daily at {hour:02d}:{minute:02d}.")
    else:
        print(f"\n[WARN] Could not update crontab: {proc.stderr.strip()}")


def main():
    if "--run-now" in sys.argv:
        run_all_updates()
        return

    hour, minute = ask_time()
    system = platform.system()
    if system == "Darwin":
        schedule_macos(hour, minute)
    elif system == "Windows":
        schedule_windows(hour, minute)
    else:
        schedule_linux(hour, minute)

    print("\nRunning today's update right now...")
    run_all_updates()
    print("All set! Future updates will run automatically every day at "
          f"{hour:02d}:{minute:02d}.")


if __name__ == "__main__":
    main()
