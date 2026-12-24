#!/usr/bin/env python3
"""
Upload all 78 reference PDFs from ../08_Reference_PDFs/ into Supabase Storage bucket `wbpsc-pdfs`.
Uses ONLY Python 3 standard library.

Usage (macOS / Linux):
  SUPABASE_SERVICE_KEY="your_secret_or_service_role_key" python3 wbpsc_trainer/upload_pdfs_to_supabase.py

Never commit your secret/service_role key to GitHub!
"""

import json
import os
import re
import sys
import urllib.error
import urllib.request
from urllib.parse import quote

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MANIFEST_JS = os.path.join(BASE_DIR, "pdf_library.js")
PDF_ROOT = os.path.abspath(os.path.join(BASE_DIR, "..", "08_Reference_PDFs"))

SUPABASE_URL = os.environ.get("SUPABASE_URL", "https://ritmhfzclhymnrkblmfe.supabase.co").rstrip("/")
SERVICE_KEY = os.environ.get("SUPABASE_SERVICE_KEY", "").strip()
BUCKET = os.environ.get("SUPABASE_BUCKET", "wbpsc-pdfs")


def load_manifest():
    with open(MANIFEST_JS, "r", encoding="utf-8") as f:
        text = f.read()
    m = re.search(r"window\.WBPSC_PDFS\s*=\s*(\[.*\])\s*;?\s*$", text, re.DOTALL)
    if not m:
        raise RuntimeError("Could not parse pdf_library.js manifest.")
    return json.loads(m.group(1))


def upload_file(storage_key, local_path):
    url = f"{SUPABASE_URL}/storage/v1/object/{BUCKET}/{quote(storage_key)}"
    with open(local_path, "rb") as f:
        data = f.read()
    req = urllib.request.Request(
        url,
        data=data,
        method="POST",
        headers={
            "Authorization": f"Bearer {SERVICE_KEY}",
            "apikey": SERVICE_KEY,
            "Content-Type": "application/pdf",
            "x-upsert": "true",
        },
    )
    with urllib.request.urlopen(req, timeout=120) as resp:
        return resp.status


def main():
    if not SERVICE_KEY:
        print(
            "ERROR: Missing SUPABASE_SERVICE_KEY environment variable.\n"
            "Example:\n"
            '  SUPABASE_SERVICE_KEY="sb_secret_..." python3 wbpsc_trainer/upload_pdfs_to_supabase.py',
            file=sys.stderr,
        )
        sys.exit(1)

    items = load_manifest()
    ok = 0
    failed = 0
    for idx, item in enumerate(items, 1):
        local_path = os.path.join(PDF_ROOT, item["folder"], item["filename"])
        if not os.path.exists(local_path):
            print(f"[{idx}/{len(items)}] SKIP (not found): {local_path}")
            failed += 1
            continue
        try:
            status = upload_file(item["storageKey"], local_path)
            print(f"[{idx}/{len(items)}] OK ({status}) {item['sizeMb']:>5.2f} MB  ->  {item['storageKey']}")
            ok += 1
        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", errors="ignore")[:200]
            print(f"[{idx}/{len(items)}] FAIL ({e.code}) {item['filename']}: {body}", file=sys.stderr)
            failed += 1
        except Exception as e:
            print(f"[{idx}/{len(items)}] FAIL {item['filename']}: {e}", file=sys.stderr)
            failed += 1

    print(f"\nFinished! Uploaded: {ok}/{len(items)} | Failed: {failed}")


if __name__ == "__main__":
    main()
