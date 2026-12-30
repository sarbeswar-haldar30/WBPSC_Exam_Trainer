"""Shared Google News / RSS fetch with pacing and 429 retries (stdlib only)."""

from __future__ import annotations

import time
import urllib.error
import urllib.request

USER_AGENT = (
    "Mozilla/5.0 (compatible; WBPSC-Trainer/1.1; "
    "+https://github.com/sarbeswar-haldar30/WBPSC_Exam_Trainer)"
)
MIN_GAP_SEC = 2.8
_last_fetch_mono = 0.0


def fetch_bytes(url: str, timeout: float = 25, max_retries: int = 5) -> bytes:
    global _last_fetch_mono
    last_err: Exception | None = None
    for attempt in range(max_retries):
        elapsed = time.monotonic() - _last_fetch_mono
        if _last_fetch_mono and elapsed < MIN_GAP_SEC:
            time.sleep(MIN_GAP_SEC - elapsed)

        req = urllib.request.Request(
            url,
            headers={
                "User-Agent": USER_AGENT,
                "Accept": "application/rss+xml, application/xml, text/xml, */*",
            },
        )
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                data = resp.read()
            _last_fetch_mono = time.monotonic()
            return data
        except urllib.error.HTTPError as exc:
            _last_fetch_mono = time.monotonic()
            last_err = exc
            if exc.code == 429 and attempt < max_retries - 1:
                ra = exc.headers.get("Retry-After", "").strip()
                wait = int(ra) if ra.isdigit() else min(15, 4 + attempt * 4)
                time.sleep(wait)
                continue
            if exc.code in (502, 503, 504) and attempt < max_retries - 1:
                time.sleep(3 + attempt * 2)
                continue
            raise
        except Exception as exc:
            _last_fetch_mono = time.monotonic()
            last_err = exc
            if attempt < max_retries - 1:
                time.sleep(2 + attempt)
                continue
            raise
    if last_err:
        raise last_err
    raise RuntimeError("fetch_bytes failed")