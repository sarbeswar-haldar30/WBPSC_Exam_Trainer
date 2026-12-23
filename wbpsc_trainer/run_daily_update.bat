@echo off
cd /d "%~dp0"

set PY_CMD=
where py >nul 2>nul && (py -3 --version >nul 2>nul && set PY_CMD=py -3)
if "%PY_CMD%"=="" (
    where python >nul 2>nul && (python -c "import sys; assert sys.version_info[0]==3" >nul 2>nul && set PY_CMD=python)
)

if "%PY_CMD%"=="" (
    echo Python 3 is not installed. Attempting automatic installation via winget...
    winget install -e --id Python.Python.3.12 --accept-package-agreements --accept-source-agreements
    if errorlevel 1 (
        echo.
        echo Automatic install failed. Please install Python 3 from https://www.python.org/downloads/
        echo Make sure to check "Add Python to PATH" during installation.
        pause
        exit /b 1
    )
    set "PATH=%LocalAppData%\Programs\Python\Python312;%LocalAppData%\Programs\Python\Python312\Scripts;%PATH%"
    set PY_CMD=python
)

%PY_CMD% setup_scheduler.py
echo.
pause
