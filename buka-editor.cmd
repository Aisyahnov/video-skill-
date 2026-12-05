@echo off
setlocal
pushd "%~dp0editing"
call npm.cmd run dev
set "projectExit=%ERRORLEVEL%"
popd
exit /b %projectExit%
