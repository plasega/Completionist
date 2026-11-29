@echo off
setlocal
cd /d "%~dp0"
set GOOS=windows
set GOARCH=amd64
set CGO_ENABLED=0
where windres >nul 2>&1
if errorlevel 1 (
  echo Install Go, Python 3 and the 64-bit MinGW windres tool before building.
  exit /b 1
)
windres -F pe-x86-64 icon.rc -O coff -o icon_windows_amd64.syso || exit /b 1
go build -buildvcs=false -ldflags="-s -w -H=windowsgui" -o ..\Completionist.exe . || exit /b 1
python patch_icon.py ..\Completionist.exe || exit /b 1
