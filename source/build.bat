@echo off
cd /d "%~dp0"
setlocal
set GOOS=windows
set GOARCH=amd64
set CGO_ENABLED=0
go build -buildvcs=false -ldflags="-s -w -H=windowsgui" -o ..\Completionist.exe .
if errorlevel 1 exit /b 1
python patch_icon.py ..\Completionist.exe
