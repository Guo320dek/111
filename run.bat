@echo off
cd /d C:\Users\32774\what-to-eat-tomorrow
start "serve" /min cmd /c "npx serve dist -l 5288 >nul 2>&1"
timeout /t 2 /nobreak >nul
npx localtunnel --port 5288 > tunnel-url.txt 2>&1
