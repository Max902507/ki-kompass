#!/usr/bin/env bash
# KI-Kompass starten (Linux).  Aufruf:  bash start-linux.sh
cd "$(dirname "$0")" || exit 1
if ! command -v python3 >/dev/null 2>&1; then
  echo "Python 3 wurde nicht gefunden. Installiere es z. B. mit:"
  echo "  sudo apt install python3      (Debian/Ubuntu/Mint)"
  echo "  sudo dnf install python3      (Fedora)"
  exit 1
fi
exec python3 ki_kompass.py "$@"
