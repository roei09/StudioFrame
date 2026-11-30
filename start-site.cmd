@echo off
rem Double-click to preview the site locally at http://localhost:5173
rem Keep this window open while browsing; close it to stop the server.
cd /d "%~dp0"
start "" "http://localhost:5173/"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\serve.ps1" -Port 5173
echo.
echo If you see an error above, the site may already be running (for example inside the Claude app).
echo In that case just open http://localhost:5173 in your browser.
pause
