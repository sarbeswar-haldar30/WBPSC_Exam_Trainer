#!/bin/bash
cd "$(dirname "$0")"

if ! command -v python3 >/dev/null 2>&1; then
  echo "Python 3 not found. Attempting automatic installation..."
  if command -v brew >/dev/null 2>&1; then
    brew install python3
  else
    echo "Homebrew not found. Triggering macOS Command Line Tools (includes Python 3)..."
    xcode-select --install || true
    echo "After installation finishes, double-click this file again."
    read -p "Press Enter to close..."
    exit 1
  fi
fi

python3 setup_scheduler.py
echo ""
read -p "Press Enter to close..."
