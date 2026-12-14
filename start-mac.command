#!/usr/bin/env bash
# KI-Kompass starten (macOS). Doppelklick im Finder – beim ersten Mal: Rechtsklick → Öffnen.
cd "$(dirname "$0")" || exit 1
if ! command -v python3 >/dev/null 2>&1; then
  echo "Python 3 wurde nicht gefunden."
  echo "Bitte installiere es von https://www.python.org/downloads/ und starte diese Datei erneut."
  open "https://www.python.org/downloads/"
  exit 1
fi
exec python3 ki_kompass.py "$@"
