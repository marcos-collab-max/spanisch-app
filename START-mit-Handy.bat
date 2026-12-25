@echo off
cd /d "%~dp0"
where py >nul 2>nul && (py lehrer.py --wlan %*) || (python lehrer.py --wlan %*)
pause
