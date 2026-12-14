@echo off
chcp 65001 >nul
title KI-Kompass
cd /d "%~dp0"

set "PY="
py -3 --version >nul 2>nul && set "PY=py -3"
if not defined PY python --version >nul 2>nul && set "PY=python"

if not defined PY (
  echo.
  echo   Python wurde nicht gefunden.
  echo   Bitte installiere Python 3 von https://www.python.org/downloads/
  echo   Wichtig: Beim Installieren das Haekchen "Add python.exe to PATH" setzen.
  echo   Danach diese Datei noch einmal doppelklicken.
  echo.
  start "" https://www.python.org/downloads/
  pause
  exit /b 1
)

%PY% ki_kompass.py %*
if errorlevel 1 pause
