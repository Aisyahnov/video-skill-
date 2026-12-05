@echo off
setlocal
if "%~1"=="" (
  echo Seret file video ke berkas ini untuk membuat subtitle bahasa Indonesia.
  pause
  exit /b 1
)
node "%~dp0editing\scripts\transcribe.cjs" "%~f1" "%~2"
set "projectExit=%ERRORLEVEL%"
pause
exit /b %projectExit%
