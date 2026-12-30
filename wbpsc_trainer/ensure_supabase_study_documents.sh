#!/usr/bin/env bash
# Optional: run in GitHub Actions when SUPABASE_DB_URL secret is set.
# Creates public.study_documents if missing (fixes REST 404 on upsert).
set -euo pipefail
if [ -z "${SUPABASE_DB_URL:-}" ]; then
  echo "SUPABASE_DB_URL not set — skip DDL."
  echo "If crawler logs 'study_documents: HTTP 404', run supabase_sql/01_study_documents_only.sql once in SQL Editor."
  exit 0
fi
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
if ! command -v psql >/dev/null 2>&1; then
  sudo apt-get update -qq
  sudo apt-get install -y postgresql-client
fi
psql "$SUPABASE_DB_URL" -v ON_ERROR_STOP=1 -f "$SCRIPT_DIR/supabase_sql/01_study_documents_only.sql"
echo "study_documents table ensured."