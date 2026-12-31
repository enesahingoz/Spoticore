@echo off
chcp 65001 >nul
cd /d "%~dp0"

where py >nul 2>&1
if %errorlevel%==0 (
    py -3 "%~dp0spoticore.py" %*
    if %errorlevel%==0 exit /b 0
)

where python >nul 2>&1
if %errorlevel%==0 (
    python "%~dp0spoticore.py" %*
    if %errorlevel%==0 exit /b 0
)

echo.
echo [Spoticore] Sistemde Python 3 bulunamadi veya Microsoft Store kisayolu aktif.
echo.
echo Secenek 1: Python 3 kurmak icin PowerShell'de su komutu calistir:
echo    winget install Python.Python.3.12
echo.
echo Secenek 2: Python kurmadan hemen devam etmek icin Spoticore-Kurulum.exe aciliyor...
echo.
start "" "%~dp0Spoticore-Kurulum.exe"
pause
