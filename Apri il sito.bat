@echo off
title Sito Apuane Libere Outdoor
cd /d "%~dp0"
set "PATH=%PATH%;%ProgramFiles%\nodejs"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js non e' installato. Scaricalo da https://nodejs.org e riprova.
  pause
  exit /b 1
)
if not exist node_modules call npm install
echo Il sito si apre nel browser. Per chiuderlo, chiudi questa finestra.
node node_modules\vite\bin\vite.js --open
pause
