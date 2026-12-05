@echo off
setlocal
node "%~dp0editing\scripts\check-tools.cjs"
set "projectExit=%ERRORLEVEL%"
if not defined VIDEO_SETUP_NONINTERACTIVE pause
exit /b %projectExit%
